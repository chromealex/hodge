"""Criterion KN (Knorrer pair): for a PFT quotient Y = {G = 0} in P(W) with weight-3 coordinates y_1..y_k (k >= 2), G is
quadratic in them: G = Q(y) + sum_a y_a L_a(x) + B(x), Q a constant quadratic form.  If Q is nondegenerate, completing
the square gives Y = {Q(y') + B'(x) = 0}, B' = B - (1/4) L^T Q^{-1} L; over C, Q(y') = y'_1 y'_2 + (sum of k-2 squares),
so G is linear in y'_1 with A = y'_2, and Z = {sum_{i<=k-2} t_i^2 + B'(x) = 0} in P(W_x, 3^{k-2}) (PROOFS WW-5).
Accept if Z is quasi-smooth and Fano (6 < sum of weights of Z).  Also checks quasi-smoothness of Y itself."""
import subprocess
from linear_var import P, rewrite
def inv_mod_matrix(M):
    n = len(M); A = [r[:] + [int(i == j) for j in range(n)] for i, r in enumerate(M)]
    for c in range(n):
        pr = next((i for i in range(c, n) if A[i][c] % P), None)
        if pr is None: return None
        A[c], A[pr] = A[pr], A[c]; iv = pow(A[c][c], P - 2, P); A[c] = [x * iv % P for x in A[c]]
        for i in range(n):
            if i != c and A[i][c]:
                f = A[i][c]; A[i] = [(x - f * y) % P for x, y in zip(A[i], A[c])]
    return [r[n:] for r in A]
def ptxt(pol, names):
    if not pol: return '0'
    return '+'.join(f'{c}' + ''.join(f'*{v}^{e}' for v, e in zip(names, mo) if e) for mo, c in pol.items())
def sing_dim(polys, names):
    script = f"ring r = {P}, ({','.join(names)}), dp;\nideal I = {','.join(polys)};\nmatrix J = jacob(I);\nideal S = std(I + minor(J, size(I)));\nprint(dim(S));\nquit;\n"
    return int(subprocess.run(['Singular', '-q'], input=script, capture_output=True, text=True, timeout=600).stdout.split()[0])
def padd(a, b, s=1):
    out = dict(a)
    for k, v in b.items(): out[k] = (out.get(k, 0) + s * v) % P
    return {k: v for k, v in out.items() if v}
def pmul(a, b):
    out = {}
    for ea, ca in a.items():
        for eb, cb in b.items():
            e = tuple(x + y for x, y in zip(ea, eb)); out[e] = (out.get(e, 0) + ca * cb) % P
    return {k: v for k, v in out.items() if v}
def y_quasismooth(W, G):
    names = [f'z{j}' for j in range(len(W))]
    return sing_dim([ptxt(G, names)], names) <= 0
def knorrer(W, G):
    n = len(W); Y3 = [j for j in range(n) if W[j] == 3]; X = [j for j in range(n) if W[j] != 3]
    if len(Y3) < 2: return ('noKN', len(Y3))
    k = len(Y3); Q = [[0] * k for _ in range(k)]; L = [dict() for _ in range(k)]; B = {}
    for mo, c in G.items():
        ys = [mo[j] for j in Y3]; s = sum(ys)
        xmo = tuple(mo[j] for j in X)
        if s == 2:
            idx = [a for a in range(k) for _ in range(ys[a])]
            if idx[0] == idx[1]: Q[idx[0]][idx[0]] = (Q[idx[0]][idx[0]] + 2 * c) % P
            else:
                Q[idx[0]][idx[1]] = (Q[idx[0]][idx[1]] + c) % P; Q[idx[1]][idx[0]] = (Q[idx[1]][idx[0]] + c) % P
        elif s == 1:
            a = ys.index(1); L[a][xmo] = (L[a].get(xmo, 0) + c) % P
        else: B[xmo] = (B.get(xmo, 0) + c) % P
    # G = (1/2) y^T Q y + y.L + B ; Bp = B - (1/2) L^T Q^{-1} L
    Qi = inv_mod_matrix(Q)
    if Qi is None: return ('KNdeg',)
    Bp = dict(B); half = pow(2, P - 2, P)
    for a in range(k):
        for bb in range(k):
            if Qi[a][bb]:
                Bp = padd(Bp, {e: v * Qi[a][bb] % P * half % P for e, v in pmul(L[a], L[bb]).items()}, -1)
    Wz = [W[j] for j in X] + [3] * (k - 2)
    if sum(Wz) <= 6: return ('KNnotFano', Wz)
    names = [f'x{j}' for j in range(len(X))] + [f't{i}' for i in range(k - 2)]
    Z = {tuple(list(e) + [0] * (k - 2)): v for e, v in Bp.items()}
    for i in range(k - 2):
        e = [0] * (len(X) + k - 2); e[len(X) + i] = 2; Z[tuple(e)] = 1
    global last_Z
    last_Z = (Z, names, Wz)
    sd = sing_dim([ptxt(Z, names)], names)
    return ('KN', Wz, sum(Wz) - 6, sd)
