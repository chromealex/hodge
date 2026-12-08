"""Family I-split: cycles on Fermat + s0 x4^3x5^3 + s1 x0...x5 with x4, x5 in different triples.

Triples (x0, x1, x4) and (x2, x3, x5); a, b, c = x0^2, x1^2, x4^2 and e, f, g = x2^2, x3^2, x5^2,
U = x0x1x4, V = x2x3x5. Weighting the squares of x4, x5 by mu, nu:

    a^3 + b^3 + c^3 = (a + b + mu c) B1 + 3 mu U^2 + (1 - mu^3) x4^6,
    e^3 + f^3 + g^3 = (e + f + nu g) B2 + 3 nu V^2 + (1 - nu^3) x5^6.

The remainder Phi = [3 mu U^2 + s1 UV + 3 nu V^2] + [(1-mu^3) x4^6 + s0 x4^3x5^3 + (1-nu^3) x5^6]
is a quadratic form in the cubics U, V, x4^3, x5^3 with two 2x2 blocks. It has rank 2, so it is
A3 * B3 with A3, B3 cubic, exactly when both blocks are rank one:

    s1^2 = 36 mu nu,    s0^2 = 4 (1 - mu^3)(1 - nu^3).

Two equations in two unknowns: (mu, nu) exists over the whole (s0, s1) plane (finite cover), so
{A1 = A2 = A3 = 0} is a complete-intersection surface on the very general member.
At s = 0 the branch mu -> 0, nu -> 1 gives A1 = x0^2 + x1^2, A2 = x2^2 + x3^2 + x5^2,
A3 = x4^3 + d V with d^2 = -3.
"""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from itertools import permutations
from sympy import symbols, expand, div, Poly, rem, nsolve, Rational, sqrt, I, prod
import cycle_engine as ce
import multi_families as mf
from multi_engine import X
from persistence import persistent_characters

x0, x1, x2, x3, x4, x5 = X
mu, nu, d = symbols('mu nu d')
a, b, c, e, f, g = x0**2, x1**2, x4**2, x2**2, x3**2, x5**2
U, V = x0*x1*x4, x2*x3*x5


def F(s0, s1):
    return sum(v**6 for v in X) + s0*x4**3*x5**3 + s1*prod(X)


def first_two(m, n):
    A1, A2 = a + b + m*c, e + f + n*g
    B1, r1 = div(expand(a**3 + b**3 + c**3 - 3*m*U**2 - (1 - m**3)*x4**6), A1, x0)
    B2, r2 = div(expand(e**3 + f**3 + g**3 - 3*n*V**2 - (1 - n**3)*x5**6), A2, x2)
    assert expand(r1) == 0 and expand(r2) == 0
    return A1, B1, A2, B2


def generic_residual(S0=Rational(3, 7), S1=Rational(-2, 5)):
    """Max coefficient of F - sum A_i B_i at a random (s0, s1), mu, nu solved to 50 digits."""
    m, n = nsolve([S1**2 - 36*mu*nu, S0**2 - 4*(1 - mu**3)*(1 - nu**3)], [mu, nu], [0.01, 1.0], prec=50)
    A1, B1, A2, B2 = [expand(z.subs({mu: m, nu: n})) for z in first_two(mu, nu)]
    L1, L2 = U + S1/(6*m)*V, x4**3 + S0/(2*(1 - m**3))*x5**3
    A3, B3 = sqrt(3*m)*L1 + I*sqrt(1 - m**3)*L2, sqrt(3*m)*L1 - I*sqrt(1 - m**3)*L2
    res = Poly(expand(F(S0, S1) - A1*B1 - A2*B2 - A3*B3), *X)
    return max([abs(complex(t)) for t in res.coeffs()] + [0.0])


def fermat_limit(tt=None):
    A1, B1, A2, B2 = first_two(0, 1)
    return [A1, B1, A2, B2, x4**3 + d*V, x4**3 - d*V], {d: d**2 + 3}


def fermat_identity():
    G, _ = fermat_limit()
    r = expand(F(0, 0) - sum(G[2*i]*G[2*i+1] for i in range(3)))
    return rem(Poly(r, d), Poly(d**2 + 3, d)).is_zero


def coverage():
    """(persistent, new characters, new inside persistent) after closing under the family symmetries.
    The branch nu = omega is the torus image of nu = 1 (x5 -> -omega^2 x5), and the branch
    mu^3 = 1, nu = 0 is the image under swapping the two triples, so one branch suffices."""
    P = set(persistent_characters(6, 6, mf.MONOS_2))
    perms2 = [p for p in permutations(range(6))
              if {tuple(m[p[i]] for i in range(6)) for m in mf.MONOS_2} == set(mf.MONOS_2)]
    ch, _ = ce.fermat_characters(6, fermat_limit)
    S = {tuple(x[q[i]] for i in range(6)) for x in ch for q in perms2}
    return len(P), S, P


if __name__ == '__main__':
    print('generic residual', generic_residual())
    print('Fermat identity', fermat_identity())
    nP, S, P = coverage()
    print('characters', len(S), 'persistent', len(S & P), 'outside', len(S - P))
