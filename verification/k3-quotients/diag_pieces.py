"""Statistics of block pieces (dim, type p, sum g - d) over persistent classes of an atlas."""
import sys, os, pickle
from collections import Counter
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, '..', 'atlas-general'))
from components import Setting
from coverage_j import blocks
from coverage_k3 import piece_info
d, n = int(sys.argv[1]), int(sys.argv[2]); st = Setting(d, n)
D = pickle.load(open(os.path.join(HERE, '..', 'atlas-general', f'components_d{d}_n{n}.pkl'), 'rb'))
lim = int(sys.argv[3]) if len(sys.argv) > 3 else 10**9
c = Counter(); sig = Counter()
for kk, (s, p, S) in list(D.items())[:lim]:
    Pidx, _ = st.P(S)
    bl = blocks(S, n)
    for ai in Pidx:
        a = st.C[ai]; tags = []
        for B in bl:
            ab, ch, dim, pp, gs = piece_info(st, S, B, a)
            c[(dim, pp, sum(gs) - d)] += 1
            tags.append((dim, pp))
        sig[tuple(sorted(tags))] += 1
print('pieces:', sorted(c.items()))
print('class signatures (top 30):'); [print('  ', k, v) for k, v in sig.most_common(30)]
