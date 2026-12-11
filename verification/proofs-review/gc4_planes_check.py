"""Own check of GC-4 (verification/guillera-cycles planes.c): affine 2-planes S in A^4(x,y,X,Y) over F_p on which
E_c = F g (F g - 4 c Y), F=x^3-y^2-xy, g=X^3-Y^2-XY, is const * square (Legendre at all points), c in F_p^*.
Planes enumerated as distinct point sets (via frozenset dedup of canonical basis), numpy over all c."""
import sys, numpy as np, itertools
p = int(sys.argv[1])
chi = np.full(p, -1); chi[0] = 0
for a in range(1, p): chi[a*a % p] = 1
# canonical reduced row echelon 2x4 matrices
def rref_bases():
    for i, j in itertools.combinations(range(4), 2):
        f1 = [k for k in range(i+1, 4) if k != j]; f2 = [k for k in range(j+1, 4)]
        for vals in itertools.product(range(p), repeat=len(f1)+len(f2)):
            v1 = [0]*4; v2 = [0]*4; v1[i] = 1; v2[j] = 1
            for k, v in zip(f1, vals[:len(f1)]): v1[k] = v
            for k, v in zip(f2, vals[len(f1):]): v2[k] = v
            off = [k for k in range(4) if k not in (i, j)]
            yield np.array(v1), np.array(v2), off
S, T = np.meshgrid(np.arange(p), np.arange(p)); S = S.ravel(); T = T.ravel()
cs = np.arange(1, p)
surv = 0; nplanes = 0
for v1, v2, off in rref_bases():
    base = np.outer(S, v1) + np.outer(T, v2)  # p^2 x 4
    for P0vals in itertools.product(range(p), repeat=2):
        P0 = np.zeros(4, int); P0[off] = P0vals
        pts = (base + P0) % p; nplanes += 1
        x, y, X, Y = pts.T
        F = (x**3 - y*y - x*y) % p; g = (X**3 - Y*Y - X*Y) % p
        if not (F.any() and g.any() and Y.any()): continue
        a = F*g % p
        E = a[:, None] * ((a[:, None] - 4*cs[None, :]*Y[:, None]) % p) % p   # p^2 x (p-1)
        L = chi[E]
        nz = L != 0
        allp = np.all(L[nz.any(1)] >= 0, axis=0) if True else None
        okp = np.all((L == 1) | (L == 0), axis=0); okm = np.all((L == -1) | (L == 0), axis=0)
        used = nz.sum(0)
        alive = (okp | okm) & (used > p)
        if alive.any():
            surv += 1; print('plane', P0, v1, v2, 'c', list(cs[alive]))
print('p=%d planes=%d survivors=%d' % (p, nplanes, surv))
