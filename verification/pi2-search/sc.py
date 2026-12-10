"""Supercongruence scanner for Ramanujan-type 1/pi^2 series.

For a sequence b_n (integers) and rational z0, a Guillera-type identity
    sum_n b_n (a + b n + c n^2) z0^n = r/pi^2      (r possibly times sqrt(D))
is accompanied (Zudilin/Guillera/Sun) by supercongruences
    sum_{n<p} b_n (a + b n + c n^2) z0^n == a (D/p) p^2   (mod p^3),
so in particular the truncated sums satisfy a S0 + b S1 + c S2 == 0 (mod p^2)
with one FIXED integer vector (a,b,c) for all good p.  We intersect these
congruence lattices over many primes and look for an abnormally short vector.
"""
from fractions import Fraction
from math import gcd, log10
from fpylll import IntegerMatrix, LLL

def primes_between(lo, hi):
    out = []
    for q in range(max(lo, 3), hi):
        if all(q % r for r in range(2, int(q**0.5) + 1)):
            out.append(q)
    return out

def trunc_sums(b, z0, p, deg=2):
    """S_k = sum_{n<p} n^k b_n z0^n mod p^2, k=0..deg. None if z0 not p-integral unit."""
    M = p * p
    num, den = z0.numerator, z0.denominator
    if num % p == 0 or den % p == 0:
        return None
    z = num * pow(den, -1, M) % M
    S = [0] * (deg + 1)
    zn = 1
    for n in range(p):
        t = b[n] % M * zn % M
        nk = 1
        for k in range(deg + 1):
            S[k] = (S[k] + t * nk) % M
            nk = nk * n % M
        zn = zn * z % M
    return S

def lattice_test(b, z0, primes, deg=2, mod_exp=2):
    """Return (shortest_vector, score, N_digits). score = log|v| / log(N^(1/(deg+1)))."""
    rows = []
    mods = []
    for p in primes:
        S = trunc_sums(b, z0, p, deg)
        if S is None:
            continue
        if all(s % p == 0 for s in S):
            continue
        rows.append(S)
        mods.append(p * p)
    k = len(mods)
    if k < 4:
        return None
    d = deg + 1
    K = 1
    A = IntegerMatrix(d + k, d + k)
    for i in range(d):
        A[i, i] = 1
        for j in range(k):
            A[i, d + j] = rows[j][i] * 10**0
    for j in range(k):
        A[d + j, d + j] = mods[j]
    # weight congruence columns heavily
    W = 10**60
    for i in range(d + k):
        for j in range(k):
            A[i, d + j] *= W
    LLL.reduction(A)
    best = None
    for i in range(d + k):
        if all(A[i, d + j] == 0 for j in range(k)):
            v = [A[i, t] for t in range(d)]
            if any(v):
                nv = max(abs(x) for x in v)
                if best is None or nv < best[1]:
                    best = (v, nv)
    if best is None:
        return None
    v, nv = best
    Nd = sum(log10(m) for m in mods)
    score = log10(max(nv, 1)) / (Nd / d)
    g = 0
    for x in v:
        g = gcd(g, x)
    v = [x // g for x in v]
    if v[0] < 0 or (v[0] == 0 and v[-1] < 0):
        v = [-x for x in v]
    return v, score, Nd
