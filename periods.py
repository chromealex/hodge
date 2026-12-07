"""Exact type-C periods and nodal coordinate-pair hyperplane obstruction."""
from collections import Counter
from fractions import Fraction
from itertools import permutations, product
from math import factorial
import json
import sympy as sp

A = (1, 1, 3, 4, 4, 5)
C_TYPES = (A, (1, 2, 2, 3, 5, 5))
T, S = sp.symbols("t s")


def residue_character(n):
    return tuple((v+n) % 6 for v in A)


def residue_coefficient(n):
    """Coefficient of t^n relative to the residue at the shifted character."""
    if n < 0:
        raise ValueError("negative order")
    b = residue_character(n)
    if 0 in b:
        return Fraction(0)
    numerator = 1
    for v, w in zip(A, b):
        for factor in range(w, v+n, 6):
            numerator *= factor
    return Fraction(numerator, factorial(n))


def verify_recurrence_symbolically():
    """Cancel the six-step recurrence factors over Q[n]."""
    n = sp.Symbol("n")
    ratio = sp.cancel(sp.prod(n+v for v in A) /
                      sp.prod(n+j for j in range(1, 7)))
    return sp.cancel(ratio-(n+1)*(n+4)/((n+2)*(n+6))) == 0


def verify_radical_solutions():
    """Check the ODE on both logarithmic derivatives over Q(t,s)."""
    ds = -3*T**5/S
    logs = (sp.Rational(2, 3)*ds/(1+S)-ds/S,
            4/T-sp.Rational(2, 3)*ds/(1+S)-ds/S)
    for L in logs:
        derivative = sp.diff(L, T)+ds*sp.diff(L, S)
        residual = ((1-T**6)*T**2*(derivative+L**2)
                    -(3+6*T**6)*T*L-4*T**6)
        num, den = sp.fraction(sp.cancel(residual))
        relation = sp.Poly(S**2+T**6-1, S)
        if sp.Poly(den, S).rem(relation).is_zero:
            return False
        if not sp.Poly(num, S).rem(relation).is_zero:
            return False
    return True


def cover_discriminant():
    r = sp.Symbol("r")
    return sp.factor(sp.discriminant(r**3-3*T**2*r-2, r))


def node_character(a):
    """Character of the product-one diagonal group on four coordinates."""
    if len(a) != 4:
        raise ValueError("four entries required")
    return tuple((v-a[-1]) % 6 for v in a[:-1])


def node_defect(degree=7):
    """Evaluation of degree <= degree affine monomials at 216 torus nodes."""
    if degree < 0:
        raise ValueError("negative degree")
    group = set(product(range(6), repeat=3))
    observed = {node_character(a) for a in product(range(degree+1), repeat=4)
                if sum(a) <= degree}
    return group-observed


def node_hessian():
    xs = sp.symbols("y0:4")
    f = sum(v**6 for v in xs)+2-6*sp.prod(xs)
    return sp.hessian(f, xs).subs(dict.fromkeys(xs, 1))


def pair_fermat_support():
    """Class of the existing pair surface on x0=i*x1, exact at t=0."""
    x0,x1,x2,x3,x4,x5 = xs = sp.symbols("x0:6")
    i = sp.I
    a,b = x2*x3,x4*x5
    p,q = x2**3+x3**3,x4**3+x5**3
    forms = (x0-i*x1, sum(x0**(5-j)*(i*x1)**j for j in range(6)),
             p+i*q,p-i*q,a+b,-2*(a*a+b*b-a*b))
    jac = sp.Matrix([[sp.diff(f, x) for x in xs] for f in forms])
    polynomial = sp.Poly(jac[:2,:2].det()*jac[2:,2:].det(method="domain-ge"),
                         *xs, domain=sp.QQ_I)
    return {tuple(v+1 for v in m) for m,c in polynomial.terms()
            if max(m)<5 and c!=0}


def pair_orbit_node_characters(support):
    return {node_character(b) for a in support for b in permutations(a[2:])}


def type_c_node_characters():
    return {node_character(b[2:]) for a in C_TYPES for b in permutations(a)}


def certificate():
    if not verify_recurrence_symbolically() or not verify_radical_solutions():
        raise ValueError("period verification failed")
    missing = node_defect()
    pair = pair_fermat_support()
    orbit = pair_orbit_node_characters(pair)
    c = type_c_node_characters()
    if orbit != missing or orbit & c:
        raise ValueError("node character certificate failed")
    return {
        "type_c_allowed_orders_mod_6": [n for n in range(6) if 0 not in residue_character(n)],
        "period_coefficients_0_to_24": {str(n): str(residue_coefficient(n))
                                       for n in range(25) if residue_coefficient(n)},
        "radical_ode_verified": True,
        "cover_discriminant": str(cover_discriminant()),
        "nodal_hyperplane": {"nodes": 216, "evaluation_rank": 216-len(missing),
                            "defect": len(missing), "pair_orbit_characters": len(orbit),
                            "type_c_character_intersection": len(orbit & c),
                            "node_hessian_determinant": int(node_hessian().det())},
        "persistent_algebraic_rank_previously_constructed": 810,
        "new_type_c_algebraic_rank_on_deformed_fibers": 0,
    }


if __name__ == "__main__":
    print(json.dumps(certificate(), indent=2))
