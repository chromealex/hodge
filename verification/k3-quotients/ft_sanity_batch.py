"""Run the independent FT check (ft_sanity.py) on every class of several families; results cached per group."""
import sys, os
from collections import Counter
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(HERE, '..', 'atlas-general'))
from components import Setting
import ft_sanity
jobs = {'B12': (12, [(k, k, k, 4 - k, 4 - k, 4 - k) for k in range(5)]), 'p10a': (10, [(6, 2, 1, 1, 0, 0)]),
        'p10b': (10, [(4, 2, 2, 1, 1, 0)]), 'p12t': (12, [(3, 3, 3, 1, 1, 1)])}
for name in sys.argv[1:]:
    d, S = jobs[name]; st = Setting(d, 6); Pidx, _ = st.P(S)
    cache = {}; out = Counter()
    for i in Pidx:
        a = tuple(int(x) for x in st.C[i])
        G, Us = ft_sanity.build(d, S, a)
        key = frozenset(G)
        if key not in cache:
            r = ft_sanity.check(d, S, a, skip31=True); cache[key] = (r['K'], r['h40_inv'])
        K, h40 = cache[key]
        out[('K<0' if K < 0 else 'K>=0', 'h40inv=%d' % h40)] += 1
    print(name, d, S, 'classes', len(Pidx), dict(out), 'groups', len(cache), flush=True)
