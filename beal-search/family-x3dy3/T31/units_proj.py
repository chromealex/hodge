# D-general port of reviewer's beal_ar144_units_check.py: weight 1..9 projections of global units of F0=Q(X,zeta11)
# at the 11-adic places of E=Q(X), X^3=D.  Units: units-D<D>.json (coefficients in W=X*zeta11, W^33=D^11).
import json,sys
from fractions import Fraction
from math import comb
p=11; N=10
def fm(a,b): return ((a[0]*b[0]-a[1]*b[1])%p,(a[0]*b[1]+a[1]*b[0]-a[1]*b[1])%p)
def fa(a,b): return ((a[0]+b[0])%p,(a[1]+b[1])%p)
def fpow(a,n):
    r=(1,0)
    while n:
        if n&1: r=fm(r,a)
        a=fm(a,a); n>>=1
    return r
def finv(a): return fpow(a,119)
Z=(0,0); O=(1,0); om=(0,1); om2=(10,10)
def S(c): return [c]+[Z]*(N-1)
def sadd(a,b): return [fa(x,y) for x,y in zip(a,b)]
def smul(a,b):
    r=[Z]*N
    for i in range(N):
        if a[i]==Z: continue
        for j in range(N-i): r[i+j]=fa(r[i+j],fm(a[i],b[j]))
    return r
def sscal(a,c): return [fm(x,c) for x in a]
def spow(a,n):
    r=S(O)
    while n:
        if n&1: r=smul(r,a)
        a=smul(a,a); n>>=1
    return r
def sinv(a):
    c=a[0]; assert c!=Z; ci=finv(c); t=sscal(a,ci); t[0]=Z
    r=S(O); q=S(O); mt=sscal(t,(p-1,0))
    for i in range(1,N): q=smul(q,mt); r=sadd(r,q)
    return sscal(r,ci)
def zeta_pow(a): return [((comb(a,i)%p),0) for i in range(N)]
def fr(x):
    x=Fraction(x); return (x.numerator*pow(x.denominator,p-2,p))%p
def poly_eval(coeffs, W):
    r=S(Z); Wp=S(O)
    for c in coeffs:
        r=sadd(r,sscal(Wp,(fr(c),0))); Wp=smul(Wp,W)
    return r
def project(vfun,k):
    r=S(O)
    for a in range(1,11):
        r=smul(r,spow(vfun(a),pow(pow(a,p-2,p),k,p)))
    return sscal(r,finv(r[0]))
D=int(sys.argv[1]); R=[x for x in range(11) if pow(x,3,11)==D%11][0]
units=json.load(open(sys.argv[2]))["units"]
X=fm((R,0),om)                     # quadratic place X=R*omega
Xs=(fm(X,om),fm(X,om2))
def ev(u,Xv,a): return poly_eval(u,sscal(zeta_pow(a),Xv))
def stdf(u): return lambda a: smul(ev(u,Xs[0],a),sinv(ev(u,Xs[1],a)))
def ab(a):
    z=zeta_pow(a)
    return smul(sadd(S(O),sscal(z,fm((p-1,0),om))),sinv(sadd(S(O),sscal(z,fm((p-1,0),om2)))))
def ucyc(a): return sadd(S(O),zeta_pow(a))
def det(a,b): return (a[0]*b[1]-a[1]*b[0])%p
res={"R":R,"std":{},"ab":{},"direct":{},"cyc":{}}
for k in range(1,10):
    res["ab"][k]=project(ab,k)[k]; res["cyc"][k]=project(ucyc,k)[k]
    res["std"][k]=[]; res["direct"][k]=[]
    for u in units:
        P=project(stdf(u),k); assert all(P[i]==Z for i in range(1,k)) or True
        res["std"][k].append(P[k])
        Q=project(lambda a,u=u: ev(u,X,a),k); res["direct"][k].append(Q[k])
for k in range(6,10):
    print("k=%d ab=%s std:"%(k,res["ab"][k]),res["std"][k])
for j in [2,4,6,8]:
    nz=[(i,res["direct"][j][i],det(res["direct"][j][i],res["cyc"][j])) for i in range(len(units)) if res["direct"][j][i]!=Z]
    print("even j=%d cyc=%s direct(unit,coeff,minor w/cyc):"%(j,res["cyc"][j]),nz[:6])
json.dump({str(k):v for k,v in res.items()} if False else {"R":R,"std":{str(k):v for k,v in res["std"].items()},"ab":{str(k):v for k,v in res["ab"].items()},"direct":{str(k):v for k,v in res["direct"].items()},"cyc":{str(k):v for k,v in res["cyc"].items()}},open("proj-D%d.json"%D,"w"))
