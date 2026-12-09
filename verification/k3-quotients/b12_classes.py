"""Persistent classes of the d=12 component  sum x_i^12 + B(x0x1x2, x3x4x5), B binary quartic."""
import sys, os
from collections import Counter
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, '..', 'atlas-general'))
from components import Setting
d = 12; st = Setting(d, 6)
S = [(k, k, k, 4 - k, 4 - k, 4 - k) for k in range(5)]
Pidx, _ = st.P(S)
P = [tuple(int(x) for x in st.C[i]) for i in Pidx]
print(len(P))
c = Counter((sum(a[:3]) , sum(a[3:]) ) for a in P); print('triple sums', sorted(c.items()))
c = Counter(tuple(sorted(a[:3])) for a in P); print('first-triple multisets', len(c))
import pickle; pickle.dump(P, open('/tmp/b12.pkl', 'wb'))
for a in P[:40]: print(a)
