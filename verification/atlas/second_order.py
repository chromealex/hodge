"""Second-order obstructions for the Hodge locus of the persistent classes P of a catalog family (ATLAS.md).

Slice: F_t = F0 - sum_{m in MON} t_m x^m (MON = sextic monomials other than x_i^6, x_i^5 x_j: complement of the GL tangent).
For a homology character a in P and a form x^beta Omega / F^k (k = 1, beta = 0; or k = 2, deg beta = 6) the period
expands (PERSISTENCE.md) as
    E_{a,beta}(t) = sum_r C(k, r) t^r Per(beta + sum r_m m),   only r with beta + 1 + sum r_m m = a (mod 6),
    C(k, r) = (k + |r| - 1)! / ((k - 1)! r!),  Per(g) = prod Gamma((g_i + 1)/6) / Gamma(sum (g_i + 1)/6)
(up to a nonzero constant depending only on a). The constant term vanishes, and each equation has at most one linear term.
Second order: along v in span(T1), a curve t = eps v + eps^2 w exists iff Q(v) lies in the image of the linear part L.
We return the quadratic forms Q projected to coker L, as a list of {(m, m'): coefficient}.
"""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
from math import lgamma, factorial, exp
import numpy as np
from itertools import combinations_with_replacement
from persistence import persistent_characters
from saturate import MON, first_order


def per(g):
    K = sum(x + 1 for x in g) / 6
    return exp(sum(lgamma((x + 1) / 6) for x in g) - lgamma(K))


def beta_of(a, shift):
    """beta = a - 1 - shift reduced to entries 0..5; return it if its degree is 0 or 6."""
    b = tuple((x - 1 - y) % 6 for x, y in zip(a, shift))
    return b if sum(b) in (0, 6) else None


def obstruction(P, T1):
    T1 = list(T1); Tset = set(T1)
    others = [m for m in MON if m not in Tset]
    eqs = {}                                   # (a, beta) -> {'lin': {m: c}, 'quad': {(m, m'): c}}
    for a in P:
        for m in others:
            b = beta_of(a, m)
            if b is not None:
                k = 1 if sum(b) == 0 else 2
                g = tuple(x + y for x, y in zip(b, m))
                eqs.setdefault((a, b), {'lin': {}, 'quad': {}})['lin'][m] = k * per(g)   # C(k, e_m) = k
        for m1, m2 in combinations_with_replacement(T1, 2):
            sh = tuple(x + y for x, y in zip(m1, m2))
            b = beta_of(a, sh)
            if b is None:
                continue
            k = 1 if sum(b) == 0 else 2
            r_fact = 2 if m1 == m2 else 1
            C = factorial(k + 1) / (factorial(k - 1) * r_fact)
            g = tuple(x + y for x, y in zip(b, sh))
            eqs.setdefault((a, b), {'lin': {}, 'quad': {}})['quad'][(m1, m2)] = C * per(g)
    # linear terms of T1 variables must be absent (T1 is the tangent space)
    keys = list(eqs); idx = {k: i for i, k in enumerate(keys)}
    cols = {}
    for k_, e in eqs.items():
        for m, c in e['lin'].items():
            cols.setdefault(m, {})[idx[k_]] = c
    n = len(keys)
    L = np.zeros((n, len(cols)))
    for j, (m, col) in enumerate(cols.items()):
        for i, c in col.items():
            L[i, j] = c
    pairs = sorted({p for e in eqs.values() for p in e['quad']})
    Q = np.zeros((n, len(pairs))); pidx = {p: i for i, p in enumerate(pairs)}
    for k_, e in eqs.items():
        for p, c in e['quad'].items():
            Q[idx[k_], pidx[p]] = c
    if L.shape[1]:
        U, s, _ = np.linalg.svd(L, full_matrices=True)
        r = int((s > 1e-9 * s.max()).sum())
        Cok = U[:, r:]
    else:
        Cok = np.eye(n)
    R = Cok.T @ Q                               # rows: coker directions, columns: monomial pairs
    forms = []
    for row in R:
        f = {pairs[j]: row[j] for j in range(len(pairs)) if abs(row[j]) > 1e-9 * max(1, abs(row).max())}
        if f:
            forms.append(f)
    return forms, pairs


def analyse(M):
    P = set(persistent_characters(6, 6, list(M)))
    T1 = first_order(P)
    forms, pairs = obstruction(P, T1)
    bad = {p for f in forms for p in f}
    return P, T1, forms, bad
