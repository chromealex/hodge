"""Census contribution of the generalised block types CP1, CP2, CP3, TP1, QP (block_types.py, NEW-TYPES.md).

For every new type: identity check, hl_smooth.test on every branch (dim V = dim T) and ci_check (Singular).
Then, over the 221 catalog families: classes and families gained over the previous baseline (pair criterion,
old roles, binary-block argument of join_blocks.py), and for the families that still have no role at all,
the closest role (fewest Fermat characters outside P). Run: python3 new_types.py
"""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from itertools import permutations
import block_types as bt, hl_smooth as hs, cycle_engine as ce, join_blocks as jb
import symmetric_families as sf, pair_quotient as pq

NEW = ('CP1', 'CP2', 'CP3', 'TP1', 'QP')


def certify():
    assert bt.check_identities()
    for n in NEW:
        p, out = hs.test(bt.TYPES[n])
        dims = hs.ci_check(bt.TYPES[n])
        print(n, 'p', p, 'branches', len(out), 'support', sorted({l for _, l, _, _ in out}),
              'smooth', all(V == T for _, _, V, T in out), 'CI', set(dims) == {3}, flush=True)


def census():
    rs = hs.role_sets()
    old = {k: v for k, v in rs.items() if k not in NEW}
    rows = []
    for M, _ in sf.monomial_families(2).items():
        P, cov = pq.covered(list(M))
        if not P:
            continue
        P = set(P)
        def union(sets):
            u = set(cov) & P
            for ss in sets.values():
                for R in ss:
                    if R <= P:
                        u |= R
            return set(P) if jb.binary_blocks(M) else u
        u0, u1 = union(old), union(rs)
        near = None
        if not any(R <= P for ss in rs.values() for R in ss) and u1 != P:
            near = min((len(R - P), len(R), n) for n, ss in rs.items() for R in ss if R & (P - u1))
        rows.append((M, len(P), len(u0), len(u1), near))
    return rows


if __name__ == '__main__':
    certify()
    rows = census()
    print('baseline', sum(r[2] for r in rows), 'full', sum(r[1] == r[2] for r in rows))
    print('with new types', sum(r[3] for r in rows), 'full', sum(r[1] == r[3] for r in rows), 'of', len(rows))
    print('newly full families:')
    for r in rows:
        if r[1] == r[3] != r[2]:
            print('  ', sorted(r[0]), r[1], 'was', r[2])
    z = [r for r in rows if r[4]]
    print('families with no role at all:', len(z), 'remaining classes', sum(r[1] - r[3] for r in z))
    for r in z:
        print('  ', sorted(r[0]), 'P', r[1], 'remaining', r[1] - r[3], 'closest role (outside P, size, type)', r[4])
