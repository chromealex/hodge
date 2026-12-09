"""Tangent codimension r(lambda) at the Fermat sextic fourfold for lambda = [P1] + s [P2], P1 fixed, P2 over all 3240
linear cycles of X0 (15 pairings x 6^3 roots), s in {1, -1, 2}. Exact mod p, with the true normalisation of
P_lambda (sign of the pairing permutation, factor 6 eta per pair). Prints the spectrum of r and the incidence type."""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from collections import Counter
from fermat_tangent import *

p = P_DEFAULT; z = root_of_unity(12, p); R = [pow(z, 2*k + 1, p) for k in range(6)]


def pairings(s=(0, 1, 2, 3, 4, 5)):
    if not s:
        yield []
        return
    a = s[0]
    for i in range(1, len(s)):
        rest = s[1:i] + s[i+1:]
        for q in pairings(rest):
            yield [(a, s[i])] + q


def planeP(pairs, etas):
    perm = [x for pr in pairs for x in pr]
    sgn = 1
    for i in range(6):
        for j in range(i + 1, 6):
            if perm[i] > perm[j]:
                sgn = -sgn
    c = sgn
    for e in etas:
        c = c * 6 * e % p
    return scale(plane(pairs, etas, p), c % p, p)


def plane_points(pairs, etas):
    """Linear equations of the plane, as a 3x6 matrix over F_p."""
    rows = []
    for (i, j), e in zip(pairs, etas):
        r = [0]*6; r[i] = 1; r[j] = (-e) % p; rows.append(r)
    return rows


def meet_dim(A, B):
    """projective dimension of the intersection of two planes given by equations."""
    M = [dict(enumerate(r)) for r in A + B]
    return 5 - rank_mod([{k: v for k, v in r.items() if v} for r in M], p)


if __name__ == '__main__':
    P1pairs = [(0, 1), (2, 3), (4, 5)]; P1e = [R[0]]*3
    P1 = planeP(P1pairs, P1e)
    spec = Counter()
    from itertools import product
    for pairs in pairings():
        for etas in product(R, repeat=3):
            if pairs == P1pairs and list(etas) == P1e:
                continue
            P2 = planeP(pairs, list(etas))
            md = meet_dim(plane_points(P1pairs, P1e), plane_points(pairs, list(etas)))
            for s in (1, p - 1, 2):
                spec[(md, {1: '+', p - 1: '-', 2: '+2'}[s], r_of(add(P1, scale(P2, s, p), p)))] += 1
    for k in sorted(spec):
        print('meet dim %2d  sign %-2s  r = %3d : %d' % (k[0], k[1], k[2], spec[k]))
