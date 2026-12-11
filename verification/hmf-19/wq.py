# a_P(W_Q) from U_Q Dirichlet coefficients (split p, p^2 <= len), labelled by a_P in P (Mazur), compare chi(P)*lambda_P
import json, math, re, sys
uq = json.load(open('../common-conjectures/uq_coeffs.json'))
a = lambda n: uq[n-1]
s19 = math.sqrt(19)
def isq(n):
    r = math.isqrt(n); return r if r*r == n else None
WQ = {}
for p in range(5, 200):
    if any(p % q == 0 for q in range(2, int(p**.5)+1)) or p == 19: continue
    if pow(19, (p-1)//2, p) != 1: continue
    s1 = a(p); s2 = a(p)**2 - a(p*p); c = s2 - 2*p**3
    disc = s1*s1 - 4*c; assert disc % 19 == 0, p
    Y = isq(disc // 19); assert Y is not None and (s1 % 2 == 0), p
    x = s1 // 2; y = Y // 2
    for rr in [r for r in range(p) if r*r % p == 19]:
        ch = [(x, s*y) for s in (1, -1) if (x + s*y*rr) % p == 0]
        WQ[(p, rr)] = ch
print(WQ)
json.dump({f'{k[0]},{k[1]}': v for k, v in WQ.items()}, open('wq_small.json', 'w'))
