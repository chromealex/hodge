import sys, mpmath as mp
from math import comb, log10
from qdrive import bseq
from qcands import fund_unit
def check(op, d, k, mult, num, den, v, digits=50):
    b,r=bseq(op, 5)
    mp.mp.dps=digits+20
    x,y,dn=fund_unit(d); w=mp.sqrt(d)
    eps=(x+y*w)/dn
    z=mp.mpf(num)/den*eps**(-k)*(w if mult=='w' else 1)
    q=abs(z)/r
    if q>=0.999: return dict(status='div',q=float(q))
    N=int((digits+8)/(-mp.log10(q)))+20
    b,_=bseq(op,N)
    A=v[0]+v[1]*w; B=v[2]+v[3]*w; Cc=v[4]+v[5]*w
    s=mp.fsum(b[n]*(A+B*n+Cc*n*n)*z**n for n in range(N))
    X=s*mp.pi**2
    tol=mp.mpf(10)**(-digits+8)
    p=mp.pslq([X,1,w],maxcoeff=10**15,maxsteps=10**6,tol=tol)
    if p: return dict(status='HIT',rel=p,X=mp.nstr(X,25),q=float(q),N=N)
    p=mp.pslq([X**2,1,w],maxcoeff=10**20,maxsteps=10**6,tol=tol)
    if p: return dict(status='HITsq',rel=p,X=mp.nstr(X,25),q=float(q),N=N)
    return dict(status='none',X=mp.nstr(X,20),q=float(q),N=N)
if __name__=='__main__':
    print(check('1.5',5,15,'1',1,64,[-12,3,-81,9,-180,-20]))
