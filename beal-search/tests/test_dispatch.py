import fcntl
import json
from pathlib import Path
import subprocess
import sys
import tempfile

ROOT = Path(__file__).resolve().parents[1]
BIN = ROOT / 'beal'
DISPATCH = ROOT / 'dispatch.py'
KEYS = ('pair_space', 'wheel_visits', 'in_range', 'sieve_survivors', 'gcd_survivors', 'root_checks')
checks = []


def run(directory, *extra, code=0, signature=(2, 3, 4), limit=100000):
    p = subprocess.run([sys.executable, str(DISPATCH), '--run-dir', str(directory),
                        '--signature', *map(str, signature), '--limit', str(limit),
                        '--shard-size', '3', '--workers', '3', '--allow-nonprimitive', *extra],
                       capture_output=True, text=True)
    assert p.returncode == code, (p.returncode, p.stdout, p.stderr)
    return json.loads(p.stdout) if p.stdout else p.stderr


with tempfile.TemporaryDirectory() as d:
    directory = Path(d) / 'run'
    partial = run(directory, '--max-new-shards', '4', code=3)
    assert partial['status'] == 'PARTIAL' and partial['shards_complete'] == 4
    saved = {p.name: p.read_bytes() for p in directory.glob('shard-*.json')}
    checks.append('bounded partial run')
    result = run(directory)
    assert result['status'] == 'COMPLETE' and result['resumed_shards'] == 4
    assert result['shards_complete'] == result['shards_total']
    assert all((directory / k).read_bytes() == v for k, v in saved.items())
    checks.append('resume preserves checkpoints')
    baseline = [json.loads(s) for s in subprocess.check_output([str(BIN), '--signature', '2', '3', '4', '--limit', '100000', '--allow-nonprimitive'], text=True).splitlines()]
    assert result['counters'] == {k: str(sum(int(r[k]) for r in baseline)) for k in KEYS}
    assert result['hits'] == sorted([r['signature'] + h for r in baseline for h in r['hits']])
    assert result['hits'] and not result['counterexamples']
    checks.append('exact counters and positive controls match unsplit kernel')
    verified = run(directory, '--verify-only', '--workers', '1')
    assert verified['new_shards'] == 0 and verified['counters'] == result['counters']
    checks.append('verify only and worker-count change')
    again = run(directory)
    assert again['new_shards'] == 0 and again['hits'] == result['hits']
    checks.append('idempotent resume')
    assert 'manifest mismatch' in run(directory, limit=99999, code=2)
    checks.append('reject changed search scope')
    clone = Path(d) / 'changed-kernel'
    clone.write_bytes(BIN.read_bytes() + b'changed')
    assert 'manifest mismatch' in run(directory, '--binary', str(clone), code=2)
    checks.append('reject changed executable')
    victim = sorted(directory.glob('shard-*.json'))[0]
    original = victim.read_bytes()
    data = json.loads(original)
    data['row']['root_checks'] = '999'
    victim.write_text(json.dumps(data))
    assert 'corrupt checkpoint' in run(directory, code=2)
    victim.write_bytes(original)
    checks.append('reject corrupted checkpoint')
    victim.unlink()
    assert run(directory, '--verify-only', code=3)['status'] == 'PARTIAL'
    assert run(directory)['new_shards'] == 1
    checks.append('missing shard detected and recomputed')
    foreign = directory / 'shard-999999.json'
    foreign.write_bytes(original)
    assert 'unexpected shard files' in run(directory, code=2)
    foreign.unlink()
    checks.append('reject unexpected shard')
    with (directory / '.lock').open('a') as lock:
        fcntl.flock(lock, fcntl.LOCK_EX | fcntl.LOCK_NB)
        run(directory, code=2)
    checks.append('exclusive run-directory lock')
    failed = Path(d) / 'broken'
    failed.write_text('#!/bin/sh\nexit 7\n')
    failed.chmod(0o755)
    fail_dir = Path(d) / 'fail'
    failure = run(fail_dir, '--binary', str(failed), code=1)
    assert failure['status'] == 'FAILED' and failure['shards_complete'] == 0
    assert not list(fail_dir.glob('shard-*.json'))
    checks.append('worker failure never marks coverage complete')
    dedup = run(Path(d) / 'dedup', '--signature', '4', '3', '2', '--signature', '2', '4', '3')
    assert dedup['counters'] == result['counters'] and dedup['hits'] == result['hits']
    checks.append('orientation and signature deduplication')
    primitive = run(Path(d) / 'primitive', '--ordered', signature=(3, 5, 11), limit=10**14)
    assert primitive['status'] == 'COMPLETE' and not primitive['counterexamples']
    checks.append('ordered Beal-signature smoke test')
print(json.dumps({'status': 'PASS', 'passed': len(checks), 'checks': checks}, indent=2))
