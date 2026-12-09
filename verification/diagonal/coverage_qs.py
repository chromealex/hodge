"""Quadric-slot reduction + decomposition of the diagonal (DIAGONAL.md, criterion QS = two quadric slots; fano6 has a different, weaker "QB" with >= 4 single slots), even d, any even dimension.

Slots as in atlas-general/coverage_pq.py: pair slot (i, j) with m_i = m_j for all m in S (dihedral reflection group,
invariants w = x_i x_j of weight 2 and p = x_i^k + x_j^k of weight k = d/2), single slot q with exponents of x_q in S
in {0, k} (mu_k, invariant p = x_q^k).  Two disjoint "core" slots give
    Y = X_s/G = {alpha beta = R(base)}  in a weighted projective space,
and H_{N}(Y) = H_{N-2}(D)(1) through cones, D = {R = 0} (PAIR-QUOTIENT.md steps 1-3, valid in every dimension N).
Here N = n - 2.  For N = 4, D is a surface (Lefschetz (1,1), this is PQ).  For N = 6, D is a fourfold: its Hodge classes
are algebraic if D (quasi-smooth for very general s, since R(0) is of Fermat type) is Fano, because then D is klt Fano,
rationally connected, CH_0 = Q, and Bloch-Srinivas / Conte-Murre give HC for H^4 of a resolution (decomposition of
the diagonal).  D is Fano iff  d < sum of base weights.
Extra symmetry on the base makes D 'more Fano': diagonal mu_{r_j} on a remaining coordinate (r_j = gcd(d, a_j,
exponents of x_j in S); y_j = x_j^{r_j} of weight r_j) and further disjoint pair slots (base coordinates w, p of weights
2, k).  Base weight sum:  sum_{j not in slots} r_j + 2 * #(core pairs) + (k + 2) * #(extra pairs).
A class is covered when its unit vector lies in the span of the twisted G-averages over configurations with
D Fano (exact certificate, atlas-general/exact.py).  Configurations with D not Fano are reported ('rec'): for them
D is a degree-d fourfold to which the fourfold criteria could be applied recursively (not done here).
"""
import sys, os, pickle
from itertools import combinations
from math import gcd
import numpy as np
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, '..', 'atlas-general'))
from components import Setting
from exact import certify, prime_and_root

_rng = np.random.default_rng(1)


def covered_QB(st, S, Pidx, ntw=30, need_fano=True):
    d, n = st.d, st.n
    PP, ZP = prime_and_root(d)
    if d % 2:
        z = np.zeros(len(Pidx), bool)
        return z, z.copy()
    k = d // 2
    P = [tuple(int(x) for x in st.C[i]) for i in Pidx]
    pairs = [(i, j) for i, j in combinations(range(n), 2) if all(m[i] == m[j] for m in S)]
    singles = [(q,) for q in range(n) if all(m[q] in (0, k) for m in S)]
    slots = pairs + singles
    TW = [tuple([0] * n)] + [tuple(int(x) for x in _rng.integers(0, d, n)) for _ in range(ntw)]
    Yp = st.perp(S)
    expg = [0] * n
    for j in range(n):
        g = d
        for m in S:
            g = gcd(g, m[j])
        expg[j] = g

    def key(a):
        return tuple(int(x) for x in (np.array(a) @ Yp.T) % d)

    def ok(a, sl):
        if len(sl) == 2:
            return (a[sl[0]] - a[sl[1]]) % k == 0 and a[sl[0]] != a[sl[1]]
        return a[sl[0]] == k

    def signed(sl):
        if len(sl) == 1:
            return [({}, 1)]
        return [({sl[0]: sl[0], sl[1]: sl[1]}, 1), ({sl[0]: sl[1], sl[1]: sl[0]}, -1)]

    def act(a, mp):
        b = list(a)
        for s_, t_ in mp.items():
            b[t_] = a[s_]
        return tuple(b)

    vecs = {}
    rec = set()
    for s1, s2 in combinations(slots, 2):
        if set(s1) & set(s2):
            continue
        core = set(s1) | set(s2)
        for a in P:
            if not (ok(a, s1) and ok(a, s2)):
                continue
            # extra pair slots: greedy disjoint set
            # add extra pair slots only while D is not yet Fano (larger groups give fewer averages)
            used = set(core); extra = []

            def wsum_():
                w_ = sum(gcd(expg[j], a[j]) for j in range(n) if j not in used)
                return w_ + 2 * sum(len(s) == 2 for s in (s1, s2)) + (k + 2) * len(extra)
            for sl in pairs:
                if wsum_() > d:
                    break
                if not (set(sl) & used) and ok(a, sl):
                    extra.append(sl); used |= set(sl)
            wsum = wsum_()
            if wsum <= d and need_fano:
                rec.add(a)
                continue
            groups = [signed(s1), signed(s2)] + [signed(e) for e in extra]
            ka = key(a)
            for t in TW:
                v = {}; vm = {}
                elems = [({}, 1)]
                for Gs in groups:
                    elems = [({**m1, **m2}, e1 * e2) for m1, e1 in elems for m2, e2 in Gs]
                for mp, e in elems:
                    b = act(a, mp)
                    ph = sum(t[i] * (b[i] - a[i]) for i in range(n)) % d
                    v[b] = v.get(b, 0) + e * np.exp(2j * np.pi * ph / d)
                    vm[b] = (vm.get(b, 0) + e * pow(ZP, ph, PP)) % PP
                w = {b: c for b, c in v.items() if abs(c) > 1e-9 and key(b) == ka}
                if w:
                    vecs.setdefault(ka, []).append((w, {b: vm[b] for b in w}))
    cov = set()
    for ka, ws in vecs.items():
        chars = sorted({b for w, _ in ws for b in w})
        cov |= certify([w for w, _ in ws], [wm for _, wm in ws], chars, PP)
    return np.array([a in cov for a in P]), np.array([(a in rec) and (a not in cov) for a in P])


if __name__ == '__main__':
    sys.path.insert(0, os.path.join(HERE, '..', 'atlas-general'))
    from coverage_j import covered_J
    d, n = int(sys.argv[1]), int(sys.argv[2])
    src = sys.argv[3] if len(sys.argv) > 3 else os.path.join(HERE, '..', 'atlas-general', f'components_d{d}_n{n}.pkl')
    st = Setting(d, n)
    D = pickle.load(open(src, 'rb'))
    if len(sys.argv) > 5:                      # chunk i of m (for parallel runs): ... src i m
        ci, cm = int(sys.argv[4]), int(sys.argv[5])
        D = {kk: v for t_, (kk, v) in enumerate(sorted(D.items())) if t_ % cm == ci}
    T = dict(P=0, J=0, QB=0, U=0, rec=0, full=0)
    rows = []
    for kk, v in D.items():
        s, p, S = v[0], v[1], v[2]
        Pidx, _ = st.P(S)
        cj = covered_J(st, S, Pidx)
        cq, rc = covered_QB(st, S, Pidx)
        u = cj | cq
        T['P'] += p; T['J'] += int(cj.sum()); T['QB'] += int(cq.sum()); T['U'] += int(u.sum())
        T['rec'] += int((rc & ~u).sum()); T['full'] += bool(u.all())
        rows.append((s, p, int(cj.sum()), int(cq.sum()), int(u.sum()), int((rc & ~u).sum()),
                     ' '.join(''.join(map(str, m)) for m in S)))
        print('  |S|=%d |P|=%d J=%d QB=%d J|QB=%d rec=%d  %s' % rows[-1], '' if rows[-1][1] == rows[-1][4] else ' OPEN', flush=True)
    print(f'd={d} n={n}: components {len(D)}', T, flush=True)
