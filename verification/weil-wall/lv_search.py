"""For characters failing LV/KN with the maximal PFT partition, search all admissible partitions U (equal columns,
pairwise distinct values in each U) for one whose reflection quotient passes LV or KN (Y quasi-smooth checked).
Usage: python3 lv_search.py lvkn_outputs... > search.txt"""
import sys, ast, random, itertools
from close_pieces import piece_chars
from piece_ft import set_partitions
from linear_var import analyse, rewrite
from knorrer import knorrer, y_quasismooth
def partitions(b, cols):
    N = len(b); classes = {}
    for j in range(N): classes.setdefault(cols[j], []).append(j)
    per = []
    for cl in classes.values():
        opts = [P for P in set_partitions(cl) if all(len(set(b[i] for i in u)) == len(u) for u in P)]
        per.append(opts)
    for combo in itertools.product(*per):
        yield [u for P in combo for u in P]
def test(b, cols, gm, rng, U):
    r = analyse(b, cols, gm, rng, U)
    if r[0] == 'LV' and r[4] <= 0 and r[3] < 0 and r[5] == len(r[1]) - 3: tag = 'LV'
    else:
        W, G = rewrite(b, cols, gm, rng, U); k = knorrer(W, G)
        if not (k[0] == 'KN' and k[3] <= 0): return None
        tag = 'KN'
    W, G = rewrite(b, cols, gm, rng, U)
    return (tag, W, U) if y_quasismooth(W, G) else None
rng = random.Random(7); acc = tot = 0
for fn in sys.argv[1:]:
    for line in open(fn):
        cnt, ok, rest = line.split(' ', 2)
        if ok == '1': continue
        left, bv, _ = rest.split(' | ', 2)
        gm = [tuple(int(c) for c in m) for m in left.split()]; bvec = tuple(int(c) for c in bv)
        n = len(bvec); cols = tuple(tuple(mm[i] for mm in gm) if i < len(gm[0]) else tuple(0 for _ in gm) for i in range(n))
        good = True; info = []
        for b in piece_chars(gm, bvec):
            found = None
            for U in partitions(b, cols):
                found = test(b, cols, gm, rng, U)
                if found: break
            if not found: good = False; break
            info.append(found)
        tot += int(cnt); acc += int(cnt) * good
        print(cnt, int(good), left, '|', bv, '|', info, flush=True)
print('search accepted classes', acc, 'of', tot)
