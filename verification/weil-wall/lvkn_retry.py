"""Retry pieces that failed LV/KN only because one random coefficient draw gave a non-quasi-smooth Y (seeds 1..5)."""
import sys, random
from close_pieces import piece_chars
from linear_var import analyse, rewrite
from knorrer import knorrer, y_quasismooth
for fn in sys.argv[1:]:
    for line in open(fn):
        if 'Ynotqs' not in line: continue
        cnt, ok, rest = line.split(' ', 2); left, bv, _ = rest.split(' | ', 2)
        gm = [tuple(int(c) for c in m) for m in left.split()]; bvec = tuple(int(c) for c in bv)
        n = len(bvec); cols = tuple(tuple(mm[i] for mm in gm) if i < len(gm[0]) else tuple(0 for _ in gm) for i in range(n))
        good = True; info = []
        for b in piece_chars(gm, bvec):
            res = None
            for seed in range(1, 6):
                rng = random.Random(seed * 7919 + hash(b) % 1000)
                r = analyse(b, cols, gm, rng)
                if r[0] == 'LV' and r[4] <= 0 and r[3] < 0 and r[5] == len(r[1]) - 3: tag = 'LV'
                else:
                    W, G = rewrite(b, cols, gm, rng); k = knorrer(W, G)
                    if not (k[0] == 'KN' and k[3] <= 0): continue
                    tag = 'KN'
                W, G = rewrite(b, cols, gm, rng)
                if y_quasismooth(W, G): res = (tag, W, seed); break
            if not res: good = False; info.append(('fail', b)); break
            info.append(res)
        print(cnt, int(good), left, '|', bv, '|', info, flush=True)
