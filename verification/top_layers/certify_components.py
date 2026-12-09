"""Certificates for TOP-LAYERS.md §2 / ORIGINAL-PROOFS.md TL-1 (exact, mod p = 10009).

For each configuration Z of Fermat planes: r_p = rank(G -> G P_lambda) with lambda = sum of the plane classes (true
normalisation), and v_p = dim of V = (generators of an ideal contained in I_Z)_6 + J_6, the image of the differential of
(g, F') -> g.F' (F' in that ideal). The image of this map lies in HL(lambda) and has dimension >= rank_0 >= v_p, while
dim HL(lambda) <= dim T_0 <= 462 - r_p. If v_p = 462 - r_p, HL(lambda) is smooth at X0 and equals the locus.
"""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from fermat_tangent import *
from census_two_planes import planeP

p = P_DEFAULT; z = root_of_unity(12, p); R = [pow(z, 2*k + 1, p) for k in range(6)]


def lin(i, j, eta):
    a = [0]*6; a[i] = 1; b = [0]*6; b[j] = 1
    return {tuple(a): 1, tuple(b): (-eta) % p}


def prodlin(i, j, etas):
    f = {(0,)*6: 1}
    for e in etas:
        f = mul(f, lin(i, j, e), p, cap=None)
    return f


def jac():
    rows = []
    for i in range(6):
        for j in range(6):
            e = [0]*6; e[i] += 5; e[j] += 1; rows.append({tuple(e): 1})
    return rows


def ideal6(gens):
    rows = []
    for g in gens:
        k = sum(next(iter(g)))
        for m in monos(6 - k):
            rows.append(mul({m: 1}, g, p, cap=None))
    return rows


PR = [(0, 1), (2, 3), (4, 5)]


def B3(etas):
    """Cofactors B of the CI (x0 - e0 x1, x2 - e0 x3, prod_{eta in etas} (x4 - eta x5)) of the Fermat sextic, e0 = R[0]:
    F0 = sum A_i B_i, B_i = (x_i^6 + x_j^6) / A_i. For a CI the tangent image is V = (A, B)_6 + J_6."""
    e0 = R[0]
    return [prodlin(0, 1, R[1:]), prodlin(2, 3, R[1:]), prodlin(4, 5, [e for e in R if e not in etas])]


def case(name, planes, gens):
    lam = {}
    for pairs, etas in planes:
        lam = add(lam, planeP(pairs, etas), p)
    r = r_of(lam, p); v = rank_mod(jac() + ideal6(gens), p)
    print('%-44s r_p = %3d   v_p = %3d   462 - r_p = %3d   %s' % (name, r, v, 462 - r, 'SMOOTH' if v == 462 - r else '-'))
    return r, v


if __name__ == '__main__':
    e0, e1, e2 = R[0], R[1], R[2]
    case('plane', [(PR, [e0]*3)], [lin(i, j, e0) for i, j in PR])
    case('quadric: 2 planes through a line', [(PR, [e0, e0, e0]), (PR, [e0, e0, e1])],
         [lin(0, 1, e0), lin(2, 3, e0), prodlin(4, 5, [e0, e1])] + B3([e0, e1]))
    case('quadric x^2 - eta^2 y^2 (eta, -eta)', [(PR, [e0, e0, R[0]]), (PR, [e0, e0, R[3]])],
         [lin(0, 1, e0), lin(2, 3, e0), prodlin(4, 5, [R[0], R[3]])] + B3([R[0], R[3]]))
    case('cubic surface: 3 planes through a line', [(PR, [e0, e0, e]) for e in (R[0], R[2], R[4])],
         [lin(0, 1, e0), lin(2, 3, e0), prodlin(4, 5, [R[0], R[2], R[4]])] + B3([R[0], R[2], R[4]]))
    case('quartic surface: 4 planes through a line', [(PR, [e0, e0, e]) for e in R[:4]],
         [lin(0, 1, e0), lin(2, 3, e0), prodlin(4, 5, R[:4])] + B3(R[:4]))
    L1 = [lin(i, j, e0) for i, j in PR]
    L2 = [lin(i, j, e1) for i, j in PR]
    case('two disjoint planes', [(PR, [e0]*3), (PR, [e1]*3)], [mul(x, y, p, cap=None) for x in L1 for y in L2])
    B = [lin(2, 3, e1), lin(4, 5, e1)]
    case('two planes through a point', [(PR, [e0]*3), (PR, [e0, e1, e1])],
         [L1[0]] + [mul(x, y, p, cap=None) for x in L1[1:] for y in B])
