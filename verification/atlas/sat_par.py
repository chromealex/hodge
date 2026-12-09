"""Parallel rerun of atlas/saturate.py (same rows), output to $GAPS_CACHE/sat.pkl. Run: python3 atlas/sat_par.py [nproc]"""
import os, sys, pickle
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from multiprocessing import Pool
CACHE = os.environ.get('GAPS_CACHE', '/private/tmp/claude-501/s/992948289034/scratchpad/w')


def row(M):
    import saturate as st
    P, S, P2 = st.saturate(M)
    if not P:
        return None
    T1 = st.first_order(P)
    return (M, len(P), len(M), len(S), len(T1), P2 == P, frozenset(S))


if __name__ == '__main__':
    import symmetric_families as sf
    Ms = list(sf.monomial_families(2))
    with Pool(int(sys.argv[1]) if len(sys.argv) > 1 else 8) as pool:
        rows = [r for r in pool.map(row, Ms, chunksize=1) if r]
    pickle.dump(rows, open(os.path.join(CACHE, 'sat.pkl'), 'wb'))
    print('families', len(rows), 'S=T1 consistent', sum(1 for r in rows if r[5] and r[3] == r[4]))
