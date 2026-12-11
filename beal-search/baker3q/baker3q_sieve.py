#!/usr/bin/env python3
"""
baker3q_sieve.py -- lower bound for |y| in  x^3 + y^q = 2  (q prime, q > 13).

Writing z = -y, the equation is z^q + 2 = x^3.  For each fixed z with
5 <= |z| <= Z1, gcd(z,6)=1, we show that z^q + 2 is not a cube for any
integer q coprime to M = 2^4 3^2 5 7 11 13 (in particular for every prime
q > 13) by a congruence sieve:  for primes l with l = 1 (mod 3) and
(l-1) | M, z^q mod l depends only on q mod (l-1), and z^q + 2 must be a
cube (or 0) mod l.  The admissible classes q mod M (coprime to M) are
intersected over l; if the intersection is empty, z is excluded.

Usage: python3 baker3q_sieve.py Z1
Prints the list of z that survive (if any).
"""
import sys, math
import numpy as np

Z1 = int(float(sys.argv[1])) if len(sys.argv) > 1 else 10**5
M = 2**4 * 3**2 * 5 * 7 * 11 * 13
divs = [d for d in range(1, M + 1) if M % d == 0]
def isprime(n):
    if n < 2: return False
    i = 2
    while i * i <= n:
        if n % i == 0: return False
        i += 1
    return True
primes = [d + 1 for d in divs if d % 3 == 0 and isprime(d + 1)]
units = np.array([r for r in range(M) if math.gcd(r, M) == 1], dtype=np.int64)
print(f"M = {M}, phi(M) = {len(units)}, #sieving primes l (l=1 mod 3, l-1 | M) = {len(primes)}")
print("sieving primes:", primes)
cube = {}
residx = {}
for l in primes:
    c = np.zeros(l, dtype=bool)
    for a in range(l):
        c[a * a % l * a % l] = True
    cube[l] = c
    residx[l] = units % (l - 1)

survivors = []
count = 0
for z in range(-Z1, Z1 + 1):
    if abs(z) < 5 or z % 2 == 0 or z % 3 == 0:
        continue
    count += 1
    surv = np.arange(len(units))
    for l in primes:
        zl = z % l
        # allowed exponents r mod (l-1)
        pw = np.empty(l - 1, dtype=np.int64)
        v = 1
        for r in range(l - 1):
            pw[r] = v
            v = v * zl % l
        allowed = cube[l][(pw + 2) % l]
        surv = surv[allowed[residx[l][surv]]]
        if surv.size == 0:
            break
    if surv.size:
        survivors.append((z, units[surv][:10].tolist(), int(surv.size)))
print(f"checked {count} values of z with 5 <= |z| <= {Z1}, gcd(z,6)=1")
print(f"survivors: {len(survivors)}")
for s in survivors[:50]:
    print("  z =", s[0], " #classes mod M:", s[2], " e.g.", s[1])

# ---------------------------------------------------------------------------
# Stage 2: every survivor has the single surviving class q = 1 (mod M) (or q = 1
# mod M/2), coming from the trivial identity z^1 + 2 = c^3.  For such z we show
# q = 1 (mod p) for further primes p: for each residue a mod p, a not in {0,1},
# find a prime l = 1 + p*d with d | M0 (M0 = modulus already forced) such that
# z^e + 2 is not a cube mod l for the exponent e = a (mod p), e = 1 (mod d).
# Then q = 1 (mod p) (q = 0 mod p means q = p, a small prime).
# Result: q = 1 (mod N) with N = M0 * prod(p), hence q > N.
# ---------------------------------------------------------------------------
TARGET = float(sys.argv[2]) if len(sys.argv) > 2 else 1e11
def is_cube_mod(v, l):
    v %= l
    if v == 0: return True
    return pow(v, (l - 1) // 3, l) == 1   # l = 1 mod 3
def stage2(z, classes):
    # forced modulus M0: the classes are all = 1 mod M0
    M0 = M
    while any(c % M0 != 1 % M0 for c in classes):
        # reduce M0 to the largest divisor with all classes = 1 mod M0
        for f in (2, 3, 5, 7, 11, 13):
            if M0 % f == 0 and all(c % (M0 // f) == 1 % (M0 // f) for c in classes):
                M0 //= f
                break
        else:
            return None
    if any(c % M0 != 1 for c in classes):
        return None
    dM0 = [d for d in range(1, M0 + 1) if M0 % d == 0]
    N = M0
    used = []
    p = 17
    while N <= TARGET:
        if not isprime(p) or M % p == 0:
            p += 1; continue
        ls = [p * d + 1 for d in dM0 if (p * d) % 3 == 0 and isprime(p * d + 1) and z % (p * d + 1) != 0]
        ok = True
        for a in range(2, p):
            killed = False
            for l in ls:
                d = (l - 1) // p
                # e = a mod p, e = 1 mod d  (gcd(p,d)=1)
                e = (a * d * pow(d, -1, p) + 1 * p * pow(p, -1, d)) % (p * d) if d > 1 else a % p
                if not is_cube_mod(pow(z, e, l) + 2, l):
                    killed = True; break
            if not killed:
                ok = False; break
        if not ok:
            p += 1; continue
        N *= p; used.append(p)
        p += 1
    return M0, used, N

print(f"\nStage 2 (target N > {TARGET:.3e}):")
allok = True
for z, cls, n in survivors:
    if n > 10:
        print("  z =", z, " too many classes, not handled"); allok = False; continue
    # recompute full class list
    r = stage2(z, cls)
    if r is None:
        print("  z =", z, " classes not of the form 1 mod M0:", cls); allok = False; continue
    M0, used, N = r
    print(f"  z = {z:7d}: q = 1 mod {M0} * {used} = {N:.4e};  max auxiliary prime p = {max(used)}")
print("stage 2 complete for all survivors:", allok)
