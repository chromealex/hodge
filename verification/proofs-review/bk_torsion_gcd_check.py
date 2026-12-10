"""Own check for beilinson-5-3 BK-4(e): torsion H^0(Q,U[p](2)) for ALL p, not only p<5000.
Uses the local data files of common-conjectures (u_split_3000.json, inert_3000.json) with the same value formula
l^4 P_l(l^-2); takes gcd over two disjoint sets of l, so p=l is excluded automatically."""
import json, math, sys
from sympy import jacobi_symbol, factorint
D = sys.argv[1]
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
ls = sorted(vals)
g1 = 0; g2 = 0
for l in ls[:len(ls)//2]: g1 = math.gcd(g1, vals[l])
for l in ls[len(ls)//2:]: g2 = math.gcd(g2, vals[l])
print('gcd first half', factorint(g1), 'second half', factorint(g2), 'gcd', factorint(math.gcd(g1, g2)))
