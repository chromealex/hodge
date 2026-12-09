"""Fermat surfaces built from two blocks on (x0,x1,x2) and (x3,x4,x5), used as candidates.

C block (u; v, w): u^6 + v^6 + w^6 = (u^2 - r v w)(u^4 + r u^2 v w + r^2 v^2 w^2) + (v^3 + w^3)^2, r^3 = 2.
P block: u^6 + v^6 = (u^2 + v^2) B, leftover w^6 = (w^3)^2.
With leftovers Y1^2 + Y2^2 = (Y1 + j Y2)(Y1 - j Y2), j^2 = -1.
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
