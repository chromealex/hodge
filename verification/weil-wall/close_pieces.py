"""Accept residual classes whose every Shioda-Katsura piece is handled:
 points; curves; surfaces of type (1,1); 3-folds and 4-folds (pure type, middle for 4) whose PFT quotient is klt Fano for
 every character of the piece. Odd pieces are rigid (pure type) => CM by Q(zeta_3) or Q, E-isotypic (see WEIL-WALL.md).
Usage: python3 close_pieces.py dumpfiles...  -> counts per piece signature, accepted totals."""
import sys
from collections import Counter
from classify_pieces import groups_of, span_mod
from piece_ft import best_K
d = 6
def piece_chars(gm, bvec):
    n = len(bvec)
    L = span_mod([tuple(list(m) + [0] * (n - len(m))) for m in gm], n)
    out = []
    for l in L:
        b = tuple((x + y) % d for x, y in zip(bvec, l))
        if 0 not in b: out.append(b)
    return out
def judge(mons, a):
    gs = groups_of(mons)
    tags = []
    for g in gs:
        gm = [tuple(m[i] for i in g) for m in mons if any(m[i] for i in g)]
        if not gm:
            continue  # Fermat variables: CM points
        k = (-sum(a[i] for i in g)) % d
        if k:
            bvec = tuple([a[i] for i in g] + [k]); cols = tuple(tuple(m[i] for m in gm) for i in range(len(g))) + (tuple(0 for _ in gm),)
        else:
            bvec = tuple(a[i] for i in g); cols = tuple(tuple(m[i] for m in gm) for i in range(len(g)))
        N = len(bvec); m = N - 2
        chars = piece_chars(gm, bvec)
        types = {sum(b) // d - 1 for b in chars}
        if len(types) != 1: tags.append(('VAR', m)); continue
        p = types.pop()
        if m <= 1: tags.append(('ok', m)); continue
        if m == 2 and p == 1: tags.append(('ok', m)); continue
        if m in (3, 4) and (m == 3 or 2 * p == m):
            Ks = [best_K(b, cols) for b in chars]
            tags.append(('PFT' if max(Ks) < 0 else 'noFano', m, max(Ks)))
            continue
        tags.append(('hard', m, p))
    return tags
if __name__ == '__main__':
    T = Counter(); acc = 0; tot = 0; ex = {}; comps = 0; full = 0
    lines = [l for fn in sys.argv[1:] for l in open(fn)]
    for line in lines:
        S, _, rest = line.strip().partition(' : ')
        if not rest.strip(): continue
        mons = [tuple(int(c) for c in m) for m in S.split()]
        comps += 1; cacc = 0; cw = rest.split()
        for w in cw:
            a = tuple(int(c) for c in w); tot += 1
            tags = judge(mons, a)
            good = all(t[0] in ('ok', 'PFT') for t in tags)
            acc += good; cacc += good
            key = tuple(sorted(t[:2] if t[0] != 'noFano' else t for t in tags if t[0] != 'ok'))
            T[(good, key)] += 1; ex.setdefault((good, key), (S, w))
        full += (cacc == len(cw))
    print('components with residual', comps, 'fully closed by PFT', full, '| classes', tot, 'accepted', acc)
    for k, v in T.most_common(): print(v, k, ex[k])
