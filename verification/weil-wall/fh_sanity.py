"""FH re-check over p = 32003 with fresh coefficients (seeds 101..505) on all accepted pieces.  Usage: fh_sanity.py fh_outputs..."""
import sys
import linear_var as LV, knorrer as KN
LV.P = KN.P = 32003
from close_pieces import piece_chars
from fib_hodge import fh
chars = bad = 0
for fn in sys.argv[1:]:
    for line in open(fn):
        cnt, ok, rest = line.split(' ', 2)
        if ok != '1': continue
        left, bv, _ = rest.split(' | ', 2)
        gm = [tuple(int(c) for c in m) for m in left.split()]; bvec = tuple(int(c) for c in bv)
        N = len(bvec); cols = tuple(tuple(mm[i] for mm in gm) if i < len(gm[0]) else tuple(0 for _ in gm) for i in range(N))
        for b in piece_chars(gm, bvec):
            chars += 1; r = fh(b, cols, gm, N, seeds=(101, 202, 303, 404, 505))
            if r[0] != 'FH': bad += 1; print('FLAG', left, bv, b, r, flush=True)
print('characters', chars, 'flags', bad)
