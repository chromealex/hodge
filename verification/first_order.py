"""First-order deformability of a complete-intersection surface S = {A1=A2=A3=0}
on X_0 = {F = A1B1 + A2B2 + A3B3} along a monomial direction x^m.

Deforming A_i -> A_i + eps h_i and B_i -> B_i + eps k_i gives F + eps x^m iff
x^m = sum (h_i B_i + A_i k_i), i.e. x^m lies in the degree-6 part of
(A1, A2, A3, B1, B2, B3). (Coordinate changes add dF/dx_j, which already lie in
this ideal.) Pure linear algebra in degree 6 (462 monomials).
"""
from itertools import product
from sympy import symbols, Poly, expand, Matrix, I

X = symbols('x0:6')


def _mons(d):
    return [m for m in product(range(d + 1), repeat=6) if sum(m) == d]


def _mono(e):
    r = 1
    for v, k in zip(X, e):
        r *= v**k
    return r


def deformable(ideal_gens, directions):
    """ideal_gens: list of (poly, degree). Returns {direction: True/False}."""
    M6 = _mons(6)
    idx = {m: i for i, m in enumerate(M6)}
    rows = []
    for g, dg in ideal_gens:
        for m in _mons(6 - dg):
            row = [0] * len(M6)
            for ex, co in Poly(expand(g * _mono(m)), *X).terms():
                row[idx[ex]] = co
            rows.append(row)
    A = Matrix(rows)
    r = A.rank()
    out = {}
    for t in directions:
        row = [0] * len(M6)
        row[idx[t]] = 1
        out[t] = A.col_join(Matrix([row])).rank() == r
    return out


def family_I_ideal(triple1=(0, 1, 2), triple2=(3, 4, 5), lam=I):
    a, b, c = [X[i]**2 for i in triple1]
    d, e, f = [X[i]**2 for i in triple2]
    U = X[triple1[0]] * X[triple1[1]] * X[triple1[2]]
    V = X[triple2[0]] * X[triple2[1]] * X[triple2[2]]
    Q = lambda p, q, r: p**2 + q**2 + r**2 - p*q - q*r - r*p
    # at t = 0: 3(U^2 + V^2) = 3 (U - lam V)(U + lam V) for lam^2 = -1
    return [(a + b + c, 2), (Q(a, b, c), 4), (d + e + f, 2), (Q(d, e, f), 4),
            (U - lam * V, 3), (3 * (U + lam * V), 3)]


if __name__ == '__main__':
    dirs = [(1,) * 6, (0, 0, 0, 0, 3, 3)]
    print('x4,x5 in one triple :', deformable(family_I_ideal((0, 1, 2), (3, 4, 5)), dirs))
    print('x4,x5 in two triples:', deformable(family_I_ideal((0, 1, 4), (2, 3, 5)), dirs))
