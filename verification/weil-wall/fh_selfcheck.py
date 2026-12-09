"""Self-check of the character convention of fib_hodge.py: run the same equivariant Jacobian-ring computation on Y itself
(weights W, degree 6, group = all diagonal symmetries acting diagonally on the invariants) and verify that the piece
character b sits only in the Hodge slots of the piece: q in {2, 3} for m = 5 ((3,2) + (2,3)), q = 3 for m = 6.
Usage: fh_selfcheck.py fh_outputs...  (checks every accepted character)"""
import sys
from collections import defaultdict
from close_pieces import piece_chars
from linear_var import invariants
from fibre_chars import coord_chars
from fib_hodge import rref, canon, unc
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
    assert all(v > 0 for v in S.values())
    return S
tot = bad = 0
for fn in sys.argv[1:]:
    for line in open(fn):
        cnt, ok, rest = line.split(' ', 2)
        if ok != '1': continue
        left, bv, _ = rest.split(' | ', 2)
        gm = [tuple(int(c) for c in m) for m in left.split()]; bvec = tuple(int(c) for c in bv)
        N = len(bvec); cols = tuple(tuple(mm[i] for mm in gm) if i < len(gm[0]) else tuple(0 for _ in gm) for i in range(N))
        m = N - 2
        for b in piece_chars(gm, bvec):
            inv = invariants(b, cols); W = [w for w, _ in inv]; ch, cons = coord_chars(b, cols, N)
            gens = [list(mm) + [0] * (N - len(mm)) for mm in gm] + cons + [[1] * N]
            M2, M3 = rref(gens, 2), rref(gens, 3)
            sw = sum(W); totc = [sum(c[i] for c in ch) for i in range(N)]
            S = series(W, ch, N, (m + 1) * 6 - sw, M2, M3, 6)
            cb = canon(list(b), M2, M3); slots = {}
            for q in range(m + 1):
                t = (q + 1) * 6 - sw
                mult = sum(k for (tt, c), k in S.items() if tt == t and canon([x + y for x, y in zip(unc(c), totc)], M2, M3) == cb)
                if mult: slots[q] = mult
            good = set(slots) <= ({2, 3} if m == 5 else {3}) and slots
            tot += 1; bad += not good
            if not good: print('FLAG', left, bv, b, W, slots, flush=True)
print('characters', tot, 'flags', bad)
