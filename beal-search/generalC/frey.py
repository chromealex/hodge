"""Generic two-Frey-curve machinery for A^3 + B^q = C^n, gcd(A,B)=1.

E (Bennett-Vatsal-Yazdani, signature (q,q,3)):  Y^2 + 3A XY + K Y = X^3,     K = C^n,
    Delta_E = -27 K^3 (K - A^3) = -27 C^{3n} B^q.
F (Kraus, signature (3,3,q)), n = 3j + r, D = C^r, w = C^j:
    Y^2 = X^3 - 3 D A w X + D (D w^3 + A^3),  Delta_F = -432 D^2 (D w^3 - A^3)^2 = -432 C^{2r} B^{2q}.

Lowered conductor exponent at a prime p (q >= 11 large, q not dividing n):
  * p | B and reduction multiplicative  -> 0  (q | v_p(Delta));
  * otherwise the exponent of the curve (potentially good: inertia of order | 24, prime to q;
    potentially multiplicative: rho|I_p = chi (x) unipotent, conductor 2c(chi) = f_p(E)).
Levels are determined by p-adic sampling (A constructed p-adically so that v_p(B^q) = q exactly).
"""
import cypari2, random
import os
pari = cypari2.Pari(); pari.allocatemem(int(float(os.environ.get("PARIMEM", "4e9"))))

QS = [11, 13, 17, 19, 23, 29, 31, 37]

def E_ainv(A, K): return [3 * A, 0, K, 0, 0]
def F_ainv(A, D, w): return [0, 0, 0, -3 * D * A * w, D * (D * w**3 + A**3)]

def fexp(ainv, p):
    return int(pari.elllocalred(pari.ellinit(ainv), p)[0])

def primes_of(C): return [int(p) for p in pari.factor(C)[0]]

def sample_A(C, n, p, pdivB, q, N=80):
    """integer A with: p | B (v_p(B^q) = q) if pdivB else p not| B, gcd(A, C) = 1 at p."""
    K = C**n
    if C % p == 0:
        while True:
            A = random.randrange(1, p**6)
            if A % p: return A
    if not pdivB:
        while True:
            A = random.randrange(0, p**12)
            if (K - A**3) % p: return A
    for _ in range(200):
        b = random.randrange(1, p**6)
        if b % p == 0: continue
        T = (K - (p * b)**q * random.choice([1, -1])) % p**N
        try:
            a = pari.sqrtn(T + pari('O(%d^%d)' % (p, N)), 3)   # p-adic cube root
        except cypari2.PariError:
            return None
        A = int(pari.truncate(a))
        if (K - A**3) % p**(q + 1) and (K - A**3) % p**q == 0: return A
    return None

def can_divide_B(C, n, p):
    """is C^n a cube in Z_p^* (p not| C)?"""
    if C % p == 0: return False
    try:
        pari.sqrtn(C**n + pari('O(%d^20)' % p), 3); return True
    except cypari2.PariError:
        return False

def local_pair(C, n, p, pdivB, q, A):
    j, r = divmod(n, 3); D, w = C**r, C**j
    fE, fF = fexp(E_ainv(A, C**n), p), fexp(F_ainv(A, D, w), p)
    if pdivB:
        if fE == 1: fE = 0
        if fF == 1: fF = 0
    return fE, fF
