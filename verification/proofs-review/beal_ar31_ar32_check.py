# Independent check of Beal AR31/AR32 bounds (fixed labels) and AR29 order identity
from fractions import Fraction as Fr
from math import comb, gcd
import sympy as sp
def iroot(n,k):
    lo,hi=0,1<<((n.bit_length()//k)+2)
    while lo<hi:
        m=(lo+hi+1)//2
        if m**k<=n: lo=m
        else: hi=m-1
    return lo
def gbin(a,i):
    r=Fr(1)
    for j in range(i): r*= (a-j)
    for j in range(1,i+1): r/=j
    return r
t=sp.symbols('t')
primes=[3,5,7,11,13]
for p in primes:
  for q in primes:
    if p<=q: continue
    a=Fr(p,q); d=p//q
    T=[(-1)**i*gbin(a,i) for i in range(d+1)]
    assert all(c.denominator%2 for c in T)
    C=1
    for c in T: C=C*c.denominator//gcd(C,c.denominator)
    P=[int(c*C) for c in T]
    S=C+sum(abs(x) for x in P)
    F=sp.expand(t**p-(t-1)**p); Pp=sum(P[i]*t**i for i in range(d+1))
    G=sp.Poly(sp.expand(C**q*F-Pp**q),t)
    co=G.all_coeffs()[::-1]
    j=next(i for i,c in enumerate(co) if c!=0); H0=int(co[j])
    gj=int(G.LC()); R=1+sum(abs(int(c)) for c in co[:-1])
    W31=max(S**q,R); v2=(H0 & -H0).bit_length()-1; W32=max(S**q,2**v2)
    # AR31 finite check
    sols=[]
    s=2
    while 2**s<=W31:
        U=2**s; Fv=U**p-(U-1)**p; b=iroot(Fv,q)
        if b**q==Fv: sols.append(U)
        s+=1
    print(p,q,'log2W31=%.1f'%(W31.bit_length()),'log2W32=%d'%(W32.bit_length()),'AR31 sols',sols)
print('AR32 unramified branch search within W32:')
for p in primes:
  for q in primes:
    if p<=q: continue
    a=Fr(p,q); d=p//q
    T=[(-1)**i*gbin(a,i) for i in range(d+1)]
    C=1
    for c in T: C=C*c.denominator//gcd(C,c.denominator)
    P=[int(c*C) for c in T]; S=C+sum(abs(x) for x in P)
    F=sp.expand(t**p-(t-1)**p); Pp=sum(P[i]*t**i for i in range(d+1))
    co=sp.Poly(sp.expand(C**q*F-Pp**q),t).all_coeffs()[::-1]
    H0=int(next(c for c in co if c!=0)); v2=(H0&-H0).bit_length()-1
    W=max(S**q,2**v2); found=0
    s=2
    while 2**s<=W:
        U=2**s; V=1
        while V**q<U-1:
            A=U-V**q; Bq=U**p-A**p; b=iroot(Bq,q)
            if b**q==Bq and b>1 and gcd(A,b)==1: found+=1; print('  SOL',p,q,U,V)
            V+=2
        s+=1
    print(' ',p,q,'checked s<=%d'%(W.bit_length()-1),'found',found)
