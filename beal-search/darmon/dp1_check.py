"""Reproduce the computations behind DARMON-PROGRAM.md / AR123 (needs: pip install cypari2).
Frey curve (signature (q,q,3), Bennett-Vatsal-Yazdani eq.(2)) for x^3 + y^q = 2^n:
    E_{x,n}:  Y^2 + 3x XY + 2^n Y = X^3,   Delta = -27 * 2^(3n) * y^q,  (0,0) of order 3.
"""
import cypari2
pari = cypari2.Pari(); pari.allocatemem(10**9)

def e3(x, n):
    E = pari.ellinit([3*x, 0, 2**n, 0, 0]); N = int(pari.ellglobalred(E)[0]); e = 0
    while N % 3 == 0: N //= 3; e += 1
    return e

# 1. newforms at the possible levels 2*3^e
for N in (18, 54):
    mf = pari.mfinit([N, 2], 0)
    print("level", N, "new dim", pari.mfdim(mf), [list(pari.mfcoefs(f, 13))[1:] for f in pari.mfeigenbasis(mf)])

# 2. trivial solution x=y=n=1 gives E0
E0 = pari.ellinit([3, 0, 2, 0, 0])
print("E0: cond", pari.ellglobalred(E0)[0], "minimal", list(pari.ellminimalmodel(E0)[:5]), "j", E0[12], "tors", pari.elltors(E0)[0], "a2", pari.ellap(E0, 2))

# 3. split multiplicative reduction at 2 for every odd x
assert all(int(pari.ellap(pari.ellinit([3*x, 0, 2**n, 0, 0]), 2)) == 1
           for x in range(-99, 100, 2) for n in range(2, 40) if x**3 != 2**n)
print("a2(E_{x,n}) = +1 for all tested (x odd, 2<=n<40)")

# 4. conductor exponent at 3 by class (3 not dividing y)
from collections import defaultdict
T = defaultdict(set)
for n in range(1, 60):
    for x in range(-243, 243, 2):
        u = x**3 - 2**n
        if u != 0 and u % 3: T[(x % 3, n % 6)].add(e3(x, n))
print("3 not | y: (x mod 3, n mod 6) -> e3:", dict(sorted((k, sorted(v)) for k, v in T.items())))
# 3 | y with v3(y^q) >= 13
S = set()
for n in range(1, 40):
    for x0 in [x for x in range(1, 3**7) if (x**3 - 2**n) % 3**7 == 0][:2]:
        for t in range(3**7):
            x = x0 + 3**7*t
            if (x**3 - 2**n) % 3**14 == 0: break
        else: continue
        if x % 2 == 0: x += 3**14
        S.add(e3(x, n))
print("3 | y: e3 in", S)

# 5. primes allowed in y:  q | (l+1)^2 - a_l(E0)^2
P = [int(p) for p in pari.primes(2000) if int(p) > 3]
for q in (11, 13, 17, 19, 23):
    print("q =", q, "smallest admissible primes of y:", [l for l in P if ((l+1)**2 - int(pari.ellap(E0, l))**2) % q == 0][:6])
