"""Run LV then KN on every character of every hard piece; also check quasi-smoothness of Y (affine cone singular only
at 0).  Output per piece: cnt ok gm | bvec | per-char verdicts.  PART/NPART/OUT env as linear_var.py."""
import sys, os, pickle, random
from close_pieces import piece_chars
from linear_var import analyse, rewrite
from knorrer import knorrer, y_quasismooth
pieces, blocks = pickle.load(open(sys.argv[1], 'rb'))
items = sorted(pieces.items(), key=lambda kv: (-kv[1], str(kv[0])))
part, npart = int(os.environ.get('PART', 0)), int(os.environ.get('NPART', 1))
items = items[part::npart]
rng = random.Random(1000 + part)
out = open(os.environ.get('OUT', 'lvkn.txt'), 'w'); acc = tot = 0
for (gm, bvec), cnt in items:
    n = len(bvec)
    cols = tuple(tuple(mm[i] for mm in gm) if i < len(gm[0]) else tuple(0 for _ in gm) for i in range(n))
    ok = True; info = []
    for b in piece_chars(list(gm), bvec):
        r = analyse(b, cols, gm, rng)
        good = r[0] == 'LV' and r[4] <= 0 and r[3] < 0 and r[5] == len(r[1]) - 3
        tag = 'LV' if good else None
        if not good:
            W, G = rewrite(b, cols, gm, rng)
            k = knorrer(W, G)
            if k[0] == 'KN' and k[3] <= 0: tag = 'KN'
            else: info.append(('fail', r[:2], k)); ok = False; break
        W, G = rewrite(b, cols, gm, rng)
        if not y_quasismooth(W, G): info.append(('Ynotqs', W)); ok = False; break
        info.append((tag, W))
    acc += cnt * ok; tot += cnt
    out.write(f"{cnt} {int(ok)} {' '.join(''.join(map(str, m)) for m in gm)} | {''.join(map(str, bvec))} | {info}\n"); out.flush()
print('pieces', len(items), 'accepted classes', acc, 'of', tot, flush=True)
