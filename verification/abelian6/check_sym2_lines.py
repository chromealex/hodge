"""AB6-008: Sym^2(C_t)/mu5 is birational to a FIXED Fermat-quotient surface Q, for every t.
C_t: y^5 = f_t(x) = x(x-1)(x-t). On Sym^2 P^1 = P^2 with e1 = x1+x2, e2 = x1 x2 (e0 homogenizing):
  f_t(x1) f_t(x2) = l_0 l_1 l_t,  l_p = e2 - p e1 + p^2 e0  (tangent lines to the conic e1^2 = 4 e0 e2),
so the antidiagonal-mu5 x S2 quotient of C_t x C_t has function field C(e1,e2,w), w = y1 y2, w^5 = l_0 l_1 l_t,
i.e. the mu5-cover of P^2 branched along 4 lines l_0, l_1, l_t, e0 with weights (1,1,1,2).
Four tangent lines of a conic are in general position, and with
  U0 = (t-1) l_0, U1 = -t l_1, U2 = l_t, U3 = -t(t-1) e0   we get  U0+U1+U2+U3 = 0  identically,
  U0 U1 U2 U3^2 = -t^3 (t-1)^3 * l_0 l_1 l_t e0^2.
Hence w' = w * (-t^3(t-1)^3)^(1/5) / e0 gives  w'^5 = U0 U1 U2 U3^2 / e0^5: the fixed surface
  Q: w^5 = U0 U1 U2 U3^2 on the plane U0+U1+U2+U3 = 0  (quotient of the Fermat quintic surface).
The fifth root of (t(t-1))^3 is exactly the det-monodromy (t(t-1))^(-2j/5) of check_det_monodromy.py."""
import sympy as sp
x1, x2, t, e0 = sp.symbols('x1 x2 t e0')
e1, e2 = x1 + x2, x1 * x2
f = lambda x: x * (x - 1) * (x - t)
l = lambda p: e2 - p * e1 + p**2 * e0
assert sp.expand((f(x1) * f(x2)).subs({}) - (l(0) * l(1) * l(t)).subs(e0, 1)) == 0
U = [(t - 1) * l(0), -t * l(1), l(t), -t * (t - 1) * e0]
assert sp.expand(sum(U)) == 0
assert sp.expand(U[0] * U[1] * U[2] * U[3]**2 + t**3 * (t - 1)**3 * l(0) * l(1) * l(t) * e0**2) == 0
# general position: no 3 of the 4 lines concurrent for t not in {0,1}; (e0,e1,e2)-coefficients of e0, l_0, l_1, l_t
vecs = [[1, 0, 0], [0, 0, 1], [1, -1, 1], [t**2, -t, 1]]
for i in range(4):
    for j in range(i + 1, 4):
        for k in range(j + 1, 4):
            d = sp.factor(sp.Matrix([vecs[i], vecs[j], vecs[k]]).det())
            assert d != 0, (i, j, k)
            print('det', (i, j, k), d)
print('OK: Sym^2(C_t)/mu5 ~ fixed surface Q (after a 5th root of (t(t-1))^3)')
