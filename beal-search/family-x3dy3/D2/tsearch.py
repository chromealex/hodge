import numpy as np, sys, sympy as sp
from math import gcd
u,v,w,X=sp.symbols('u v w X')
D=2; H=int(sys.argv[1]); j=int(sys.argv[2])
eps=(1-X)
e=sp.expand(eps**j*(u+v*X+w*X**2)**11)
e=sp.Poly(e,X)
# reduce mod X^3-D
r=sp.rem(sp.Poly(e.as_expr(),X),sp.Poly(X**3-D,X))
c0=sp.Poly(r.as_expr(),X).coeff_monomial(1)
poly=sp.Poly(sp.expand(c0),u,v,w)
terms=[(m,int(c)) for m,c in poly.terms()]
print("terms",len(terms),flush=True)
ps=[1000000007,998244353]
found=[]
U=np.arange(-H,H+1,dtype=np.int64)
for uu in range(0,H+1):
    Vg,Wg=np.meshgrid(U,U,indexing='ij')
    ok=np.ones(Vg.shape,dtype=bool)
    for p in ps:
        acc=np.zeros(Vg.shape,dtype=np.int64)
        upow=[pow(uu,k,p) for k in range(12)]
        vp=[np.ones_like(Vg)]; wp=[np.ones_like(Wg)]
        for k in range(11): vp.append(vp[-1]*(Vg%p)%p); wp.append(wp[-1]*(Wg%p)%p)
        for (a,b,c),coef in terms:
            acc=(acc+ (coef%p)*upow[a]%p * vp[b] %p * wp[c])%p
        ok&=(acc==0)
    for i,k in zip(*np.nonzero(ok)):
        vv,ww=int(U[i]),int(U[k])
        if (uu,vv,ww)==(0,0,0) or gcd(gcd(uu,vv),ww)!=1: continue
        if uu==0 and (vv<0 or (vv==0 and ww<0)): continue
        if poly.eval({u:uu,v:vv,w:ww})==0: found.append((uu,vv,ww)); print("POINT",uu,vv,ww,flush=True)
print("done",found)
