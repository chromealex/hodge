"""Independent rank check: span of the three surface families (I, II, C) at t = 0.

At the Fermat point the Jacobian ring is C[x]/(x_i^5); by Villaflor Loyola's
formula the primitive class of a complete intersection {A1=A2=A3=0} in
X = {sum A_i B_i = 0} is (up to one nonzero constant) det Jac(A1,B1,A2,B2,A3,B3).
We take every branch of each family's parameter, every coordinate permutation
and the full Fermat torus mu_6^6 (see fermat_support). A coefficient that is
nonzero modulo a prime ideal over p is nonzero in characteristic 0, so the
support found mod p is a lower bound; 1170 is an upper bound (persistent census).

Also re-derives, over Q(t), the type-C block coordinates at every t != 0.
Imports only verification/persistent_census.py from this repository.
"""
from itertools import permutations, product
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from persistent_census import characters, blocks, is_22
from sympy import symbols, Matrix, Poly, expand, rem, factor, resultant, isprime

X = symbols('x0:6')
lam, al, r, d, im, t, s = symbols('lam al r d im t s')


def Qf(a, b, c):
    return a**2 + b**2 + c**2 - a*b - b*c - c*a


def families(tt):
    x0, x1, x2, x3, x4, x5 = X
    out = {}
    a, b, c, e, f, g = [v**2 for v in X]
    U, V = x0*x1*x2, x3*x4*x5
    out['I'] = ([a+b+c, Qf(a, b, c), e+f+g, Qf(e, f, g), U-lam*V, 3*(U-(2*tt-lam)*V)],
                {lam: lam**2 - 2*tt*lam + 1})
    a2, b2, c2 = x2*x3, x4*x5, x1**2
    p, q, k = x2**3+x3**3, x4**3+x5**3, -tt*al
    B1 = sum(x0**(5-j)*(al*x1)**j for j in range(6)) - 6*tt*x1*a2*b2
    out['II'] = ([x0-al*x1, B1, p+im*q, p-im*q, a2+b2+k*c2, -2*Qf(a2, b2, k*c2)],
                 {al: al**6 - 2*tt**3*al**3 + 1, im: im**2 + 1})
    x, y, z, a, b, c = X
    Uc, Vc, P = x*y*z, a*b*c, y**3+z**3
    Qc = a**4+b**4+c**4-a**2*b**2-a**2*c**2-b**2*c**2
    out['C'] = ([x**2-r*y*z, x**4+r*x**2*y*z+(r**2-3*tt**2)*y**2*z**2, a**2+b**2+c**2, Qc,
                 P+d*(Vc-tt*Uc), P-d*(Vc-tt*Uc)],
                {r: r**3 - 3*tt**2*r - 2, d: d**2 + 3})
    return out


def reduce_rel(ex, rels):
    ex = expand(ex)
    for v, rel in rels.items():
        ex = rem(Poly(ex, v), Poly(rel, v)).as_expr()
    return expand(ex)


def check_identities(tt):
    F = sum(v**6 for v in X) - 6*tt*X[0]*X[1]*X[2]*X[3]*X[4]*X[5]
    for name, (G, rels) in families(tt).items():
        assert reduce_rel(F - sum(G[2*i]*G[2*i+1] for i in range(3)), rels) == 0, name


def jac_det(G):
    return Poly(expand(Matrix([[g.diff(v) for v in X] for g in G]).det(method='berkowitz')), *X)


def roots_mod(poly, v, p):
    return [z for z in range(p) if Poly(poly, v).eval(z) % p == 0]


def choose_prime():
    for p in range(13, 10**5, 12):
        if isprime(p) and pow(2, (p-1)//3, p) == 1:
            return p


def fermat_support():
    """Characters reached by the full Fermat symmetry orbit of the three families.

    g in mu_6^6 with product delta maps the family member over delta*t into X_t,
    so g.S is again a flat persistent family; at t = 0 these g act on e_a by the
    character a, and distinct Fermat characters are distinct torus characters.
    Hence the C-span of the orbit of a class v contains every e_a with v_a != 0,
    and the constructed rank equals the number of characters in the support."""
    p = choose_prime()
    supp = {}
    for name, (G, rels) in families(0).items():
        D = jac_det(G)
        terms = [(e, c) for e, c in D.terms() if max(e) <= 4]
        params = list(rels)
        for v in params:
            assert len(roots_mod(rels[v], v, p)) == Poly(rels[v], v).degree()
        S = set()
        for br in product(*[roots_mod(rels[v], v, p) for v in params]):
            sub = dict(zip(params, br))
            for e, c in terms:
                if int(Poly(c, *params).eval(sub)) % p:  # nonzero mod p => nonzero
                    a = tuple(x + 1 for x in e)
                    S.update(tuple(a[g[i]] for i in range(6)) for g in permutations(range(6)))
        supp[name] = S
    bl = blocks(characters())
    pure = {a for m in bl.values() if all(map(is_22, m)) for a in m}
    union = set().union(*supp.values())
    return p, {k: len(v) for k, v in supp.items()}, len(union), len(union & pure), len(union - pure)


def type_c_generic():
    """Type-C block of e0=(3,3,0,4,2,0) over Q(t): only relation b^5 = t*x*y*z*a*c,
    i.e. x^(0,0,3,1,5,3) = t*x^(1,1,4,2,0,4); quotient basis u=x^e0, w=x^(1,1,4,2,0,4)."""
    G, rels = families(t)['C']
    D = jac_det(G)
    co = lambda e: D.coeff_monomial(e)
    vu = reduce_rel(co((3, 3, 0, 4, 2, 0)), rels)
    vw = reduce_rel(co((1, 1, 4, 2, 0, 4)) + t*co((0, 0, 3, 1, 5, 3)), rels)
    det2 = factor(expand(vu*vw.subs(r, s) - vw*vu.subs(r, s)))
    # rs + 2t^2 = 0 for two distinct roots r, s forces t^6 = 1:
    other = s**2 + r*s + r**2 - 3*t**2            # (cubic(s)-cubic(r))/(s-r)
    res = factor(resultant(resultant(other, r*s + 2*t**2, s), r**3 - 3*t**2*r - 2, r))
    return factor(vu), factor(vw), det2, res


if __name__ == '__main__':
    check_identities(0); check_identities(t)
    print('identities F = sum A_i B_i: ok (t=0 and symbolic t)')
    p, per, total, inpure, outside = fermat_support()
    print(f'p={p} characters per family {per}; union {total}; persistent {inpure}; other {outside}')
    print('type C over Q(t):', *type_c_generic(), sep='\n  ')
