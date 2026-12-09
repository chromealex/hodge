"""Add the Fermat (t=0) members of the Dwork families I, II, C (all S6 permutations)."""
import numpy as np, itertools, pickle, sympy as sp
from ihc_core import *
x0,x1,x2,x3,x4,x5 = X
I = sp.I
def cub(a,b,c): return a*a+b*b+c*c-a*b-b*c-c*a
def famI(lam=I):
    a,b,c = (x*x for x in X[:3]); d,e,f = (x*x for x in X[3:])
    u,v = x0*x1*x2, x3*x4*x5
    return [a+b+c, cub(a,b,c), d+e+f, cub(d,e,f), u-lam*v, 3*(u+lam*v)]
def famII(al=sp.exp(I*sp.pi/6)):
    a,b,c = x2*x3, x4*x5, x1*x1
    p,q = x2**3+x3**3, x4**3+x5**3
    return [x0-al*x1, sum(x0**(5-j)*(al*x1)**j for j in range(6)),
            p+I*q, p-I*q, a+b, -2*cub(a,b,0)]
def famC(r=sp.root(2,3), d=sp.sqrt(3)*I):
    x,y,z,a,b,c = X
    v = a*b*c; p = y**3+z**3
    q = a**4+b**4+c**4-a*a*b*b-a*a*c*c-b*b*c*c
    return [x*x-r*y*z, x**4+r*x*x*y*z+r*r*y*y*z*z, a*a+b*b+c*c, q, p+d*v, p-d*v]
gens = pickle.load(open('/tmp/gens.pkl','rb'))
for name, f in [('I',famI()),('II',famII()),('C',famC())]:
    F = sum(x**6 for x in X)
    ok = sp.simplify(sp.expand(sum(f[2*k]*f[2*k+1] for k in range(3))-F))==0
    jd = jac_dict(f); print(name, 'CI', ok, 'terms', len(jd))
    seen=set()
    for pi in itertools.permutations(range(6)):
        v = phi_int(permute_dict(jd, pi)); key=v.tobytes()
        if key in seen: continue
        seen.add(key); gens[(name,pi)] = v
    print(name, len(seen))
pickle.dump(gens, open('/tmp/gens2.pkl','wb'))
