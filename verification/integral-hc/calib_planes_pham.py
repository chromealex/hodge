import numpy as np, sympy as sp, itertools, collections
from ihc_core import *
exec(open('calib_planes_small.py').read().split("planes = {")[0])
V0 = vec(plane(((0,1),(2,3),(4,5)),(0,0,0)))
cnt = collections.Counter()
for ks in itertools.product(range(6),repeat=3):
    v = vec(plane(((0,1),(2,3),(4,5)),ks))
    m = sum(k==0 for k in ks)-1
    cnt[(m, round(pairing(V0,v,M).real,4))]+=1
print(sorted(cnt.items()))
