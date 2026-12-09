"""Which of the 221 catalog families lie in the top Hodge-locus components through Fermat.
A Fermat plane of pairing sigma = {(i1,j1),(i2,j2),(i3,j3)} has P_lambda supported on the 125 characters
B_sigma = {a : a_i + a_j = 6 for every pair (i,j) of sigma} (all coefficients nonzero). The Hodge locus of a plane class
is smooth at X0 (codim 19), so Phi_M lies in the plane locus Sigma_P iff the plane class persists on Phi_M iff B_sigma is
contained in the persistent set P(M) (Taylor criterion, PERSISTENCE.md). Then every Fermat plane of pairing sigma, and every
quadric (two planes of sigma in a line), cubic surface (three in a line), pair of planes, deforms over the very general member.
"""
import sys, os
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from itertools import product
from persistence import persistent_characters
from census_two_planes import pairings


def blocks():
    out = {}
    for s in pairings():
        out[tuple(s)] = {a for a in product(range(1, 6), repeat=6) if all(a[i] + a[j] == 6 for i, j in s)}
    return out


if __name__ == '__main__':
    import symmetric_families as sf
    B = blocks()
    rows = []
    for M in sf.monomial_families(2):
        P = set(persistent_characters(6, 6, list(M)))
        if not P:
            continue
        hit = [s for s, b in B.items() if b <= P]
        rows.append((M, len(P), hit))
    print('families with persistent classes:', len(rows))
    with_plane = [r for r in rows if r[2]]
    print('families lying in the plane locus (some Fermat pairing block persistent):', len(with_plane))
    from collections import Counter
    print('number of persistent pairings:', Counter(len(r[2]) for r in rows))
    for M, n, hit in sorted(with_plane, key=lambda r: -r[1]):
        print(n, len(hit), M)


def pencil_supports():
    """Supports of [P] + [P'] + ... for k planes of one pairing sigma that differ only in pair t (planes through a line:
    k = 2 quadric, k = 3 cubic surface). With the true normalisation the coefficient at a character of B_sigma is
    prod (6 eta) eta^k summed over the varying root, so the support depends only on the exponent k_t in pair t and on
    the set of ratios eta'/eta in mu_6. Returns {(sigma, t, ratio set): support}."""
    import cmath
    out = {}
    z6 = [cmath.exp(2j * cmath.pi * u / 6) for u in range(6)]
    from itertools import combinations
    for s in pairings():
        s = tuple(s)
        for t, (i, j) in enumerate(s):
            for k in (2, 3, 4):
                for rat in combinations(range(1, 6), k - 1):
                    rs = (0,) + rat
                    keep = set()
                    for kt in range(5):          # exponent of x_j in pair t is kt, char a_j = kt + 1
                        if abs(sum(z6[u] ** (kt + 1) for u in rs)) > 1e-9:
                            keep.add(kt)
                    sup = frozenset(a for a in product(range(1, 6), repeat=6)
                                    if all(a[x] + a[y] == 6 for x, y in s) and (a[j] - 1) in keep)
                    out[(s, t, rs)] = sup
    return out


def census_pencils():
    import symmetric_families as sf
    S = pencil_supports()
    res = []
    for M in sf.monomial_families(2):
        P = set(persistent_characters(6, 6, list(M)))
        if not P:
            continue
        hits = sorted({(len(k[2]), len(v)) for k, v in S.items() if v <= P})
        res.append((M, len(P), hits))
    return res
