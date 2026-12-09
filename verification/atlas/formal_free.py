"""Formal curves with free T1 parts (improves formal_curve.solve, where T1 parts of corrections are fixed to 0).
Order n: unknowns t^(n)_others and t^(n-1)_T1; the latter enters the order-n equations only through the
polarised quadratic term 2 B(v, t^(n-1)_T1) = J_v t^(n-1)_T1 (no linear T1 terms).  So
    [L | J_v] (t^(n)_others, t^(n-1)_T1) = - R_n(curve up to order n-1, with t^(n-1)_T1 = 0 provisionally)
is exact.  Residual ~1e-15 at all orders = formal curve to order N; a nonzero residual is an obstruction
for this direction v up to the choice of t^(N)_T1 of the last order (which does not enter).
Usage: python3 formal_free.py [N=5] -> pair unions of the inconsistent families that failed the fixed scheme."""
import os, sys, pickle, time
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE); sys.path.insert(0, os.path.join(HERE, '..'))
import numpy as np
from math import factorial
import formal_curve as fc
from second_order import per, beta_of
from saturate import MON


def jac_v(P, T1, v):
    J = {}
    for a in P:
        for m1 in v:
            for m in T1:
                sh = tuple(x + y for x, y in zip(m1, m))
                b = beta_of(a, sh)
                if b is None:
                    continue
                k = 1 if sum(b) == 0 else 2
                g = tuple(x + y for x, y in zip(b, sh))
                C = factorial(k + 1) / factorial(k - 1) / (2 if m1 == m else 1)
                d = C * per(g) * v[m1] * (2 if m1 == m else 1)
                J.setdefault(m, {})
                J[m][(a, b)] = J[m].get((a, b), 0.0) + d
    return J


def solve_free(P, T1, v, N=5):
    T1 = list(T1); Tset = set(T1)
    others = [m for m in MON if m not in Tset]
    cols = fc.linear_columns(P, others)
    J = jac_v(P, T1, v)
    curve = {1: dict(v)}
    res = []
    for n in range(2, N + 1):
        support = set()
        for k in curve:
            support |= set(curve[k])
        ex = fc.expand(P, curve, n, support)
        rows = sorted(set(ex) | {r for c in cols.values() for r in c} | {r for c in J.values() for r in c})
        ridx = {r: i for i, r in enumerate(rows)}
        b = np.zeros(len(rows))
        for r, s in ex.items():
            b[ridx[r]] = s[n]
        cl = list(cols); jl = list(J) if n >= 3 else []
        A = np.zeros((len(rows), len(cl) + len(jl)))
        for j, m in enumerate(cl):
            for r, c in cols[m].items():
                A[ridx[r], j] = c
        for j, m in enumerate(jl):
            for r, c in J[m].items():
                A[ridx[r], len(cl) + j] = c
        x, *_ = np.linalg.lstsq(A, -b, rcond=None)
        resid = float(np.abs(A @ x + b).max()) if len(b) else 0.0
        res.append((n, float(np.abs(b).max()), resid))
        curve[n] = {m: x[j] for j, m in enumerate(cl) if abs(x[j]) > 1e-14}
        for j, m in enumerate(jl):
            if abs(x[len(cl) + j]) > 1e-14:
                curve[n - 1][m] = curve[n - 1].get(m, 0.0) + x[len(cl) + j]
    return res, curve


if __name__ == '__main__':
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
                t = time.time(); res, _ = solve_free(r['P'], list(r['T1']), v, N=N)
                print('family %d N%d+N%d' % (k + 1, i, j), ' '.join('%d:%.0e/%.0e' % x for x in res), '%.0fs' % (time.time() - t), flush=True)
