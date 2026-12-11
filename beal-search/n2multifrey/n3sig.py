"""n=3 residual: curve-1 form 72a x E0 survives (pseudo-solution x=-1, y^q=9).
3-adic signature: v3(N(E (x) chi_d)) for d in {1,-3,3,-1} (twists by -1 do not change v3; -3,3 are ramified at 3).
Invariant of rho|I_3 for q>=5 (inertia image order | 24)."""
import cypari2
from collections import defaultdict
pari = cypari2.Pari()
def v3N(c):
    N = int(pari.ellglobalred(pari.ellinit(c))[0]); e = 0
    while N % 3 == 0: N //= 3; e += 1
    return e
def sig(c): return tuple(v3N(list(pari.elltwist(pari.ellinit(c), d)[:5])) for d in (1,-3,12))
S = defaultdict(set)
for x in range(-3**5, 3**5, 2):
    if (8 - x**3) % 3 == 0: continue
    S[x % 9].add(sig([0,0,0,-6*x,-x**3-8]))
print("genuine (3 not| y) Frey curve-1 3-adic signatures by x mod 9:", dict(S))
mf = pari.mfinit([72,2],0); f = pari.mfeigenbasis(mf)[0]
print("72 form a_p:", [int(c) for c in pari.mfcoefs(f,30)][5:30])
for c in ([0,0,0,6,-7],):
    pass
E = pari.ellinit([0,0,0,6,-7]); print("E_{x=-1}: cond", pari.ellglobalred(E)[0], "sig", sig([0,0,0,6,-7]), "ap", [int(pari.ellap(E,p)) for p in (5,7,11,13,17,19,23,29)])
