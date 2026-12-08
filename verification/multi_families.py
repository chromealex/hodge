"""Explicit cycle families on multi-parameter sextic families (used by multi_engine.py).

MONOS_2 = Fermat + s0 x4^3 x5^3 + s1 x0...x5: families II2, II2b (extensions of the
Dwork family II) and C2 (extension of family C).
MONOS_3 = Fermat + s1 U^2 + s2 V^2 + s3 UV, U = x0x1x2, V = x3x4x5: families I3 and C3.
"""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from multi_engine import X
from sympy import symbols

al, w, w2, u, im, r, dd, lam, A = symbols('al w w2 u im r dd lam A')


def Qf(a, b, c):
    return a**2 + b**2 + c**2 - a*b - b*c - c*a


def _cubic_factor(Xx, Yy, Zz):
    # X^3+Y^3+Z^3-3XYZ = (X+Y+Z) Q(X,Y,Z)
    return Xx + Yy + Zz, Qf(Xx, Yy, Zz)


MONOS_2 = [(0, 0, 0, 0, 3, 3), (1, 1, 1, 1, 1, 1)]


def famII2(s):
    """A1 = x0 - al x1; remainder -2a^3 + (s0-2) b^3 + (1+al^6) c^3 + s1 al abc made a
    triangle cubic by 54 (s0-2)(al^6+1) = s1^3 al^3."""
    s0, s1 = s
    x0, x1, x2, x3, x4, x5 = X
    a, b, c = x2*x3, x4*x5, x1**2
    p, q = x2**3 + x3**3, x4**3 + x5**3
    B1 = sum(x0**(5-j)*(al*x1)**j for j in range(6)) + s1*x1*a*b
    v = s1*al*w**2*u**2/(6*(s0 - 2))
    A3, B3 = _cubic_factor(w*a, u*b, v*c)
    return [x0 - al*x1, B1, p + im*q, p - im*q, A3, B3], \
        {al: 54*(s0 - 2)*(al**6 + 1) - s1**3*al**3, w: w**3 + 2, u: u**3 - (s0 - 2), im: im**2 + 1}


def famII2b(s):
    """A1 = x4 - al x5 absorbs x4^3 x5^3 into the x5^6 coefficient 1 + s0 al^3 + al^6."""
    s0, s1 = s
    x0, x1, x2, x3, x4, x5 = X
    a, b, c = x0*x1, x2*x3, x5**2
    p, q = x0**3 + x1**3, x2**3 + x3**3
    B1 = sum(x4**(5-j)*(al*x5)**j for j in range(6)) \
        + s0*x5**3*(x4**2 + x4*al*x5 + (al*x5)**2) + s1*x5*a*b
    v = -s1*al*w**2*w2**2/12
    A3, B3 = _cubic_factor(w*a, w2*b, v*c)
    return [x4 - al*x5, B1, p + im*q, p - im*q, A3, B3], \
        {al: 108*(1 + s0*al**3 + al**6) + s1**3*al**3, w: w**3 + 2, w2: w2**3 + 2, im: im**2 + 1}


def famC2(s):
    """Family C with (y z)^3 = x4^3 x5^3: the cover cubic becomes r^3 - 3t^2 r - 2 + s0."""
    s0, s1 = s
    t = -s1/6
    a, b, c, x, y, z = X
    U, V, P = x*y*z, a*b*c, y**3 + z**3
    Q = a**4 + b**4 + c**4 - a**2*b**2 - a**2*c**2 - b**2*c**2
    return [x**2 - r*y*z, x**4 + r*x**2*y*z + (r**2 - 3*t**2)*y**2*z**2, a**2 + b**2 + c**2, Q,
            P + dd*(V - t*U), P - dd*(V - t*U)], {r: r**3 - 3*t**2*r - 2 + s0, dd: dd**2 + 3}


MONOS_3 = [(2, 2, 2, 0, 0, 0), (0, 0, 0, 2, 2, 2), (1, 1, 1, 1, 1, 1)]


def famI3(s):
    s1, s2, t = s
    a, b, c, d, e, f = [v**2 for v in X]
    U, V = X[0]*X[1]*X[2], X[3]*X[4]*X[5]
    return [a + b + c, Qf(a, b, c), d + e + f, Qf(d, e, f), U - lam*V, (3 + s1)*U + (t + (3 + s1)*lam)*V], \
        {lam: (3 + s1)*lam**2 + t*lam + (3 + s2)}


def famC3(s):
    """A3 = P + A V + beta U with A^2 = -3 - s2, beta = -s3 A/(2(-3-s2)),
    kappa = -s1 + s3^2/(4(3+s2)), r^3 - kappa r - 2 = 0."""
    s1, s2, s3 = s
    x, y, z, a, b, c = X
    U, V, P = x*y*z, a*b*c, y**3 + z**3
    Q = a**4 + b**4 + c**4 - a**2*b**2 - a**2*c**2 - b**2*c**2
    beta = -s3*A/(2*(-3 - s2))
    kap = -s1 + s3**2/(4*(3 + s2))
    L = A*V + beta*U
    return [x**2 - r*y*z, x**4 + r*x**2*y*z + (r**2 - kap)*y**2*z**2, a**2 + b**2 + c**2, Q, P + L, P - L], \
        {A: A**2 + 3 + s2, r: r**3 - kap*r - 2}


FAMILIES_2 = {'II2': famII2, 'II2b': famII2b, 'C2': famC2}
FAMILIES_3 = {'I3': famI3, 'C3': famC3}
