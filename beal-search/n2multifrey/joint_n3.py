"""Multi-Frey test for n = 3: x^3 + y^q = 8.
Curve 1 (Kraus, a=2, b=-x): E: Y^2 = X^3 - 6x X - x^3 - 8, levels 72 / 144 (P2, CRAZY-IDEAS main) -- checked below by ellglobalred
Curve 2 (BVY): F: Y^2 + 3x XY + 8Y = X^3, level 54 (DP1)."""
import cypari2, math
from collections import Counter
pari = cypari2.Pari(); pari.allocatemem(2*10**9)
LM = 150
def ap(c, l): return int(pari.ellap(pari.ellinit(c), l))
def rad23(N):
    a=b=0
    while N%2==0: N//=2; a+=1
    while N%3==0: N//=3; b+=1
    return (a,b)
C1 = Counter(); C2 = Counter()
for x in range(-401, 401, 2):
    if (8-x**3) % 3 == 0: continue
    C1[(x%4, rad23(int(pari.ellglobalred(pari.ellinit([0,0,0,-6*x,-x**3-8]))[0])))] += 1
    C2[(x%3, rad23(int(pari.ellglobalred(pari.ellinit([3*x,0,8,0,0]))[0])))] += 1
print("curve1 (x mod 4,(v2,v3)) [3 not| y]:", dict(C1)); print("curve2 (x mod 3,(v2,v3)):", dict(C2))
def forms(N): return [[int(c) for c in pari.mfcoefs(f, LM)] for f in pari.mfeigenbasis(pari.mfinit([N,2],0))]
F1 = []
for N in (8,24,72,144,16,48): F1 += [(N,i,f) for i,f in enumerate(forms(N))]
F2 = forms(54)
for (N,i,f) in F1:
    for j,g in enumerate(F2):
        G = 0
        for l in [int(p) for p in pari.primes([5, LM])]:
            B = l
            for x in range(l):
                if (8-x**3) % l == 0: t1, t2 = (l+1)**2 - f[l]**2, (l+1)**2 - g[l]**2
                else: t1, t2 = ap([0,0,0,-6*x % l,(-x**3-8) % l], l) - f[l], ap([3*x % l,0,8,0,0], l) - g[l]
                B *= math.gcd(t1, t2)
            G = math.gcd(G, B)
        print("level",N,"form",i,"x 54 form",j,"->",[int(p) for p in pari.factor(G)[0]] if G else "ZERO")
