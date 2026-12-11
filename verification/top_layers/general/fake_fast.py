"""Fast exact build of the fake-cycle period system (same conventions as fake_system.py), by enumerating
the admissible exponent vectors g directly (a=(g+1) mod d non-zero, pair sums of e=d-1-a equal d-2)
instead of all (b, m_i, m_j). Output pickle /tmp/fake_{n}_{d}.pkl with the same (M, B, L, Q) format.
usage: python3 fake_fast.py n d"""
import sys, pickle
from fractions import Fraction
from itertools import product
from math import factorial
from fake_system import setup, poch

def build(n, d, p=None):
    """p=None: exact dicts (as fake_system). p prime: returns M, B, Lm (dense mod p), Qarr (b,i,j,t,c mod p),
    t = 0 for gamma-exponent 0 and j+1 for exponent e_j."""
    N, cap, K0, M, B = setup(n, d)
    Mi = {m: i for i, m in enumerate(M)}
    Bi = {}
    for bi, (k, b) in enumerate(B): Bi[b] = (bi, k)
    np_ = N // 2
    pair_choices = [(d - 1 - e0, d - 1 - (d - 2 - e0)) for e0 in range(d - 1)]   # (a_{2j}, a_{2j+1})
    avecs = [sum(c, ()) for c in product(pair_choices, repeat=np_)]
    # sum decompositions of s into m_i + m_j (i <= j)
    dec = {}
    for i in range(len(M)):
        for j in range(i, len(M)):
            s = tuple(x + y for x, y in zip(M[i], M[j])); dec.setdefault(s, []).append((i, j))
    def comps(D):            # u vectors of total D
        if D < 0: return []
        out = []
        def rec(pos, left, cur):
            if pos == N - 1: out.append(tuple(cur + [left])); return
            for x in range(left + 1): rec(pos + 1, left - x, cur + [x])
        rec(0, D, []); return out
    def subvecs(g, deg):     # b <= g, entries <= cap, total deg
        out = []
        def rec(pos, left, cur):
            if pos == N:
                if left == 0: out.append(tuple(cur))
                return
            for x in range(min(g[pos], cap, left) + 1): rec(pos + 1, left - x, cur + [x])
        rec(0, deg, []); return out
    L, Q = {}, {}
    Qlist = []
    def md(fr): return fr.numerator % p * pow(fr.denominator % p, p - 2, p) % p
    sa = sum(avecs[0]); assert sa % d == 0
    for k in range(1, n // 2 + 1):
        db = d * k - N
        if db < 0: continue
        for extra, tgt in ((1, 'L'), (2, 'Q')):
            K = (db + extra * d + N) // d
            for a in avecs:
                for u in comps(K - sa // d):
                    g = tuple(ai - 1 + d * ui for ai, ui in zip(a, u))
                    r = Fraction(factorial(K0 - 1), factorial(K - 1))
                    for ai, ui in zip(a, u): r *= poch(Fraction(ai, d), ui)
                    q = tuple(u[2 * j + 1] for j in range(np_))
                    for b in subvecs(g, db):
                        bi, kk = Bi[b]; assert kk == k
                        s = tuple(x - y for x, y in zip(g, b))
                        if tgt == 'L':
                            if s in Mi:
                                key = (bi, Mi[s]); L.setdefault(key, {}); L[key][q] = L[key].get(q, 0) + k * r
                        else:
                            for (i, j) in dec.get(s, ()):
                                val = (k + 1) * k * r / (2 if i == j else 1)
                                if p is not None:
                                    t = 0 if not any(q) else 1 + q.index(1); assert sum(q) <= 1
                                    Qlist.append((bi, i, j, t, md(val))); continue
                                key = (bi, i, j); Q.setdefault(key, {}); Q[key][q] = Q[key].get(q, 0) + val
    if p is not None:
        import numpy as np
        Lm = np.zeros((len(B), len(M)), dtype=np.int64)
        for (b, m), v in L.items():
            assert set(v) <= {(0,) * np_}; Lm[b, m] = md(v[(0,) * np_])
        return M, B, Lm, np.array(Qlist, dtype=np.int64)
    return M, B, L, Q

if __name__ == '__main__':
    n, d = int(sys.argv[1]), int(sys.argv[2])
    if len(sys.argv) > 3:            # mod-p mode: python3 fake_fast.py n d p  -> /tmp/fake_{n}_{d}_p{p}.npz
        import numpy as np
        p = int(sys.argv[3]); M, B, Lm, Qa = build(n, d, p)
        print('n,d', n, d, '|M|', len(M), '|B|', len(B), '#Q', len(Qa))
        np.savez(f'/tmp/fake_{n}_{d}_p{p}.npz', M=np.array(M), Lm=Lm, Qa=Qa); sys.exit()
    M, B, L, Q = build(n, d)
    print('n,d', n, d, '|M|', len(M), '|B|', len(B), '#L', len(L), '#Q', len(Q))
    print('q-types in L:', sorted({q for v in L.values() for q in v}))
    print('q-types in Q:', sorted({q for v in Q.values() for q in v}))
    pickle.dump((M, B, L, Q), open(f'/tmp/fake_{n}_{d}.pkl', 'wb'))
