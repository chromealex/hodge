"""High-precision check of hits: S = sum b_n (a+bn+cn^2) z0^n; test S*pi^2 in Q or Q*sqrt(D)."""
import sys, json, glob, os
from fractions import Fraction
from math import comb, log10
import mpmath as mp
from seqs import series, load_ops
OPS={o['new_number']:o for o in load_ops()}
META={m['id']:m for m in json.load(open('inputs/meta.json'))}
def bseq(opid, N):
    o=OPS[opid]; c=META[opid]['c']
    a=series(o['operator'],N)
    return [comb(2*n,n)*a[n]*c**n for n in range(N)]
def check(opid, num, den, v, digits=50, maxN=6000):
    r=META[opid]['r']; z=Fraction(num,den)
    q=abs(float(z))/r
    if q>=0.999: return {'status':'boundary/divergent','q':q}
    N=int((digits+5)/(-log10(q)))+20
    if N>maxN: return {'status':'slow','q':q,'N':N}
    mp.mp.dps=digits+20
    b=bseq(opid,N)
    a0,a1,a2=v
    S=mp.mpf(0); zz=mp.mpf(z.numerator)/z.denominator; zp=mp.mpf(1)
    for n in range(N):
        S+=mp.mpf(b[n].numerator)/b[n].denominator*(a0+a1*n+a2*n*n)*zp; zp*=zz
    X=S*mp.pi**2
    res={'q':round(q,4),'N':N,'X':mp.nstr(X,30)}
    tol=mp.mpf(10)**(-digits+8)
    p=mp.pslq([X,1],maxcoeff=10**15,maxsteps=10**6,tol=tol)
    if p: res.update(status='HIT',D=1,ratio=f"{-p[1]}/{p[0]}"); return res
    p=mp.pslq([X**2,1],maxcoeff=10**25,maxsteps=10**6,tol=tol)
    if p: res.update(status='HIT',sq=f"{-p[1]}/{p[0]}"); return res
    res['status']='no-relation'; return res
if __name__=='__main__':
    print(check('1.3',-1,4096,[1,8,20]))
    print(check('1.3',-1,1048576,[13,180,820]))
