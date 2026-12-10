"""Bloch–Kato torsion term: H^0(Q, U[p](2)) != 0 needs P_l(l^-2) == 0 mod p for all good l != p.
Values l^4*P_l(l^-2) from u_split_3000.json (u, a a') and inert_3000.json, same local data as lfun_final.py."""
import json, math, os
from sympy import jacobi_symbol, primerange
D = '../common-conjectures/'
S = json.load(open(D+'u_split_3000.json')); I = json.load(open(D+'inert_3000.json'))
vals = {}
for l, (u, AA) in S.items():
    l = int(l)
    if l in (2, 3, 5, 7, 19): continue
    u *= jacobi_symbol(30 % l, l)
    vals[l] = l**4 - u*l**2 + AA + 2*l**3 - u*l + l**2
for l, a in I.items():
    l = int(l)
    if l in (2, 3, 5, 7, 19): continue
    vals[l] = l**4 + a + l**2
vals[3] = 81 + 36 + 39 + 12 + 9   # 81*(1+4X+39X^2+108X^3+729X^4) at X = 1/9
print('primes l used:', len(vals))
bad = [p for p in primerange(3, 5000) if all(v % p == 0 for l, v in vals.items() if l != p)]
print('p with possible torsion (3<=p<5000):', bad)
