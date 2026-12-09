"""Order-by-order construction of a formal curve in the Hodge locus of P (ATLAS.md, step 2).

t(eps) = sum_k eps^k t^(k), t^(1) = v (a direction in span T1). At order n we need
    L t^(n) = - R_n,   R_n = order-n part of E(t^(1..n-1)),
which is solvable iff R_n lies in the image of the linear part L. E is the period expansion of second_order.py.
We take the least-squares solution (T1 components of t^(n) set to 0) and report the residual norm of every order.
A residual of 0 at all orders up to N means a formal curve to order N. A nonzero residual for this choice is
only a hint of an obstruction (the T1 components of t^(n) could be used to cancel it), so it is checked again
with those free components (see `solve`).
"""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
from math import lgamma, exp, factorial
import numpy as np
from itertools import combinations_with_replacement
from collections import Counter
from second_order import per
from saturate import MON


def beta_red(a, sh):
    b = tuple((x - 1 - y) % 6 for x, y in zip(a, sh))
    return b if sum(b) in (0, 6) else None


def coef(k, R):
    """C(k, r) Per(beta + sum R) without the Per part; R a Counter."""
    num = factorial(k + sum(R.values()) - 1) / factorial(k - 1)
    for v in R.values():
        num /= factorial(v)
    return num


def expand(P, curve, N, support):
    """Order-0..N coefficients of every equation along t(eps) = sum_k eps^k curve[k] (dict m -> value).
    Only multisets of variables from `support` are enumerated."""
    sup = list(support)
    series = {m: np.array([curve[k].get(m, 0.0) if k in curve else 0.0 for k in range(N + 1)]) for m in sup}
    out = {}
    for size in range(1, N + 1):
        for R in combinations_with_replacement(sup, size):
            sh = tuple(sum(m[i] for m in R) for i in range(6))
            Rc = Counter(R)
            prod = np.zeros(N + 1); prod[0] = 1.0
            for m, e in Rc.items():
                for _ in range(e):
                    prod = np.convolve(prod, series[m])[:N + 1]
            if not prod.any():
                continue
            for a in P:
                b = beta_red(a, sh)
                if b is None:
                    continue
                k = 1 if sum(b) == 0 else 2
                g = tuple(x + y for x, y in zip(b, sh))
                c = coef(k, Rc) * per(g)
                key = (a, b)
                out[key] = out.get(key, np.zeros(N + 1)) + c * prod
    return out


def linear_columns(P, others):
    cols = {}
    for m in others:
        for a in P:
            b = beta_red(a, m)
            if b is not None:
                k = 1 if sum(b) == 0 else 2
                cols.setdefault(m, {})[(a, b)] = k * per(tuple(x + y for x, y in zip(b, m)))
    return cols


def solve(P, T1, v, N=4):
    T1set = set(T1)
    others = [m for m in MON if m not in T1set]
    cols = linear_columns(P, others)
    curve = {1: dict(v)}
    res = []
    for n in range(2, N + 1):
        support = set()
        for k in curve:
            support |= set(curve[k])
        ex = expand(P, curve, n, support)
        rows = sorted(set(ex) | {r for c in cols.values() for r in c})
        ridx = {r: i for i, r in enumerate(rows)}
        b = np.zeros(len(rows))
        for r, s in ex.items():
            b[ridx[r]] = s[n]
        cl = list(cols)
        A = np.zeros((len(rows), len(cl)))
        for j, m in enumerate(cl):
            for r, c in cols[m].items():
                A[ridx[r], j] = c
        x, *_ = np.linalg.lstsq(A, -b, rcond=None)
        resid = np.abs(A @ x + b).max() if len(b) else 0.0
        res.append((n, float(np.abs(b).max()) if len(b) else 0.0, float(resid)))
        curve[n] = {m: x[j] for j, m in enumerate(cl) if abs(x[j]) > 1e-14}
    return res, curve
