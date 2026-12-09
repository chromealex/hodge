"""Direction C data: for every catalog family (symmetric_families.monomial_families(2)) compute
P = P(M), S(P) (all-order monomial directions), T1(P), P(S), and the covered set (join_blocks.census logic,
as sets of characters). Parallel (multiprocessing, <= 10 workers). Writes structure_data.pkl next to this file.
Run: python3 verification/atlas/structure_data.py   (about 2-3 min on 10 cores)."""
import os, sys, pickle, time
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE); sys.path.insert(0, os.path.join(HERE, '..'))
from multiprocessing import Pool
from persistence import persistent_characters
from saturate import MON, first_order

_RS = None


def job(M):
    global _RS
    import pair_quotient as pq, join_blocks as jb, hl_smooth as hs
    if _RS is None:
        _RS = hs.role_sets()
    P = frozenset(persistent_characters(6, 6, list(M)))
    if not P:
        return None
    S = [m for m in MON if P <= set(persistent_characters(6, 6, list(M) + [m]))]
    PS = frozenset(persistent_characters(6, 6, S))
    T1 = first_order(P)
    _, cov = pq.covered(list(M))
    pair = frozenset(cov & P)
    cand = set()
    for sets in _RS.values():
        for R in sets:
            if R <= P:
                cand |= R
    binary = jb.binary_blocks(M)
    u = frozenset(P) if binary else frozenset((set(pair) | cand) & P)
    return dict(M=M, P=P, S=tuple(S), T1=tuple(T1), PS=PS, pair=pair, roles=frozenset(cand & P),
                binary=binary, covered=u)


if __name__ == '__main__':
    import symmetric_families as sf
    fams = list(sf.monomial_families(2))
    t = time.time()
    with Pool(10) as pool:
        rows = [r for r in pool.map(job, fams, chunksize=1) if r]
    pickle.dump(rows, open(os.path.join(HERE, 'structure_data.pkl'), 'wb'))
    print('families', len(rows), 'time %.0fs' % (time.time() - t))
    A = [r for r in rows if r['PS'] == r['P'] and len(r['S']) == len(r['T1'])]
    B = [r for r in rows if r['PS'] != r['P']]
    print('S=T1 consistent', len(A), 'full', sum(r['covered'] == r['P'] for r in A), 'inconsistent', len(B))
