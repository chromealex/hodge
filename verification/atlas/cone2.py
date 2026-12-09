"""Direction C (i): second-order tangent cone C2 of HL(P) at Fermat for the inconsistent families whose
second-order forms are single products t_m t_m' (families 2, 3, 4): C2 = union of coordinate subspaces
span(I), I a maximal independent set of the conflict graph on T1.  Lists the components and tests order 3
(free T1 parts) along a generic direction of each (order3_free.test).  Writes cone2.txt."""
import os, sys, pickle
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE); sys.path.insert(0, os.path.join(HERE, '..'))
import numpy as np
from multiprocessing import Pool
import second_order as so
from order3_free import test


def job(a):
    k, idx, P, T1, I = a
    rng = np.random.default_rng(100 + idx)
    return k, idx, len(I), test(P, T1, {m: rng.normal() * .3 for m in I})


if __name__ == '__main__':
    rows = pickle.load(open(os.path.join(HERE, 'structure_data.pkl'), 'rb'))
    B = [r for r in rows if r['PS'] != r['P']]
    jobs = []; out = open(os.path.join(HERE, 'cone2.txt'), 'w')
    for k, r in enumerate(B):
        P, T1 = r['P'], list(r['T1'])
        forms, _ = so.obstruction(P, T1)
        if not forms or not all(len(f) == 1 for f in forms):
            continue
        E = {tuple(sorted(list(f)[0])) for f in forms}
        V = sorted({x for e in E for x in e})
        nb = {x: {y for e in E for y in e if x in e and y != x} for x in V}
        iso = [m for m in T1 if m not in nb]
        mis = []

        def bk(R, Pc, X):          # maximal independent sets = maximal cliques of the complement graph
            if not Pc and not X:
                mis.append(R); return
            for x in list(Pc):
                comp = set(V) - nb[x] - {x}
                bk(R | {x}, Pc & comp, X & comp)
                Pc = Pc - {x}; X = X | {x}
        bk(set(), set(V), set())
        sizes = sorted((len(I) + len(iso) for I in mis), reverse=True)
        line = 'family %d: |T1| %d, distinct forms (edges) %s, components of C2: %d, dims %s' % (
            k + 1, len(T1), sorted(E), len(mis), sizes[:12])
        print(line, flush=True); out.write(line + '\n')
        for idx, I in enumerate(sorted(mis, key=len, reverse=True)[:4]):
            jobs.append((k + 1, idx, P, T1, list(I) + iso))
    with Pool(8) as pool:
        for k, idx, n, t in pool.imap_unordered(job, jobs):
            line = 'family %d C2-component #%d (dim %d): res2 %.1e  res3 fixed %.1e  free %.1e  |R3| %.1e' % ((k, idx, n) + t)
            print(line, flush=True); out.write(line + '\n'); out.flush()
