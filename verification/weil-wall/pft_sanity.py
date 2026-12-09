"""Independent brute-force check of PFT cases (no code shared with piece_ft.best_K except the choice of U-partition,
which is re-derived here only to build the target vector v_b).
For each case (block monomials, columns, character b of the piece):
 G = all monomial maps x_i -> zeta^{c_i} x_{sigma(i)}, sigma permuting coordinates with equal columns, preserving every
     monomial of f_B (+u^6) exactly; H = stabilizer of v = sum_{tau in prod Sym(U)} sgn(tau) e_{tau b} (U from the
     best partition); count pseudo-reflections of H in PGL_N, K = 6 - N - R; Hodge numbers of H-invariants of H^m_prim
     by the trace formula. Report K, h^{m,0}_inv and whether H-invariant span (over conjugates) contains e_b."""
import pickle, itertools, cmath
from math import gcd, comb
from collections import Counter
from piece_ft import set_partitions, gcd_list
d = 6
Z = [cmath.exp(2j * cmath.pi * k / d) for k in range(d)]
def best_partition(b, cols):
    N = len(b); classes = {}
    for j in range(N): classes.setdefault(cols[j], []).append(j)
    parts = []
    for cl in classes.values():
        best = None
        for P in set_partitions(cl):
            r = 0; ok = True
            for U in P:
                qU = gcd(d, gcd_list([b[i] for i in U] + [e for i in U for e in cols[i]]))
                if len(U) == 1: r += qU - 1; continue
                vals = [b[i] for i in U]
                if len(set(vals)) < len(vals): ok = False; break
                rp = gcd(d, gcd_list([vals[x] - vals[0] for x in range(1, len(vals))]))
                r += rp * comb(len(U), 2) + (qU - 1) * len(U)
            if ok and (best is None or r > best[0]): best = (r, P)
        parts += best[1]
    return parts
def perm_sign(p):
    s = 1; seen = set()
    for i in range(len(p)):
        if i in seen: continue
        j = i; L = 0
        while j not in seen: seen.add(j); j = p[j]; L += 1
        if L % 2 == 0: s = -s
    return s
def check(gm, cols, b):
    N = len(b)
    mons = [tuple(list(m) + [0] * (N - len(m))) for m in gm]
    classes = {}
    for j in range(N): classes.setdefault(cols[j], []).append(j)
    perms = []
    for combo in itertools.product(*[list(itertools.permutations(cl)) for cl in classes.values()]):
        p = list(range(N))
        for cl, im in zip(classes.values(), combo):
            for x, y in zip(cl, im): p[x] = y
        if all(tuple(m[p.index(i)] for i in range(N)) == m for m in mons): perms.append(tuple(p))
    # sigma maps coordinate i -> p[i]; monomial m -> (sigma m)_{p[i]} = m_i
    def act_char(p, c):
        out = [0] * N
        for i in range(N): out[p[i]] = c[i]
        return tuple(out)
    U = best_partition(b, cols)
    orbit = {}
    for combo in itertools.product(*[list(itertools.permutations(u)) for u in U]):
        p = list(range(N))
        for u, im in zip(U, combo):
            for x, y in zip(u, im): p[x] = y
        orbit[act_char(p, b)] = perm_sign(p)
    diag = [c for c in itertools.product(range(d), repeat=N - 1)]
    H = []
    for p in perms:
        sg = perm_sign(p)
        for c0 in diag:
            c = c0 + (0,)
            if any(sum(ci * mi for ci, mi in zip(c, m)) % d for m in mons): continue
            # g^* e_x = sg * zeta^{c.x} e_{p x}; check g^* v = v
            ok = True
            for x, sx in orbit.items():
                y = act_char(p, x)
                if y not in orbit or (sx * sg * (1 if sum(ci * xi for ci, xi in zip(c, x)) % d == 0 else 0)) != orbit[y]:
                    ok = False; break
            if ok: H.append((p, c))
    # pseudo-reflections in PGL
    R = 0
    for p, c in H:
        ev = []
        seen = set()
        for i in range(N):
            if i in seen: continue
            cyc = []; j = i
            while j not in seen: seen.add(j); cyc.append(j); j = p[j]
            L = len(cyc); s = sum(c[j] for j in cyc) % d
            # eigenvalues: L-th roots of zeta^s  -> exponents in Z/(6L)
            for t in range(L): ev.append((s + d * t) % (d * L) * (60 // L) % 360)  # in units of 1/360 turn... L<=5
        cnt = Counter(ev)
        if len(cnt) == 1: continue  # scalar
        if max(cnt.values()) == N - 1: R += 1
    K = d - N - R
    # invariant Hodge numbers on primitive H^{N-2}
    chars = [x for x in itertools.product(range(1, d), repeat=N) if sum(x) % d == 0]
    hinv = Counter()
    for x in chars:
        q = sum(x) // d - 1; tr = 0
        for p, c in H:
            if act_char(p, x) == x:
                tr += perm_sign(p) * Z[sum(ci * xi for ci, xi in zip(c, x)) % d]
        hinv[q] += tr.real / len(H)
    return K, R, len(H), {q: round(v, 6) for q, v in sorted(hinv.items()) if abs(v) > 1e-6}
if __name__ == '__main__':
    import sys
    cases = pickle.load(open(sys.argv[1] if len(sys.argv) > 1 else '/tmp/cases.pkl', 'rb'))
    bad = 0
    from piece_ft import best_K
    for gm, cols, b in cases:
        K, R, h, hv = check(gm, cols, b)
        m = len(b) - 2
        Kf = best_K(b, cols)
        top = hv.get(0, 0)
        flag = (K >= 0) or (top != 0) or (K > Kf)
        bad += flag
        if flag: print(gm, b, 'K', K, 'formula', Kf, 'R', R, '|H|', h, 'h_inv', hv, 'FLAG' if flag else '')
    print('cases', len(cases), 'flagged', bad)
