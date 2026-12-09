"""The second-order system of a fake linear cycle depends on c = (c0, c1, c2) only through gamma_j = c_j^6.

P = prod_j sum_k x_{2j}^{4-k} (c_j x_{2j+1})^k has coefficient prod c_j^{e_{2j+1}} at x^e. In f_beta the term with
g = beta + sum r_m m carries c_j^{5 - a_{2j+1}}, a = (g + 1) mod 6. Rescale t_m -> t_m prod c_j^{m_{2j+1}} and f_beta by
prod c_j^{beta_{2j+1} - 4}: the coefficient becomes prod c_j^{(g_{2j+1} + 1) - a_{2j+1}} = prod gamma_j^{floor((g_{2j+1}+1)/6)}.
So L and Q have entries (rational) * gamma^q with q in {0,1,2}^3: exact over Q[gamma], no roots of unity.
Fakes: gamma_j = c_j^6 = -u_j^6 (u_j in Q(sqrt-3), |u_j| = 1, not a root of unity); planes: gamma_j = -1.
"""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np
from fractions import Fraction
from math import factorial
from exact_second_order import MON, BETAS

BLOCK = {a for a in np.ndindex(*(6,)*6) if all(a[2*j] + a[2*j+1] == 6 and a[2*j] > 0 for j in range(3))}


def poch(a, u):
    r = Fraction(1)
    for t in range(u):
        r *= Fraction(a, 6) + t
    return r


def coef(g):
    """Per(g)/Per(a-1) (exact) and the gamma exponent q, or None if a is not in the block (no term)."""
    a = tuple((x + 1) % 6 for x in g)
    if a not in BLOCK:
        return None
    u = [(x - (y - 1)) // 6 for x, y in zip(g, a)]
    K = (sum(g) + 6) // 6
    r = Fraction(2, factorial(K - 1))
    for ai, ui in zip(a, u):
        r *= poch(ai, ui)
    q = tuple((g[2*j+1] + 1) // 6 for j in range(3))
    return r, q


def system():
    """L: dict (beta_idx, m_idx) -> {q: Fraction}; Q: dict (beta_idx, i, j) (i <= j) -> {q: Fraction} for v^T Q v
    written as sum_{i<=j} Q_ij v_i v_j."""
    L, Q = {}, {}
    MA = [np.array(m) for m in MON]
    for bi, b in enumerate(BETAS):
        k = 1 if sum(b) == 0 else 2
        b = np.array(b)
        for j, m in enumerate(MA):
            c = coef(tuple(b + m))
            if c:
                L.setdefault((bi, j), {}); L[(bi, j)][c[1]] = L[(bi, j)].get(c[1], 0) + k * c[0]
        C = (k + 1) * k            # (k+1)!/(k-1)!; for i == j divide by 2 (r! = 2)
        for i in range(len(MA)):
            gi = b + MA[i]
            for j in range(i, len(MA)):
                c = coef(tuple(gi + MA[j]))
                if c:
                    val = C * c[0] / (2 if i == j else 1)
                    Q.setdefault((bi, i, j), {}); Q[(bi, i, j)][c[1]] = Q[(bi, i, j)].get(c[1], 0) + val
    return L, Q
