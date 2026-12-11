"""Joint sieve (E = BVY curve, F = Kraus curve) for A^3 + B^q = C^n, n = 3j + r, j >= jmin.
For every level pair (N_E, N_F) occurring for this r, every newform g at N_E that survives the E-alone sieve
and every newform f at N_F:
   G(f,g) = gcd_l  l * prod_{a mod l, w in <C> mod l} gcd( N(a_l(F_{a,w}) - a_l(f)), N(a_l(E_{a,Dw^3}) - a_l(g)) )
(both replaced by N((l+1)^2 - a_l^2) when l | D w^3 - a^3).  A solution forces q | G(f,g).
usage: python3 joint.py C r [jmin] [LM]"""
import sys, math
from frey import *
from forms import newforms, norm_diff, norm_mult
from levels import levels
from sieve_E import subgroup, G_E, big

_ap = {}
def ap(ainv, l):
    key = (tuple(x % l for x in ainv), l)
    if key not in _ap: _ap[key] = int(pari.ellap(pari.ellinit(list(key[0])), l))
    return _ap[key]

def G_joint(C, r, f, g, LM):
    G = 0; D = C**r
    for l in [int(p) for p in pari.primes([5, LM])]:
        if C % l == 0: continue
        Bl = l
        for w in subgroup(C, l):
            K = D * w**3 % l
            for a in range(l):
                if (K - a**3) % l == 0:
                    t1, t2 = norm_mult(f, l), norm_mult(g, l)
                else:
                    t1 = norm_diff(f, l, ap(F_ainv(a, D, w), l))
                    t2 = norm_diff(g, l, ap(E_ainv(a, K), l))
                Bl *= math.gcd(t1, t2)
                if Bl == 0: break
            if Bl == 0: break
        G = math.gcd(G, Bl)
        if G and all(int(p) < 11 for p in pari.factor(G)[0]): return G
    return G

if __name__ == "__main__":
    C, r = int(sys.argv[1]), int(sys.argv[2])
    jmin = int(sys.argv[3]) if len(sys.argv) > 3 else 1
    LM = int(sys.argv[4]) if len(sys.argv) > 4 else 150
    L = levels(C, jmin, samples=4)[r]
    pairs = sorted({(x[0], x[1]) for x in L})
    print("C=%d r=%d jmin=%d level pairs %s" % (C, r, jmin, pairs), flush=True)
    Kset = lambda l: sorted({C**r * w**3 % l for w in subgroup(C, l)})
    surv = {}
    for NE in sorted({p[0] for p in pairs}):
        surv[NE] = [g for g in newforms(NE) if big(G_E(C, g, LM, Kset)) != []]
        print(" E-level %d: E-alone survivors %s" % (NE, [g[0] for g in surv[NE]]), flush=True)
    bad = []
    import os
    skip = {int(x) for x in os.environ.get("SKIPNF", "").split(",") if x}
    for NE, NF in pairs:
        if not surv[NE]: continue
        if NF in skip: print(" pair (%d,%d) SKIPPED" % (NE, NF)); bad.append(("skipped", NF, NE)); continue
        for f in newforms(NF):
            for g in surv[NE]:
                b = big(G_joint(C, r, f, g, LM))
                if b: bad.append((f[0], g[0], b)); print("   SURVIVES", f[0], g[0], b, flush=True)
        print(" pair (%d,%d) done" % (NE, NF), flush=True)
    print("RESULT C=%d r=%d jmin=%d: %s" % (C, r, jmin, "CLOSED (all q>=11)" if not bad else bad))
