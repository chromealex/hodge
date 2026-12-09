"""Direction C (i): formal curves (formal_curve.solve, T1 parts of corrections fixed to 0) along generic directions
v in span(N_i u N_j) for every pair of maximal monomial saturations of the 5 inconsistent families, orders 2..N.
A residual ~1e-15 at every order = formal curve to order N (sufficient); a nonzero residual is only a hint
(order3_free.py re-tests order 3 with free T1 parts).  Usage: python3 pair_union_formal.py [N=5]"""
import os, sys, pickle, time
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE); sys.path.insert(0, os.path.join(HERE, '..'))
import numpy as np
import formal_curve as fc
N = int(sys.argv[1]) if len(sys.argv) > 1 else 5
rows = pickle.load(open(os.path.join(HERE, 'structure_data.pkl'), 'rb'))
inc = pickle.load(open(os.path.join(HERE, 'inconsistent.pkl'), 'rb'))
B = [r for r in rows if r['PS'] != r['P']]
rng = np.random.default_rng(3)
for k, r in enumerate(B):
    A = inc[r['M']]['A']
    for i in range(len(A)):
        for j in range(i + 1, len(A)):
            v = {m: rng.normal() * .3 for m in sorted(A[i] | A[j])}
            t = time.time(); res, _ = fc.solve(r['P'], list(r['T1']), v, N=N)
            print('family %d N%d+N%d' % (k + 1, i, j), ' '.join('%d:%.0e/%.0e' % x for x in res), '%.0fs' % (time.time() - t), flush=True)
