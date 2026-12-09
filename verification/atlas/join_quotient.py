"""Direction A: two quotient/join criteria that close most of the small gaps of ATLAS.md.

(J) Join criterion.  Split the variables {0..5} = B u B^c (2 <= |B| <= 4) so that every deformation monomial
    is supported in B or in B^c.  Then X_s = {G(x_B) + H(x_Bc) = 0} for every s, and the automorphism
    g_B = (zeta_6 on x_B, 1 on x_Bc) acts on X_s.  Its invariant part of H^4_prim(X_s) is the 'Y (x) Y' summand
    of the Shioda-Katsura inductive structure, H_prim(Y_G) (x) H_prim(Y_H)(-1), Y_G = {G = 0}, Y_H = {H = 0}:
      |B| = 2 or 4: H^0(6 points) (x) H^2(surface)   -> Hodge classes = NS(surface) (x) Q^5, algebraic (Lefschetz 1,1);
      |B| = 3:      H^1(curve) (x) H^1(curve)        -> Hodge classes are divisors on C1 x C2, algebraic (Lefschetz 1,1).
    The correspondence is the join: lines joining Y_G and Y_H lie in X_s (cones over curves of Y_G with vertex a
    point of Y_H; ruled surfaces over divisors of C1 x C2).  A character a lies in that summand iff
    sum_{i in B} a_i = 0 mod 6 (this is constant on cosets a + <monomials>, since every monomial has B-degree 0 or 6).
(Q) Cubic quotient.  If every deformation monomial has all exponents even, X_s -> Y_s = {sum y_i^3 + sum s_m y^(m/2) = 0},
    y_i = x_i^2, is the quotient by mu_2^6/diag; Y_s is a cubic fourfold (smooth for general s since Fermat is), and
    H^4(X_s)^{mu_2^6} = pi^* H^4(Y_s).  The Hodge conjecture holds for every smooth cubic fourfold (Zucker 1977;
    integral version Voisin 2007), so every Hodge class with all-even characters is algebraic.

Run: python3 atlas/join_quotient.py   (prints old/new coverage over the 221 catalog families and the ATLAS components)
"""
import os, sys, pickle
from itertools import combinations
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
CACHE = os.environ.get('GAPS_CACHE', '/private/tmp/claude-501/s/992948289034/scratchpad/w')


def splits(M):
    out = []
    for k in (2, 3, 4):
        for B in combinations(range(6), k):
            if all(sum(m[i] for i in B) in (0, 6) for m in M):
                out.append(B)
    return out


def join_covered(M, P):
    S = splits(M)
    return {a for a in P if any(sum(a[i] for i in B) % 6 == 0 for B in S)}


def cubic_covered(M, P):
    if all(x % 2 == 0 for m in M for x in m):
        return {a for a in P if all(x % 2 == 0 for x in a)}
    return set()


def baseline_rows():
    fn = os.path.join(CACHE, 'baseline.pkl')
    if os.path.exists(fn):
        return pickle.load(open(fn, 'rb'))
    import symmetric_families as sf, pair_quotient as pq, join_blocks as jb
    from gaps import role_sets
    rs = role_sets(); rows = []
    for M, _ in sf.monomial_families(2).items():
        P, cov = pq.covered(list(M))
        if not P:
            continue
        P = set(P); u = set(cov) & P
        for sets in rs.values():
            for R in sets:
                if R <= P:
                    u |= R
        if jb.binary_blocks(M):
            u = set(P)
        rows.append((M, P, u))
    pickle.dump(rows, open(fn, 'wb'))
    return rows


if __name__ == '__main__':
    rows = baseline_rows()
    sat = pickle.load(open(os.path.join(CACHE, 'sat.pkl'), 'rb')) if os.path.exists(os.path.join(CACHE, 'sat.pkl')) else None
    atlas = {r[0] for r in sat if r[5] and r[3] == r[4]} if sat else set()
    tot = [0, 0, 0, 0, 0]; full = [0, 0, 0, 0]; afull = [0, 0, 0]
    res = []
    for M, P, u in rows:
        J = join_covered(M, P); Q = cubic_covered(M, P)
        new = u | J | Q
        tot[0] += len(P); tot[1] += len(u); tot[2] += len(u | J); tot[3] += len(u | Q); tot[4] += len(new)
        full[0] += len(u) == len(P); full[1] += len(new) == len(P)
        if M in atlas:
            afull[0] += 1; afull[1] += len(u) == len(P); afull[2] += len(new) == len(P)
        res.append((M, len(P), len(u), len(new), len(J - u), len(Q - u - J)))
    print('persistent', tot[0], 'baseline covered', tot[1], '+join', tot[2], '+cubic', tot[3], 'both', tot[4])
    print('families full: baseline', full[0], 'new', full[1], 'of', len(rows))
    print('ATLAS components', afull[0], 'full: baseline', afull[1], 'new', afull[2])
    pickle.dump(res, open(os.path.join(CACHE, 'jq_rows.pkl'), 'wb'))
    print('\nATLAS components (persistent, baseline, new, +join only, +cubic only):')
    for r in sorted(res, key=lambda r: (r[2] == r[1], -(r[1] - r[3]), -r[1])):
        if r[0] in atlas:
            print(f'{r[1]:5d} {r[2]:5d} {r[3]:5d} {"FULL" if r[3]==r[1] else "    "} J+{r[4]:<4d} Q+{r[5]:<4d}', r[0][:4], '...' if len(r[0]) > 4 else '', len(r[0]))
