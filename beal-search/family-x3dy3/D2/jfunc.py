"""functional for linear R3 + quadratic R2 curves. usage: name k0,k1,k2 t0"""
import sys,json
from fractions import Fraction
name=sys.argv[1]; kap=tuple(int(c) for c in sys.argv[2].split(',')); t0=Fraction(sys.argv[3])
exec(open('j8f.py').read().split("L=json.load(open('j8-lin-rows.json'))")[0])
Lj=json.load(open('%s-lin.json'%name)); Qj=json.load(open('%s-quad.json'%name)); G=json.load(open('glob-D2.json'))
lin={k:[x[0] for x in Lj['lin'][k]] for k in ('10','9','8','7','5')}
quad=Qj['quad']; qn=['101','10w','91','9w','81','8w','71','7w','61','6w']; Q={n:r for n,r in zip(qn,quad)}
P1=[x[0] for x in Lj['Plin']]; P2=Qj['P2']; Pv=P1+P2
assert [c for x in Lj['Pquad_engine'] for c in x]==P2, "engine vs formula P quad mismatch"
print("lin rank",rank([lin[k] for k in lin]),"deep",rank([lin[k] for k in ('9','8','7','5')]),"quad rank",rank(quad),"deep",rank(quad[2:]))
M=[[lin[k][j] for k in ('10','9','8','7','5')]+[P1[j]] for j in range(5)]
R_,piv=rref(M);print("P lin coeffs (k10,k9,k8,k7,D5):",[R_[i][5] for i in range(5)])
R=73; tt=t0.numerator*pow(t0.denominator,-1,11)%11
def kap121(X): return ((kap[0]+kap[1]*X[0]+kap[2]*mul(X,X)[0])%p,(kap[1]*X[1]+kap[2]*mul(X,X)[1])%p)
def cX(X):
    e=kap121(X);s=((tt+X[0])%p,X[1]%p);return mul(mul((3*e[0]%p,3*e[1]%p),X),inv(mul(s,s)))
cl=cX((R%p,0));cq=cX((0,R%p));assert cl[1]==0
cv=[cl[0]]*5+list(cq)*5
assert list(cq)*5==Qj['c2'], (cq,Qj['c2'])
theta=mul((1,2),(pow(3,-1,p),0))
for variant in (0,1):
    g=lambda v:conj(v) if variant else v
    q9=[g(tuple(q)) for n,q,l in G['9'] if tuple(q)!=(0,0)][0]; m=mul(q9,theta)
    combo=[(m[0]*a+m[1]*b)%p for a,b in zip(Q['91'],Q['9w'])]
    kill=[lin[k]+[0]*10 for k in ('9','8','7','5')]+[[0]*5+combo]+[[0]*5+Q[k] for k in ('81','8w','71','7w','61','6w')]+[Pv]
    ns=nullspace(kill,15)
    print("variant",variant,"constraints rank",rank(kill),"f-space",len(ns),"f(c):",[dot(f,cv) for f in ns])
# weight-6 at linear (R3: no local weight 6) -> d_6
print("weight-6 lin localizations:",[mul(theta,tuple(l)) for n,q,l in G['6']][:3])
