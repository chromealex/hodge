"""Spot check of DC acceptances (WW-6) with another prime (32003) and fresh coefficients:
for a random sample of accepted pieces, every character is re-rewritten and dc_check + quasi-smoothness recomputed.
Usage: dc_sanity.py N dc_outputs...   (a character passes if any of 5 seeds passes: smoothness is open)"""
import sys, random
import linear_var as LV
import knorrer as KN
import double_cubic as DC
LV.P = KN.P = DC.P = 32003
from close_pieces import piece_chars
from linear_var import rewrite
from double_cubic import dc_check
from knorrer import y_quasismooth
n = int(sys.argv[1]); acc = []
for fn in sys.argv[2:]:
    for line in open(fn):
        cnt, ok, rest = line.split(' ', 2)
        if ok == '1': acc.append(rest)
random.Random(2026).shuffle(acc)
chars = bad = 0
for rest in acc[:n]:
    left, bv, _ = rest.split(' | ', 2)
    gm = [tuple(int(c) for c in m) for m in left.split()]; bvec = tuple(int(c) for c in bv)
    N = len(bvec); cols = tuple(tuple(mm[i] for mm in gm) if i < len(gm[0]) else tuple(0 for _ in gm) for i in range(N))
    for b in piece_chars(gm, bvec):
        chars += 1; good = False
        for sd in [101, 202, 303, 404, 505]:
            W, G = rewrite(b, cols, gm, random.Random(sd * 7919 + sum(b)))
            r = dc_check(W, G)
            if r[0] == 'DC' and r[1] <= 0 and y_quasismooth(W, G): good = True; break
        if not good: bad += 1; print('FLAG', left, bv, b, r, flush=True)
print('pieces', min(n, len(acc)), 'characters', chars, 'flags', bad)
