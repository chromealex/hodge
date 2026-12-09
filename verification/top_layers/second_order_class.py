"""Second-order (quadratic) obstructions for the Hodge locus of an arbitrary Hodge class lambda of the Fermat sextic
fourfold, given by its polynomial P_lambda in R_12 (complex coefficients). Generalises atlas/second_order.py, which
handles single characters.

Slice F_t = F0 - sum_{m in MON} t_m x^m (MON: sextic monomials except x_i^6, x_i^5 x_j). For beta in {0} u R_6-basis,
the Hodge condition is f_beta(t) = sum_a w_a E_{a,beta}(t) = 0 with (PERSISTENCE.md, second_order.py)
    E_{a,beta}(t) = sum_r C(k,r) t^r Per(beta + sum r_m m)   over r with beta + 1 + sum r_m m = a (mod 6),
and homology weights w_a = p_{6-a} / Per(a-1), where p_c is the coefficient of x^{c-1} in P_lambda.
(The weights are fixed by requiring that the linear part reproduces T = {G : G P_lambda = 0 in R_18}; this is
checked numerically: rank L = r(lambda).)
"""
import numpy as np
from math import lgamma, exp, factorial
from itertools import combinations_with_replacement
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from fermat_tangent import monos

MON = [m for m in monos(6) if max(m) <= 4]
MIDX = {m: i for i, m in enumerate(MON)}
BETAS = [(0,)*6] + monos(6, cap=4)


def per(g):
    K = sum(x + 1 for x in g) / 6
    return exp(sum(lgamma((x + 1) / 6) for x in g) - lgamma(K))


def weights(P):
    """P: dict exponent (deg 12, entries <= 4) -> complex. Returns {a: w_a} over homology characters a."""
    w = {}
    for e, c in P.items():
        if abs(c) < 1e-14:
            continue
        cchar = tuple(x + 1 for x in e)
        a = tuple(6 - x for x in cchar)
        w[a] = c / per(tuple(x - 1 for x in a))
    return w


_LG = np.array([lgamma((x + 1) / 6) for x in range(40)])
_MONA = np.array(MON)                                  # n x 6
_POW6 = 6 ** np.arange(6)[::-1]


def _code(a):
    return int(sum(int(x) * int(y) for x, y in zip(a, _POW6)))


def system(P, sign_k=False):
    """Linear matrix L (beta x MON) and dense symmetric quadratic matrices Qm[beta] (MON x MON) of f_beta,
    f_beta(t) = L t + t^T Qm t + O(t^3).  sign_k=True inserts (-1)^K (K = pole order), as a test of conventions."""
    w = weights(P)
    W = np.zeros(6 ** 6, dtype=complex)
    for a, c in w.items():
        W[_code(a)] = c
    nb = len(BETAS); n = len(MON)
    L = np.zeros((nb, n), dtype=complex)
    Qm = np.zeros((nb, n, n), dtype=complex)
    G2 = _MONA[:, None, :] + _MONA[None, :, :]          # n x n x 6
    for bi, b in enumerate(BETAS):
        b = np.array(b); k = 1 if b.sum() == 0 else 2
        g1 = b[None, :] + _MONA                             # n x 6
        a1 = (g1 + 1) % 6
        K1 = (g1.sum(1) + 6) // 6
        per1 = np.exp(_LG[g1].sum(1) - np.array([lgamma(x) for x in K1]))
        s1 = (-1.0) ** K1 if sign_k else 1.0
        L[bi] = W[a1 @ _POW6] * k * per1 * s1
        g = b[None, None, :] + G2
        a = (g + 1) % 6
        K = (g.sum(2) + 6) // 6                              # constant k + 2
        perg = np.exp(_LG[g].sum(2) - lgamma(int(K[0, 0])))
        s2 = (-1.0) ** int(K[0, 0]) if sign_k else 1.0
        C = factorial(k + 1) / factorial(k - 1)              # C(k, r) for r = e_i + e_j (i != j); /2 for i == j
        # t^T M t with M symmetric: off-diagonal pair (i,j) coefficient C*per -> M_ij = C*per/2; diagonal C/2*per
        Qm[bi] = W[a @ _POW6] * perg * (C / 2) * s2
    return L, Qm


def reduced_forms(P, tol=1e-8, sign_k=False):
    """Quadratic obstruction forms on T = ker L, projected to coker L.
    Returns (rank L, N basis of T, forms array (ncoker, dimT, dimT))."""
    L, Qm = system(P, sign_k)
    U, s, Vh = np.linalg.svd(L)
    r = int((s > tol * s.max()).sum())
    N = Vh[r:].conj().T
    Cok = U[:, r:]
    QT = np.einsum('ip,bij,jq->bpq', N, Qm, N, optimize=True)
    forms = np.einsum('bc,bpq->cpq', Cok.conj(), QT, optimize=True)
    return r, N, forms
