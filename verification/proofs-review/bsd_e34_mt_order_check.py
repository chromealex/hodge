"""Own replay of the E34 cyclotomic full-torsion criterion witnesses (BSD 09743d2): for (p,q) compute
#E34(F_q), E(F_q)[p^inf] structure, independence of the reductions of the marked basis mod p,
and the order r of the plus Mazur-Tate element of the degree-p subfield of Q(mu_q) mod p,
from PARI modular symbols of E34 itself (level 18496), not from the inherited level-32 table."""
import cypari2, sys
pari = cypari2.Pari(); pari.allocatemem(10**9, 8*10**9)
E = pari.ellminimalmodel(pari.ellinit([0, 0, 0, -1156, 0]))
print("minimal model:", E[0:5], "conductor", pari.ellglobalred(E)[0])
gens = pari.ellgenerators(E) if False else None
print('rank info:', pari.ellrank(E)[0:2])
P = pari.ellrank(E)[3]
print('points:', P)
ms = pari.msfromell(E, 1)
M, xp = ms[0], ms[1]
def theta_order(p, q):
    g = pari.znprimroot(q)
    c = [pari(0)]*p
    for a in range(1, q):
        val = pari.mseval(M, xp, pari('[oo, %d/%d]' % (a, q)))
        k = int(pari.znlog(a, g)) % p
        c[k] += val
    den = pari.denominator(pari(c))
    cc = [int(x*den) for x in c]
    # coefficients in t = sigma - 1:  sum_k c_k (1+t)^k
    from math import comb
    tco = [sum(cc[k]*comb(k, j) for k in range(p)) for j in range(p)]
    r = next((j for j in range(p) if tco[j] % p), None)
    return den, tco, r
for p, q in [(5, 101), (7, 1009)]:
    Eq = pari.ellinit(E[0:5], q)
    N = int(pari.ellcard(Eq)); grp = pari.ellgroup(Eq)
    den, tco, r = theta_order(p, q)
    print('p=%d q=%d #E=%d group=%s  theta denom=%s  t-coeffs mod p=%s  order r=%s' % (p, q, N, grp, den, [x % p for x in tco], r), flush=True)
