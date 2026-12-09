"""Pair-factor products (PPP): Z = {A_S1(x0, x1) = A_S2(x2, x3) = A_S3(x4, x5) = 0} on the Fermat sextic,
A_S = prod_{k in S} (x - q^(2k+1) y) (block_types.pair_factor).  At the Fermat point Z is a union of
|S1| |S2| |S3| linear planes.  Its class has Fermat support {a : a_0 + a_1 = a_2 + a_3 = a_4 + a_5 = 6} (subset).
Step 1 (this file): supports of all types (S up to rotation), and the census gain of roles with support in P,
on top of baseline + join + cubic criteria.  Step 2: hl_smooth.test on the useful types (dim V = dim T).
Run: python3 atlas/ppp_types.py [census|certify]
"""
import os, sys, pickle
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from itertools import combinations, permutations, combinations_with_replacement
import block_types as bt
from multi_engine import X
CACHE = os.environ.get('GAPS_CACHE', '/private/tmp/claude-501/s/992948289034/scratchpad/w')


def S_classes():
    out = []
    for k in range(1, 6):
        seen = set()
        for S in combinations(range(6), k):
            c = min(tuple(sorted((s + r) % 6 for s in S)) for r in range(6))
            if c not in seen:
                seen.add(c); out.append(c)
    return out


def family(S1, S2, S3):
    def f(tt=None):
        G = []
        for (u, v), S in zip(((0, 1), (2, 3), (4, 5)), (S1, S2, S3)):
            A, B = bt.pair_factor(X[u], X[v], S)
            G += [A, B]
        return G, {bt.q: bt.PHI12}
    return f


def all_types():
    Sc = S_classes()
    return {(a, b, c): family(a, b, c) for a, b, c in combinations_with_replacement(Sc, 3)}


def pair_support(S, qv):
    """{(a, b)} with nonzero coefficient of x^(a-1) y^(b-1) in A_x B_y - A_y B_x, q = qv (exact, numeric check)."""
    import cmath
    from sympy import symbols, Poly, expand
    x, y = symbols('x y')
    A, B = bt.pair_factor(x, y, S)
    J = Poly(expand((A.diff(x)*B.diff(y) - A.diff(y)*B.diff(x)).subs(bt.q, qv)), x, y)
    return {(e[0] + 1, e[1] + 1) for e, c in J.terms() if abs(complex(c)) > 1e-9}


def supports():
    """Jacobian of (A1, B1, A2, B2, A3, B3) is block diagonal, so det = product of the three 2x2 minors;
    support on each branch (q a primitive 12th root of unity) is the product of the pair supports."""
    import cmath
    out = {}
    roots = [cmath.exp(2j*cmath.pi*k/12) for k in (1, 5, 7, 11)]
    ps = {(S, i): pair_support(S, r) for S in S_classes() for i, r in enumerate(roots)}
    for (S1, S2, S3) in all_types():
        ch = set()
        for i in range(4):
            for a in ps[(S1, i)]:
                for b in ps[(S2, i)]:
                    for c in ps[(S3, i)]:
                        ch.add(a + b + c)
        out[(S1, S2, S3)] = ch
    return out


def census():
    import join_quotient as jq
    sup = supports()
    PERMS = list(permutations(range(6)))
    roles = {}
    for n, ch in sup.items():
        roles[n] = {frozenset(tuple(a[p.index(i)] for i in range(6)) for a in ch) for p in PERMS}
    rows = jq.baseline_rows()
    sat = pickle.load(open(os.path.join(CACHE, 'sat.pkl'), 'rb'))
    atlas = {r[0] for r in sat if r[5] and r[3] == r[4]}
    gain = 0; useful = {}; res = []
    for M, P, u in rows:
        new = u | jq.join_covered(M, P) | jq.cubic_covered(M, P)
        add = set()
        for n, rs in roles.items():
            for R in rs:
                if R <= P and R - new - add:
                    useful[n] = useful.get(n, 0) + len(R - new - add)
                    add |= R
        gain += len(add - new)
        res.append((M, len(P), len(new), len(new | add)))
    print('persistent', sum(r[1] for r in res), 'baseline+join+cubic', sum(r[2] for r in res),
          '+PPP', sum(r[3] for r in res), '(gain', gain, ') families full', sum(r[1] == r[3] for r in res),
          'of', len(res), '; ATLAS components full', sum(r[1] == r[3] for r in res if r[0] in atlas), 'of', len(atlas))
    pickle.dump(res, open(os.path.join(CACHE, 'final_rows.pkl'), 'wb'))
    for r in res:
        if r[0] in atlas and r[3] > r[2]:
            print(' ', r[1], r[2], '->', r[3], 'FULL' if r[1] == r[3] else '', r[0][:3])
    print('useful types', useful)
    return useful


if __name__ == '__main__':
    if len(sys.argv) > 1 and sys.argv[1] == 'certify':
        import hl_smooth as hs
        useful = census()
        for n in useful:
            p, out = hs.test(all_types()[n])
            print(n, 'p', p, [(l, V, T) for _, l, V, T in out][:3], 'SMOOTH all' if all(V == T for _, _, V, T in out) else 'NOT smooth', flush=True)
    else:
        census()
