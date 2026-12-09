"""Class/component totals after LV+KN: hard_dump (post-PFT residual 'S : classes') + lvkn outputs.
Usage: lvkn_components.py hard_dump.txt lvkn_outputs..."""
import sys
from classify_pieces import groups_of
d = 6
ok = {}
for fn in sys.argv[2:]:
    for line in open(fn):
        cnt, good, rest = line.split(' ', 2); left, bv, _ = rest.split(' | ', 2)
        ok[(tuple(tuple(int(c) for c in m) for m in left.split()), tuple(int(c) for c in bv))] = good == '1'
comps = full = tot = acc = 0; residual = []
for line in open(sys.argv[1]):
    S, _, rest = line.strip().partition(' : ')
    mons = [tuple(int(c) for c in m) for m in S.split()]; comps += 1; left = []
    for w in rest.split():
        a = tuple(int(c) for c in w); tot += 1; good = True
        for g in groups_of(mons):
            gm = tuple(tuple(m[i] for i in g) for m in mons if any(m[i] for i in g))
            if not gm: continue
            k = (-sum(a[i] for i in g)) % d
            bvec = tuple([a[i] for i in g] + ([k] if k else []))
            if len(bvec) - 2 >= 5: good = good and ok[(gm, bvec)]
        acc += good
        if not good: left.append(w)
    full += not left
    if left: residual.append(S + ' : ' + ' '.join(left))
print('components', comps, 'fully closed by LV/KN', full, '| classes', tot, 'accepted', acc, 'left', tot - acc)
open('residual_after_lvkn_d6_n8.txt', 'w').write('\n'.join(residual) + '\n')
