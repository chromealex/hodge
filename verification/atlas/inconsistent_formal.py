"""Direction C (i), higher order: formal curves in HL(P) for the 5 inconsistent families (they are skipped by
run_formal.py, which only treats consistent families).  Directions v:
  'T1'   : generic in T1 (family 1 has no second-order obstruction at all),
  'C2'   : generic in the largest coordinate component of the second-order cone (families 2-4: forms t_m t_m'),
  'Ni+Nj': generic in span(N_i) + span(N_j) for two distinct maximal monomial saturations N_i, N_j of M
           (does the union of two monomial branches lie in one smooth germ?).
Usage: python3 verification/atlas/inconsistent_formal.py N   (orders 2..N). Writes inconsistent_formal.txt."""
import os, sys, pickle, time
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE); sys.path.insert(0, os.path.join(HERE, '..'))
import numpy as np
import formal_curve as fc, second_order as so
from multiprocessing import Pool


def task(arg):
    k, kind, P, T1, v, N = arg
    t = time.time()
    res, _ = fc.solve(P, T1, v, N=N)
    return k, kind, len(v), res, time.time() - t


if __name__ == '__main__':
    N = int(sys.argv[1]) if len(sys.argv) > 1 else 3
    rows = pickle.load(open(os.path.join(HERE, 'structure_data.pkl'), 'rb'))
    inc = pickle.load(open(os.path.join(HERE, 'inconsistent.pkl'), 'rb'))
    B = [r for r in rows if r['PS'] != r['P']]
    rng = np.random.default_rng(7)
    jobs = []
    for k, r in enumerate(B):
        P, T1, M = r['P'], list(r['T1']), r['M']
        forms, _ = so.obstruction(P, T1)
        A = inc[M]['A']
        if not forms:
            jobs.append((k + 1, 'T1', P, T1, {m: rng.normal() * .3 for m in T1}, N))
        elif all(len(f) == 1 for f in forms):
            edges = {tuple(sorted(list(f)[0])) for f in forms}
            # greedy vertex cover of the conflict graph -> large independent set
            cover = set()
            for a, b in sorted(edges):
                if a not in cover and b not in cover:
                    deg = lambda x: sum(x in e for e in edges)
                    cover.add(a if deg(a) >= deg(b) else b)
            I = [m for m in T1 if m not in cover]
            jobs.append((k + 1, 'C2(|I|=%d)' % len(I), P, T1, {m: rng.normal() * .3 for m in I}, N))
        for i in range(len(A)):
            for j in range(i + 1, len(A)):
                U = sorted(A[i] | A[j])
                jobs.append((k + 1, 'N%d+N%d' % (i, j), P, T1, {m: rng.normal() * .3 for m in U}, N))
    out = open(os.path.join(HERE, 'inconsistent_formal.txt'), 'w')
    with Pool(10) as pool:
        for k, kind, nv, res, dt in pool.imap_unordered(task, jobs):
            line = 'family %d %-12s |supp v|=%3d  ' % (k, kind, nv) + '  '.join(
                'n=%d R=%.1e res=%.1e' % x for x in res) + '  (%.0fs)' % dt
            print(line, flush=True); out.write(line + '\n'); out.flush()
