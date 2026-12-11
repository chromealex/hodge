"""Multi-Frey test for the N13 wall: n = 3j+1 >= 4, 2^n = 2 w^3, w = 2^j.
Curve 1: E: Y^2 = X^3 - 6wx X + 2(2w^3 + x^3) ~ E_CM (Y^2 = X^3 - 1080X - 13662, conductor 1728)  [N1MOD3.md]
Curve 2: F: Y^2 + 3x XY + 2w^3 Y = X^3 ~ level 54 newform (E0 or its -3 twist)  [DP1]
Sieve over x mod l, w in <2> mod l (same w in both curves)."""
import cypari2, math
pari = cypari2.Pari(); pari.allocatemem(2*10**9)
LM = 150
def ap(c, l): return int(pari.ellap(pari.ellinit(c), l))
assert int(pari.ellglobalred(pari.ellinit([0,0,0,-1080,-13662]))[0]) == 1728
F2 = [[int(c) for c in pari.mfcoefs(f, LM)] for f in pari.mfeigenbasis(pari.mfinit([54,2],0))]
for j, g in enumerate(F2):
    G = 0
    for l in [int(p) for p in pari.primes([5, LM])]:
        acm = ap([0,0,0,-1080,-13662], l); B = l
        o = int(pari.znorder(pari.Mod(2, l)))
        for x in range(l):
            for w in {pow(2, i, l) for i in range(o)}:
                if (2*w**3 - x**3) % l == 0: t1, t2 = (l+1)**2 - acm**2, (l+1)**2 - g[l]**2
                else:
                    t1 = ap([0,0,0,-6*w*x % l, 2*(2*w**3 + x**3) % l], l) - acm
                    t2 = ap([3*x % l, 0, 2*w**3 % l, 0, 0], l) - g[l]
                B *= math.gcd(t1, t2)
        G = math.gcd(G, B)
    print("54 form", j, "->", pari.factor(G) if G else "ZERO")
