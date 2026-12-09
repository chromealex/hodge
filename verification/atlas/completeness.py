"""Completeness of the monomial atlas through the Fermat point (ATLAS.md, STRUCTURE-C.md).

A monomial component is Z = GL.Phi_S near Fermat with S = T1(P(S)), P(S) nonempty (ATLAS.md criterion).
P(S) depends only on L = <S> mod 6, a subgroup of G = {g in (Z/6)^6 : sum g = 0}. So monomial components
correspond exactly to subgroups L with
    P(L) != {},   S(L) := T1(P(L)) (monomials of MON),   <S(L)> = L.
By CRT, L = L2 + L3 with L2 a subspace of H2 = {sum = 0} in F_2^6 (374 subspaces), L3 a subspace of H3 in F_3^6
(2664). We enumerate all pairs. Pruning: P is antitone in L, so P(L2 + 0) = {} or P(0 + L3) = {} kills the pair.
This is an exhaustive finite check, hence a proof that the list is complete (for monomial components).
"""
import os, sys, itertools, pickle, time
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
import numpy as np
from saturate import MON

CH = np.array([a for a in itertools.product(range(1, 6), repeat=6) if sum(a) % 6 == 0])      # all characters
G = np.array([g for g in itertools.product(range(6), repeat=6) if sum(g) % 6 == 0])           # 7776
VALID = (G != 0).all(1); MID = G.sum(1) == 18
MONA = np.array(MON)


def rref(rows, p):
    M = [list(r) for r in rows]; out = []; col = 0
    M = [r for r in M]
    lead = 0; R = []
    A = np.array(M, dtype=int) % p if M else np.zeros((0, 6), int)
    A = A.copy(); r = 0
    for c in range(6):
        piv = None
        for i in range(r, len(A)):
            if A[i, c] % p:
                piv = i; break
        if piv is None:
            continue
        A[[r, piv]] = A[[piv, r]]
        inv = pow(int(A[r, c]), p - 2, p); A[r] = A[r] * inv % p
        for i in range(len(A)):
            if i != r and A[i, c]:
                A[i] = (A[i] - A[i, c] * A[r]) % p
        r += 1
    return tuple(map(tuple, A[:r]))


def subspaces(p):
    H = [v for v in itertools.product(range(p), repeat=6) if sum(v) % p == 0 and any(v)]
    seen = {(): None}; frontier = [()]
    while frontier:
        nf = []
        for B in frontier:
            for v in H:
                C = rref(list(B) + [v], p)
                if C not in seen:
                    seen[C] = None; nf.append(C)
        frontier = nf
    return list(seen)


def annihilator(B, p):
    """rows spanning {x : B x = 0}^... we need a matrix K with ker(K) = span(B) inside F_p^6."""
    if not B:
        return np.eye(6, dtype=int)
    A = np.array(B, int)
    # null space of A (vectors y with A y = 0): then span(B) = {x : y.x = 0 for all y}
    piv = [next(c for c in range(6) if A[i, c]) for i in range(len(A))]
    free = [c for c in range(6) if c not in piv]
    N = []
    for f in free:
        y = np.zeros(6, int); y[f] = 1
        for i, c in enumerate(piv):
            y[c] = (-A[i, f]) % p
        N.append(y)
    return np.array(N, int) if N else np.zeros((0, 6), int)


def coset_labels(B2, B3):
    K2, K3 = annihilator(B2, 2), annihilator(B3, 3)
    l2 = (G % 2) @ K2.T % 2 if len(K2) else np.zeros((len(G), 0), int)
    l3 = (G % 3) @ K3.T % 3 if len(K3) else np.zeros((len(G), 0), int)
    lab = np.zeros(len(G), dtype=np.int64)
    for j in range(l2.shape[1]):
        lab = lab * 2 + l2[:, j]
    for j in range(l3.shape[1]):
        lab = lab * 3 + l3[:, j]
    return lab


def persistent(B2, B3):
    lab = coset_labels(B2, B3)
    bad = np.zeros(lab.max() + 1, bool)
    np.logical_or.at(bad, lab[VALID & ~MID], True)
    ok = VALID & ~bad[lab]
    return G[ok]


def first_order(P):
    if len(P) == 0:
        return []
    # m in T1 iff for every a in P: max_i (a_i + m_i) >= 6
    ok = ((P[:, None, :] + MONA[None, :, :]).max(2) >= 6).all(0)
    return [tuple(m) for m in MONA[ok]]


def span_eq(S, B, p):
    return rref([tuple(x % p for x in m) for m in S], p) == B


def canon(S):
    return min(tuple(sorted(tuple(m[q[i]] for i in range(6)) for m in S)) for q in itertools.permutations(range(6)))


def run(verbose=True):
    S2, S3 = subspaces(2), subspaces(3)
    t = time.time()
    ok2 = [B for B in S2 if len(persistent(B, ()))]
    ok3 = [B for B in S3 if len(persistent((), B))]
    if verbose:
        print('subspaces', len(S2), len(S3), 'nonempty P alone', len(ok2), len(ok3), '%.0fs' % (time.time() - t), flush=True)
    comps = {}; n = 0
    for B2 in ok2:
        for B3 in ok3:
            P = persistent(B2, B3)
            if not len(P):
                continue
            n += 1
            S = first_order(P)
            if not S or not span_eq(S, B2, 2) or not span_eq(S, B3, 3):
                continue
            key = canon(S)
            comps.setdefault(key, (len(P), len(S)))
        if verbose:
            print('B2 done', ok2.index(B2) + 1, '/', len(ok2), 'pairs with P', n, 'components', len(comps), '%.0fs' % (time.time() - t), flush=True)
    return comps


def _work(args):
    B2, ok3 = args
    out = {}
    for B3 in ok3:
        P = persistent(B2, B3)
        if not len(P):
            continue
        S = first_order(P)
        if not S or not span_eq(S, B2, 2) or not span_eq(S, B3, 3):
            continue
        out.setdefault(canon(S), (len(P), len(S)))
    return out


def run_parallel(procs):
    from multiprocessing import Pool
    S2, S3 = subspaces(2), subspaces(3)
    ok3 = [B for B in S3 if len(persistent((), B))]
    comps = {}; t = time.time()
    with Pool(procs) as pool:
        for i, out in enumerate(pool.imap_unordered(_work, [(B2, ok3) for B2 in S2])):
            comps.update(out)
            print('B2', i + 1, '/', len(S2), 'components', len(comps), '%.0fs' % (time.time() - t), flush=True)
    return comps


if __name__ == '__main__':
    procs = int(sys.argv[1]) if len(sys.argv) > 1 else 1
    comps = run_parallel(procs) if procs > 1 else run()
    pickle.dump(comps, open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'completeness.pkl'), 'wb'))
    print('monomial components through Fermat (up to S6):', len(comps))
    from collections import Counter
    print('by number of monomials:', sorted(Counter(v[1] for v in comps.values()).items()))
