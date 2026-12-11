"""Fixed-point 11-adic engine for absolute raw logs Lambda_j([Q-infty]) on C: U^11=b(1+3Y^2)
at an unramified completion K (Z_11 or Z_11[w], w^2+w+1=0) of E at 11, for points Q=(UQ,YQ), UQ in K, YQ in H=K(zeta11),
lying in the infinity disc of the good model (v11(UQ/alpha-1) < 1/10).  M=H(alpha), x=UQ-alpha.
  Lambda_j = -2 lambda^(-j) x^(j+1) g(t)^(1/2) / YQ * sum_n c_(j,n) t^n,  t = lambda*alpha/x = lambda(UQ-x)/x,
  g(t)=1+sum_{i=1}^{10} C(11,i) lambda^(-i) t^i,  g^(-1/2)=sum e_n t^n,  c_(j,n)=sum_i C(j,i) lambda^(j-i) e_(n-i)/(9-2j+2n).
Elements of M are stored in the orthogonal basis lambda^m x^i (m<10,i<11) with Z[w] coefficients, fixed point scale 11^S."""
import cypari2
from math import comb
pari=cypari2.Pari(); pari.allocatemem(4*10**9)
p=11
class Ctx:
    def __init__(s,N=40,S=12,NT=800):
        s.N=N;s.S=S;s.NT=NT;s.MOD=p**(N+S);s.SC=p**S
# K arithmetic: pairs (a,b)=a+b w, w^2=-1-w
def kmul(a,b):return (a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]-a[1]*b[1])
def kadd(a,b):return (a[0]+b[0],a[1]+b[1])
ZK=(0,0)
# H: list of 10 K (lambda basis), lambda^10 = -sum_{k<10} C(11,k+1) lambda^k
PHI=[comb(11,k+1) for k in range(10)]
def hmul_raw(A,B):
    r=[ZK]*19
    for i,a in enumerate(A):
        if a==ZK:continue
        for j,b in enumerate(B):
            if b==ZK:continue
            r[i+j]=kadd(r[i+j],kmul(a,b))
    for d in range(18,9,-1):
        c=r[d]
        if c==ZK:continue
        r[d]=ZK
        for k in range(10):r[d-10+k]=(r[d-10+k][0]-PHI[k]*c[0],r[d-10+k][1]-PHI[k]*c[1])
    return r[:10]
class Eng:
    def __init__(s,ctx,UQ,b):
        """UQ: H element (list of 10 integer pairs), b: K pair (exact mod 11^N)."""
        s.c=ctx
        M=ctx.MOD
        pw=[[(1,0)]+[ZK]*9]
        for _ in range(11):pw.append([(a%M,c%M) for a,c in hmul_raw(pw[-1],UQ)])
        s.cx=[]
        for i in range(11):
            v=[(comb(11,i)*(-1)**i*a,comb(11,i)*(-1)**i*c) for a,c in pw[11-i]]
            if i==0:v[0]=(v[0][0]-b[0],v[0][1]-b[1])
            s.cx.append([(a%M,c%M) for a,c in v])
    def norm(s,E):
        M=s.c.MOD
        return [[(a%M,b%M) for (a,b) in h] for h in E]
    def mul(s,A,B):
        """A,B scaled by SC; returns scaled product."""
        r=[[ZK]*10 for _ in range(21)]
        for i,a in enumerate(A):
            if all(z==ZK for z in a):continue
            for j,b in enumerate(B):
                if all(z==ZK for z in b):continue
                pr=hmul_raw(a,b)
                r[i+j]=[kadd(u,v) for u,v in zip(r[i+j],pr)]
        for d in range(20,10,-1):
            c=r[d]
            if all(z==ZK for z in c):continue
            r[d]=[ZK]*10
            for i in range(11):
                pr=hmul_raw(c,s.cx[i])
                r[d-11+i]=[kadd(u,v) for u,v in zip(r[d-11+i],pr)]
        SC=s.c.SC
        out=[]
        for h in r[:11]:
            hh=[]
            for (a,b) in h:
                assert a%SC==0 and b%SC==0,"scale overflow"
                hh.append((a//SC,b//SC))
            out.append(hh)
        return s.norm(out)
    def const(s,h):
        """H element (list of 10 K, unscaled integers) -> scaled M element"""
        SC=s.c.SC
        return s.norm([[(a*SC,b*SC) for (a,b) in h]]+[[ZK]*10 for _ in range(10)])
    def hscal(s,h,A):
        """multiply scaled M element by unscaled-integral H element"""
        return s.norm([hmul_raw(h,a) for a in A])
    def add(s,A,B):return s.norm([[kadd(u,v) for u,v in zip(a,b)] for a,b in zip(A,B)])
