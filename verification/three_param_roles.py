"""Explicit cycles for the last 72 classes of Fermat + s1 U^2 + s2 V^2 + s3 UV (U = x0x1x2, V = x3x4x5).

With A2 = x3^2 + x4^2 + x5^2 (x3^6 + x4^6 + x5^6 = A2 B2 + 3V^2), lam = 3 + s2 and G = x0^6 + x1^6 + x2^6,

    F = A2 B2 + lam V^2 + s3 U V + G + s1 U^2 = A2 B2 + [(2 lam V + s3 U)^2 - D] / (4 lam),
    D = c2 U^2 - 4 lam G,  c2 = s3^2 - 4 lam s1.

On the conic A1 = x0^2 + x1^2 + ga x2^2 (x0^2 = -q, q = x1^2 + ga x2^2) one gets
D = -4 lam (x1^6 + x2^6 - q^3 + c q x1^2 x2^2) with c = c2 / (4 lam). This is -4 lam k^2 x2^6
(k^2 = 1 - ga^3) exactly when ga = c/3. So A3, B3 = 2 lam V + s3 U -+ J k x2^3 with J^2 = -4 lam,
and {A1 = A2 = A3 = 0} lies on X_s for every (s1, s2, s3). Fermat limit (ga = 0): pair (x0, x1),
single x2, square triple (x3, x4, x5), the I-split limit surface in that role.
"""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from itertools import permutations
from sympy import symbols, Rational, expand, div
import multi_families as mf
from persistence import persistent_characters
from explicit_roles import _reduce

X = symbols('x0:6')
x0, x1, x2, x3, x4, x5 = X
U, V = x0*x1*x2, x3*x4*x5


def check(S1=Rational(2, 7), S2=Rational(-3, 5), S3=Rational(5, 11)):
    lam = 3 + S2
    c = (S3**2 - 4*lam*S1)/(4*lam)
    ga = c/3
    K, J = symbols('K J')
    roots = {K: 1 - ga**3, J: -4*lam}
    A1 = x0**2 + x1**2 + ga*x2**2
    A2 = x3**2 + x4**2 + x5**2
    B2 = div(expand(x3**6 + x4**6 + x5**6 - 3*V**2), A2, x3)[0]
    C = J*K*x2**3
    A3, B3 = 2*lam*V + S3*U - C, 2*lam*V + S3*U + C
    F = sum(t**6 for t in X) + S1*U**2 + S2*V**2 + S3*U*V
    Rm = _reduce(F - A2*B2 - A3*B3/(4*lam), roots)
    return expand(div(Rm, A1, x0)[1]) == 0


def coverage():
    """(characters of the role after symmetries, how many persistent)."""
    from pts_roles import permuted, BASE
    P = set(persistent_characters(6, 6, mf.MONOS_3))
    perms = [p for p in permutations(range(6))
             if {tuple(m[p[i]] for i in range(6)) for m in mf.MONOS_3} == set(mf.MONOS_3)]
    ch = permuted(BASE, [0, 1, 3, 4, 2, 5])   # pair (0,1), triple (3,4,5), single 2
    S = {tuple(a[q[i]] for i in range(6)) for a in ch for q in perms}
    return S, P


if __name__ == '__main__':
    print('identity', check(), check(Rational(-1, 3), Rational(1, 2), Rational(7, 9)))
    S, P = coverage()
    print('characters', len(S), 'persistent', len(S & P))
