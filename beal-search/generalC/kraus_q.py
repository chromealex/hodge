"""Kraus's method for a fixed exponent q and an E-level newform g (A^3 + B^q = C^n).
Eliminates g if there is a prime l = kq+1 (l not| 6C) such that for every a mod l and every K in <C> mod l with
K - a^3 a q-th power (or 0) mod l, the congruence a_l(E_{a,K}) == a_l(g) (resp. (l+1)^2 == a_l(g)^2) fails mod Q | q.
usage: python3 kraus_q.py C q form [kmax]"""
import sys
from frey import *
from forms import newforms, norm_diff, norm_mult
from sieve_E import subgroup, apE
C, q, name = int(sys.argv[1]), int(sys.argv[2]), sys.argv[3]
kmax = int(sys.argv[4]) if len(sys.argv) > 4 else 60
N, i = name.split('.'); g = newforms(int(N), kmax * q + 2)[int(i)]
for k in range(2, kmax, 2):
    l = k * q + 1
    if not pari.isprime(l) or C % l == 0: continue
    qth = {pow(x, q, l) for x in range(1, l)}
    ok = True
    for K in subgroup(C, l):
        for a in range(l):
            d = (K - a**3) % l
            if d == 0:
                t = norm_mult(g, l)
            elif d in qth:
                t = norm_diff(g, l, apE(a, K, l))
            else:
                continue
            if t % q == 0: ok = False; break
        if not ok: break
    if ok:
        print("C=%d q=%d form %s eliminated by l=%d" % (C, q, name, l)); sys.exit()
print("C=%d q=%d form %s NOT eliminated (l<%d)" % (C, q, name, kmax * q))
