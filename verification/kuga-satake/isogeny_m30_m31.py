"""KS-3 check: T(3,0)=U+U(3)+A2^5 and T(3,1)=U+U+A2^5 (Artebani-Sarti Table 2)
contain/are A2(-1)+A2 blocks rho-equivariantly.
(1) U+U(3)  ~=  A2(-1)+A2  (explicit basis, index 1)
(2) U+U     contains A2(-1)+A2 with index 3, and the block rotation rho
    (order 3, no fixed vectors) preserves U+U.
Hence T(3,0) = A2(-1)+A2^6 and T(3,1) contains A2(-1)+A2^6 with index 3,
rho-equivariantly: T(3,0) is rho-isometric to an index-3 sublattice of T(3,1).
Exact integer arithmetic.  Usage: python3 isogeny_m30_m31.py
"""
import itertools
from fractions import Fraction as Fr

def mat(G, a, b): return sum(a[i]*G[i][j]*b[j] for i in range(len(a)) for j in range(len(b)))
def det(M):
    M = [[Fr(x) for x in r] for r in M]; n = len(M); d = Fr(1)
    for c in range(n):
        p = next((r for r in range(c, n) if M[r][c] != 0), None)
        if p is None: return Fr(0)
        if p != c: M[c], M[p] = M[p], M[c]; d = -d
        d *= M[c][c]
        for r in range(c+1, n):
            f = M[r][c]/M[c][c]; M[r] = [x - f*y for x, y in zip(M[r], M[c])]
    return d
def inv(M):
    n = len(M); A = [[Fr(x) for x in r] + [Fr(int(i == j)) for j in range(n)] for i, r in enumerate(M)]
    for c in range(n):
        p = next(r for r in range(c, n) if A[r][c] != 0); A[c], A[p] = A[p], A[c]
        A[c] = [x/A[c][c] for x in A[c]]
        for r in range(n):
            if r != c: f = A[r][c]; A[r] = [x - f*y for x, y in zip(A[r], A[c])]
    return [r[n:] for r in A]

A2p = [[2, -1], [-1, 2]]; A2n = [[-2, 1], [1, -2]]
target = [[2, -1, 0, 0], [-1, 2, 0, 0], [0, 0, -2, 1], [0, 0, 1, -2]]
R2 = [[0, -1], [1, -1]]          # rotation of order 3 on A2 basis (a,b): a->b, b->-a-b
Rblk = [[0, -1, 0, 0], [1, -1, 0, 0], [0, 0, 0, -1], [0, 0, 1, -1]]

def find_basis(G, index, rng=3):
    vecs = [v for v in itertools.product(range(-rng, rng+1), repeat=4) if any(v)]
    by = {}
    for v in vecs: by.setdefault(mat(G, v, v), []).append(v)
    for a in by.get(2, []):
        for b in by.get(2, []):
            if mat(G, a, b) != -1: continue
            for c in by.get(-2, []):
                if mat(G, a, c) or mat(G, b, c): continue
                for d in by.get(-2, []):
                    if mat(G, c, d) != 1 or mat(G, a, d) or mat(G, b, d): continue
                    B = [a, b, c, d]
                    if abs(det(B)) != index: continue
                    # rho in original coords: P^-1 ... columns of B^T are basis vectors
                    BT = [[B[j][i] for j in range(4)] for i in range(4)]
                    rho = [[sum(Fr(BT[i][k])*Rblk[k][l] for k in range(4)) for l in range(4)] for i in range(4)]
                    rho = [[sum(rho[i][k]*inv(BT)[k][j] for k in range(4)) for j in range(4)] for i in range(4)]
                    if all(x.denominator == 1 for r in rho for x in r):
                        return B, rho
    return None

U_U3 = [[0, 1, 0, 0], [1, 0, 0, 0], [0, 0, 0, 3], [0, 0, 3, 0]]
U_U = [[0, 1, 0, 0], [1, 0, 0, 0], [0, 0, 0, 1], [0, 0, 1, 0]]
for name, G, idx in [("U+U(3)", U_U3, 1), ("U+U", U_U, 3)]:
    res = find_basis(G, idx)
    assert res, name
    B, rho = res
    # checks: rho integral, rho^3=1, no fixed vectors (rho^2+rho+1=0), isometry
    I = [[int(i == j) for j in range(4)] for i in range(4)]
    r2 = [[sum(rho[i][k]*rho[k][j] for k in range(4)) for j in range(4)] for i in range(4)]
    assert all(r2[i][j] + rho[i][j] + I[i][j] == 0 for i in range(4) for j in range(4))
    rt = [[rho[j][i] for j in range(4)] for i in range(4)]
    iso = [[sum(rt[i][k]*G[k][l]*rho[l][j] for k in range(4) for l in range(4)) for j in range(4)] for i in range(4)]
    assert iso == [[Fr(x) for x in r] for r in G]
    print(name, ": A2(-1)+A2 basis", B, " index", idx, " rho integral, rho^2+rho+1=0, isometry: OK")
print("=> T(3,0) ~= A2(-1)+A2^6 (rho-equivariant), T(3,1) contains A2(-1)+A2^6 with index 3.")
print("   Hermitian forms over Z[omega]: both = <1>+<-1>^6 rationally; det|T(3,0)|=3^7, det|T(3,1)|=3^5.")
