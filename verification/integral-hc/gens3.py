"""Add type-3 cycles T (Braun-Fortin-Lopez Garcia-Villaflor, arXiv:2401.00470, eq. 2.17)."""
import numpy as np, itertools, pickle, sympy as sp
from ihc_core import *
x0,x1,x2,x3,x4,x5 = X
rho = sp.root(2,3); I = sp.I
p, q = x1**3+x2**3, x4**3+x5**3
T = [x0**2-rho*x1*x2, x0**4+rho*x0**2*x1*x2+rho**2*x1**2*x2**2,
     x3**2-rho*x4*x5, x3**4+rho*x3**2*x4*x5+rho**2*x4**2*x5**2,
     p+I*q, p-I*q]
print('CI', check_ci(T))
gens = pickle.load(open('/tmp/gens2.pkl','rb'))
jd = jac_dict(T); seen=set()
for pi in itertools.permutations(range(6)):
    v = phi_int(permute_dict(jd, pi)); key=v.tobytes()
    if key in seen: continue
    seen.add(key); gens[('T',pi)] = v
print('T perms', len(seen))
pickle.dump(gens, open('/tmp/gens3.pkl','wb'))
