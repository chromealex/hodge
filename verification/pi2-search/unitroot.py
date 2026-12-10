from math import comb
from seqs import load_ops, series
from sympy import primerange, legendre_symbol as ls
O={o['new_number']:o for o in load_ops()}
cands=[("2.62",1,324),("2.62",-1,1296),("2.62",1,2304),("2.64",1,144),("2.64",-1,192),("2.64",1,784),("2.64",1,11664),("2.69",1,256),("2.69",-1,2048),("2.69",1,6400),("1.3",-1,4096),("1.8",1,10**6)]
A={}
for opid,num,den in cands:
    if opid not in A: A[opid]=[int(x) for x in series(O[opid]['operator'],400)]
    a=A[opid]; zeros=[]; vals={}
    for p in primerange(5,200):
        if num%p==0 or den%p==0: continue
        z=num*pow(den,-1,p)%p
        s=sum(comb(2*n,n)*a[n]*pow(z,n,p) for n in range(p))%p
        vals[p]=s if s<=p//2 else s-p
        if s==0: zeros.append(p)
    Ds=[D for D in [-1,-2,-3,-7,-11,-19,-43,-67,-163,-4,-8,-15,-5,-6,-10,-13,-14,-17,-21,-22,-23,-24,-31,-39] if all(ls(D%p,p)==-1 for p in zeros) and zeros]
    print(opid,num,den,'zero at p=',zeros[:14],' inert-consistent D:',Ds)
