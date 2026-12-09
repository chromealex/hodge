"""Families that are sums of binary blocks: every Hodge class of the very general member is algebraic.

If the deformation monomials of a family only involve disjoint pairs of variables (blocks of size <= 2),
X_s = {sum_B f_B(x_B) = 0} with f_B a binary sextic (or x^6) whose coefficients vary independently.
See JOIN-BLOCKS.md for the argument:
  - Shioda-Katsura inductive structure, by algebraic correspondences;
  - fixed parts of the curve families z^6 = f_B are constant abelian subvarieties, isogenous to E^k with E = C/Z[zeta_3],
    since J(Fermat sextic curve) ~ E^10;
  - Hodge conjecture for E^N (Tate, Murasaki).
census() lists the catalog families of this kind and the classes this adds to hl_smooth.census().
"""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))


def blocks(M):
    par = list(range(6))
    def f(i):
        while par[i] != i:
            i = par[i]
        return i
    for m in M:
        s = [i for i in range(6) if m[i]]
        for i in s[1:]:
            par[f(i)] = f(s[0])
    out = {}
    for i in range(6):
        out.setdefault(f(i), []).append(i)
    return sorted(out.values())


def binary_blocks(M):
    return all(len(b) <= 2 for b in blocks(M))


def census():
    import symmetric_families as sf, pair_quotient as pq, hl_smooth as hs
    rs = hs.role_sets(); rows = []
    for M, _ in sf.monomial_families(2).items():
        P, cov = pq.covered(list(M))
        if not P:
            continue
        cand = set()
        for sets in rs.values():
            for R in sets:
                if R <= P:
                    cand |= R
        u = (cov | cand) & P
        if binary_blocks(M):
            u = set(P)
        rows.append((M, len(P), len(u), binary_blocks(M)))
    return rows


if __name__ == '__main__':
    rows = census()
    jb = [r for r in rows if r[3]]
    print('binary-block families', len(jb), 'persistent in them', sum(r[1] for r in jb))
    for r in jb:
        print(r[0], r[1])
    print('total covered', sum(r[2] for r in rows), 'of', sum(r[1] for r in rows),
          'families fully covered', sum(r[1] == r[2] for r in rows), 'of', len(rows))
