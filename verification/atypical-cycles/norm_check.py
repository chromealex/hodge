# Check block-torus model Z_c = {sum_{i in B} y_i = 1 for each block, prod y^m = c} against PARI hgm:
# compare #Z_c(F_p) - (generic polynomial part) is hard; instead check that point counts at c and the HGM trace
# at t = 1/z = 1/(C c) have the expected linear relation across many c (fit a + b*trace).
import cypari2, itertools, sys
pari = cypari2.Pari()
from fractions import Fraction
fams = {
 'G13': ([[1]*6], [1/6,1/3,1/2,2/3,5/6]),
 'G12': ([[1,1,1],[1,1,1,1]], [1/2,1/3,2/3,1/4,3/4]),
 'G1':  ([[1,1],[1]*5], [1/2,1/5,2/5,3/5,4/5]),
 'G7':  ([[4,1,1,1,1],[1,1]], [1/2,1/8,3/8,5/8,7/8]),
 'G14': ([[3,1],[2,1,1,1,1]], [1/2,1/4,3/4,1/6,5/6]),
 'G10': ([[1,1],[1,1],[1,1,1,1]], [1/2,1/2,1/2,1/4,3/4]),
}
def count(blocks,c,p):
    # count points: for each block, distribution of prod y^m over F_p^* for y in affine simplex sum=1, y_i!=0
    dists=[]
    for B in blocks:
        d=[0]*p
        n=len(B)
        for ys in itertools.product(range(1,p),repeat=n-1):
            last=(1-sum(ys))%p
            if last==0: continue
            v=1
            for y,m in zip(list(ys)+[last],B): v=v*pow(y,m,p)%p
            d[v]+=1
        dists.append(d)
    # multiplicative convolution
    tot=[0]*p; tot[1]=1
    for d in dists:
        new=[0]*p
        for a in range(1,p):
            if tot[a]:
                for b in range(1,p):
                    if d[b]: new[a*b%p]+=tot[a]*d[b]
        tot=new
    return tot[c%p]
name=sys.argv[1]; p=int(sys.argv[2])
blocks,al=fams[name]
C=Fraction(1)
import math
for B in blocks:
    N=sum(B); C*=Fraction(N**N)
    for m in B: C/=Fraction(m**m)
print('C=',C)
from fractions import Fraction as F
al_frac=[F(a).limit_denominator(20) for a in al]
H=pari('hgminit(%s,[0,0,0,0,0])'%('['+','.join('%d/%d'%(a.numerator,a.denominator) for a in al_frac)+']'))
xs=[];ys=[]
for cc in range(2,p):
    if (C.numerator*cc)%p==C.denominator%p: continue
    z=(C*cc)  # z=C*c mod p as fraction: t=1/z
    zz=(C.numerator%p)*cc*pow(C.denominator%p,-1,p)%p
    t=pow(zz,-1,p)
    try: tr=-int(pari('polcoef(hgmeulerfactor(%s,%d,%d),1)'%(H,t,p)))
    except Exception as e: continue
    xs.append(tr); ys.append(count(blocks,cc,p))
import numpy as np
A=np.vstack([np.ones(len(xs)),xs]).T
sol,res,_,_=np.linalg.lstsq(A,np.array(ys,float),rcond=None)
print(name,p,'fit N = %.3f + %.3f*trace'%tuple(sol),'maxresid',max(abs(A@sol-ys)))
