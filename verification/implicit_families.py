"""Cycle family I2s on Fermat + s0 x4^3x5^3 + s1 x0...x5 with x4, x5 in one triple,
defined implicitly and certified by the implicit function theorem.

Surface: A1 = x0^2+x1^2+x2^2 (squares), B1 = Q(x0^2,x1^2,x2^2),
         A2 = x3^2 + q0 (x4^2+x5^2) + q1 x4 x5,
         A3 = U - lam V - w x3 (x4^2+x5^2),  B3 = 3U + (s1 + 3 lam) V + 3 w x3 (x4^2+x5^2),
         B2 = (F - A1B1 - A3B3)/A2,  U = x0x1x2, V = x3x4x5.
Then F_s = A1B1 + A2B2 + A3B3 exactly iff the remainder of
T + (lam V + W)((s1 + 3 lam) V + 3W) modulo A2 vanishes, T = x3^6+x4^6+x5^6+s0 x4^3x5^3,
which gives four polynomial equations E(q0,q1,w,lam; s0,s1) = 0. At s = 0,
(q0,q1,w,lam) = (1,0,0,i) solves them (the Dwork family I at t=0) and the Jacobian
determinant there is 324 != 0, so a unique analytic (hence algebraic) branch exists
near s = 0, and the regular-sequence property is open, so the family is flat there.
"""
from sympy import symbols, Poly, expand, rem, Matrix, I, simplify

x3, y, z, s0, s1, lam, q0, q1, w = symbols('x3 y z s0 s1 lam q0 q1 w')


def equations():
    A2 = x3**2 + q0*(y**2 + z**2) + q1*y*z
    W = w*x3*(y**2 + z**2)
    V = x3*y*z
    T = x3**6 + y**6 + z**6 + s0*y**3*z**3
    S = expand(T + (lam*V + W)*((s1 + 3*lam)*V + 3*W))
    return list(set(Poly(expand(rem(Poly(S, x3), Poly(A2, x3)).as_expr()), x3, y, z).coeffs()))


def certificate():
    E = equations()
    pt = {q0: 1, q1: 0, w: 0, lam: I, s0: 0, s1: 0}
    vals = [simplify(e.subs(pt)) for e in E]
    det = simplify(Matrix(E).jacobian([q0, q1, w, lam]).subs(pt).det())
    return len(E), vals, det


if __name__ == '__main__':
    print(certificate())
