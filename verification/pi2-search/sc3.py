from fractions import Fraction
from math import gcd, log10, comb
from fpylll import IntegerMatrix, LLL
from sc import primes_between
def test(b, z0, primes, deg=3, e=3):
    rows=[];mods=[]
    for p in primes:
        M=p**e
        if z0.numerator%p==0 or z0.denominator%p==0: continue
        z=z0.numerator*pow(z0.denominator,-1,M)%M
        S=[0]*(deg+1); zn=1
        for n in range(p):
            t=b[n]%M*zn%M
            for k in range(deg+1): S[k]=(S[k]+t*pow(n,k,M))%M
            zn=zn*z%M
        if all(s%p==0 for s in S): continue
        rows.append(S); mods.append(M)
    d=deg+1;k=len(mods)
    A=IntegerMatrix(d+k,d+k)
    W=10**80
    for i in range(d):
        A[i,i]=1
        for j in range(k): A[i,d+j]=rows[j][i]*W
    for j in range(k): A[d+j,d+j]=mods[j]*W
    LLL.reduction(A)
    best=None
    for i in range(d+k):
        if all(A[i,d+j]==0 for j in range(k)):
            v=[A[i,t] for t in range(d)]; nv=max(abs(x) for x in v)
            if any(v) and (best is None or nv<best[1]): best=(v,nv)
    Nd=sum(log10(m) for m in mods)
    return best[0], log10(best[1])/(Nd/d)
P=primes_between(11,120)
b=[comb(2*n,n)**7 for n in range(130)]
print('Gourevitch', test(b,Fraction(1,2**20),P))
print('Gourevitch mod p^2', test(b,Fraction(1,2**20),P,e=2))
print('control', test(b,Fraction(1,2**19*3),P))
