"""Classify residual classes (dump lines 'S : a a a ...') of sextic sixfold components.
Variable groups = connected components of the graph joining variables that occur in a common monomial of S.
split: every group has sum a_i = 0 mod 6 (class = product of Hodge pieces of the group factors);
join : some group sum != 0 (class pairs pieces of different group factors, Shioda-Katsura join; Weil-type candidates).
Also: decomposable (pairing into a_i + a_j = 6) or not. Usage: python3 classify_residual.py dumpfiles..."""
import sys
from collections import Counter
d = 6
C = Counter(); comps = 0
for fn in sys.argv[1:]:
    for line in open(fn):
        S, _, rest = line.partition(' : ')
        mons = [tuple(int(c) for c in m) for m in S.split()]
        par = list(range(8))
        def f(x):
            while par[x] != x: x = par[x]
            return x
        for m in mons:
            vs = [i for i in range(8) if m[i]]
            for v in vs[1:]: par[f(v)] = f(vs[0])
        groups = {}
        for i in range(8): groups.setdefault(f(i), []).append(i)
        comps += 1
        for w in rest.split():
            a = tuple(int(c) for c in w)
            join = any(sum(a[i] for i in g) % d for g in groups.values())
            cnt = Counter(a); dec = all(cnt[x] == cnt[d - x] for x in cnt) and cnt[3] % 2 == 0
            C[('join' if join else 'split', 'decomposable' if dec else 'indecomposable')] += 1
print('components', comps, 'residual classes', sum(C.values()))
for k, v in C.most_common(): print(' ', k, v)
