#!/usr/bin/env python3
"""Deterministic, resumable POSIX process dispatcher for the exact Beal kernel."""
import argparse
import concurrent.futures as cf
import fcntl
import hashlib
import json
import math
import os
from pathlib import Path
import signal
import subprocess
import sys
import tempfile
import threading
import time

COUNTERS = ('pair_space', 'wheel_visits', 'in_range', 'sieve_survivors',
            'gcd_survivors', 'root_checks')
MAX_SHARDS = 100000


def canonical(obj):
    return json.dumps(obj, sort_keys=True, separators=(',', ':'), allow_nan=False).encode()


def digest(obj):
    return hashlib.sha256(canonical(obj)).hexdigest()


def atomic(path, obj):
    fd, tmp = tempfile.mkstemp(prefix='.tmp-', dir=path.parent)
    try:
        with os.fdopen(fd, 'wb') as f:
            f.write(canonical(obj) + b'\n')
            f.flush()
            os.fsync(f.fileno())
        os.replace(tmp, path)
        d = os.open(path.parent, os.O_RDONLY)
        try:
            os.fsync(d)
        finally:
            os.close(d)
    finally:
        if os.path.exists(tmp):
            os.unlink(tmp)


def load(path):
    return json.loads(path.read_text())


def iroot(n, e):
    lo, hi = 0, 1 << ((n.bit_length() + e - 1) // e)
    while lo < hi:
        mid = (lo + hi + 1) // 2
        if mid ** e <= n:
            lo = mid
        else:
            hi = mid - 1
    return lo


def orientations(signatures, ordered):
    out = set()
    for sig in signatures:
        if ordered:
            out.add(tuple(sig))
        else:
            for i in range(3):
                out.add((*sorted(sig[:i] + sig[i+1:]), sig[i]))
    return sorted(out)


def plan(args, binary):
    spec = {'schema': 1, 'binary_sha256': hashlib.sha256(binary.read_bytes()).hexdigest(),
            'limit': str(args.limit), 'shard_size': args.shard_size,
            'signatures': [list(s) for s in orientations(args.signature, args.ordered)],
            'primitive_only': not args.allow_nonprimitive, 'plain': args.plain}
    if args.big:
        spec.update(schema=2, arithmetic='cpp_int',
                    window={k: getattr(args, k) for k in ('inner_start', 'inner_end', 'outer_start', 'outer_end')})
    jobs = []
    for sig in spec['signatures']:
        k, i, j = sorted(range(3), key=lambda q: (sig[q], q))
        imax, jmax = iroot(args.limit, sig[i]), iroot(args.limit, sig[j])
        il, ih = args.inner_start or 1, args.inner_end or imax
        ol, oh = args.outer_start or 1, args.outer_end or jmax
        if not (1 <= il <= ih <= imax and 1 <= ol <= oh <= jmax):
            raise ValueError('window outside exact base bounds')
        if len(jobs) + (oh - ol + args.shard_size) // args.shard_size > MAX_SHARDS:
            raise ValueError('too many shards; increase --shard-size')
        for lo in range(ol, oh + 1, args.shard_size):
            hi = min(oh, lo + args.shard_size - 1)
            job = {'signature': sig, 'missing_index': k, 'inner_index': i,
                   'outer_index': j, 'inner_max': imax, 'outer_max': jmax,
                   'outer_start': lo, 'outer_end': hi}
            if args.big:
                job.update(inner_start=il, inner_end=ih)
            jobs.append(job)
    return spec, jobs


def check(row, spec, job):
    for key, value in job.items():
        if row.get(key) != value:
            raise ValueError(f'wrong {key}: {row.get(key)} != {value}')
    for key in ('limit', 'primitive_only'):
        if row.get(key) != spec[key]:
            raise ValueError(f'wrong {key}')
    if spec['schema'] == 2 and row.get('arithmetic') != 'cpp_int':
        raise ValueError('wrong arithmetic backend')
    il, ih = job.get('inner_start', 1), job.get('inner_end', job['inner_max'])
    nums = [int(row[k]) for k in COUNTERS]
    if nums[0] != (job['outer_end'] - job['outer_start'] + 1) * (ih - il + 1):
        raise ValueError('incorrect pair space')
    if any(x < 0 for x in nums) or nums != sorted(nums, reverse=True) or nums[-1] != nums[-2]:
        raise ValueError('invalid counters')
    if not math.isfinite(row['seconds']) or row['seconds'] < 0:
        raise ValueError('invalid timing')
    seen = set()
    x, y, z = job['signature']
    for a, b, c in row['hits']:
        bases = (a, b, c)
        if any(type(t) is not int or t < 1 for t in bases) or bases in seen:
            raise ValueError('invalid/duplicate hit')
        if not job['outer_start'] <= bases[job['outer_index']] <= job['outer_end']:
            raise ValueError('hit outside shard')
        if not il <= bases[job['inner_index']] <= ih:
            raise ValueError('hit outside inner window')
        if a**x + b**y != c**z or c**z > int(spec['limit']) or (x == y and a > b):
            raise ValueError('invalid witness')
        if spec['primitive_only'] and math.gcd(math.gcd(a, b), c) != 1:
            raise ValueError('nonprimitive witness')
        seen.add(bases)
    if len(seen) > nums[-1]:
        raise ValueError('more hits than checks')


def execute(binary, spec, job, timeout):
    cmd = [str(binary), '--ordered', '--signature', *map(str, job['signature']),
           '--limit', spec['limit'], '--outer-start', str(job['outer_start']),
           '--outer-end', str(job['outer_end'])]
    if spec['schema'] == 2:
        cmd.extend(['--inner-start', str(job['inner_start']), '--inner-end', str(job['inner_end'])])
    if not spec['primitive_only']:
        cmd.append('--allow-nonprimitive')
    if spec['plain']:
        cmd.append('--plain')
    p = subprocess.run(cmd, check=True, capture_output=True, text=True, timeout=timeout,
                       start_new_session=True)
    row = json.loads(p.stdout)
    check(row, spec, job)
    return row


def run(args):
    binary = args.binary.resolve(strict=True)
    spec, jobs = plan(args, binary)
    manifest = {'spec': spec, 'plan_sha256': digest(jobs), 'shards': len(jobs)}
    identity = digest(manifest)
    directory = args.run_dir.resolve()
    directory.mkdir(parents=True, exist_ok=True)
    with (directory / '.lock').open('a') as lock:
        fcntl.flock(lock, fcntl.LOCK_EX | fcntl.LOCK_NB)
        mp = directory / 'manifest.json'
        if mp.exists():
            if load(mp) != manifest:
                raise ValueError('manifest mismatch; use the original binary/options or a new run directory')
        else:
            if args.verify_only or any(directory.glob('shard-*.json')):
                raise ValueError('missing manifest')
            atomic(mp, manifest)
        path = lambda i: directory / f'shard-{i:06d}.json'
        valid = {}
        for i, job in enumerate(jobs):
            if not path(i).exists():
                continue
            envelope = load(path(i))
            row = envelope['row']
            if envelope != {'identity': identity, 'index': i, 'row': row,
                            'sha256': digest(row)}:
                raise ValueError(f'corrupt checkpoint {path(i)}; inspect before deleting and rerunning')
            check(row, spec, job)
            valid[i] = row
        if len(list(directory.glob('shard-*.json'))) != len(valid):
            raise ValueError('unexpected shard files')
        # Never leave a stale completion summary when dispatching a resumed run.
        summary_path = directory / 'summary.json'
        summary_path.unlink(missing_ok=True)
        old = len(valid)
        stop = threading.Event()
        caught = [0]
        def interrupt(signum, _frame):
            caught[0] = signum
            stop.set()
        previous = {s: signal.signal(s, interrupt) for s in (signal.SIGINT, signal.SIGTERM)}
        failure = None
        started = time.monotonic()
        try:
            if not args.verify_only:
                pending = iter(i for i in range(len(jobs)) if i not in valid)
                submitted = 0
                with cf.ThreadPoolExecutor(max_workers=args.workers) as pool:
                    active = {}
                    while True:
                        while not stop.is_set() and len(active) < args.workers and (args.max_new_shards is None or submitted < args.max_new_shards):
                            i = next(pending, None)
                            if i is None:
                                break
                            active[pool.submit(execute, binary, spec, jobs[i], args.timeout)] = i
                            submitted += 1
                        if not active:
                            break
                        done, _ = cf.wait(active, timeout=.2, return_when=cf.FIRST_COMPLETED)
                        for f in done:
                            i = active.pop(f)
                            try:
                                row = f.result()
                                atomic(path(i), {'identity': identity, 'index': i, 'row': row, 'sha256': digest(row)})
                                valid[i] = row
                                print(f'{len(valid)}/{len(jobs)} shards complete', file=sys.stderr, flush=True)
                            except Exception as exc:
                                failure = failure or f'shard {i}: {exc}'
                                stop.set()
        finally:
            for s, handler in previous.items():
                signal.signal(s, handler)
        if hashlib.sha256(binary.read_bytes()).hexdigest() != spec['binary_sha256']:
            raise ValueError('binary changed during run; discard this run directory')
        hits = sorted({tuple(r['signature']) + tuple(h) for r in valid.values() for h in r['hits']})
        counterexamples = [h for h in hits if min(h[:3]) > 2 and math.gcd(math.gcd(h[3], h[4]), h[5]) == 1]
        complete = len(valid) == len(jobs) and not failure
        summary = {'status': 'COMPLETE' if complete else 'FAILED' if failure else 'PARTIAL',
                   'identity': identity, 'spec': spec, 'shards_total': len(jobs),
                   'shards_complete': len(valid), 'resumed_shards': old,
                   'new_shards': len(valid)-old, 'invocation_seconds': time.monotonic()-started,
                   'kernel_seconds_sum': sum(r['seconds'] for r in valid.values()),
                   'counters': {k: str(sum(int(r[k]) for r in valid.values())) for k in COUNTERS},
                   'hits': hits, 'counterexamples': counterexamples, 'error': failure}
        if args.big:
            summary['coverage'] = ('WINDOW' if any(v is not None for v in spec['window'].values())
                                   else 'FULL_BOUNDED_SIGNATURES')
        atomic(summary_path, summary)
        print(json.dumps(summary, indent=2))
        return 1 if failure else 128+caught[0] if caught[0] else 0 if complete else 3


def main():
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument('--binary', type=Path)
    p.add_argument('--big', action='store_true', help='use the arbitrary-precision backend')
    for key in ('inner-start', 'inner-end', 'outer-start', 'outer-end'):
        p.add_argument('--'+key, type=int)
    p.add_argument('--run-dir', type=Path, required=True)
    p.add_argument('--signature', type=int, nargs=3, action='append', required=True)
    p.add_argument('--limit', type=int, required=True)
    p.add_argument('--shard-size', type=int, default=512)
    p.add_argument('--workers', type=int, default=min(8, os.cpu_count() or 1))
    p.add_argument('--max-new-shards', type=int)
    p.add_argument('--timeout', type=float, default=None)
    for flag in ('ordered', 'plain', 'allow-nonprimitive', 'verify-only'):
        p.add_argument('--'+flag, action='store_true')
    args = p.parse_args()
    if args.binary is None:
        args.binary = Path(__file__).resolve().with_name('beal-big' if args.big else 'beal')
    window = (args.inner_start, args.inner_end, args.outer_start, args.outer_end)
    if any(v is not None for v in window) and (not args.big or not args.ordered or len(args.signature) != 1 or any(v is not None and v < 1 for v in window)):
        p.error('explicit windows require --big --ordered, one signature and positive endpoints')
    if not (1 <= args.limit and (args.big or args.limit <= 10**36) and args.shard_size > 0 and args.workers > 0
            and all(2 <= e <= (1021 if args.big else 127) for s in args.signature for e in s)
            and (args.max_new_shards is None or args.max_new_shards >= 0)
            and (args.timeout is None or math.isfinite(args.timeout) and args.timeout > 0)):
        p.error('invalid bounds')
    try:
        return run(args)
    except (OSError, ValueError, KeyError, TypeError) as exc:
        print(f'dispatch: {exc}', file=sys.stderr)
        return 2


if __name__ == '__main__':
    sys.exit(main())
