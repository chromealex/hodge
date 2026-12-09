"""Direction A: list the persistent characters NOT covered (pair criterion + smooth-HL CI roles + binary blocks)
for catalog families, with the roles that 'nearly fit'. Caches role sets in $GAPS_CACHE (default scratch dir).
Run: python3 atlas/gaps.py [maxgap]   -> writes gaps.pkl with rows (M, P, cov_pair, cov_roles, uncovered)."""
import os, sys, pickle
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
CACHE = os.environ.get('GAPS_CACHE', '/private/tmp/claude-501/s/992948289034/scratchpad/w')


def role_sets():
    fn = os.path.join(CACHE, 'role_sets.pkl')
    if os.path.exists(fn):
        return pickle.load(open(fn, 'rb'))
    import hl_smooth as hs
    rs = hs.role_sets()
    pickle.dump(rs, open(fn, 'wb'))
    return rs


def gaps(maxgap=10**9):
    import symmetric_families as sf, pair_quotient as pq, join_blocks as jb
    rs = role_sets()
    rows = []
    for M, _ in sf.monomial_families(2).items():
        P, cov = pq.covered(list(M))
        if not P:
            continue
        P = set(P); cov = set(cov) & P
        cand = set(); used = []
        for n, sets in rs.items():
            for R in sets:
                if R <= P:
                    cand |= R; used.append((n, R))
        if jb.binary_blocks(M):
            continue
        U = P - cov - cand
        if 0 < len(U) <= maxgap:
            rows.append((M, P, cov, cand, U, used))
    return rows


if __name__ == '__main__':
    mg = int(sys.argv[1]) if len(sys.argv) > 1 else 10**9
    rows = gaps(mg)
    pickle.dump(rows, open(os.path.join(CACHE, 'gaps.pkl'), 'wb'))
    for M, P, cov, cand, U, used in sorted(rows, key=lambda r: len(r[4])):
        print(len(P), len(P) - len(U), len(U), M[:4], len(M))
