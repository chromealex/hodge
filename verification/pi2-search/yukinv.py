"""Coordinate-invariant of the 5th-order operator C(2n,n)*L: Y(q)=theta_t^2(y2/y0)=1+c1 q+c2 q^2+...;
invariants c2/c1^2, c3/c1^3 (q->lambda q). Used to detect translations (pull-backs) between operators."""
import sys, json
from fractions import Fraction as F
from symtest import frob, D2
from seqs import load_ops
K=6
def mul(a,b): return [sum(a[i]*b[n-i] for i in range(n+1)) for n in range(K)]
def inv(a):
    r=[F(1)/a[0]]+[F(0)]*(K-1)
    for n in range(1,K): r[n]=-sum(a[i]*r[n-i] for i in range(1,n+1))/a[0]
    return r
def exp0(a):  # exp of series with a[0]=0
    r=[F(1)]+[F(0)]*(K-1)
    for n in range(1,K): r[n]=sum(k*a[k]*r[n-k] for k in range(1,n+1))/n
    return r
def compose(f,g):  # f(g(z)), g[0]=0
    r=[F(0)]*K; p=[F(1)]+[F(0)]*(K-1)
    for k in range(K):
        r=[x+f[k]*y for x,y in zip(r,p)]; p=mul(p,g)
    return r
def revert(g):  # g = z + ..., find h with g(h(q))=q
    h=[F(0),F(1)]+[F(0)]*(K-2)
    for n in range(2,K):
        c=compose(g,h); h[n]-=c[n]
    return h
def invariants(opstr):
    b=frob(opstr,K)
    B0=[x.v[0] for x in b]; B1=[x.v[1] for x in b]; B2=[x.v[2] for x in b]
    i0=inv(B0); r1=mul(B1,i0); r2=mul(B2,i0)
    phi=[x-y/2 for x,y in zip(r2,mul(r1,r1))]
    q=[F(0)]+exp0(r1)[:K-1]   # q = z*exp(r1)
    zq=revert(q)
    phq=compose(phi,zq)
    Y=[F(1) if n==0 else n*n*phq[n] for n in range(K)]  # theta_q^2 phi (theta_t = theta_q)
    c1,c2,c3=Y[1],Y[2],Y[3]
    return Y, (c2/c1**2 if c1 else None, c3/c1**3 if c1 else None)
if __name__=='__main__':
    ops=load_ops(); res={}
    for o in ops:
        try:
            Y,inv_=invariants(o['operator']); res[o['new_number']]=[str(x) for x in inv_]+[str(Y[1])]
        except Exception as e: res[o['new_number']]=str(e)
    json.dump(res,open('yukinv.json','w'))
    t=res['7.18']; print('7.18',t)
    for k,v in res.items():
        if k!='7.18' and isinstance(v,list) and v[:2]==t[:2]: print('MATCH',k,v)
