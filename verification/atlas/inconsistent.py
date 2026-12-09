"""Direction C (i): the 5 inconsistent catalog families (P(S) != P: adding all of S kills persistence).

For each, with P = P(M):
  S  = {m : P(M + m) >= P}   (all-order directions compatible with M),
  S0 = {m : P({m}) >= P}     (all-order directions of the Hodge locus HL(P), single monomial),
  T1 = T1(P).
(a) maximal N with M <= N <= S and P(N) >= P   (maximal monomial families through Phi_M inside HL(P));
(b) maximal N <= S0 with P(N) >= P            (all maximal monomial families inside HL(P));
for each N: |N|, |P(N)|, |T1(P(N))|, S(N)=T1(P(N))?  (then GL.Phi_N is a smooth component of HL(P(N))).
Needs structure_data.pkl (structure_data.py)."""
import os, sys, pickle
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE); sys.path.insert(0, os.path.join(HERE, '..'))
from persistence import persistent_characters, subgroup
from saturate import MON, first_order


def keeps(P, N):
    """P <= P(N), checked coset by coset (faster than recomputing P(N))."""
    G = subgroup([tuple(x % 6 for x in m) for m in N], 6, 6)
    for a in P:
        for u in (1, 5):
            b = tuple(u * x % 6 for x in a)
            for g in G:
                c = tuple((x + y) % 6 for x, y in zip(b, g))
                if 0 not in c and sum(c) != 18:
                    return False
    return True


def closure(N, pool):
    G = subgroup([tuple(x % 6 for x in m) for m in N], 6, 6)
    return frozenset(m for m in pool if tuple(x % 6 for x in m) in G)


def maximal_closed(P, pool, start=()):
    """All maximal N (closed in pool under the generated group) with start <= N <= pool and P <= P(N)."""
    root = closure(start, pool)
    if not keeps(P, root):
        return []
    seen, stack, maxi = {root}, [root], []
    while stack:
        C = stack.pop()
        ext = False
        for m in pool:
            if m in C:
                continue
            D = closure(C | {m}, pool)
            if D in seen:
                ext = True; continue
            if keeps(P, D):
                ext = True; seen.add(D); stack.append(D)
        if not ext:
            maxi.append(C)
    # keep only inclusion-maximal
    return [C for C in maxi if not any(C < D for D in maxi)], len(seen)


def describe(N):
    PN = set(persistent_characters(6, 6, list(N)))
    T1N = first_order(PN) if PN else []
    return len(N), len(PN), len(T1N), (len(T1N) == len(N))


if __name__ == '__main__':
    rows = pickle.load(open(os.path.join(HERE, 'structure_data.pkl'), 'rb'))
    out = {}
    for r in [r for r in rows if r['PS'] != r['P']]:
        M, P, S = r['M'], r['P'], r['S']
        S0 = [m for m in MON if keeps(P, [m])]
        A, nA = maximal_closed(P, S, M)
        B, nB = maximal_closed(P, S0)
        print(M, '|P|', len(P), '|S|', len(S), '|S0|', len(S0), '|T1|', len(r['T1']), 'covered', len(r['covered']))
        print('  (a) maximal N between M and S:', len(A), '(closed sets visited', nA, ')')
        for N in A:
            print('     ', describe(N), sorted(set(N) - set(M)))
        print('  (b) maximal N in S0:', len(B), '(visited', nB, ')  sizes/P(N)/T1(P(N))/smooth:',
              sorted(describe(N) for N in B))
        out[M] = dict(S0=S0, A=A, B=B)
    pickle.dump(out, open(os.path.join(HERE, 'inconsistent.pkl'), 'wb'))
