"""Exact checks (sympy) for the surface S1 in Z = X/G at psi = 5/3.
Type T (degree-5 rational curves in Z°): support {0, 1, inf, tau}, P6 = t(t-1)(t-tau)^2,
P = [(t-tau)^4, 1, (t-1)(t-tau)^4, (t-1)^5, t(t-tau)^4, t^5].
1) kernel of the identity sum c_i P_i = c6 P6 is 2-dim; c-value = prod c_i / c6^6 is a cubic in a (pencil parameter);
2) the level set c = 10^-6 = (6 psi)^-6, psi = 5/3, splits over Q into curves of bidegree (1,2) + (2,5) in (a, tau);
   generic c: irreducible (3,7);
3) on the (1,2) component a = -tau^2/(10(tau-1)^2) the map (tau,t) -> y lies in Z_{5/3}: (sum y)^6 = 10^6 prod y."""
from sympy import *
t, tau, a = symbols('t tau a')
P = [(t-tau)**4, Integer(1), (t-1)*(t-tau)**4, (t-1)**5, t*(t-tau)**4, t**5]
P6 = t*(t-1)*(t-tau)**2
cols = [Poly(q, t).all_coeffs()[::-1] for q in P] + [Poly(-P6, t).all_coeffs()[::-1]]
M = Matrix(6, 7, lambda r, c: cols[c][r] if r < len(cols[c]) else 0)
ns = M.nullspace(); assert len(ns) == 2
v1, v2 = ns[0], ns[1]
v2 = v2 / v2[6]
c = [simplify(a*v1[i] + v2[i]) for i in range(6)]
cv = factor(prod(c))
print('c-value =', cv)
for val in [Rational(1, 10**6), Rational(7, 10**6), Rational(-1, 8**6), Rational(2, 10**6)]:
    num, den = fraction(together(cv - val))
    print(val, [(degree(f, a), degree(f, tau)) for f, _ in factor_list(num)[1]])
asub = -tau**2/(10*(tau-1)**2)
y = [factor(simplify(ci.subs(a, asub)*Pi)) for ci, Pi in zip(c, P)]
print('y =', y)
s = factor(sum(y)); print('sum y =', s)
assert simplify(s**6 - 10**6*prod(y)) == 0
print('OK: S1 lies in Z_{5/3}: (sum y)^6 = (6*5/3)^6 prod y')
