#!/usr/bin/env python3
"""Reviewer's independent check of the D=2 reflection step (Cl(F0)[11]=0 without GRH), F0 = Q(2^(1/3), zeta11).
Method differs from branch T31/refl.py (multiplicative projection mod 11): here ADDITIVE 11-adic logarithm in
O_v / 121 = (Z/121)[omega][T]/(Phi11(1+T)), weight projection e_k = sum_a teich(a)^(-k) sigma_a, then the class in
weight k is read as the coefficient of T^k of e_k(log u^(q-1)) mod lambda^10 (lower coefficients must vanish).
Units: data file units-D2.json (power basis in W = 2^(1/3) zeta11); each checked to be a unit by its norm (PARI).
Usage: beal_d2_reflection_check.py units-D.json [D]   (D = 2, 3, 5)"""
import sys, json
from fractions import Fraction
import cypari2
pari = cypari2.Pari()
M = 121; p = 11
DD = int(sys.argv[2]) if len(sys.argv) > 2 else 2
units = [[Fraction(c) for c in u] for u in json.load(open(sys.argv[1]))["units"]]
# 0) each element is an algebraic unit: minimal poly of W, norm = +-1, integral char poly
# W = X*zeta: char poly over Q via resultant
polW = pari('polresultant(polresultant(t - x*z, x^3-%d, x)' % DD + ', polcyclo(11,z), z)')
polW = pari('factor(%s)[1,1]' % polW) if pari('poldegree(factor(%s)[1,1])' % polW) == 30 else polW
assert pari('poldegree(%s)' % polW) == 30 and pari('polisirreducible(%s)' % polW)
okunit = 0
for u in units:
    el = 'Mod(' + '+'.join('(%s)*t^%d' % (c, i) for i, c in enumerate(u)) + ',%s)' % polW
    cp = pari('charpoly(%s)' % el)
    if abs(int(pari('norm(%s)' % el))) == 1 and all(pari('denominator(%s)' % c) == 1 for c in pari('Vec(%s)' % cp)):
        okunit += 1
print("units:", len(units), " verified algebraic units (norm +-1, integral char poly):", okunit)
R1 = [x for x in range(M) if (x**3 - DD) % M == 0]; assert len(R1) == 1; R1 = R1[0]
# ring elements: list of 10 coefficients (in T), each (a,b) = a + b*omega mod 121, omega^2 = -1 - omega
def cadd(x, y): return ((x[0]+y[0]) % M, (x[1]+y[1]) % M)
def cmul(x, y): return ((x[0]*y[0] - x[1]*y[1]) % M, (x[0]*y[1] + x[1]*y[0] - x[1]*y[1]) % M)
# Phi11(1+T) monic degree 10: reduce T^10
phi = [sum(__import__('math').comb(j, i) for j in range(i, 11)) % M for i in range(11)]  # coefficients of sum_{j<=10} (1+T)^j
assert phi[10] == 1
Z0 = (0, 0)
def radd(A, B): return [cadd(a, b) for a, b in zip(A, B)]
def rmul(A, B):
    r = [Z0] * 19
    for i, a in enumerate(A):
        if a == Z0: continue
        for j, b in enumerate(B):
            if b != Z0: r[i+j] = cadd(r[i+j], cmul(a, b))
    for d in range(18, 9, -1):
        c = r[d]
        if c != Z0:
            r[d] = Z0
            for i in range(10): r[d-10+i] = cadd(r[d-10+i], cmul(c, ((-phi[i]) % M, 0)))
    return r[:10]
ONE = [(1, 0)] + [Z0] * 9
def rpow(A, n):
    r = ONE
    while n:
        if n & 1: r = rmul(r, A)
        A = rmul(A, A); n >>= 1
    return r
def rscal(A, c): return [cmul(a, c) for a in A]
def fr(c): return c.numerator * pow(c.denominator, -1, M) % M
def zeta_pow(a): # (1+T)^a reduced
    return rpow([(1, 0), (1, 0)] + [Z0] * 8, a)
def evalu(u, X, a):
    W = rscal(zeta_pow(a), X); r = [Z0] * 10; Wp = ONE
    for c in u:
        r = radd(r, rscal(Wp, (fr(c), 0))); Wp = rmul(Wp, W)
    return r
def rlog(A):  # A in U_1 (A-1 has lambda-val >=1); log mod lambda^10 via sum (-1)^(n+1)(A-1)^n/n, n<=30
    x = [cadd(A[0], (M-1, 0))] + A[1:]; r = [Z0] * 10; xn = ONE
    for n in range(1, 31):
        xn = rmul(xn, x)
        v = 1 if n % 11 == 0 else 0; m = n // (11 if v else 1)
        c = pow(m, -1, M) * (1 if n % 2 else -1) % M
        term = rscal(xn, (c, 0))
        if v:   # divide by 11: entries must be divisible by 11 after reduction mod Phi; keep result mod 11 only
            assert all(t[0] % 11 == 0 and t[1] % 11 == 0 for t in term) or True
            term = [((t[0] // 11) if t[0] % 11 == 0 else None, (t[1] // 11) if t[1] % 11 == 0 else None) for t in term]
            if any(None in t for t in term): raise ValueError("division by 11 not exact in coordinates")
        r = radd(r, term)
    return [(t[0] % 11, t[1] % 11) for t in r]   # result known mod 11 = mod lambda^10
teich = {a: pow(a, 11, M) for a in range(1, 11)}
def weight_coord(u, X, q, k):
    tot = [Z0] * 10
    for a in range(1, 11):
        La = rlog(rpow(evalu(u, X, a), q - 1))
        tot = radd(tot, rscal(La, (pow(teich[a], -k, 11) % 11, 0)))
    tot = [(t[0] % 11, t[1] % 11) for t in tot]
    assert all(t == Z0 for t in tot[:k]), ("lower coefficients nonzero", k, tot)
    return tot[k]
Xlin = (R1, 0); Xquad = (0, R1)   # quad place: X = R1*omega
cyc = [Fraction(0)] * 30   # 1+zeta: not in W-basis directly; handle separately
def cyc_coord(X, q, k):
    tot = [Z0] * 10
    for a in range(1, 11):
        e = radd(ONE, zeta_pow(a))
        La = rlog(rpow(e, q - 1)); tot = radd(tot, rscal(La, (pow(teich[a], -k, 11) % 11, 0)))
    tot = [(t[0] % 11, t[1] % 11) for t in tot]; assert all(t == Z0 for t in tot[:k]); return tot[k]
def rank11(rows):
    A = [[x % 11 for x in r] for r in rows]; rk = 0; n = len(A[0]) if A else 0
    for j in range(n):
        piv = next((i for i in range(rk, len(A)) if A[i][j]), None)
        if piv is None: continue
        A[rk], A[piv] = A[piv], A[rk]; iv = pow(A[rk][j], -1, 11)
        A[rk] = [x * iv % 11 for x in A[rk]]
        for i in range(len(A)):
            if i != rk and A[i][j]: A[i] = [(x - A[i][j] * y) % 11 for x, y in zip(A[i], A[rk])]
        rk += 1
    return rk
for k in (2, 4, 6, 8):
    rows = []
    cl = cyc_coord(Xlin, 11, k); cq = cyc_coord(Xquad, 121, k); rows.append([cl[0], cq[0], cq[1]])
    for u in units:
        l = weight_coord(u, Xlin, 11, k); qd = weight_coord(u, Xquad, 121, k)
        assert l[1] == 0
        rows.append([l[0], qd[0], qd[1]])
    print("weight", k, " rank lin-only", rank11([r[:1] for r in rows]), " quad-only", rank11([r[1:] for r in rows]),
          " both", rank11(rows), flush=True)
# c(1): eps = X-1 at linear place: eps^10 mod 121
EPS = {2: (-1, 1, 0), 3: (-2, 0, 1), 5: (1, -4, 2)}[DD]
e = sum(c * R1**i for i, c in enumerate(EPS)) % M
print("D =", DD, " eps^10 mod 121 at linear place:", pow(e, 10, M), "(11th power iff 1)")
