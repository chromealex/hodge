"""Rank modulo p=2,3 of the Z[G]-module spanned by all G-translates of the generators.

p does not divide [Hdg_Z : A]  <=>  rank_Fp(A mod p) = 1751   (Hdg_Z/Zh^2 is saturated in Lambda^vee).
Split G = (Z/2)^5 x (Z/3)^5 and Fourier-transform along the p'-part (semisimple over F_p or F_4).
"""
import numpy as np, pickle, sys, itertools
from ihc_core import full

rng = np.random.default_rng(1)

def crt(T):
    """array indexed by k in (Z/6)^5 -> indexed by (k2_1..k2_5, k3_1..k3_5)."""
    idx = np.array([[(3*a + 4*b) % 6 for b in range(3)] for a in range(2)])   # [k2,k3] -> k
    out = T
    for ax in range(5):
        out = np.take(out, idx, axis=2*ax)          # replaces axis by (2,3)
    # now axes order: (k2_1,k3_1,k2_2,k3_2,...)
    return out.transpose([0,2,4,6,8,1,3,5,7,9])

def rank_mod(A, p):
    A = A.copy() % p; r = 0; rows, cols = A.shape
    for c in range(cols):
        piv = np.nonzero(A[r:, c])[0]
        if len(piv) == 0: continue
        i = r + piv[0]; A[[r, i]] = A[[i, r]]
        inv = pow(int(A[r, c]), -1, p)
        A[r] = (A[r] * inv) % p
        nz = np.nonzero(A[:, c])[0]; nz = nz[nz != r]
        A[nz] = (A[nz] - np.outer(A[nz, c], A[r])) % p
        r += 1
        if r == rows: break
    return r

def compress(Mrows, p, extra=64):
    """rank of the row space via random projection (float matmul is exact here)."""
    n, m = Mrows.shape
    k = m + extra
    acc = np.zeros((k, m))
    for s in range(0, n, 20000):
        blk = Mrows[s:s+20000].astype(np.float64)
        R = rng.integers(0, p, size=(k, blk.shape[0])).astype(np.float64)
        acc = (acc + R @ blk) % p
    return rank_mod(acc.astype(np.int64), p)

def shifts_matrix(n):
    """all translates on (Z/n)^5 as index arrays: S[g, x] = x - g."""
    pts = np.array(list(itertools.product(range(n), repeat=5)))
    flat = lambda v: np.ravel_multi_index(tuple((v % n).T), (n,)*5)
    return np.stack([flat(pts - g) for g in pts])

def run(p, gens):
    F = np.stack([crt(full(v)) for v in gens])          # (N, 2^5, 3^5)
    N = len(F)
    total = 0
    if p == 3:
        S = shifts_matrix(3)                              # 243 x 243
        chars = list(itertools.product((0,1), repeat=5))
        pts2 = np.array(list(itertools.product((0,1), repeat=5)))
        for s in chars:
            sign = (-1)**(pts2 @ np.array(s))
            f = np.tensordot(F.reshape(N, 32, 243), sign, axes=([1],[0])) % 3   # (N,243)
            rows = f[:, S].reshape(-1, 243)               # all translates
            total += compress(rows, 3)
        return total
    if p == 2:
        # F_4 = F_2[w]/(w^2+w+1); element a+bw as pair. Fourier along (Z/3)^5 with omega=w.
        S = shifts_matrix(2)                              # 32 x 32
        pts3 = np.array(list(itertools.product(range(3), repeat=5)))
        # powers of w: w^0=(1,0), w^1=(0,1), w^2=(1,1)
        Wa = np.array([1,0,1]); Wb = np.array([0,1,1])
        f2 = F.reshape(N, 32, 243) % 2
        seen = set()
        for b in itertools.product(range(3), repeat=5):
            e = (pts3 @ np.array(b)) % 3
            fa = (f2 @ Wa[e]) % 2; fb = (f2 @ Wb[e]) % 2          # (N,32) components
            # F_4-span of translates: include v and w*v ; w*(a+bw) = b + (a+b)w
            A1 = np.concatenate([fa[:, S], fb[:, S]], axis=2).reshape(-1, 64)
            A2 = np.concatenate([fb[:, S], (fa+fb)[:, S] % 2], axis=2).reshape(-1, 64)
            r2 = compress(np.vstack([A1, A2]), 2)
            assert r2 % 2 == 0
            total += r2 // 2
        return total

if __name__ == '__main__':
    p = int(sys.argv[1])
    gens = pickle.load(open('/tmp/gens3.pkl', 'rb'))
    sel = sys.argv[3] if len(sys.argv) > 3 else 'all'
    keys = [k for k in gens if sel == 'all' or k[0] in sel.split(',')]
    print(p, sel, len(keys), 'rank =', run(p, [gens[k] for k in keys]))
