"""AB6-007 key identity: with t = x1 + (x2-x1)s,
x1(x1-1)(x1-t) * x2(x2-1)(x2-t) = [x1 x2 (x1-1)(x2-1)(x2-x1)^2] * [s(s-1)].
Hence the total space of the family Y_t: w^5 = f_t(x1) f_t(x2)  (f_t = x(x-1)(x-t); Y_t = (C_t x C_t)/mu_5 antidiagonal)
is birational to (G0 x Sigma)/mu_5 with G0: a^5 = s(s-1) (fixed genus-2 curve) and
Sigma: b^5 = x1 x2 (x1-1)(x2-1)(x2-x1)^2 (fixed surface), w = a b."""
import sympy as sp
x1, x2, s = sp.symbols('x1 x2 s')
t = x1 + (x2 - x1) * s
f = lambda x: x * (x - 1) * (x - t)
assert sp.expand(f(x1) * f(x2) - x1 * x2 * (x1 - 1) * (x2 - 1) * (x2 - x1) ** 2 * s * (s - 1)) == 0
print('identity OK')
