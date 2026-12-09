"""Explicit-cycle check of the join criterion on the component Fermat + s x3^2 x4^2 x5^2 (ATLAS 1062 vs 1044).

For B = {0, 2}: X_s = {(x0^6 + x2^6) + G_s(x1, x3, x4, x5) = 0}, G_s = x1^6 + x3^6 + x4^6 + x5^6 + s x3^2x4^2x5^2.
The surface S_s = {G_s = 0} covers the cubic surface K_s = {y1^3 + y3^3 + y4^3 + y5^3 + s y3y4y5 = 0} (y = x^2), whose
27 lines deform with s. For a line {L1 = L2 = 0} of K_s and a root x0 = q x2 of x0^6 + x2^6,
    Z_s = {x0 - q x2 = 0, L1(x1^2, x3^2, x4^2, x5^2) = 0, L2(...) = 0}
is a complete intersection surface of degrees (1, 2, 2) on X_s for EVERY s (the cone with vertex [q:1] over the
curve pi^{-1}(line) of S_s).  At s = 0 take the lines {y1 + e y3 = 0, y4 + f y5 = 0}, e^3 = f^3 = 1 (and permutations).
This script computes the Fermat support of [Z_0] (Villaflor) on every branch, closes it under the torus and the
permutations preserving the monomial, and checks: support inside P, and the 18 characters missing in ATLAS are hit.
Run: python3 atlas/cone_check.py
"""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
from itertools import permutations
from sympy import symbols, div, expand
import cycle_engine as ce, block_types as bt
from multi_engine import X
from persistence import persistent_characters

x0, x1, x2, x3, x4, x5 = X
e, f = symbols('e f')
q = bt.q


def cone_family(pairs):
    """pairs = ((i, j), (k, l)): lines y_i + e y_j = 0, y_k + f y_l = 0 of the Fermat cubic surface in (x1, x3, x4, x5)."""
    (i, j), (k, l) = pairs
    def fam(tt=None):
        A1, B1 = bt.pair_factor(x0, x2, (0,))
        A2 = X[i]**2 + e*X[j]**2; B2 = X[i]**4 - e*X[i]**2*X[j]**2 + e**2*X[j]**4
        A3 = X[k]**2 + f*X[l]**2; B3 = X[k]**4 - f*X[k]**2*X[l]**2 + f**2*X[l]**4
        return [A1, B1, A2, B2, A3, B3], {q: bt.PHI12, e: e**3 - 1, f: f**3 - 1}
    return fam


if __name__ == '__main__':
    M = [(0, 0, 0, 2, 2, 2)]
    P = set(persistent_characters(6, 6, M))
    import join_quotient as jq
    missing = [r for r in jq.baseline_rows() if list(r[0]) == M][0]
    missing = missing[1] - missing[2]            # P minus (pair criterion + CI roles): the 18 ATLAS gap characters
    sym = [s for s in permutations(range(6)) if all(m[s[i]] == m[i] for m in M for i in range(6))]
    union = set()
    for pairs in (((1, 3), (4, 5)), ((1, 4), (3, 5)), ((1, 5), (3, 4))):
        fam = cone_family(pairs)
        G, rel = fam()
        F0 = sum(v**6 for v in X)
        r = expand(F0 - sum(G[2*t]*G[2*t + 1] for t in range(3)))
        from sympy import rem, Poly
        for v, rl in rel.items():
            r = rem(Poly(r, v), Poly(rl, v)).as_expr()
        assert expand(r) == 0
        ch, p = ce.fermat_characters(6, fam)
        clos = {tuple(a[s[i]] for i in range(6)) for a in ch for s in sym}
        print(pairs, 'p', p, 'support', len(ch), 'closure', len(clos), 'inside P', clos <= P,
              'hits missing', len(clos & missing))
        union |= clos
    print('missing', len(missing), 'covered by explicit cones', len(union & missing))
