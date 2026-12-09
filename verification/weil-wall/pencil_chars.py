"""Character test for criterion FP (pencil of hyperplane sections x1 = lambda x0 of Y, PROOFS WW-9 draft).
Fibre F_lambda = Y ∩ {x1 = lambda x0} ⊂ P(1, W without x0, x1), coordinates mu (char c(x0)), others; degree 6.
Gamma: diagonal symmetries with c(x0) = c(x1).  bad characters: m = 5 (fibre dim 4) -> all of H^4_prim except (2,2);
m = 6 (fibre dim 5) -> all of H^5.  Tries every pair of weight-1 coordinates.  Prints per piece and a tally."""
import sys
from collections import defaultdict, Counter
from close_pieces import piece_chars
from linear_var import invariants
from fibre_chars import coord_chars
from fib_hodge import rref, canon, unc
import os
ALLW = os.environ.get('ALLW') == '1'
def series(ws, chis, N, tmax, M2, M3, d):
    S = {(0, canon([0] * N, M2, M3)): 1}
    def add(c, chi, j): return canon([a + j * x for a, x in zip(unc(c), chi)], M2, M3)
    for w, chi in zip(ws, chis):
        out = defaultdict(int)
        for (t, c), k in S.items():
            j = 0
            while t + j * w <= tmax: out[(t + j * w, add(c, chi, j))] += k; j += 1
        S = {kk: v for kk, v in out.items() if v}
    for w, chi in zip(ws, chis):
        out = defaultdict(int)
        for (t, c), k in S.items():
            out[(t, c)] += k
            if t + d - w <= tmax: out[(t + d - w, add(c, [-x for x in chi], 1))] -= k
        S = {kk: v for kk, v in out.items() if v}
    assert all(v > 0 for v in S.values()), 'not a regular sequence (characters)'
    return S
def fp_pairs(b, cols, gm, N):
    inv = invariants(b, cols); W = [w for w, _ in inv]; ch, cons = coord_chars(b, cols, N)
    m = N - 2
    good = []
    for i0 in range(len(W)):
        for i1 in range(len(W)):
            if i1 <= i0 or W[i0] != W[i1] or (W[i0] != 1 and not ALLW): continue
            gens = [list(mm) + [0] * (N - len(mm)) for mm in gm] + cons + [[1] * N] + [[p - q for p, q in zip(ch[i1], ch[i0])]]
            M2, M3 = rref(gens, 2), rref(gens, 3)
            fw = [W[i0]] + [W[j] for j in range(len(W)) if j not in (i0, i1)]
            fc = [ch[i0]] + [ch[j] for j in range(len(W)) if j not in (i0, i1)]
            n = len(fw) - 2; sw = sum(fw); tot = [sum(c[i] for c in fc) for i in range(N)]
            S = series(fw, fc, N, (n + 1) * 6 - sw, M2, M3, 6)
            bad = set()
            for q in range(n + 1):
                if n == 4 and q == 2: continue
                t = (q + 1) * 6 - sw
                for (tt, c), k in S.items():
                    if tt == t: bad.add(canon([x + y for x, y in zip(unc(c), tot)], M2, M3))
            if canon(list(b), M2, M3) not in bad: good.append((i0, i1))
    return W, good
if __name__ == '__main__':
    C = Counter()
    for line in open(sys.argv[1]):
        cnt, ok, rest = line.split(' ', 2)
        if ok == '1': continue
        left, bv, _ = rest.split(' | ', 2)
        gm = [tuple(int(c) for c in m) for m in left.split()]; bvec = tuple(int(c) for c in bv)
        N = len(bvec); cols = tuple(tuple(mm[i] for mm in gm) if i < len(gm[0]) else tuple(0 for _ in gm) for i in range(N))
        res = [fp_pairs(b, cols, gm, N) for b in piece_chars(gm, bvec)]
        okp = all(r[1] for r in res)
        C[(N - 2, tuple(sorted(res[0][0])), okp)] += int(cnt)
        print(cnt, int(okp), left, '|', bv, '|', [(r[0], r[1]) for r in res], flush=True)
    for k, v in sorted(C.items(), key=str): print('#', v, k, file=sys.stderr)
