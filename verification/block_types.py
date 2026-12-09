"""Fermat surfaces built from two blocks on (x0,x1,x2) and (x3,x4,x5), used as candidates.

C block (u; v, w): u^6 + v^6 + w^6 = (u^2 - r v w)(u^4 + r u^2 v w + r^2 v^2 w^2) + (v^3 + w^3)^2, r^3 = 2.
P block: u^6 + v^6 = (u^2 + v^2) B, leftover w^6 = (w^3)^2.
With leftovers Y1^2 + Y2^2 = (Y1 + j Y2)(Y1 - j Y2), j^2 = -1.

Generalised types (NEW-TYPES.md). q is a primitive 12th root of unity (q^4 - q^2 + 1 = 0), so the roots of
x^6 + y^6 are x = q^(2k+1) y, k = 0..5, and for S a subset of {0..5}, A_S = prod_{k in S} (x - q^(2k+1) y) divides it.
T block (u; v, w): with a, b, c = u^2, v^2, w^2, u^6 + v^6 + w^6 = (a + b + c)(a^2 + b^2 + c^2 - ab - bc - ca) + 3(uvw)^2,
leftover Y = s uvw with s^2 = 3.
  CP1, CP2, CP3: C block on (x0; x1, x2), pair factor A_S(x3, x4) with S = {0}, {0, 1}, {0, 2, 4}, single x5,
                 A3 = Y + j x5^3 (CP itself is S = {0, 3}).
  TP1:           T block on (x0, x1, x2), A_{0}(x3, x4) = x3 - q x4, single x5, A3 = s x0x1x2 + j x5^3
                 (PTS is the same with S = {0, 3}).
  QP:            chain on the pairs (x0, x1), (x2, x3): x^6 + y^6 = (x^3 + y^3)^2 - 2(xy)^3 and
                 (x0x1)^3 + (x2x3)^3 = (x0x1 + eta x2x3)(...), eta^3 = 1; pair factor A_S(x4, x5) with
                 S = {0, 1, 3, 4}; A3 = (x0^3 + x1^3) + j (x2^3 + x3^3). QP3: the same with S = {0, 2, 4}
                 (A2 = x4^3 - q^3 x5^3, a factor x4^3 + i x5^3 up to the torus).
  QZ:            the same chain, with the leftover squares paired with singles:
                 A2 = (x0^3 + x1^3) + j x4^3, A3 = (x2^3 + x3^3) + k x5^3, j^2 = k^2 = -1.
"""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from sympy import symbols, div
from multi_engine import X

x0, x1, x2, x3, x4, x5 = X
r, j = symbols('r j')


def _block(kind, u, v, w):
    if kind == 'C':
        return u**2 - r*v*w, u**4 + r*u**2*v*w + r**2*v**2*w**2, v**3 + w**3
    return u**2 + v**2, div(u**6 + v**6, u**2 + v**2, u)[0], w**3


def family(k1, k2):
    def f(tt=None):
        A1, B1, Y1 = _block(k1, x0, x1, x2)
        A2, B2, Y2 = _block(k2, x3, x4, x5)
        rel = {j: j**2 + 1}
        if 'C' in (k1, k2):
            rel[r] = r**3 - 2
        return [A1, B1, A2, B2, Y1 + j*Y2, Y1 - j*Y2], rel
    return f


TYPES = {'CC': family('C', 'C'), 'CP': family('C', 'P'), 'PP': family('P', 'P')}

q, s, eta = symbols('q s eta')
PHI12 = q**4 - q**2 + 1


def pair_factor(x, y, S):
    A, B = 1, 1
    for k in range(6):
        if k in S:
            A *= x - q**(2*k + 1)*y
        else:
            B *= x - q**(2*k + 1)*y
    return A, B


def triple_pair(kind, S):
    def f(tt=None):
        if kind == 'C':
            A1, B1, Y = _block('C', x0, x1, x2)
            rel = {r: r**3 - 2}
        else:
            a, b, c = x0**2, x1**2, x2**2
            A1, B1, Y = a + b + c, a*a + b*b + c*c - a*b - b*c - c*a, s*x0*x1*x2
            rel = {s: s**2 - 3}
        A2, B2 = pair_factor(x3, x4, S)
        rel.update({q: PHI12, j: j**2 + 1})
        return [A1, B1, A2, B2, Y + j*x5**3, Y - j*x5**3], rel
    return f


def chain_pair(S):
    def f(tt=None):
        a, b = x0*x1, x2*x3
        Y1, Y2 = x0**3 + x1**3, x2**3 + x3**3
        A2, B2 = pair_factor(x4, x5, S)
        return ([a + eta*b, -2*(a*a - eta*a*b + eta**2*b*b), A2, B2, Y1 + j*Y2, Y1 - j*Y2],
                {eta: eta**3 - 1, j: j**2 + 1, q: PHI12})
    return f


def chain_singles():
    def f(tt=None):
        a, b = x0*x1, x2*x3
        Y1, Y2 = x0**3 + x1**3, x2**3 + x3**3
        k = symbols('k')
        return ([a + eta*b, -2*(a*a - eta*a*b + eta**2*b*b), Y1 + j*x4**3, Y1 - j*x4**3, Y2 + k*x5**3, Y2 - k*x5**3],
                {eta: eta**3 - 1, j: j**2 + 1, k: k**2 + 1})
    return f


TYPES.update({'CP1': triple_pair('C', (0,)), 'CP2': triple_pair('C', (0, 1)), 'CP3': triple_pair('C', (0, 2, 4)),
              'TP1': triple_pair('T', (0,)), 'QP': chain_pair((0, 1, 3, 4)),
              'QP3': chain_pair((0, 2, 4)), 'QZ': chain_singles()})


def check_identities():
    from sympy import expand, Poly, rem
    F = sum(v**6 for v in X)
    for n, f in TYPES.items():
        G, rel = f()
        e = expand(F - sum(G[2*i]*G[2*i + 1] for i in range(3)))
        for v, rl in rel.items():
            e = rem(Poly(e, v), Poly(rl, v)).as_expr()
        assert expand(e) == 0, n
    return True
