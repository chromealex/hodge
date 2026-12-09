"""Dump the persistent classes not yet covered (pair criterion, roles, binary blocks) per catalog family."""
import os, sys, pickle
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
import hl_smooth as hs, join_blocks as jb, symmetric_families as sf, pair_quotient as pq

def main(out):
    rs = hs.role_sets(); rows = []
    for M, info in sf.monomial_families(2).items():
        P, cov = pq.covered(list(M))
        if not P:
            continue
        P = set(P); u = set(cov) & P
        for ss in rs.values():
            for R in ss:
                if R <= P:
                    u |= R
        if jb.binary_blocks(M):
            u = set(P)
        rows.append((M, sorted(P), sorted(P - u), jb.blocks(M)))
    pickle.dump(rows, open(out, 'wb'))
    print('families', len(rows), 'P', sum(len(r[1]) for r in rows), 'remaining', sum(len(r[2]) for r in rows))

if __name__ == '__main__':
    main(sys.argv[1] if len(sys.argv) > 1 else '/tmp/remaining.pkl')
