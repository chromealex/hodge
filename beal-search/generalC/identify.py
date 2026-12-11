"""Find pseudo-solutions a^3 + D = C^k (D an S-unit, S = {2,3}) whose Frey curves match a given pair of forms.
usage: python3 identify.py C r formE formF"""
import sys
from frey import *
from forms import newforms
C, r = int(sys.argv[1]), int(sys.argv[2])
def form(name):
    N, i = name.split('.'); return newforms(int(N))[int(i)]
g = form(sys.argv[3]); f = form(sys.argv[4]) if len(sys.argv) > 4 else None
def match(ainv, h, Nh):
    E = pari.ellinit(ainv)
    for l in [int(p) for p in pari.primes([5, 60])]:
        if Nh % l == 0 or int(pari.ellglobalred(E)[0]) % l == 0: continue
        if pari.ellap(E, l) != h[2][l]: return False
    return True
def sunit(D):
    D = abs(D)
    if D == 0: return False
    for p in (2, 3):
        while D % p == 0: D //= p
    return D == 1
NE = int(sys.argv[3].split('.')[0]); NF = int(sys.argv[4].split('.')[0]) if f else 0
for k in range(0, 13):
    K = C**k
    for a in range(-3000, 3001):
        D = K - a**3
        if not sunit(D) or a == 0: continue
        j, rr = divmod(k, 3)
        e = match(E_ainv(a, K), g, NE)
        ff = match(F_ainv(a, C**rr, C**j), f, NF) if f and rr == r else None
        if e or ff:
            print("a=%d k=%d D=%s  E~g:%s  F~f:%s  N_E=%s" % (a, k, pari.factor(D), e, ff, pari.ellglobalred(pari.ellinit(E_ainv(a, K)))[0]))
