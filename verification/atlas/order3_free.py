"""Order-3 obstruction test with the free T1 components of t^(2) (formal_curve.solve sets them to 0, so its
nonzero order-3 residual is only a hint).  Curve t = eps v + eps^2 (u + w) + eps^3 t3, u in span(others), w in T1.
Order 3:  L t3 + 2 B(v, w) + R3(v, u) = 0, where B is the polarised quadratic part on T1 (second_order).
u is the least-squares order-2 solution; adding ker L to u does not change R3 modulo image L for... (we also
add the columns d/du of the order-3 terms? no: u only enters R3 through B(v,u)-type terms, included in R3).
Obstruction <=> R3 not in image [L | J_v],  J_v w = 2 B(v, w).
Usage: imported by inconsistent_formal2 (below in __main__)."""
import os, sys, pickle
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE); sys.path.insert(0, os.path.join(HERE, '..'))
import numpy as np
from itertools import combinations_with_replacement
from math import factorial
import formal_curve as fc
from second_order import per, beta_of
from saturate import MON


def test(P, T1, v, rng=None):
    T1 = list(T1); Tset = set(T1)
    others = [m for m in MON if m not in Tset]
    cols = fc.linear_columns(P, others)
    # order 2: least squares for u
    ex2 = fc.expand(P, {1: dict(v)}, 2, set(v))
    rows = sorted(set(ex2) | {r for c in cols.values() for r in c})
    # quadratic coefficients on T1 pairs touching supp v (for J_v)
    sup = list(v)
    Jcols = {}
    for a in P:
        for m1 in sup:
            for m in T1:
                sh = tuple(x + y for x, y in zip(m1, m))
                b = beta_of(a, sh)
                if b is None:
                    continue
                k = 1 if sum(b) == 0 else 2
                g = tuple(x + y for x, y in zip(b, sh))
                # d/dw_m of C t^r Per for r = e_m1 + e_m (C(k, e_m1+e_m) = k(k+1) if m1 != m else k(k+1)/2)
                # derivative wrt w_m at w=0 of the eps^3 coefficient: coefficient of t_m1 t_m times v_m1 (x2 if m1==m)
                C = factorial(k + 1) / factorial(k - 1) / (2 if m1 == m else 1)
                d = C * per(g) * v[m1] * (2 if m1 == m else 1)
                key = (a, b)
                Jcols.setdefault(m, {})
                Jcols[m][key] = Jcols[m].get(key, 0.0) + d
    rows = sorted(set(rows) | {r for c in Jcols.values() for r in c})
    ridx = {r: i for i, r in enumerate(rows)}
    cl = list(cols)
    A = np.zeros((len(rows), len(cl)))
    for j, m in enumerate(cl):
        for r, c in cols[m].items():
            A[ridx[r], j] = c
    b2 = np.zeros(len(rows))
    for r, s in ex2.items():
        b2[ridx[r]] = s[2]
    x, *_ = np.linalg.lstsq(A, -b2, rcond=None)
    res2 = float(np.abs(A @ x + b2).max())
    u = {m: x[j] for j, m in enumerate(cl) if abs(x[j]) > 1e-14}
    ex3 = fc.expand(P, {1: dict(v), 2: u}, 3, set(v) | set(u))
    b3 = np.zeros(len(rows))
    for r, s in ex3.items():
        if r in ridx:
            b3[ridx[r]] = s[3]
    jl = list(Jcols)
    J = np.zeros((len(rows), len(jl)))
    for j, m in enumerate(jl):
        for r, c in Jcols[m].items():
            J[ridx[r], j] = c
    y, *_ = np.linalg.lstsq(A, -b3, rcond=None)
    res3_fixed = float(np.abs(A @ y + b3).max())
    AJ = np.hstack([A, J])
    z, *_ = np.linalg.lstsq(AJ, -b3, rcond=None)
    res3_free = float(np.abs(AJ @ z + b3).max())
    return res2, res3_fixed, res3_free, float(np.abs(b3).max())


if __name__ == '__main__':
    rows = pickle.load(open(os.path.join(HERE, 'structure_data.pkl'), 'rb'))
    inc = pickle.load(open(os.path.join(HERE, 'inconsistent.pkl'), 'rb'))
    B = [r for r in rows if r['PS'] != r['P']]
    rng = np.random.default_rng(11)
    for k, r in enumerate(B):
        A_ = inc[r['M']]['A']
        for i in range(len(A_)):
            for j in range(i + 1, len(A_)):
                U = sorted(A_[i] | A_[j])
                v = {m: rng.normal() * .3 for m in U}
                print('family', k + 1, 'N%d+N%d' % (i, j), 'res2 %.1e  res3 fixed %.1e  free %.1e  |R3| %.1e' % test(r['P'], r['T1'], v), flush=True)
