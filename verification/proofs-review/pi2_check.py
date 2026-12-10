# Reviewer: independent recomputation of the 11 pi2-search 1/pi^2 series (own recurrences, mpmath) + supercongruences
from mpmath import mp, mpf, pi, sqrt, binomial
from fractions import Fraction
from math import comb
mp.dps=80
OPS={28:((65,130,105,40,6), lambda t:4*(4*t+3)*(t+1)**2*(4*t+5)),
     182:((43,86,77,34,6), lambda t:12*(t+1)**2*(6*t+5)*(6*t+7)),
     205:((59,118,105,46,8), lambda t:96*(t+1)**2*(3*t+2)*(3*t+4))}
def P1(c,t): return c[0]*t**4+c[1]*t**3+c[2]*t**2+c[3]*t+c[4]
def seq(op,N):
    c,P2=OPS[op]; a=[1]
    for n in range(1,N):
        v=P1(c,n-1)*a[n-1]-(P2(n-2)*a[n-2] if n>=2 else 0)
        assert v%n**4==0; a.append(v//n**4)
    return a
F=[(28,Fraction(1,324),(85,41,6),mpf(1701)/8),(28,Fraction(-1,1296),(12610,5750,843),mpf(6804)),
   (28,Fraction(1,2304),(1840,710,87),mpf(1008)),(182,Fraction(1,144),(30,12,1),mpf(132)),
   (182,Fraction(-1,192),(20,14,3),mpf(44)/3),(182,Fraction(1,784),(390,164,21),mpf(308)),
   (182,Fraction(1,11664),(93090,29860,3119),mpf(32076)),(205,Fraction(1,256),(74,27,2),mpf(160)),
   (205,Fraction(-1,2048),(2618,1113,158),mpf(1280)),(205,Fraction(1,6400),(2002,679,74),mpf(800))]
A={op:seq(op,4000) for op in OPS}
for op in OPS: print(op,A[op][:7])
for (op,z,(c2,c1,c0),r) in F:
    zz=mpf(z.numerator)/z.denominator; s=mpf(0); term=mpf(1); N=0
    for n in range(4000):
        t=comb(2*n,n)*A[op][n]*zz**n*(c2*n*n+c1*n+c0); s+=t
        if n>50 and abs(t)<mpf(10)**(-75): N=n; break
    err=abs(s-r/pi**2)
    # supercongruence mod p^3
    bad=[]
    for p in [5,7,11,13,17,19,23,29,31,37,41,43,47,53,59,61,67,71,73,79,83,89,97]:
        if z.denominator%p==0 or z.numerator%p==0: continue
        M=p**3; zi=z.numerator*pow(z.denominator,-1,M)%M
        S=sum(comb(2*n,n)*A[op][n]*pow(zi,n,M)*(c2*n*n+c1*n+c0) for n in range(p))%M
        if (S-c0*p*p)%M: bad.append(p)
    print(op,z,(c2,c1,c0),'terms',N,'log10 err',float(mp.log10(err)) if err>0 else -999,'supercong fails',bad)
