"""Robust multi-Frey sieve for x^3 + y^q = 4 (coprime, |y|>1).
Curve 1 (3,3,q): E_x: Y^2 = X^3 - 12x X + 4(4+x^3); levels 216 (x=1 mod 4) / 432 (x=3 mod 4)  [N2MOD3.md].
Curve 2 (q,q,3): F_x: Y^2 + 3x XY + 4Y = X^3; level 54 (levels 2,6,18 have no newforms) [levels.py].
For every pair (f1, f2) of newforms: G = gcd_l  l * prod_{x mod l} gcd(t1, t2); q | G.
No use of x mod 4, x mod 3, a_2 or symplectic information.
"""
import cypari2, math
pari = cypari2.Pari(); pari.allocatemem(2*10**9)
LM = 100
def forms(N): return [[int(c) for c in pari.mfcoefs(f, LM)] for f in pari.mfeigenbasis(pari.mfinit([N,2],0))]
def ap(c, l): return int(pari.ellap(pari.ellinit(c), l))
F1 = forms(216) + forms(432); F2 = forms(54)
primes = [int(p) for p in pari.primes([5, LM])]
A1 = {l: [ap([0,0,0,-12*x % l, 4*(4+x**3) % l], l) if (4-x**3) % l else None for x in range(l)] for l in primes}
A2 = {l: [ap([3*x % l,0,4,0,0], l) if (4-x**3) % l else None for x in range(l)] for l in primes}
worst = 1
for i, f in enumerate(F1):
    for j, g in enumerate(F2):
        G = 0
        for l in primes:
            B = l
            for x in range(l):
                if A1[l][x] is None: t1, t2 = (l+1)**2 - f[l]**2, (l+1)**2 - g[l]**2
                else: t1, t2 = A1[l][x] - f[l], A2[l][x] - g[l]
                B *= math.gcd(t1, t2)
            G = math.gcd(G, B)
        P = [int(p) for p in pari.factor(G)[0]] if G else ["ZERO"]
        worst = max(worst, max(P)); print("level", 216 if i < 4 else 432, "form", i if i < 4 else i-4, "x 54 form", j, "-> primes", P)
print("largest surviving prime:", worst)
