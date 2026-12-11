"""Exact (over Q) check of Proposition indep for (n,d)=(4,4): ranks of q_j on Sym^2 ker L and of (q_0,q_1,q_2)."""
from fractions import Fraction
import sympy as sp
from fake_fast import build
n, d = 4, 4
M, B, L, Q = build(n, d)
nm, nb, npairs = len(M), len(B), n // 2 + 1
z = (0,) * npairs
LQ = sp.zeros(nb, nm)
for (b, m), v in L.items(): LQ[b, m] = sp.Rational(v[z].numerator, v[z].denominator)
K = LQ.nullspace(); Y = LQ.T.nullspace()
print('rank L', nm - len(K), 'ker', len(K), 'coker', len(Y))
units = [tuple(1 if i == j else 0 for i in range(npairs)) for j in range(npairs)]
Qt = {t: [] for t in range(npairs)}
for (b, i, j), v in Q.items():
    for q, c in v.items():
        if q in units: Qt[units.index(q)].append((b, i, j, Fraction(c)))
Kf = [[Fraction(int(x.p), int(x.q)) for x in k] for k in K]
Yf = [[Fraction(int(x.p), int(x.q)) for x in y] for y in Y]
def qmat(t):
    # rows: coker functionals; cols: pairs (a<=c) of kernel basis vectors
    cols = []
    nk = len(Kf)
    # A_b(a,c) = sum over entries c*(K_a[i]K_c[j] + K_c[i]K_a[j]) (a<c), c*K_a[i]K_a[j] (a=c)
    Ab = {}
    for (b, i, j, c) in Qt[t]:
        for a in range(nk):
            if not Kf[a][i] and not Kf[a][j]: continue
            for cc in range(a, nk):
                val = c * (Kf[a][i] * Kf[cc][j] + (Kf[cc][i] * Kf[a][j] if cc != a else 0))
                if val: Ab[(b, a, cc)] = Ab.get((b, a, cc), 0) + val
    pairs = sorted({(a, cc) for (_, a, cc) in Ab})
    pidx = {pc: k for k, pc in enumerate(pairs)}
    rows = []
    for y in Yf:
        row = {}
        for (b, a, cc), val in Ab.items():
            if y[b]: row[(a, cc)] = row.get((a, cc), 0) + y[b] * val
        rows.append({k: v for k, v in row.items() if v})
    return rows
def rank(rows):
    piv = {}; r = 0
    for row in rows:
        row = dict(row)
        while row:
            c = min(row)
            if c in piv:
                f = row[c]; pr = piv[c]
                for k, v in pr.items():
                    row[k] = row.get(k, 0) - f * v
                    if row[k] == 0: del row[k]
            else:
                inv = 1 / row[c]; piv[c] = {k: v * inv for k, v in row.items()}; r += 1; break
    return r
R = [qmat(t) for t in range(npairs)]
rs = [rank(r) for r in R]
joint = [{(t, k): v for t in range(npairs) for k, v in R[t][yi].items()} for yi in range(len(Yf))]
print('ranks of q_j over Q:', rs, ' joint:', rank(joint))
