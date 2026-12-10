import json,sys
from math import comb
from fractions import Fraction
from seqs import load_ops, series
from sympy import primerange, legendre_symbol as ls, factorint
O={o['new_number']:o for o in load_ops()}
cands=[("2.62",1,324,[6,41,85]),("2.62",-1,1296,[843,5750,12610]),("2.62",1,2304,[87,710,1840]),
("2.64",1,144,[1,12,30]),("2.64",-1,192,[3,14,20]),("2.64",1,784,[21,164,390]),("2.64",1,11664,[3119,29860,93090]),
("2.69",1,256,[2,27,74]),("2.69",-1,2048,[158,1113,2618]),("2.69",1,6400,[74,679,2002]),
("1.3",-1,4096,[1,8,20]),("1.8",1,10**6,[9,126,532]),("1.8",-1,23887872000,[29,693,5418])]
A={}
for opid,num,den,v in cands:
    if opid not in A: A[opid]=[int(x) for x in series(O[opid]['operator'],400)]
    a=A[opid]; sig={}
    for p in primerange(5,300):
        if num%p==0 or den%p==0 or v[0]%p==0: continue
        M=p**3; z=num*pow(den,-1,M)%M
        s=sum(comb(2*n,n)*a[n]*(v[0]+v[1]*n+v[2]*n*n)*pow(z,n,M) for n in range(p))%M
        r=s*pow(v[0],-1,M)%M
        if r==p*p: sig[p]=1
        elif r==M-p*p: sig[p]=-1
        else: sig[p]=('bad',r%p**2==0)
    bad=[p for p,x in sig.items() if not isinstance(x,int)]
    # find D
    good={p:x for p,x in sig.items() if isinstance(x,int)}
    Ds=[]
    for D in [1,-1,2,-2,3,-3,5,-5,6,-6,7,-7,10,-10,11,-11,13,-13,14,-14,15,-15,17,-17,19,-19,21,-21,22,-22,23,-23,26,-26,29,-29,30,-30,33,-33,35,-35,37,-37,39,-39,41,-41,42,-42,43,-43]:
        if all((ls(D%p,p) if D%p else 0)==x for p,x in good.items() if D%p): Ds.append(D)
    print(opid,num,den,v,'bad(mod p^3 fails):',bad[:8],'D:',Ds, flush=True)
