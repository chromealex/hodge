"""Multi-Frey sieve for x^3 + y^q = 4 (n=2), x = 1 mod 4.
Curve 1 (3,3,q):  E_x : Y^2 = X^3 - 12 x X + 4(4 + x^3)  ~ E1 = E_{x=1} (conductor 216) mod q
Curve 2 (q,q,3):  F_x : Y^2 + 3x XY + 4Y = X^3          ~ E0 = [1,-1,1,1,-1] (conductor 54) mod q
For each prime l, every residue x mod l must satisfy q | t1(x) and q | t2(x).
B_l = l * prod_x gcd(t1(x), t2(x));  q | B_l for all l.  Output gcd over l.
"""
import cypari2, math, sys
pari = cypari2.Pari(); pari.allocatemem(2*10**9)
E1 = pari.ellinit([0,0,0,-12,20]); E0 = pari.ellinit([1,-1,1,1,-1])
assert int(pari.ellglobalred(E1)[0]) == 216 and int(pari.ellglobalred(E0)[0]) == 54
def ap(c, l): return int(pari.ellap(pari.ellinit(c), l))
lmax = int(sys.argv[1]) if len(sys.argv) > 1 else 200
G = 0; per = []
for l in [int(p) for p in pari.primes([5, lmax])]:
    a1, a0 = ap([0,0,0,-12,20], l), ap([1,-1,1,1,-1], l)
    B = l
    for x in range(l):
        if (4 - x**3) % l == 0:
            t1 = (l+1)**2 - a1**2; t2 = (l+1)**2 - a0**2
        else:
            t1 = ap([0,0,0,-12*x % l, 4*(4+x**3) % l], l) - a1
            t2 = ap([3*x % l,0,4,0,0], l) - a0
        B *= math.gcd(t1, t2)
    G = math.gcd(G, B); per.append((l, pari.factor(B) if B else 0))
    if G and max(int(p) for p in pari.factor(G)[0]) < 17 and l > 40: pass
print("gcd over l<=%d:" % lmax, pari.factor(G) if G else "ZERO")
for l, f in per[:12]: print(l, f)
