"""Mod-p version of fake_cert.py for any n (np = n/2+1 coordinate pairs, delta in P^{np-1}).
Checks (mod p): L gamma-free, rank L, plane (all gamma=-1) unobstructed on ker L; writes Singular chart scripts over F_p for
an integral slice E of ker L of dim e (integral kernel basis from rank-one row blocks is not assumed: we use an integer
kernel basis computed mod p and lifted as residues; emptiness over F_p-bar lifts to char 0 by properness provided
rank L mod p = rank L over Q, which is checked over Q separately (sympy rank) when feasible).
usage: python3 fake_cert_p.py n d e p [ctrl]"""
import sys, pickle, random
n, d, e, p = map(int, sys.argv[1:5]); ctrl = len(sys.argv) > 5
M, B, L, Q = pickle.load(open(f'/tmp/fake_{n}_{d}.pkl', 'rb'))
nm, nb = len(M), len(B); npairs = n//2 + 1
def md(fr): return fr.numerator % p * pow(fr.denominator % p, p-2, p) % p
Lm = [[0]*nm for _ in range(nb)]
for (b, m), v in L.items():
    assert set(v) == {(0,)*npairs}; Lm[b][m] = md(v[(0,)*npairs])
def rref(A):
    A = [r[:] for r in A]; piv = []; r = 0; cols = len(A[0]) if A else 0
    for c in range(cols):
        k = next((i for i in range(r, len(A)) if A[i][c]), None)
        if k is None: continue
        A[r], A[k] = A[k], A[r]; iv = pow(A[r][c], p-2, p); A[r] = [x*iv % p for x in A[r]]
        for i in range(len(A)):
            if i != r and A[i][c]:
                f = A[i][c]; A[i] = [(x - f*y) % p for x, y in zip(A[i], A[r])]
        piv.append(c); r += 1
        if r == len(A): break
    return A[:r], piv
def kernel(A, ncols):
    R, piv = rref(A); free = [c for c in range(ncols) if c not in piv]; K = []
    for f in free:
        v = [0]*ncols; v[f] = 1
        for i, pc in enumerate(piv): v[pc] = (-R[i][f]) % p
        K.append(v)
    return K
# exact kernel / left kernel over Q (integral bases), then reduce mod p: E below is the reduction of an integral
# subspace of ker L over Q, so emptiness over F_p-bar lifts to characteristic 0.
import sympy as sp
LQ = sp.zeros(nb, nm)
for (b, m), v in L.items(): LQ[b, m] = sp.Rational(v[(0,)*npairs].numerator, v[(0,)*npairs].denominator)
KQ = [k * sp.ilcm(*[x.q for x in k]) for k in LQ.nullspace()]
YQ = [y * sp.ilcm(*[x.q for x in y]) for y in LQ.T.nullspace()]
rkQ = nm - len(KQ)
K = [[int(x) % p for x in k] for k in KQ]; Y = [[int(x) % p for x in y] for y in YQ]
assert len(rref(K)[1]) == len(K) and len(rref(Y)[1]) == len(Y), 'kernel bases drop rank mod p'
assert nm - len(kernel(Lm, nm)) == rkQ, 'rank L mod p != rank over Q'
print('rank L over Q =', rkQ, file=sys.stderr)
print('rank L mod p =', nm - len(K), ' ker', len(K), ' coker', len(Y), file=sys.stderr)
units = [tuple(1 if i == j else 0 for i in range(npairs)) for j in range(npairs)]
qidx = {(0,)*npairs: 0}; qidx.update({u: j+1 for j, u in enumerate(units)})
Qt = [[[] for _ in range(nb)] for _ in range(npairs+1)]
for (b, i, j), v in Q.items():
    for q, c in v.items(): Qt[qidx[q]][b].append((i, j, md(c)))
def forms(V):     # V: list of vectors (len nm); returns F[t][yi] = e x e matrix (upper-tri accumulate)
    e_ = len(V); out = [[[[0]*e_ for _ in range(e_)] for _ in Y] for _ in range(npairs+1)]
    for t in range(npairs+1):
        for b in range(nb):
            if not Qt[t][b]: continue
            A = [[0]*e_ for _ in range(e_)]
            for (i, j, c) in Qt[t][b]:
                for a in range(e_):
                    via = V[a][i]
                    if not via: continue
                    for bb in range(e_):
                        if V[bb][j]: A[a][bb] = (A[a][bb] + c*via*V[bb][j]) % p
            for yi, y in enumerate(Y):
                if y[b]:
                    O = out[t][yi]
                    for a in range(e_):
                        for bb in range(e_): O[a][bb] = (O[a][bb] + y[b]*A[a][bb]) % p
    return out
import os; rng = random.Random(1000*e + 7 + int(os.environ.get("SEED", "0")))
E = []
for _ in range(e):
    v = [0]*nm
    for k in rng.sample(range(len(K)), min(int(os.environ.get("NV","15")), len(K))):
        s = rng.choice([-3, -2, -1, 1, 2, 3])
        v = [(x + s*y) % p for x, y in zip(v, K[k])]
    E.append(v)
if ctrl:   # replace first vector by a join direction: x0^a x1^b monomial inside pair 0 (only pair-0 variables)
    j = next(i for i, m in enumerate(M) if m[0] + m[1] == d)
    E[0] = [1 if i == j else 0 for i in range(nm)]
    assert all(sum(Lm[b][i]*E[0][i] for i in range(nm)) % p == 0 for b in range(nb))
assert len(rref(E)[1]) == e
G = forms(E)
# plane check on E (and on whole kernel if small)
for yi in range(len(Y)):
    D = [[(G[0][yi][a][b] - sum(G[t][yi][a][b] for t in range(1, npairs+1))) % p for b in range(e)] for a in range(e)]
    assert all((D[a][b] + D[b][a]) % p == 0 for a in range(e) for b in range(e)), 'plane obstructed?'
print('plane unobstructed on E: ok', file=sys.stderr)
def poly(A, mult):
    t = []
    for i in range(e):
        for j in range(i, e):
            c = (A[i][j] + (A[j][i] if i != j else 0)) % p
            if c: t.append(f'+{c}*y({i+1})*y({j+1}){mult}')
    return t
pars = ['s%d' % k for k in range(1, npairs)]
for ch in range(npairs):               # delta = (0..0, 1, s_{ch+1}, ..., s_{np-1})
    free = pars[ch:]
    polys = []
    for yi in range(len(Y)):
        t = poly(G[ch+1][yi], '')
        for k, s in enumerate(free):
            t += poly(G[ch+2+k][yi], '*' + s)
        if t: polys.append(''.join(t).lstrip('+'))
    parstr = (',' + ','.join(free)) if free else ''
    with open(f'/tmp/certp_{n}_{d}_{e}_ch{ch}{"_ctrl" if ctrl else ""}.sing', 'w') as f:
        f.write(f'ring R={p},(y(1..{e}){parstr}),dp;\noption(redSB);\nideal I=\n' + ',\n'.join(polys) + ';\n')
        f.write(f'LIB "elim.lib";\nideal my = maxideal(1); my = my[1..{e}];\ndef S = sat(I, my);\n'
                'if (typeof(S)=="list") { ideal J = S[1]; } else { ideal J = S; }\n'
                'ideal H = eliminate(J, product(my));\nprint(H);\nquit;\n')
polys = [''.join(poly(G[1][yi], '')).lstrip('+') for yi in range(len(Y)) if poly(G[1][yi], '')]
with open(f'/tmp/certp_{n}_{d}_{e}_one.sing', 'w') as f:
    f.write(f'ring R={p},(y(1..{e})),dp;\nideal I=\n' + ',\n'.join(polys) + ';\nideal G=std(I);\nprint(dim(G));\nquit;\n')
print('written', file=sys.stderr)
