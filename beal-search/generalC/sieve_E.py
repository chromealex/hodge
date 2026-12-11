"""Single-curve sieve with E (BVY) for A^3 + B^q = C^n.
For each newform g of each possible E-level: G(g) = gcd_l  l * prod_{a mod l, K in <C> mod l} N(a_l(E_{a,K}) - a_l(g))
(N((l+1)^2 - a_l(g)^2) when l | K - a^3).  A solution with exponent q forces q | G(g).
usage: python3 sieve_E.py C [LM]"""
import sys, math
from frey import *
from forms import newforms, norm_diff, norm_mult
from levels import levels

def subgroup(C, l):
    S, x = set(), 1
    while x not in S: S.add(x); x = x * C % l
    return sorted(S)

_ap = {}
def apE(a, K, l):
    key = (a, K, l)
    if key not in _ap: _ap[key] = int(pari.ellap(pari.ellinit([3 * a % l, 0, K % l, 0, 0]), l))
    return _ap[key]

def G_E(C, g, LM, Kset=None):
    G = 0
    for l in [int(p) for p in pari.primes([5, LM])]:
        if C % l == 0: continue
        Ks = subgroup(C, l) if Kset is None else Kset(l)
        Bl = l
        for K in Ks:
            for a in range(l):
                t = norm_mult(g, l) if (K - a**3) % l == 0 else norm_diff(g, l, apE(a, K, l))
                Bl = Bl * abs(t) if t else 0
                if Bl == 0: break
            if Bl == 0: break
        G = math.gcd(G, Bl)
        if G and all(int(p) < 11 for p in pari.factor(G)[0]): return G
    return G

def big(G): return ["ZERO"] if G == 0 else [int(p) for p in pari.factor(G)[0] if int(p) >= 11]

if __name__ == "__main__":
    C = int(sys.argv[1]); LM = int(sys.argv[2]) if len(sys.argv) > 2 else 120
    L = levels(C, 1, samples=4)
    NE = sorted({x[0] for r in L for x in L[r]})
    print("C=%d E-levels %s" % (C, NE))
    for N in NE:
        for g in newforms(N):
            G = G_E(C, g, LM)
            print("  form", g[0], "deg", int(pari.poldegree(g[1])), "survivors >=11:", big(G))
