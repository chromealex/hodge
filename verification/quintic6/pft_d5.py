"""PFT (weil-wall WW-2) on the quintic sixfold residual after J|JF: the weil-wall piece code with d = 5.
Usage: python3 pft_d5.py residual_jf_d5_n8.txt"""
import sys, os
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'weil-wall'))
import classify_pieces, piece_ft, close_pieces
for mod in (classify_pieces, piece_ft, close_pieces): mod.d = 5
from collections import Counter
T = Counter(); ex = {}; tot = acc = 0; percomp = []
for line in open(sys.argv[1]):
    S, _, rest = line.strip().partition(' : ')
    mons = [tuple(int(c) for c in m) for m in S.split()]
    ca = 0; cw = rest.split()
    for w in cw:
        a = tuple(int(c) for c in w); tags = close_pieces.judge(mons, a)
        good = all(t[0] in ('ok', 'PFT') for t in tags); acc += good; ca += good; tot += 1
        key = (good, tuple(sorted(t for t in tags if t[0] != 'ok'))); T[key] += 1; ex.setdefault(key, w)
    percomp.append((S, len(cw), ca))
for c in percomp: print('  %-36s residual %4d  PFT %4d' % c)
print('classes', tot, 'PFT accepted', acc)
for k, v in T.most_common(): print(v, k, ex[k])
