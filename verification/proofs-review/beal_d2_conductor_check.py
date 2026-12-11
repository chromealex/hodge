# Reviewer check of D2 levels: Frey curve y^2=x^3-3dAZx+tau*d(dZ^3+A^3), d=2^s, A,B odd (B^11 = dZ^3 - A^3 up to sign),
# gcd(A,Z)=1. Tate algorithm (PARI) on random samples covering all classes of (A,Z) mod 2^7*3^5 sparsely.
# Report: exponent at 3 (Serre level at 3 = exponent unless multiplicative with 11 | v3(Delta)), and min over tau of v2(N).
import cypari2, random
from collections import Counter
pari=cypari2.Pari(); random.seed(11)
def red(A,Z,s,tau):
    d=2**s; E=pari.ellinit([-3*d*A*Z, tau*d*(d*Z**3+A**3)])
    N=int(pari.ellglobalred(E)[0]); return int(pari.valuation(N,2)), int(pari.valuation(N,3))
for s in (1,2):
    c2=Counter(); c3=Counter(); c3B=Counter()
    for _ in range(6000):
        A=random.randrange(-10**9,10**9)|1; Z=random.randrange(-10**9,10**9)
        if random.random()<0.3: Z=Z*3**random.randint(1,3)+0
        if random.random()<0.3: A=(A*3**random.randint(1,2))|1
        if Z==0 or pari.gcd(A,Z)!=1: continue
        B=2**s*Z**3-A**3
        if B%2==0: continue
        r=[red(A,Z,s,t) for t in (1,-1)]
        c2[min(x[0] for x in r)]+=1
        v3B=int(pari.valuation(B,3)) if B else 0
        key=('3|A' if A%3==0 else '3|Z' if Z%3==0 else ('3|B' if v3B else 'none'))
        c3[(key,r[0][1])]+=1
    print('s=%d: min_tau v2(N):'%s,dict(c2),' (key,v3(N)):',dict(c3))
