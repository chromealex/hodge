"""Criterion JW (PROOFS WW-10): m = 5 piece with LV carrier Z of K_Z = 0, joined with the 2-variable block.
X = {f_B1 + f_B2}, B1 = 6 variables (+ u), B2 = the other 2 variables (curve C = {f_B2 + u'^6}).
If in Y_b = V_B1/H_b the coordinate u (weight 1) occurs only as u^6 and not in A (G = vA + B, Z = {A = B = 0}),
then Z = {A = 0, B' + u^6 = 0} and the Shioda-Katsura join of Z and C is W = {A = 0, B'(x) + f_B2(y) = 0} ⊂ P(W_Z \\ u, 1, 1),
a 4-fold with K_W = K_Z - 1 = -1 (Fano).  Checks (random coefficients): Z quasi-smooth CI with K_Z = 0, u-condition,
W quasi-smooth CI of dimension 4, K_W < 0.  Usage: join_w.py residual_components.txt  (lines 'S : classes')."""
import sys, random
import os
import linear_var as LV
if os.environ.get('P32003'):
    import knorrer as KN
    LV.P = KN.P = 32003
from classify_pieces import groups_of
from close_pieces import piece_chars
from linear_var import rewrite, invariants, singular_check
d = 6
SEEDS = (101, 202, 303, 404, 505) if os.environ.get('P32003') else (3, 5, 7)
def jw(b, cols, gm, N, mons2, seeds=None):
    seeds = seeds or SEEDS
    P = LV.P
    inv = invariants(b, cols)
    iu = next((k for k, (w, pol) in enumerate(inv) if w == 1 and list(pol) == [tuple([0] * (N - 1) + [1])]), None)
    if iu is None: return ('noU',)
    last = None
    for sd in seeds:
        rng = random.Random(sd * 1000003 + sum(b) * 31 + b[0])
        W, G = rewrite(b, cols, gm, rng); n = len(W)
        if any(mo[iu] not in (0, 6) or (mo[iu] == 6 and sum(mo) != 6) for mo in G): return ('uMixed', W)
        for v in range(n):
            if v == iu or max(mo[v] for mo in G) != 1: continue
            A = {tuple(x for j, x in enumerate(mo) if j != v): c for mo, c in G.items() if mo[v] == 1}
            B = {tuple(x for j, x in enumerate(mo) if j != v): c for mo, c in G.items() if mo[v] == 0}
            Wz = [w for j, w in enumerate(W) if j != v]; ju = iu - (iu > v)
            if any(mo[ju] for mo in A): continue
            KZ = (6 - W[v]) + 6 - sum(Wz)
            if KZ != 0: last = ('K', KZ); continue
            nz = [f'z{j}' for j in range(n - 1)]
            sd1, zd1 = singular_check(Wz, A, B, nz)
            if not (sd1 <= 0 and zd1 == n - 3): last = ('Zsing',); continue
            # W: drop u, add y0, y1 (weight 1); B' + f_B2(y)
            keep = [j for j in range(n - 1) if j != ju]
            def tr(pol): return {tuple(mo[j] for j in keep) + (0, 0): c for mo, c in pol.items() if mo[ju] == 0}
            A2 = tr(A); B2 = tr(B)
            f2 = {(0,) * len(keep) + (6, 0): 1, (0,) * len(keep) + (0, 6): 1}
            for m2 in mons2: f2[(0,) * len(keep) + tuple(m2)] = rng.randrange(1, P)
            for k, c in f2.items(): B2[k] = (B2.get(k, 0) + c) % P
            Ww = [Wz[j] for j in keep] + [1, 1]; KW = (6 - W[v]) + 6 - sum(Ww)
            nw = [f'w{j}' for j in range(len(Ww))]
            sd2, zd2 = singular_check(Ww, A2, B2, nw)
            if KW < 0 and sd2 <= 0 and zd2 == len(Ww) - 2: return ('JW', W, v, KW, sd)
            last = ('Wsing', sd2, zd2, KW)
    return last or ('noLV',)
if __name__ == '__main__':
    comps = full = tot = acc = 0
    cache = {}
    for line in open(sys.argv[1]):
        S, _, rest = line.strip().partition(' : ')
        mons = [tuple(int(c) for c in m) for m in S.split()]; comps += 1; left = 0
        for w in rest.split():
            a = tuple(int(c) for c in w); tot += 1; good = True
            gs = [g for g in groups_of(mons)]
            for g in gs:
                gm = tuple(tuple(m[i] for i in g) for m in mons if any(m[i] for i in g))
                if not gm: continue
                k = (-sum(a[i] for i in g)) % d
                bvec = tuple([a[i] for i in g] + ([k] if k else []))
                if len(bvec) - 2 < 5: continue
                other = [i for i in range(len(a)) if i not in g]
                if len(g) != 6 or len(other) != 2: good = False; break
                mons2 = tuple(sorted(tuple(m[i] for i in other) for m in mons if all(m[i] == 0 for i in g) and any(m[i] for i in other)))
                key = (gm, bvec, mons2)
                if key not in cache:
                    N = len(bvec); cols = tuple(tuple(mm[i] for mm in gm) if i < len(gm[0]) else tuple(0 for _ in gm) for i in range(N))
                    res = [jw(bb, cols, gm, N, mons2) for bb in piece_chars(list(gm), bvec)]
                    cache[key] = all(r[0] == 'JW' for r in res)
                    print('#', S, '|', bvec, '|', res[:2], flush=True)
                good = good and cache[key]
            acc += good; left += not good
        full += left == 0
        print('component', S, 'left', left, flush=True)
    print('components', comps, 'fully closed', full, '| classes', tot, 'accepted', acc)
