import numpy as np, pickle, collections
from ihc_core import *
gens = pickle.load(open('/tmp/gens3.pkl','rb'))
M = idem_coeffs()
a0 = (-A5.sum(1)) % 6
full_a = np.column_stack([a0, A5])
hodge = (a0 != 0) & (full_a.sum(1) == 18)
print('hodge chars', hodge.sum())
vals = {k: M @ v for k, v in gens.items()}
def supp(keys): 
    s = np.zeros(len(A5), bool)
    for k in keys: s |= abs(vals[k]) > 1e-9
    return s
sp_ = supp([k for k in gens if k[0]=='plane']); sa = supp([k for k in gens if k[0]=='aoki'])
print('outside hodge?', ((sp_|sa) & ~hodge).sum())
sx = {t: supp([k for k in gens if k[0]==t]) for t in ('I','II','C','T')}
for t in sx: print(t, sx[t].sum())
sa = sa|sx['I']|sx['II']|sx['C']|sx['T']
print('planes', sp_.sum(), 'union', (sp_|sa).sum())
miss = hodge & ~(sp_|sa)
print('missing', miss.sum())
# classify missing by sorted full char
c = collections.Counter(tuple(sorted(x)) for x in full_a[miss])
print(c)
pickle.dump(vals, open('/tmp/vals.pkl','wb'))
