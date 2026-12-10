import mpmath as mp, sys, json
from fractions import Fraction
from math import comb, log10
from seqs import load_ops, series
O={o['new_number']:o for o in load_ops()}
M={m['id']:m for m in json.load(open('inputs/meta.json'))}
def S(opid,num,den,v,digits=int(__import__("os").environ.get("DIG","45"))):
    r=M[opid]['r']; c=M[opid]['c']; q=abs(num/den)/r
    N=int((digits+5)/(-log10(q)))+30
    a=series(O[opid]['operator'],N)
    mp.mp.dps=digits+15
    zz=mp.mpf(num)/den; s=mp.mpf(0); zp=mp.mpf(1)
    for n in range(N):
        b=comb(2*n,n)*a[n]*c**n
        s+=mp.mpf(b.numerator)/b.denominator*sum(v[k]*n**k for k in range(len(v)))*zp; zp*=zz
    return s,q,N
cands=json.loads(sys.argv[1])
for opid,num,den,v in cands:
    s,q,N=S(opid,num,den,v)
    X=s*mp.pi**2
    p1=mp.pslq([X,1],maxcoeff=10**12,maxsteps=10**6,tol=mp.mpf(10)**-(int(__import__("os").environ.get("DIG","45"))-7))
    p2=mp.pslq([X**2,1],maxcoeff=10**20,maxsteps=10**6,tol=mp.mpf(10)**-36)
    print(opid,num,den,v,'q=%.3f N=%d'%(q,N),'S*pi^2=',mp.nstr(X,32),'rat:',p1,'sq:',p2,flush=True)
