"""Rank of the classes reached by the pair-quotient (Lefschetz) argument on the sextic Dwork pencil,
using only automorphisms that exist on EVERY member: W (product-one torus mod scalars) and S6.

For a pairing sigma = ({i,j},{k,l}) let G_sigma = D3 x D3 (swap and (om, om^-1) on each pair).
Every G_sigma-invariant Hodge class of X_t is algebraic (paper, Section 7). At t = 0, in the residue
basis v_a = res(x^(a-1) Omega / F^3), a torus element acts by prod g_i^a_i and a transposition by
v_a -> -v_{s(a)} (Omega changes sign). The G_sigma-average of v_a is zero unless a_i = a_j mod 3 on
both pairs. The W-span of a vector contains its projections to W-blocks (a ~ a + k(1,...,1)).
We collect these projections for all pairings and all a in Pi and compute the rank mod a large prime
(a lower bound for the rank over Q; the upper bound is |Pi| = 1170). Since W and S6 act on the whole
family, the span is a flat sub-local system, so its rank at t = 0 is its rank on every member.
"""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'verification'))
from itertools import combinations
from persistent_census import characters, blocks, is_22

PR = 2**61 - 1
TWISTED = True

def blockkey(a):
    sh = [tuple((x + k) % 6 for x in a) for k in range(6)]
    return min(s for s in sh if 0 not in s)

def main():
    bl = blocks(characters())
    Pi = sorted(a for m in bl.values() if all(map(is_22, m)) for a in m)
    idx = {a: n for n, a in enumerate(Pi)}
    vecs = []
    for i, j in combinations(range(6), 2):
        rest = [k for k in range(6) if k not in (i, j)]
        for k, l in combinations(rest, 2):
            if (k, l) < (i, j): continue
            for a in Pi:
              if (a[i] - a[j]) % 3 or (a[k] - a[l]) % 3: continue
              for e1 in (0, 1):          # twisted swap (x_i,x_j) -> (lam x_j, lam^-1 x_i), lam = (-1)^e1
                for e2 in (0, 1):
                  if not TWISTED and (e1 or e2): continue
                  u = {}
                  for s1 in (0, 1):
                    for s2 in (0, 1):
                        b = list(a)
                        sg = 1
                        if s1: b[i], b[j] = b[j], b[i]; sg *= -((-1) ** (e1 * (a[i] - a[j])))
                        if s2: b[k], b[l] = b[l], b[k]; sg *= -((-1) ** (e2 * (a[k] - a[l])))
                        b = tuple(b)
                        u[b] = u.get(b, 0) + sg
                  byblock = {}
                  for b, c in u.items():
                    if c: byblock.setdefault(blockkey(b), {})[b] = c
                  for part in byblock.values():
                    vecs.append({idx[b]: c % PR for b, c in part.items()})
    # rank mod PR by sparse elimination
    pivots = {}
    for v in vecs:
        v = dict(v)
        while v:
            p = min(v)
            if p not in pivots:
                inv = pow(v[p], PR - 2, PR)
                pivots[p] = {q: c * inv % PR for q, c in v.items()}
                break
            row, c = pivots[p], v[p]
            for q, rc in row.items():
                v[q] = (v.get(q, 0) - c * rc) % PR
                if v[q] == 0: del v[q]
    print('persistent', len(Pi), 'vectors', len(vecs), 'rank', len(pivots))
    return len(pivots), len(Pi)

if __name__ == '__main__':
    main()
