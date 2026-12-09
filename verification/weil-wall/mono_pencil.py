"""Character scan for pencils {u1 = lambda * M} (u1 a coordinate of Y, M a monomial of the same weight in the other
coordinates); member = Y|_{u1 = lambda M} ⊂ P(W without u1), degree 6.  Gamma: c(u1) = c(M).  Bad characters: m = 6 ->
all of H^5 of the member; m = 5 -> non-(2,2) part of H^4_prim.  Scan only (no geometry).  Also over subquotients (QOV)."""
import sys, itertools, random
import linear_var as LV, fibre_chars as FCm
FCm.QOV = LV.QOV
from close_pieces import piece_chars
from pft_sanity import best_partition
from piece_ft import gcd_list
from math import gcd
from linear_var import invariants
from fibre_chars import coord_chars
from fib_hodge import rref, canon, unc
from pencil_chars import series
def monos(W, skip, w):
    idx = [j for j in range(len(W)) if j != skip]; out = []
    def rec(i, left, cur):
        if left == 0: out.append(dict(cur)); return
        if i == len(idx): return
        j = idx[i]
        for k in range(left // W[j] + 1):
            if k: cur[j] = k
            rec(i + 1, left - k * W[j], cur)
            cur.pop(j, None)
    rec(0, w, {}); return out
def scan(b, cols, gm, N):
    inv = invariants(b, cols); W = [w for w, _ in inv]; ch, cons = coord_chars(b, cols, N); m = N - 2
    base = [list(mm) + [0] * (N - len(mm)) for mm in gm] + cons + [[1] * N]
    hits = []
    for u1 in range(len(W)):
        for M in monos(W, u1, W[u1]):
            if len(M) == 1 and list(M.values()) == [1] and False: pass
            cM = [sum(k * ch[j][i] for j, k in M.items()) for i in range(N)]
            gens = base + [[p - q for p, q in zip(ch[u1], cM)]]
            M2, M3 = rref(gens, 2), rref(gens, 3)
            fw = [W[j] for j in range(len(W)) if j != u1]; fc = [ch[j] for j in range(len(W)) if j != u1]
            n = len(fw) - 2; sw = sum(fw); tot = [sum(c[i] for c in fc) for i in range(N)]
            try: S = series(fw, fc, N, (n + 1) * 6 - sw, M2, M3, 6)
            except AssertionError: continue
            bad = set()
            for q in range(n + 1):
                if n == 4 and q == 2: continue
                t = (q + 1) * 6 - sw
                for (tt, c), k in S.items():
                    if tt == t: bad.add(canon([x + y for x, y in zip(unc(c), tot)], M2, M3))
            if canon(list(b), M2, M3) not in bad: hits.append((u1, M, sum(fw) - 6))
    return W, hits
if __name__ == '__main__':
    for line in open(sys.argv[1]):
        cnt, ok, rest = line.split(' ', 2); left, bv, _ = rest.split(' | ', 2)
        gm = [tuple(int(c) for c in mm) for mm in left.split()]; bvec = tuple(int(c) for c in bv)
        N = len(bvec); cols = tuple(tuple(mm[i] for mm in gm) if i < len(gm[0]) else tuple(0 for _ in gm) for i in range(N))
        U = best_partition(bvec, cols)
        for b in piece_chars(gm, bvec)[:2]:
            sing = [(u[0], gcd(6, gcd_list([b[u[0]]] + list(cols[u[0]])))) for u in best_partition(b, cols) if len(u) == 1]
            sing = [(i, q) for i, q in sing if q > 1]
            for combo in itertools.product(*[[x for x in range(1, q + 1) if q % x == 0] for _, q in sing]):
                LV.QOV.clear(); LV.QOV.update({i: qq for (i, _), qq in zip(sing, combo)})
                W, hits = scan(b, cols, gm, N)
                print(bv, b, dict(LV.QOV), W, 'hits', hits[:6], flush=True)
        break
