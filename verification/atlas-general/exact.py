"""Exact certificates for the rank tests of coverage_pq.py / coverage_fs.py.

Row vectors have entries in Z[zeta_d] (signed sums of d-th roots of unity). Reduction modulo a prime ideal above
p = 1 mod d (zeta -> z, z of order d in F_p) is a ring homomorphism, so rank_p <= rank over Q(zeta).
Certificate that e_b lies in the row space over Q(zeta): a set K of columns containing b and the rows supported
inside K whose F_p-rank equals |K| (then those rows have full column rank on K over Q(zeta), so every e_k, k in K,
is in their span). K is taken as the complement of the support of the floating right null space, and if that fails
the character is reported uncertified (never silently covered).
"""
import numpy as np

P = 2_013_265_921  # 15 * 2^27 + 1


def prime_and_root(d):
    # generic search for a prime p = 1 mod d
    def isprime(q):
        if q < 2: return False
        for f in (2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37):
            if q % f == 0: return q == f
        dd, s = q - 1, 0
        while dd % 2 == 0: dd //= 2; s += 1
        for a in (2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37):
            x = pow(a, dd, q)
            if x in (1, q - 1): continue
            for _ in range(s - 1):
                x = x * x % q
                if x == q - 1: break
            else: return False
        return True
    q = (10**9 // d) * d + 1
    while not isprime(q): q += d
    p = q
    for g in range(2, p):
        z = pow(g, (p - 1) // d, p)
        if all(pow(z, d // f, p) != 1 for f in range(2, d + 1) if d % f == 0 and all(f % h for h in range(2, f))) and pow(z, d, p) == 1:
            return p, z
    raise ValueError


def rank_mod(M, p):
    M = [list(r) for r in M]
    rk = 0; cols = len(M[0]) if M else 0
    for c in range(cols):
        piv = next((i for i in range(rk, len(M)) if M[i][c] % p), None)
        if piv is None: continue
        M[rk], M[piv] = M[piv], M[rk]
        inv = pow(M[rk][c], p - 2, p)
        M[rk] = [x * inv % p for x in M[rk]]
        for i in range(len(M)):
            if i != rk and M[i][c] % p:
                f = M[i][c]; M[i] = [(x - f * y) % p for x, y in zip(M[i], M[rk])]
        rk += 1
    return rk


def certify(rows_c, rows_m, chars, p):
    """rows_c: list of {char: complex}, rows_m: list of {char: int mod p} (same supports). Returns set of certified chars."""
    idx = {b: i for i, b in enumerate(chars)}
    Mc = np.zeros((len(rows_c), len(chars)), complex)
    for r, w in enumerate(rows_c):
        for b, c in w.items(): Mc[r, idx[b]] += c
    # floating guess of the covered set
    _, sv, vh = np.linalg.svd(Mc)
    rk = int((sv > 1e-8 * max(1.0, sv[0] if len(sv) else 1)).sum())
    null = vh[rk:].conj()
    K = [b for b in chars if (np.abs(null[:, idx[b]]) < 1e-8).all()] if len(null) else list(chars)
    if not K: return set()
    Ks = set(K)
    R = [w for w in rows_m if set(w) <= Ks]
    if not R: return set()
    kidx = {b: i for i, b in enumerate(K)}
    M = [[0] * len(K) for _ in R]
    for r, w in enumerate(R):
        for b, c in w.items(): M[r][kidx[b]] = (M[r][kidx[b]] + c) % p
    return Ks if rank_mod(M, p) == len(K) else set()
