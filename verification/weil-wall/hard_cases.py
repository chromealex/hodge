"""Remaining (non-PFT) classes: write 'S : classes' dump of them and collect their hard pieces (m = 5, 6).
Usage: hard_cases.py dumps... outprefix"""
import sys, pickle
from collections import Counter
from close_pieces import judge, piece_chars
from classify_pieces import groups_of
d = 6
out = sys.argv[-1]; fh = open(out + '_dump.txt', 'w')
pieces = Counter(); blocks = Counter()
for line in [l for fn in sys.argv[1:-1] for l in open(fn)]:
    S, _, rest = line.strip().partition(' : ')
    if not rest.strip(): continue
    mons = [tuple(int(c) for c in m) for m in S.split()]
    keep = []
    for w in rest.split():
        a = tuple(int(c) for c in w)
        if all(t[0] in ('ok', 'PFT') for t in judge(mons, a)): continue
        keep.append(w)
        for g in groups_of(mons):
            gm = tuple(tuple(m[i] for i in g) for m in mons if any(m[i] for i in g))
            if not gm: continue
            k = (-sum(a[i] for i in g)) % d
            bvec = tuple([a[i] for i in g] + ([k] if k else []))
            if len(bvec) - 2 >= 5:
                pieces[(gm, bvec)] += 1; blocks[(gm, k != 0)] += 1
    if keep: fh.write(S + ' : ' + ' '.join(keep) + '\n')
pickle.dump((pieces, blocks), open(out + '_pieces.pkl', 'wb'))
print('distinct hard pieces', len(pieces), 'distinct blocks', len(blocks))
for (gm, u), c in blocks.most_common(30): print(c, 'u' if u else 'split', len(gm[0]), ' '.join(''.join(map(str, m)) for m in gm))
