"""Explicit cycles for the two remaining role types of pts_roles.py (closes 648/672 exactly).

Both use the plane of (x0, x4, x5): with A2 = x1^2 + x2^2 + x3^2 (so x1^6+x2^6+x3^6 = A2 B2 + 3V^2,
V = x1x2x3) and W = x0x4x5, G = x0^6 + x4^6 + s0 x4^3x5^3 + x5^6,

    F = A2 B2 + 3V^2 + s1 W V + G = A2 B2 + [(6V + s1 W)^2 - D] / 12,   D = s1^2 W^2 - 12 G.

So if a conic A1(x0, x4, x5) makes D a square C^2 modulo A1 (C cubic), then with
A3, B3 = 6V + s1 W -+ C the surface {A1 = A2 = A3 = 0} lies on X_s.

Role b (pair (x0, x4), single x5): A1 = x0^2 + al x4^2 + ga x5^2, C^2 = -12 (k0 x5^3 + k3 x4^3)^2 with
    s1^2 = 36 al ga,  k3^2 = 1 - al^3,  k0^2 = 1 - ga^3,  s0 = 2 k0 k3.
Fermat limit al = 1, ga = 0: A1 = x0^2 + x4^2, A3 ~ x5^3 + d V.

Role c (pair (x4, x5), single x0): A1 = e x0^2 + x4^2 + x5^2 + b x4x5, C = l (x0^2 - rho x4x5) x0 with
    s0 = b^3 - 3b,  s1^2 (e^3 - 1) = 9e((4 - b^2) e^3 - 4 + 4b^2),  l^2 = 12(e^3 - 1),  rho = -3be^2/(2(e^3-1)).
Fermat limit b = e = 0: A1 = x4^2 + x5^2, A3 ~ x0^3 + d V.

In both cases (parameters) -> (s0, s1) is dominant near the Fermat limit, so the surfaces exist on
the very general member. check_b / check_c verify the identity exactly at rational parameters,
with the square roots adjoined as symbols and reduced by their relations.
"""
from sympy import symbols, Rational, expand, div, Poly, prod

X = symbols('x0:6')
x0, x1, x2, x3, x4, x5 = X
V, W = x1*x2*x3, x0*x4*x5
A2 = x1**2 + x2**2 + x3**2
B2 = div(expand(x1**6 + x2**6 + x3**6 - 3*V**2), A2, x1)[0]


def _reduce(expr, roots):
    """roots: {symbol: value of its square}."""
    P = Poly(expand(expr), *roots.keys())
    out = 0
    for exps, cf in P.terms():
        t = cf
        for (r, sq), k in zip(roots.items(), exps):
            t *= sq**(k // 2) * r**(k % 2)
        out += t
    return expand(out)


def _verify(A1, C, s0, S1, roots, var):
    F = sum(v**6 for v in X) + s0*x4**3*x5**3 + S1*prod(X)
    A3, B3 = 6*V + S1*W - C, 6*V + S1*W + C
    R = _reduce(F - A2*B2 - A3*B3/12, roots)
    return expand(div(R, A1, var)[1]) == 0


def check_b(al=Rational(2, 7), ga=Rational(3, 5)):
    K0, K3, S1, J = symbols('K0 K3 S1 J')        # J^2 = -12
    roots = {K0: 1 - ga**3, K3: 1 - al**3, S1: 36*al*ga, J: -12}
    A1 = x0**2 + al*x4**2 + ga*x5**2
    return _verify(A1, J*(K0*x5**3 + K3*x4**3), 2*K0*K3, S1, roots, x0)


def check_c(b=Rational(1, 3), e=Rational(2, 7)):
    S1, L = symbols('S1 L')
    k3 = 12*(e**3 - 1)
    roots = {S1: 9*e*((4 - b**2)*e**3 - 4 + 4*b**2)/(e**3 - 1), L: k3}
    rho = -36*b*e**2/(2*k3)
    A1 = e*x0**2 + x4**2 + x5**2 + b*x4*x5
    return _verify(A1, L*(x0**2 - rho*x4*x5)*x0, b**3 - 3*b, S1, roots, x4)


if __name__ == '__main__':
    print('role b', check_b(), check_b(Rational(-5, 3), Rational(1, 9)))
    print('role c', check_c(), check_c(Rational(-5, 4), Rational(3, 11)))
