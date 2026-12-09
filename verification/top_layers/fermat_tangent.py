"""Zariski tangent codimension at the Fermat sextic fourfold of the Hodge locus of a Hodge class lambda.

X0 = {sum x_i^6 = 0} in P^5. R = C[x]/(x_i^5) (Fermat Jacobian ring). A Hodge class lambda has a polynomial
P_lambda in R_12 (Villaflor Loyola; for a CI cycle {A1=A2=A3=0}, F0 = sum A_i B_i, P = det Jac(A, B) up to a constant).
    T_lambda = {G in S_6 : G * P_lambda = 0 in R_18},   r(lambda) = codim of T_lambda in S_6 = rank(G -> G P).
r(lambda) is the codimension of the Zariski tangent space; it bounds from below the codimension of every
component of the Hodge locus of lambda through X0 (in the space of sextics, or of sextics modulo GL(6): J_6 is in T).
All arithmetic is exact modulo p = 10009 (p = 1 mod 12, so mu_12 is in F_p). rank_p <= rank_0, so r_p is a LOWER bound
for r_0; equality is checked by a second prime where it matters.
"""
from itertools import combinations_with_replacement

P_DEFAULT = 10009


def monos(deg, n=6, cap=None):
    out = []
    for c in combinations_with_replacement(range(n), deg):
        e = [0]*n
        for i in c:
            e[i] += 1
        if cap is None or max(e) <= cap:
            out.append(tuple(e))
    return out


def root_of_unity(order, p):
    """Generator of mu_order in F_p."""
    assert (p - 1) % order == 0
    for g in range(2, p):
        z = pow(g, (p - 1)//order, p)
        if all(pow(z, order//q, p) != 1 for q in _primes(order)):
            return z
    raise ValueError


def _primes(n):
    out, k = [], 2
    while n > 1:
        if n % k == 0:
            out.append(k)
            while n % k == 0:
                n //= k
        k += 1
    return out


def mul(f, g, p, cap=4):
    """Product in R = C[x]/(x_i^{cap+1}) (cap=None: full polynomial ring)."""
    h = {}
    for e1, c1 in f.items():
        for e2, c2 in g.items():
            e = tuple(a + b for a, b in zip(e1, e2))
            if cap is not None and max(e) > cap:
                continue
            h[e] = (h.get(e, 0) + c1*c2) % p
    return {e: c for e, c in h.items() if c}


def add(f, g, p, s=1):
    h = dict(f)
    for e, c in g.items():
        h[e] = (h.get(e, 0) + s*c) % p
    return {e: c for e, c in h.items() if c}


def scale(f, s, p):
    return {e: c*s % p for e, c in f.items() if c*s % p}


def rank_mod(rows, p):
    basis = {}
    for r in rows:
        r = {k: v % p for k, v in r.items() if v % p}
        while r:
            c = min(r)
            if c in basis:
                b = basis[c]; f = r[c]
                for k, v in b.items():
                    nv = (r.get(k, 0) - f*v) % p
                    if nv:
                        r[k] = nv
                    else:
                        r.pop(k, None)
            else:
                inv = pow(r[c], p - 2, p)
                basis[c] = {k: v*inv % p for k, v in r.items()}
                break
    return len(basis)


M6 = monos(6)


def tangent_rows(P, p):
    return [mul({b: 1}, P, p) for b in M6]


def r_of(P, p=P_DEFAULT):
    return rank_mod(tangent_rows(P, p), p)


def binary_factor(i, j, eta, p, n=6):
    """P-factor of the pair (x_i, x_j) for the linear form x_i - eta x_j on x_i^6 + x_j^6 (eta^6 = -1 for a true plane;
    any eta for the 'fake' tensor factors): sum_{k=0}^4 x_i^{4-k} (eta x_j)^k  ( = (x_i^5 - (eta x_j)^5)/(x_i - eta x_j) )."""
    f = {}
    for k in range(5):
        e = [0]*n; e[i] = 4 - k; e[j] = k
        f[tuple(e)] = pow(eta, k, p)
    return f


def plane(pairs, etas, p=P_DEFAULT):
    """P_lambda of the linear cycle {x_i = eta x_j for (i, j) in pairs} (up to a constant)."""
    f = {(0,)*6: 1}
    for (i, j), eta in zip(pairs, etas):
        f = mul(f, binary_factor(i, j, eta, p), p)
    return f
