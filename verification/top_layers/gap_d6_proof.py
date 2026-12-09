"""(A) of GAP-20-31.md for d = 6, n = 4, proved by a finite monomial count (Villaflor's §7 argument, redone).

R = C[x0..x5]/(x_i^5), P in R_12 nonzero, J = Ann(P), h(k) = dim (R/J)_k = dim R_k P, r = h(6).
Facts used (elementary):
 (i)  h(k) = h(12-k): (R_k P) x R_{12-k} -> R_24 = C, (gP, f) -> soc(g f P) is perfect (its kernel on the right is J_{12-k},
      because R_k x R_{24-k} -> R_24 is perfect).
 (ii) For any monomial order, the standard monomials B (not in LT(J)) form an order ideal with |B_k| = h(k); x_i^5 in J.
Argument: h(12) = h(0) = 1, so B_12 = {x^alpha}. All divisors of x^alpha are standard, so r >= #S6(alpha).
 Case 1: alpha is not 4(e_i+e_j+e_k): check #S6(alpha) >= 32.
 Case 2: alpha = 4(e_i+e_j+e_k). If r > 19, some standard sextic monomial does not divide x^alpha, so it contains x_l,
 l not in {i,j,k}; x_l is standard, h(1) >= 4, so h(11) >= 4 > 3 = #S11(alpha): some standard x^{alpha'} of degree 11 does
 not divide x^alpha. Then r >= #(S6(alpha) u S6(alpha')): check >= 32 for every such alpha'.
Conclusion: r in {19} u [32, oo) for every nonzero P in R_12. No hypothesis on rationality or on zeta_6.
"""
from itertools import combinations_with_replacement
from collections import Counter


def monos(deg, cap=4):
    out = []
    for c in combinations_with_replacement(range(6), deg):
        e = [0]*6
        for i in c: e[i] += 1
        if max(e) <= cap: out.append(tuple(e))
    return out


M6 = monos(6)


def S6(a):
    return {m for m in M6 if all(x <= y for x, y in zip(m, a))}


A12 = monos(12)
case1 = Counter(len(S6(a)) for a in A12 if sorted(a) != [0, 0, 0, 4, 4, 4])
print('Case 1: #S6(alpha) over', sum(case1.values()), 'alphas, minimum', min(case1), dict(sorted(case1.items())))
alpha = (4, 4, 4, 0, 0, 0)
s = S6(alpha); print('#S6(4,4,4,0,0,0) =', len(s))
others = [b for b in monos(11) if not all(x <= y for x, y in zip(b, alpha))]
case2 = Counter(len(s | S6(b)) for b in others)
print('Case 2: #(S6(alpha) u S6(alpha\')) over', len(others), 'alpha\', minimum', min(case2), dict(sorted(case2.items())[:6]))
assert min(case1) >= 32 and min(case2) >= 32
print('PROVED: r in {19} u [32, oo)')
