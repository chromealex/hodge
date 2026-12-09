"""Symmetric Fano quotient FS (fourfolds, any d): F with permutation groups.

Coordinates i, j with m_i = m_j for every monomial of S can be permuted: S_T acts on every member X_s.
For a character a choose, for each class T of equal columns, a subset T' on which a has distinct entries, and for the
remaining coordinates j the diagonal mu_{r_j}, r_j = gcd(d, a_j, exponents of x_j). H = prod (mu_r wr S_{T'}) x prod mu_{r_j},
with r = gcd of the r_i and a_i over T' (wreath product G(r,1,|T'|): reflections x_i = 0 of order r and x_i = z x_j, z^r = 1, of order 2).
Ramification in codimension 1: transposition hyperplanes x_i = x_j (index 2) and x_j = 0 (index r_j), so
    pi^* K_{X/H} = (d - n - sum [(r-1)|T'| + r C(|T'|,2)] - sum (r_j - 1)) H.
If this is negative, X/H is klt Fano, rationally connected, its resolution is uniruled and HC holds there (Conte-Murre);
H-invariant Hodge classes of X_s are algebraic. The H-average of e_a is sum_sigma sgn(sigma) e_{sigma a} (transpositions
act on Omega by -1). Twisted groups t H t^-1 (t in mu_d^n) act on X_s as well (X_s/(tHt^-1) = X_{t^-1 s}/H), and
the twisted averages, projected to cosets of the automorphism torus (key = coset of <S>), are fed to an exact
rank test as in pair_quotient.py.
"""
import sys, os, pickle, itertools
from math import gcd, comb
from functools import reduce
import numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from components import Setting

_rng = np.random.default_rng(7)


def covered_FS(st, S, Pidx, ntw=12):
    d, n = st.d, st.n
    if n != 6:
        return np.zeros(len(Pidx), bool)
    cols = {}
    for i in range(n):
        cols.setdefault(tuple(m[i] for m in S), []).append(i)
    classes = [T for T in cols.values() if len(T) >= 2]
    base_r = [reduce(gcd, [d] + [m[j] for m in S]) for j in range(n)]
    Yp = st.perp(S)
    key = lambda b: tuple(int(x) for x in (np.array(b) @ Yp.T) % d)
    TW = [tuple([0] * n)] + [tuple(int(x) for x in _rng.integers(0, d, n)) for _ in range(ntw)]
    P = [tuple(int(x) for x in st.C[i]) for i in Pidx]
    vecs = {}
    for a in P:
        opts = []
        for T in classes:
            subs = [()]
            for r in range(2, len(T) + 1):
                for U in itertools.combinations(T, r):
                    if len({a[i] for i in U}) == r:
                        subs.append(U)
            opts.append(subs)
        for choice in itertools.product(*opts):
            used = set(i for U in choice for i in U)
            score = sum(gcd(base_r[j], a[j]) - 1 for j in range(n) if j not in used)
            for U in choice:
                if U:   # wreath product mu_r wr S_U: |U| diagonal reflections of order r, r*C(|U|,2) of order 2
                    r = reduce(gcd, [base_r[i] for i in U] + [a[i] for i in U])
                    score += (r - 1) * len(U) + r * comb(len(U), 2)
            if score <= d - n or not any(choice):
                continue
            perms = []
            for U in choice:
                if U:
                    perms.append([(dict(zip(U, [U[k] for k in p])), 1 - 2 * (sum(1 for x in range(len(p)) for y in range(x + 1, len(p)) if p[x] > p[y]) % 2)) for p in itertools.permutations(range(len(U)))])
            ka = key(a)
            for t in TW:
                v = {}
                for combo in itertools.product(*perms):
                    b = list(a); sg = 1
                    for mp, e in combo:
                        bb = list(b)
                        for s_, t_ in mp.items():
                            bb[t_] = b[s_]
                        b = bb; sg *= e
                    b = tuple(b)
                    ph = sum(t[i] * (b[i] - a[i]) for i in range(n)) % d
                    v[b] = v.get(b, 0) + sg * np.exp(2j * np.pi * ph / d)
                w = {b: c for b, c in v.items() if abs(c) > 1e-9 and key(b) == ka}
                if w:
                    vecs.setdefault(ka, []).append(w)
    cov = set()
    for ka, ws in vecs.items():
        chars = sorted({b for w in ws for b in w})
        idx = {b: i for i, b in enumerate(chars)}
        M = np.zeros((len(ws), len(chars)), complex)
        for r, w in enumerate(ws):
            for b, c in w.items():
                M[r, idx[b]] += c
        rk = np.linalg.matrix_rank(M)
        if rk == len(chars):
            cov |= set(chars)
        else:
            for b in chars:
                e = np.zeros(len(chars), complex); e[idx[b]] = 1
                if np.linalg.matrix_rank(np.vstack([M, e])) == rk:
                    cov.add(b)
    return np.array([a in cov for a in P])


if __name__ == '__main__':
    from coverage_f import covered_F
    from coverage_j import covered_J
    from coverage_pq import covered_PQ
    d, n = int(sys.argv[1]), int(sys.argv[2])
    st = Setting(d, n)
    D = pickle.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), f'components_d{d}_n{n}.pkl'), 'rb'))
    T = dict(P=0, F=0, J=0, PQ=0, FS=0, U=0, full=0)
    rows = []
    for kk, v in D.items():
        s, p, S = v[0], v[1], v[2]
        Pidx, _ = st.P(S)
        cs = {'F': covered_F(st, S, Pidx), 'J': covered_J(st, S, Pidx), 'PQ': covered_PQ(st, S, Pidx), 'FS': covered_FS(st, S, Pidx)}
        u = cs['F'] | cs['J'] | cs['PQ'] | cs['FS']
        for nm, c in cs.items():
            T[nm] += int(c.sum())
        T['U'] += int(u.sum()); T['P'] += p; T['full'] += bool(u.all())
        rows.append((s, p) + tuple(int(cs[x].sum()) for x in ('F', 'J', 'PQ', 'FS')) + (int(u.sum()), ' '.join(''.join(map(str, m)) for m in S)))
        print('  |S|=%d |P|=%d F=%d J=%d PQ=%d FS=%d all=%d  %s' % rows[-1], '' if rows[-1][1] == rows[-1][6] else ' OPEN', flush=True)
    print(f'TOTAL d={d} n={n}: components {len(D)}', T)
