import numpy as np, sympy as sp, itertools, collections
from ihc_core import *
exec(open('calib_planes_small.py').read().split("planes = {")[0])
def J(ks, match=((0,1),(2,3),(4,5))): return jac_dict(plane(match,ks))
J0 = J((0,0,0))
def raw(Ja,Jb): return sum(c*Jb.get(tuple(4-np.array(g)),0) for g,c in Ja.items())
s0 = raw(J0,J0); K = (21-1/6)/s0
cnt=collections.Counter()
for ks in itertools.product(range(6),repeat=3):
    m = sum(k==0 for k in ks)-1
    cnt[(m, np.round(1/6+K*raw(J0,J(ks)),6))]+=1
print(sorted(cnt.items(), key=str))
print('K',K)
