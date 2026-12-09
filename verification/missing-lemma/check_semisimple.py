"""Check that local monodromy of L_U at w=1 is semisimple (no logs): Frobenius series s^e sum c_k s^k,
s = 1-w, for e = 1/4 (resonant with 9/4) and e = 3/4 (resonant with 7/4)."""
import sympy as sp
import spin_operator as so
s, e = sp.symbols('s'), so.e
T = so.T
def L_on_monomial(E):
    # L applied to s^E, returned as expansion sum_m q_m(E) s^(E+m), theta = -(1-s) d/ds
    R = [sp.Integer(1)]
    for k in range(4): R.append(sp.expand(-(1-s)*(E*R[-1]/s + sp.diff(R[-1], s))))
    tot = 0
    for j in range(5):
        poly = sp.Poly(sp.expand(so.Pw[j]), T)
        for (k,), coef in poly.terms(): tot += (1-s)**j*coef*R[k]
    return sp.Poly(sp.expand(tot*s**4), s)   # coefficients of s^(E+m-4)... shift
x = sp.symbols('x')
P = L_on_monomial(x)
coeffs = {m[0]: sp.factor(c) for m, c in zip(P.monoms(), P.coeffs())}
# L(s^x) = sum_m coeffs[m](x) s^(x+m-4); indicial = coeffs[4]
lo = min(coeffs)
print('powers present (shifted):', sorted(coeffs))
def frob(e0, K):
    c = {0: sp.Integer(1)}
    for k in range(1, K+1):
        # coefficient of s^(e0+k+lo-4): sum_m coeffs[m](e0+k-(m-lo)) c_{k-(m-lo)} = 0
        rhs = sum(coeffs[m].subs(x, e0+k-(m-lo))*c[k-(m-lo)] for m in coeffs if m != lo and k-(m-lo) >= 0)
        a = coeffs[lo].subs(x, e0+k)
        if a == 0:
            print('  e0=%s: resonance at k=%d, rhs=%s -> %s' % (e0, k, sp.simplify(rhs), 'no log' if sp.simplify(rhs) == 0 else 'LOG'))
            c[k] = sp.Integer(0)
        else:
            c[k] = -rhs/a
    return c
print('indicial:', coeffs[lo])
frob(sp.Rational(1, 4), 3); frob(sp.Rational(3, 4), 2)
