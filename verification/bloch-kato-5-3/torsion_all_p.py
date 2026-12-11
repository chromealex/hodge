"""BK-6: H^0(Q, U[p](2)) = 0 for ALL primes p >= 3 (not only p < 5000).
If H^0 != 0 then p | l^4 P_l(l^-2) for every good l != p. Take G = gcd over all l of these values:
every p with torsion divides G, or is one of the l's (then use the gcd without it). Same data as torsion_check.py."""
import math
import os; os.chdir('../beilinson-5-3'); exec(open('torsion_check.py').read().split("print('primes l used")[0])
from sympy import factorint
ls = sorted(vals)
G = 0
for l in ls: G = math.gcd(G, vals[l])
print('gcd over', len(ls), 'primes l:', G, factorint(G) if G else '')
# primes p that are themselves in ls: gcd over the others
extra = []
for p in ls:
    g = 0
    for l in ls:
        if l != p: g = math.gcd(g, vals[l])
    if g % p == 0: extra.append(p)
print('l-primes with gcd(others) divisible by l:', extra)
print('first values:', [(l, factorint(vals[l])) for l in ls[:6]])
