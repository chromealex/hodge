from math import isqrt, sqrt, gcd
from qcands import squarefree, fund_unit
import bisect
def gen(B,P):
    s=[1]
    for p in P:
        t=[]
        for x in s:
            while x<=B: t.append(x); x*=p
        s=t
    return sorted(s)
NUMS=gen(30,(2,3,5,7))
def cands(r_b, dmax=40, kmax=30, ratio=1e6, Hden=10**10):
    res=[]
    for d in range(2,dmax+1):
        if not squarefree(d): continue
        x,y,den=fund_unit(d)
        eps=(x+y*sqrt(d))/den
        P=tuple(sorted(set([2,3,5,7]+[q for q in range(2,d+1) if d%q==0 and all(q%r for r in range(2,q))])))
        DENS=gen(Hden,P)
        for k in range(1,kmax+1):
            for mult in ('1','w'):
                m=eps**(-k)*(sqrt(d) if mult=='w' else 1)
                for n in NUMS:
                    lo,hi=n*m/r_b, n*m*ratio/r_b   # denominator range
                    for dd in DENS[bisect.bisect_left(DENS,lo):bisect.bisect_right(DENS,hi)]:
                        if gcd(n,dd)==1:
                            res.append((d,k,mult,n,dd)); res.append((d,k,mult,-n,dd))
    return res
if __name__=='__main__':
    for r in [1e-3,1e-6]:
        c=cands(r); print(r,len(c))
