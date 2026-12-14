#!/usr/bin/env python3
"""Reviewer check for paper6 v2 (Lemma weightone / Table blocks): identify the CM field K_X of the
fixed fibre E_{s*} (s*^2 = 1/c) of each Zagier block rigorously up to the Hasse-invariant congruence:
E_{s*} has CM (Lemma weightone), j(E_{s*}) lies in Q(s*) (degree <= 2), so the CM order has class number <= 2:
finitely many candidate fields. For every prime p (s* in F_p or F_{p^2}), E_{s*} mod p is supersingular iff
H_X(s*) = sum_{n<p} u_n s*^n == 0 mod p, and supersingular <=> p not split in K (Deuring).
We eliminate every candidate field except one."""
import sys
blocks = {'A': (7, 2, -8), 'B': (9, 3, 27), 'C': (10, 3, 9), 'D': (11, 3, -1), 'E': (12, 4, 32), 'F': (17, 6, 72),
          'Lswap': (0, 0, -16)}
claimed = {'A': -2, 'B': -1, 'C': -3, 'D': -1, 'E': -2, 'F': -6, 'Lswap': -1}
# fundamental discriminants of imaginary quadratic fields containing an order of class number <= 2
# (orders with h<=2: discriminants listed; the field is Q(sqrt(D)) squarefree part)
orders = [-3,-4,-7,-8,-11,-12,-16,-19,-27,-28,-43,-67,-163,
          -15,-20,-24,-35,-36,-40,-48,-51,-52,-60,-64,-72,-75,-88,-91,-99,-100,-112,-115,-123,-147,-148,-187,-232,-235,-267,-403,-427]
def sqfree(n):
    s = -1 if n < 0 else 1; n = abs(n); r = 1; d = 2
    while d * d <= n:
        while n % (d * d) == 0: n //= d * d
        if n % d == 0: r *= d; n //= d
        d += 1
    return s * r * n
fields = sorted(set(sqfree(D) for D in orders))
def legendre(a, p):
    a %= p
    if a == 0: return 0
    return 1 if pow(a, (p - 1) // 2, p) == 1 else -1
def split_in(d, p):  # p odd, p not dividing d: split in Q(sqrt d) iff (d/p)=1
    return legendre(d, p) == 1
def primes(n):
    s = [True] * (n + 1); s[0] = s[1] = False
    for i in range(2, int(n ** .5) + 1):
        if s[i]: s[i*i::i] = [False] * len(s[i*i::i])
    return [i for i in range(n + 1) if s[i]]
def sqrt_mod(a, p):
    a %= p
    for x in range(p):
        if x * x % p == a: return x
    return None
for name, (a, b, c) in blocks.items():
    alive = set(fields); used = 0; bad = []
    for p in primes(600):
        if p < 7 or c % p == 0: continue
        ci = pow(c, -1, p)
        # s* = w with w^2 = 1/c, in F_p or F_{p^2}; H(w) = E0 + w*E1 with E0,E1 in F_p
        if ((1 + ci * c) % p == 0): continue
        # collision of s* with a singular fibre (1 - a w + c w^2 = 2 - a w = 0): w = 2/a, i.e. 4/a^2 = 1/c
        if a % p and (4 * c - a * a) % p == 0: continue
        u = []
        um1, un = 0, 1
        u.append(1)
        for n in range(0, p - 1):
            nxt = ((a*n*n + a*n + b) * un - c*n*n*um1) * pow((n+1)*(n+1), -1, p) % p
            u.append(nxt); um1, un = un, nxt
        E0 = sum(u[n] * pow(ci, n // 2, p) for n in range(0, p, 2)) % p
        E1 = sum(u[n] * pow(ci, (n - 1) // 2, p) for n in range(1, p, 2)) % p
        H = 0 if (E0 == 0 and E1 == 0) else 1
        ss = (H == 0)
        used += 1
        for d in list(alive):
            if d % p == 0: continue
            if ss == split_in(d, p): alive.discard(d)   # supersingular must be non-split; ordinary must be split
    print(name, (a, b, c), " primes used:", used, " surviving CM fields Q(sqrt d), d =", sorted(alive),
          " claimed:", claimed[name], " OK" if sorted(alive) == [claimed[name]] else " MISMATCH")
