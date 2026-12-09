"""Criterion FT: FS with TWISTED transpositions (imprimitive reflection groups G(r', r'/q, k)).  K3-QUOTIENTS.md section 3.

FS (atlas-general/coverage_fs.py) uses, on a block U of equal columns, the wreath product mu_r wr S_U = G(r,1,|U|) with
r = gcd(d, a_i, exponents of x_i : i in U).  But the diagonal elements c(e_i - e_j), i, j in U, preserve EVERY member
of the family (m_i = m_j for all m in S) and fix every character sigma(a), sigma in S_U, as soon as
c (a_i - a_j) = 0 mod d for all i, j in U.  So with r' = gcd(d, a_i - a_j : i, j in U) the group G(r', r'/q, |U|)
(q | r, the diagonal part mu_q on each coordinate as in FS) fixes the same sign-twisted average sum sgn(s) e_{s a}.
Its reflections: r' C(|U|,2) twisted transpositions x_i = z x_j (z^{r'} = 1, index 2) and |U| diagonal ones of order q.
Hence  pi^* K_{X/H} = (d - n - sum_U [ r' C(|U|,2) + (q-1)|U| ] - sum_j (r_j - 1)) H,  and FT accepts when this is < 0.
The averaged vectors are literally the same as in FS (the extra diagonal elements act trivially on every e_{sigma a}),
only the ramification count changes; the exact twisted rank test is reused unchanged.
"""

import sys, os, pickle, itertools
from math import gcd, comb
from functools import reduce
import numpy as np
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'atlas-general'))
from components import Setting
from exact import certify, prime_and_root

_rng = np.random.default_rng(7)


def covered_FT(st, S, Pidx, ntw=12):
    d, n = st.d, st.n
    PP, ZP = prime_and_root(d)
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
                    rp = reduce(gcd, [d] + [a[i] - a[U[0]] for i in U])          # twisted transpositions
                    score += (r - 1) * len(U) + rp * comb(len(U), 2)
            if score <= d - n or not any(choice):
                continue
            perms = []
            for U in choice:
                if U:
                    perms.append([(dict(zip(U, [U[k] for k in p])), 1 - 2 * (sum(1 for x in range(len(p)) for y in range(x + 1, len(p)) if p[x] > p[y]) % 2)) for p in itertools.permutations(range(len(U)))])
            ka = key(a)
            for t in TW:
                v = {}; vm = {}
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
                    vm[b] = (vm.get(b, 0) + sg * pow(ZP, ph, PP)) % PP
                w = {b: c for b, c in v.items() if abs(c) > 1e-9 and key(b) == ka}
                if w:
                    vecs.setdefault(ka, []).append((w, {b: vm[b] for b in w}))
    cov = set()
    for ka, ws in vecs.items():
        chars = sorted({b for w, _ in ws for b in w})
        cov |= certify([w for w, _ in ws], [wm for _, wm in ws], chars, PP)   # exact certificate, exact.py
    return np.array([a in cov for a in P])


