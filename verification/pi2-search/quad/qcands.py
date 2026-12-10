from math import isqrt, log, sqrt
from fractions import Fraction as F
def squarefree(n):
    return all(n%(q*q) for q in range(2,isqrt(n)+1))
def fund_unit(d):
    # smallest x+y sqrt d >1 with x^2-d y^2 = ±1 (allow half-integers if d=1 mod 4)
    best=None
    for y in range(1,10**6):
        found=[]
        for den in ((2,) if d%4==1 else ())+(1,):
            # (x + y sqrt d)/den
            t=d*y*y
            for sgn in (1,-1):
                x2=t+sgn*den*den
                if x2<=0: continue
                x=isqrt(x2)
                if x*x==x2 and (den==1 or (x%2==y%2)):
                    found.append(((x+y*d**0.5)/den,(x,y,den)))
        if found: return min(found)[1]
    return None
def smooth_rats(lo, hi, P=(2,3,5,7), H=10**9):
    out=set()
    # enumerate numerators/denominators products of P up to H
    def gen(B):
        s=[1]
        for p in P:
            t=[]
            for x in s:
                while x<=B: t.append(x); x*=p
            s=t
        return s
    S=gen(H)
    for n in gen(10**4):
        for dd in S:
            v=n/dd
            if lo<=v<=hi:
                from math import gcd
                if gcd(n,dd)==1: out.add((n,dd))
    return out
def cands(r_b, dmax=60, kmax=40, ratio=1e6):
    res=[]
    rats=None
    for d in range(2,dmax+1):
        if not squarefree(d): continue
        x,y,den=fund_unit(d)
        eps=(x+y*sqrt(d))/den
        P=tuple(sorted(set([2,3,5,7]+[q for q in range(2,d+1) if d%q==0 and all(q%r for r in range(2,q))])))
        for k in range(1,kmax+1):
            e=eps**(-k)   # small embedding value of eps^-k; conjugate is ±eps^k (large)
            for mult in ('1','w'):
                m=e*(sqrt(d) if mult=='w' else 1)
                lo,hi=r_b/ratio/abs(m), r_b/abs(m)
                if hi<1e-12 or lo>1e12: continue
                for (n,dd) in smooth_rats(lo,hi,P,H=10**8):
                    for sg in (1,-1):
                        res.append((d,k,mult,sg*n,dd))
    return res
if __name__=='__main__':
    import time; t=time.time()
    c=cands(1e-3, dmax=30, kmax=20)
    print(len(c), time.time()-t)
