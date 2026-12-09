"""Order-3 test with free T1 components (order3_free.test) along generic directions of the second-order cone
of HL(P) for the 5 inconsistent families: family 1 generic in T1; families 2-4 generic in the large coordinate
component of the cone (forms t_m t_m'); family 5 generic in span(S0) (all single-monomial directions).
Writes order3_generic.txt."""
import os, sys, pickle
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE); sys.path.insert(0, os.path.join(HERE, '..'))
import numpy as np
from multiprocessing import Pool
import second_order as so
from order3_free import test


def job(arg):
    k, kind, P, T1, v = arg
    return k, kind, len(v), test(P, T1, v)


if __name__ == '__main__':
    rows = pickle.load(open(os.path.join(HERE, 'structure_data.pkl'), 'rb'))
    inc = pickle.load(open(os.path.join(HERE, 'inconsistent.pkl'), 'rb'))
    B = [r for r in rows if r['PS'] != r['P']]
    rng = np.random.default_rng(5)
    jobs = []
    for k, r in enumerate(B):
        P, T1 = r['P'], list(r['T1'])
        forms, _ = so.obstruction(P, T1)
        if not forms:
            jobs.append((k + 1, 'generic T1', P, T1, {m: rng.normal() * .3 for m in T1}))
        elif all(len(f) == 1 for f in forms):
            edges = {tuple(sorted(list(f)[0])) for f in forms}
            cover = set()
            for a, b in sorted(edges):
                if a not in cover and b not in cover:
                    deg = lambda x: sum(x in e for e in edges)
                    cover.add(a if deg(a) >= deg(b) else b)
            I = [m for m in T1 if m not in cover]
            jobs.append((k + 1, 'generic C2 comp (%d)' % len(I), P, T1, {m: rng.normal() * .3 for m in I}))
        S0 = inc[r['M']]['S0']
        jobs.append((k + 1, 'generic span S0 (%d)' % len(S0), P, T1, {m: rng.normal() * .3 for m in S0}))
    with Pool(9) as pool, open(os.path.join(HERE, 'order3_generic.txt'), 'w') as fh:
        for k, kind, nv, t in pool.imap_unordered(job, jobs):
            line = 'family %d %-26s res2 %.1e  res3 fixed %.1e  free %.1e  |R3| %.1e' % ((k, kind) + t)
            print(line, flush=True); fh.write(line + '\n'); fh.flush()
