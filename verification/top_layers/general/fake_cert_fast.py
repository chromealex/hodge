"""Numpy mod-p version of fake_cert_p.py for large cases (e.g. (n,d)=(8,4)).
Lifting: rank L is independent of gamma (L is gamma-free) and equals ell at the linear cycle, so rank L over Q = ell;
we assert rank L mod p = ell. Then ker L mod p and the left kernel mod p are reductions of saturated integral bases,
so E (random F_p-combination of ker L mod p) is the reduction of an integral subspace and the chart ideals are
reductions of integral ideals; a unit ideal over F_p-bar lifts to characteristic 0 by properness.
The chart polynomials are replaced by an F_p-basis of their span (same ideal).
usage: SEED=s NV=k python3 fake_cert_fast.py n d e p [ctrl]"""
import sys, os, pickle, random
from math import comb
import numpy as np
n, d, e, p = map(int, sys.argv[1:5]); ctrl = len(sys.argv) > 5
NPZ = f'/tmp/fake_{n}_{d}_p{p}.npz'
if os.path.exists(NPZ):          # produced by: python3 fake_fast.py n d p
    z_ = np.load(NPZ); M = [tuple(int(x) for x in m) for m in z_['M']]; Lm = z_['Lm']; Qa = z_['Qa']; L = None
else:
    M, B, L, Q = pickle.load(open(f'/tmp/fake_{n}_{d}.pkl', 'rb')); Qa = None
nm = len(M); npairs = n // 2 + 1
ell = comb(n // 2 + d, d) - (n // 2 + 1) ** 2
def md(fr): return fr.numerator % p * pow(fr.denominator % p, p - 2, p) % p
def rref(A):
    A = A.copy() % p; r = 0; piv = []
    rows, cols = A.shape
    for c in range(cols):
        nz = np.nonzero(A[r:, c])[0]
        if len(nz) == 0: continue
        k = r + nz[0]
        if k != r: A[[r, k]] = A[[k, r]]
        A[r] = A[r] * pow(int(A[r, c]), p - 2, p) % p
        f = A[:, c].copy(); f[r] = 0
        nzr = np.nonzero(f)[0]
        if len(nzr): A[nzr] = (A[nzr] - np.outer(f[nzr], A[r])) % p
        piv.append(c); r += 1
        if r == rows: break
    return A[:r], piv
def kernel(A):
    R, piv = rref(A); ncols = A.shape[1]; free = [c for c in range(ncols) if c not in set(piv)]
    K = np.zeros((len(free), ncols), dtype=np.int64)
    for t, f in enumerate(free):
        K[t, f] = 1
        for i, pc in enumerate(piv): K[t, pc] = (-R[i, f]) % p
    return K
z = (0,) * npairs
if L is not None:
    nb = len(B); Lm = np.zeros((nb, nm), dtype=np.int64)
    for (b, m), v in L.items():
        assert set(v) <= {z}; Lm[b, m] = md(v[z])
nb = Lm.shape[0]
K = kernel(Lm); rk = nm - len(K)
print('rank L mod p =', rk, ' ell =', ell, file=sys.stderr); assert rk == ell
# quotient by im L without forming the (huge) left kernel: C = basis of im L (pivot columns of L), Rr = rows where
# C is invertible; w lies in im L iff  w - C C_R^{-1} w_R = 0, and the rows outside Rr of that vector are a basis of the
# conditions (same F_p-span as Y w for a left-kernel basis Y).
_, pivc = rref(Lm); C = Lm[:, pivc] % p
_, Rr = rref(C.T.copy()); Rr = list(Rr); assert len(Rr) == rk
Aug = np.concatenate([C[Rr], np.eye(rk, dtype=np.int64)], axis=1); Rinv = rref(Aug)[0][:, rk:]
others = np.array([i for i in range(nb) if i not in set(Rr)])
print('coker', len(others), file=sys.stderr)
rng = random.Random(1000 * e + 7 + int(os.environ.get('SEED', '0')))
NV = int(os.environ.get('NV', '15'))
E = np.zeros((e, nm), dtype=np.int64)
for a in range(e):
    for k in rng.sample(range(len(K)), min(NV, len(K))):
        E[a] = (E[a] + rng.choice([-3, -2, -1, 1, 2, 3]) * K[k]) % p
if ctrl:
    j = next(i for i, m in enumerate(M) if m[0] + m[1] == d)
    E[0] = 0; E[0, j] = 1; assert not (Lm @ E[0] % p).any()
assert len(rref(E)[1]) == e
units = [tuple(1 if i == j else 0 for i in range(npairs)) for j in range(npairs)]
qidx = {z: 0}; qidx.update({u: j + 1 for j, u in enumerate(units)})
if Qa is None:
    Qa = np.array([(b, i, j, qidx[q], md(c)) for (b, i, j), v in Q.items() for q, c in v.items()], dtype=np.int64)
pairs = [(a, bb) for a in range(e) for bb in range(a, e)]; npr = len(pairs)
W = np.zeros((npairs + 1, nb, npr), dtype=np.int64)
for t in range(npairs + 1):
    arr = Qa[Qa[:, 3] == t]; bs, ii, jj, cc = arr[:, 0], arr[:, 1], arr[:, 2], arr[:, 4]
    X = E[:, ii]; Z = E[:, jj]
    for col, (a, bb) in enumerate(pairs):
        if a == bb: val = cc * (X[a] * Z[a] % p) % p
        else: val = cc * ((X[a] * Z[bb] + X[bb] * Z[a]) % p) % p
        W[t, :, col] = np.bincount(bs, weights=val.astype(np.float64), minlength=nb).astype(np.int64) % p
def mulmod(A, Bm):
    out = np.zeros((A.shape[0], Bm.shape[1]), dtype=np.int64)
    for s in range(0, A.shape[1], 2000):
        out = (out + A[:, s:s + 2000] @ Bm[s:s + 2000]) % p
    return out
def proj(Wt):
    return (Wt[others] - mulmod(C[others], mulmod(Rinv, Wt[Rr]))) % p
G = [proj(W[t]) for t in range(npairs + 1)]     # G[t][condition, pair]
D = (G[0] - sum(G[1:])) % p
assert not D.any(), 'plane obstructed on E?'
print('plane unobstructed on E: ok', file=sys.stderr)
def mono(col, mult):
    a, bb = pairs[col]; return f'y({a+1})*y({bb+1}){mult}'
pars = ['s%d' % k for k in range(1, npairs)]
for ch in range(npairs):
    free = pars[ch:]
    blocks = [G[ch + 1]] + [G[ch + 2 + k] for k in range(len(free))]
    big = np.concatenate(blocks, axis=1)
    R, _ = rref(big)
    polys = []
    for row in R:
        terms = []
        for blk in range(len(blocks)):
            mult = '' if blk == 0 else '*' + free[blk - 1]
            for col in np.nonzero(row[blk * npr:(blk + 1) * npr])[0]:
                terms.append(f'+{int(row[blk*npr+col])}*' + mono(col, mult))
        polys.append(''.join(terms).lstrip('+'))
    print('chart', ch, 'generators', len(polys), file=sys.stderr)
    parstr = (',' + ','.join(free)) if free else ''
    with open(f'/tmp/certp_{n}_{d}_{e}_ch{ch}{"_ctrl" if ctrl else ""}.sing', 'w') as f:
        f.write(f'ring R={p},(y(1..{e}){parstr}),dp;\noption(redSB);\nideal I=\n' + ',\n'.join(polys) + ';\n')
        f.write(f'LIB "elim.lib";\nideal my = maxideal(1); my = my[1..{e}];\ndef S = sat(I, my);\n'
                'if (typeof(S)=="list") { ideal J = S[1]; } else { ideal J = S; }\n'
                'ideal H = eliminate(J, product(my));\nprint(H);\nquit;\n')
print('written', file=sys.stderr)
