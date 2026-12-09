"""Direction C (ii)/(iii) bonus: search for monomial Hodge-locus components through Fermat beyond the catalog.

Test for a monomial set N:  P = P(N) != {} ,  T = T1(P),  P(T) >= P   ==>  S = T1 = T and GL.Phi_T is the
(smooth) component of HL(P) through Fermat (ATLAS.md criterion).  Components are identified by canon(T) (S6).
Seeds: S6-classes of 1- and 2-element sets, the catalog families, the maximal families of inconsistent.py; then descent: T + m for every found component T and
every monomial m not in T, iterated to a fixed point.  Lower bound only (groups need up to 5 generators).
Usage: python3 verification/atlas/component_search.py  -> component_search.pkl, prints summary."""
import os, sys, pickle, time
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE); sys.path.insert(0, os.path.join(HERE, '..'))
import numpy as np
from itertools import permutations
from multiprocessing import Pool
from persistence import persistent_characters
from saturate import MON

PERMS = list(permutations(range(6)))
MONA = np.array(MON)


PA = np.array(PERMS)                     # (720, 6)
POW = 5 ** np.arange(6)


def canon(S):
    """S6-canonical form (fast): encode rows base 5 under every permutation, sort, take the lexicographic min."""
    A = np.array(sorted(S))                  # (k, 6)
    codes = (A[:, PA] * POW).sum(-1).T       # (720, k)
    codes.sort(axis=1)
    best = codes[np.lexsort(codes.T[::-1])[0]]
    inv = {int((np.array(m) * POW).sum()): m for m in MON}
    return tuple(sorted(inv[int(c)] for c in best))


def T1fast(P):
    A = np.array(sorted(P))
    ok = np.ones(len(MON), dtype=bool)
    for i in range(0, len(A), 256):
        blk = A[i:i + 256]
        ok &= ((blk[None, :, :] + MONA[:, None, :]).max(axis=2) >= 6).all(axis=1)
    return [MON[j] for j in np.nonzero(ok)[0]]


def comp_test(N):
    P = persistent_characters(6, 6, list(N))
    if not P:
        return None
    T = T1fast(P)
    PT = set(persistent_characters(6, 6, T))
    if set(P) <= PT:
        return canon(T), len(P)
    return 'nc', len(P)


def triples():
    """Seeds: S6-classes of 1- and 2-element sets, the 221 catalog families, the maximal families of inconsistent.py."""
    singles = sorted({canon([m]) for m in MON})
    pairs = set()
    for (m1,) in singles:
        for m2 in MON:
            if m2 != m1:
                pairs.add(canon([m1, m2]))
    seeds = [list(s) for s in singles] + [list(p) for p in pairs]
    rows = pickle.load(open(os.path.join(HERE, 'structure_data.pkl'), 'rb'))
    seeds += [list(r['M']) for r in rows]
    inc = pickle.load(open(os.path.join(HERE, 'inconsistent.pkl'), 'rb'))
    for d in inc.values():
        seeds += [sorted(N) for N in d['A'] + d['B']]
    return seeds


if __name__ == '__main__':
    t0 = time.time()
    seeds = triples()
    print('seeds:', len(seeds), '%.0fs' % (time.time() - t0), flush=True)
    comps = {}
    noncomp = 0
    with Pool(6) as pool:
        for r in pool.imap_unordered(comp_test, seeds, chunksize=64):
            if r is None:
                continue
            if r[0] == 'nc':
                noncomp += 1
            else:
                comps.setdefault(r[0], r[1])
        print('after seeds: components', len(comps), ' nonempty-P seeds failing the test', noncomp,
              '%.0fs' % (time.time() - t0), flush=True)
        frontier = list(comps)
        while frontier:
            jobs = set()
            for T in frontier:
                Ts = set(T)
                for m in MON:
                    if m not in Ts:
                        jobs.add(canon(list(T) + [m]))
            new = []
            for r in pool.imap_unordered(comp_test, [list(j) for j in jobs], chunksize=32):
                if r and r[0] != 'nc' and r[0] not in comps:
                    comps[r[0]] = r[1]; new.append(r[0])
            print('descent round: tested', len(jobs), 'new components', len(new), 'total', len(comps),
                  '%.0fs' % (time.time() - t0), flush=True)
            frontier = new
    pickle.dump(comps, open(os.path.join(HERE, 'component_search.pkl'), 'wb'))
    rows = pickle.load(open(os.path.join(HERE, 'structure_data.pkl'), 'rb'))
    known = {canon(r['S']) for r in rows if r['PS'] == r['P'] and len(r['S']) == len(r['T1'])}
    print('components found', len(comps), ' of which in the 72 (up to S6):', len(set(comps) & known),
          ' catalog components not found:', len(known - set(comps)))
    from collections import Counter
    print('dimension distribution:', sorted(Counter(len(T) for T in comps).items()))
