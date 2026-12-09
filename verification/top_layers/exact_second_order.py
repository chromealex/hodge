"""Exact (mod p) second-order cone of the Hodge locus of a class lambda of the Fermat sextic fourfold, and a rigorous
upper bound for its dimension by slicing.

All coefficients are exact: with g = a - 1 + 6u, Per(g)/Per(a-1) = prod_i (a_i/6)_{u_i} * Gamma(3)/Gamma(K_g), a rational
number. So f_beta(t) = sum_a p_{6-a} * [rational] * t-monomials, with p from P_lambda (here in F_p, p = 1 mod 12).

Second-order cone C2 = {v in ker L : Q(v) in im L}. The tangent cone of the reduced Hodge locus at X0 lies in C2.
Slicing: if a linear subspace E of ker L with dim E = e meets C2 only in 0, then dim C2 <= dim ker L - e
(projective dimension count). Checked with Singular (dim of the ideal of the restricted quadrics = 0).
Lifting to characteristic 0: rank L mod p equals rank L over C (checked); emptiness of a projective scheme in the
special fibre implies emptiness in the generic fibre (properness).
"""
import sys, os, subprocess, random
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np
from fermat_tangent import monos, root_of_unity, mul

MON = [m for m in monos(6) if max(m) <= 4]
BETAS = [(0,)*6] + monos(6, cap=4)
POW6 = 6 ** np.arange(6)[::-1]


def inv(x, p):
    return pow(int(x) % p, p - 2, p)


def tables(p):
    # poch[a][u] = prod_{t<u} (a/6 + t) mod p, a = 1..5, u = 0..3
    i6 = inv(6, p)
    poch = np.ones((6, 4), dtype=np.int64)
    for a in range(1, 6):
        for u in range(1, 4):
            poch[a, u] = poch[a, u-1] * ((a * i6 + u - 1) % p) % p
    fact_inv = [inv(np.prod(range(1, K)) if K > 1 else 1, p) for K in range(0, 8)]   # 1/Gamma(K) = 1/(K-1)!
    return poch, fact_inv


def class_weights(P, p):
    """W[code(a)] = p_{6-a} (exact), a = homology character; ratio Per(g)/Per(a-1) applied separately."""
    W = np.zeros(6 ** 6, dtype=np.int64)
    for e, c in P.items():
        a = tuple(5 - x for x in e)          # c-char = e+1, a = 6 - (e+1)
        W[int(np.dot(a, POW6))] = c % p
    return W


def ratio(g, p, poch, fact_inv):
    """Per(g)/Per(a-1) mod p, g array (..., 6); a = (g+1) % 6 (entries assumed nonzero where used)."""
    a = (g + 1) % 6
    u = (g - (a - 1)) // 6
    r = np.ones(g.shape[:-1], dtype=np.int64)
    for i in range(6):
        r = r * poch[a[..., i], np.clip(u[..., i], 0, 3)] % p
    K = (g.sum(-1) + 6) // 6
    fi = np.array(fact_inv)[K]
    return r * 2 % p * fi % p                # Gamma(3) = 2


def system(P, p):
    poch, fact_inv = tables(p)
    W = class_weights(P, p)
    MA = np.array(MON); n = len(MON); nb = len(BETAS)
    L = np.zeros((nb, n), dtype=np.int64)
    Q = np.zeros((nb, n, n), dtype=np.int64)
    G2 = MA[:, None, :] + MA[None, :, :]
    inv2 = inv(2, p)
    for bi, b in enumerate(BETAS):
        b = np.array(b); k = 1 if b.sum() == 0 else 2
        g1 = b[None, :] + MA
        a1 = (g1 + 1) % 6
        w1 = W[a1 @ POW6]
        ok = (a1 != 0).all(-1)
        L[bi] = np.where(ok, w1 * k % p * ratio(g1, p, poch, fact_inv) % p, 0)
        g = b[None, None, :] + G2
        a = (g + 1) % 6
        w = W[a @ POW6]
        ok = (a != 0).all(-1)
        C = (k + 1) * k                       # (k+1)!/(k-1)!
        Q[bi] = np.where(ok, w * ratio(g, p, poch, fact_inv) % p * (C * inv2 % p) % p, 0)
    return L, Q


def rref_mod(A, p):
    """Row-reduce A (int64) mod p; returns (R, pivots)."""
    A = A.copy() % p; rows, cols = A.shape; piv = []; r = 0
    for c in range(cols):
        if r == rows: break
        nz = np.nonzero(A[r:, c])[0]
        if nz.size == 0: continue
        k = r + nz[0]
        A[[r, k]] = A[[k, r]]
        A[r] = A[r] * inv(A[r, c], p) % p
        others = np.nonzero(A[:, c])[0]
        others = others[others != r]
        if others.size:
            A[others] = (A[others] - np.outer(A[others, c], A[r])) % p
        piv.append(c); r += 1
    return A[:r], piv


def kernel_mod(A, p):
    R, piv = rref_mod(A, p)
    n = A.shape[1]; free = [c for c in range(n) if c not in piv]
    K = np.zeros((n, len(free)), dtype=np.int64)
    for j, f in enumerate(free):
        K[f, j] = 1
        for i, pc in enumerate(piv):
            K[pc, j] = (-R[i, f]) % p
    return K


def matmul_mod(A, B, p):
    # blockwise to avoid overflow: entries < p ~ 1e4, inner dim <= 500 -> < 5e10, fine in int64
    return (A @ B) % p


def slice_forms(L, Q, p, e, seed=0):
    rng = np.random.default_rng(seed)
    N = kernel_mod(L, p)                       # ker L   (n x dimT)
    Y = kernel_mod(L.T, p).T                    # left kernel rows: Y L = 0
    E = rng.integers(0, p, size=(N.shape[1], e))
    B = matmul_mod(N, E, p)                     # n x e
    QB = np.einsum('bij,jq->biq', Q, B) % p     # nb x n x e
    QBB = np.einsum('ip,biq->bpq', B, QB) % p   # nb x e x e
    F = np.tensordot(Y, QBB, axes=(1, 0)) % p   # ncok x e x e
    return N.shape[1], F


def singular_dim(F, p, e):
    vars_ = ','.join('y%d' % i for i in range(e))
    polys = []
    for f in F:
        terms = []
        for i in range(e):
            for j in range(i, e):
                c = (f[i, j] + (f[j, i] if i != j else 0)) % p
                if c:
                    terms.append('%d*y%d*y%d' % (c, i, j))
        if terms:
            polys.append('+'.join(terms))
    if not polys:
        return e
    script = 'ring r=%d,(%s),dp;\nideal I=%s;\noption(redSB);\nideal G=std(I);\nprint(dim(G));\nquit;\n' % (p, vars_, ',\n'.join(polys))
    out = subprocess.run(['Singular', '-q'], input=script, capture_output=True, text=True, timeout=3000).stdout
    return int(out.strip().split()[-1])
