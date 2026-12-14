#!/usr/bin/env python3
"""Reviewer check (paper6 v2, Sec. census): the five new operators L*X annihilate
sum_n binom(2n,n)^2 u_{X,2n} z^n (300 terms, exact), their discriminants (sum_j lead(P_j) z^j) match Table seven,
z* = 1/(16c) is not a root, and the local exponents at -z* are 0,1,3,4 (apparent candidate) by the indicial equation."""
from fractions import Fraction as Fr
import sympy as sp
th, z = sp.symbols('theta z')
ops = {
 'A': [-th**4, 4*(324*th**4+456*th**3+321*th**2+93*th+10), -2**9*(584*th**4+584*th**3+4*th**2-71*th-13),
       2**16*(324*th**4+192*th**3+123*th**2+48*th+7), -2**24*(2*th+1)**4],
 'B': [-th**4, -36*(12*th**4-48*th**3-33*th**2-9*th-1), -3888*(312*th**2+156*th+25),
       -2**10*3**8*(12*th**4+72*th**3+57*th**2+18*th+2), -2**12*3**12*(2*th+1)**4],
 'C': [-th**4, 4*(256*th**4+728*th**3+506*th**2+142*th+15), 144*(2336*th**4+2336*th**3-1768*th**2-1176*th-189),
       41472*(512*th**4-432*th**3-404*th**2-108*th-9), -2**12*3**8*(2*th+1)**4],
 'D': [-th**4, 4*(500*th**4+976*th**3+677*th**2+189*th+19), -16*(3968*th**4+3968*th**3-1336*th**2-1164*th-177),
       1024*(500*th**4+24*th**3-37*th**2+6*th+3), -4096*(2*th+1)**4],
 'F': [-th**4, 4*(4*th**4+1736*th**3+1217*th**2+349*th+42), 4608*(584*th**4+584*th**3-2044*th**2-1095*th-189),
       5308416*(4*th**4-1728*th**3-1381*th**2-432*th-45), -2**24*3**8*(2*th+1)**4],
}
blocks = {'A': (7, 2, -8), 'B': (9, 3, 27), 'C': (10, 3, 9), 'D': (11, 3, -1), 'F': (17, 6, 72)}
disc_claim = {'A': (16*z-1)*(1024*z-1)*(128*z-1)**2, 'B': (186624*z**2-432*z+1)*(432*z+1)**2,
              'C': (16*z-1)*(1296*z-1)*(144*z+1)**2, 'D': (256*z**2-1968*z+1)*(16*z-1)**2,
              'F': (1024*z-1)*(1296*z-1)*(1152*z+1)**2}
N = 300
for X, P in ops.items():
    a, b, c = blocks[X]
    u = [Fr(1)]; um1 = Fr(0)
    for n in range(0, 2 * N):
        nxt = ((a*n*n + a*n + b) * u[-1] - c*n*n*um1) / ((n+1)**2)
        um1 = u[-1]; u.append(nxt)
    A = [sp.binomial(2*n, n)**2 * u[2*n] for n in range(N)]
    Pf = [sp.lambdify(th, p) for p in P]
    ok = all(sum(Pf[j](n - j) * A[n - j] for j in range(5) if n - j >= 0) == 0 for n in range(N))
    disc = sp.expand(sum(sp.Poly(P[j], th).coeff_monomial(th**4) * z**j for j in range(5)))
    dmatch = sp.simplify(disc / sp.expand(disc_claim[X]))
    zs = sp.Rational(1, 16 * c)
    # indicial equation at z0 = -z*: L = sum_k A_k(z) D^k with theta^n = sum_k S(n,k) z^k D^k;
    # A_4 has a double zero, so the indicial polynomial is sum_k [coeff of (z-z0)^(k-2) in A_k] * rho^(falling k)
    rho = sp.symbols('rho'); z0 = -zs
    A = [0] * 5
    for j, pj in enumerate(P):
        cp = sp.Poly(pj, th).all_coeffs()[::-1]
        for n, cn in enumerate(cp):
            for k in range(n + 1):
                A[k] += cn * sp.functions.combinatorial.numbers.stirling(n, k) * z**(j + k)
    ind = 0
    for k in range(5):
        Ak = sp.Poly(sp.expand(A[k].subs(z, z0 + sp.Symbol('w'))), sp.Symbol('w'))
        coeffs = Ak.all_coeffs()[::-1]
        ck = coeffs[k - 2] if 0 <= k - 2 < len(coeffs) else 0
        lower = [coeffs[i] for i in range(min(max(k - 2, 0), len(coeffs)))]
        assert all(x == 0 for x in lower), ("order condition fails", X, k)
        ind += ck * sp.ff(rho, k)
    ind = sp.factor(ind)
    print(X, " annihilates 300 terms:", ok, " disc/claimed =", dmatch, " disc(z*) != 0:", disc.subs(z, zs) != 0,
          " indicial at -z*:", ind)
