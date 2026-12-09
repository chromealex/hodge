"""WW-11: retry open pieces on smaller quotients V_B/H' (H' ⊂ H_b: singleton factors mu_q replaced by mu_q', q' | q).
The piece classes are H_b-invariant, hence H'-invariant, so they live on Y' = V_B/H' and all criteria apply verbatim.
Tries LV (K<0, Z quasi-smooth), FH, FP (any equal-weight pencil).  Usage: subquot.py pieces..."""
import sys, os, random, itertools
os.environ['ALLW'] = '1'
import linear_var as LV, fibre_chars as FCm
FCm.QOV = LV.QOV
from close_pieces import piece_chars
from pft_sanity import best_partition
from piece_ft import gcd_list
from math import gcd
from linear_var import analyse, rewrite
from knorrer import y_quasismooth
from fib_hodge import fh
from fp_check import fp
def divisors(q): return [x for x in range(1, q + 1) if q % x == 0]
def try_char(b, cols, gm, N):
    U = best_partition(b, cols); sing = []
    for u in U:
        if len(u) == 1:
            q = gcd(6, gcd_list([b[u[0]]] + list(cols[u[0]])))
            if q > 1: sing.append((u[0], q))
    for combo in itertools.product(*[divisors(q) for _, q in sing]):
        LV.QOV.clear(); LV.QOV.update({i: qq for (i, _), qq in zip(sing, combo)})
        try:
            r = analyse(b, cols, gm, random.Random(3))
            if r[0] == 'LV' and r[4] <= 0 and r[3] < 0 and r[5] == len(r[1]) - 3:
                W, G = rewrite(b, cols, gm, random.Random(3))
                if y_quasismooth(W, G): return ('LV', dict(LV.QOV), r[1])
            r = fh(b, cols, gm, N)
            if r[0] == 'FH': return ('FH', dict(LV.QOV), r)
            r = fp(b, cols, gm, N)
            if r[0] == 'FP': return ('FP', dict(LV.QOV), r)
        except AssertionError:
            continue
    LV.QOV.clear()
    return ('none',)
if __name__ == '__main__':
    for fn in sys.argv[1:]:
        for line in open(fn):
            cnt, ok, rest = line.split(' ', 2)
            if ok == '1': continue
            left, bv, _ = rest.split(' | ', 2)
            gm = [tuple(int(c) for c in m) for m in left.split()]; bvec = tuple(int(c) for c in bv)
            N = len(bvec); cols = tuple(tuple(mm[i] for mm in gm) if i < len(gm[0]) else tuple(0 for _ in gm) for i in range(N))
            res = []
            for b in piece_chars(gm, bvec):
                r = try_char(b, cols, gm, N); res.append(r)
                if r[0] == 'none': break
            print(cnt, int(all(r[0] != 'none' for r in res)), left, '|', bv, '|', res, flush=True)
