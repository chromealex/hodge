"""Tally of pieces left after LV/KN/CU/DC by (m, weights of Y_b, LV verdict), weighted by class count.
Usage: remaining_types.py fails.txt accepted_outputs...  (writes remaining_pieces.txt)"""
import sys, random
from collections import Counter
from close_pieces import piece_chars
from linear_var import rewrite, analyse
acc = set()
for fn in sys.argv[2:]:
    for line in open(fn):
        cnt, ok, rest = line.split(' ', 2); left, bv, _ = rest.split(' | ', 2)
        if ok == '1': acc.add((left.strip(), bv.strip()))
C = Counter(); rng = random.Random(1)
out = open('remaining_pieces.txt', 'w')
for line in open(sys.argv[1]):
    cnt, ok, rest = line.split(' ', 2); left, bv, _ = rest.split(' | ', 2)
    if (left.strip(), bv.strip()) in acc: continue
    out.write(line)
    gm = [tuple(int(c) for c in m) for m in left.split()]; bvec = tuple(int(c) for c in bv.strip())
    n = len(bvec); cols = tuple(tuple(mm[i] for mm in gm) if i < len(gm[0]) else tuple(0 for _ in gm) for i in range(n))
    for b in piece_chars(gm, bvec):
        W, G = rewrite(b, cols, gm, rng); r = analyse(b, cols, gm, rng)
        C[(n - 2, tuple(sorted(W)), r[0] if r[0] != 'LV' else f'LV K={r[3]} s={r[4]}')] += int(cnt); break
for k, v in C.most_common(30): print(v, k)
