"""Criterion CU: all weights of Y_b even => P(2^N) = P^{N-1} and Y_b is a cubic hypersurface (smooth, since quasi-smooth).
For m = 6 (cubic sixfold in P^7): CH_0 = CH_1 = Q (Esnault-Levine-Viehweg / Otwinowska: C(4,2) = 6 <= 7) => HC
(Laterveer, Vial Thm 7.1). Retests failed pieces: each character must pass LV/KN or CU (with quasi-smooth Y)."""
import sys, random
from close_pieces import piece_chars
from linear_var import analyse, rewrite
from knorrer import knorrer, y_quasismooth
SEEDS = [11, 23, 37, 51, 77]
for fn in sys.argv[1:]:
    for line in open(fn):
        cnt, ok, rest = line.split(' ', 2)
        if ok == '1': continue
        left, bv, _ = rest.split(' | ', 2)
        gm = [tuple(int(c) for c in m) for m in left.split()]; bvec = tuple(int(c) for c in bv)
        n = len(bvec); cols = tuple(tuple(mm[i] for mm in gm) if i < len(gm[0]) else tuple(0 for _ in gm) for i in range(n))
        good = True; info = []
        for b in piece_chars(gm, bvec):
          done = False
          for sd in SEEDS:
            rng = random.Random(sd * 1000003 + sum(b))
            W, G = rewrite(b, cols, gm, rng)
            if all(w % 2 == 0 for w in W) and n - 2 == 6 and y_quasismooth(W, G): info.append(('CU', W, sd)); done = True; break
            r = analyse(b, cols, gm, rng)
            if r[0] == 'LV' and r[4] <= 0 and r[3] < 0 and r[5] == len(r[1]) - 3 and y_quasismooth(W, G): info.append(('LV', W, sd)); done = True; break
            if r[0] == 'nolinear' and not any(w == 3 for w in W): break
            k = knorrer(W, G)
            if k[0] == 'KN' and k[3] <= 0 and y_quasismooth(W, G): info.append(('KN', W, sd)); done = True; break
            if r[0] == 'nolinear': break
          if not done: good = False; break
        if good: print(cnt, 1, left, '|', bv, '|', info, flush=True)
