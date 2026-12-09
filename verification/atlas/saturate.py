"""Step 1 of the finite-atlas program (ATLAS.md): saturate each catalog family.

For a monomial family Phi_M (Fermat + sum_{m in M} s_m x^m) with persistent characters P = P(M), the special
subvariety Z_M containing it is the component through Fermat of the locus where all of P stays Hodge.
Monomial directions of Z_M:
  first order:  T1(P) = {x^b : for every a in P some a_i + b_i >= 6}  (x^b P_a = 0 in the Jacobian ring)
  all orders:   S(P)  = {m : P(M + m) contains P}                         (Taylor criterion, PERSISTENCE.md)
Monomials x_i^6 and x_i^5 x_j (scaling / GL directions) are excluded.
Saturation M' = S(P); if P(M') = P the whole monomial family Phi_{M'} lies in Z_M.
"""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
from itertools import combinations_with_replacement
from persistence import persistent_characters


def monos6():
    out = []
    for c in combinations_with_replacement(range(6), 6):
        e = [0]*6
        for i in c:
            e[i] += 1
        e = tuple(e)
        if max(e) >= 5:
            continue          # x_i^6 and x_i^5 x_j
        out.append(e)
    return out


MON = monos6()


def first_order(P):
    return [m for m in MON if all(max(a[i] + m[i] for i in range(6)) >= 6 for a in P)]


def saturate(M):
    P = set(persistent_characters(6, 6, list(M)))
    S = [m for m in MON if P <= set(persistent_characters(6, 6, list(M) + [m]))]
    P2 = set(persistent_characters(6, 6, S)) if S else P
    return P, S, P2


if __name__ == '__main__':
    import symmetric_families as sf
    rows = []
    for M, _ in sf.monomial_families(2).items():
        P, S, P2 = saturate(M)
        if not P:
            continue
        T1 = first_order(P)
        rows.append((M, len(P), len(M), len(S), len(T1), P2 == P, frozenset(S)))
    import pickle
    pickle.dump(rows, open('/tmp/w/sat.pkl', 'wb'))
    print('families', len(rows), 'saturation consistent', sum(r[5] for r in rows))
    print('distinct saturated families', len({r[6] for r in rows}))
    from collections import Counter
    print('(|M|, |S|, |T1|) samples:', Counter((r[2], r[3], r[4]) for r in rows).most_common(12))
