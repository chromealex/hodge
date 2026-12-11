# Reviewer (independent): paper9 (e867d7a) general (n,d) in {(4,4),(4,6),(6,4)}: own L, Q (Lemma 3.2 reduction),
# Prop 3.4 checks, own random slice E, Singular scripts for elimination over P^{n/2} chart by chart (F_p).
import itertools, random, sys
from fractions import Fraction
from math import factorial, comb
import numpy as np
n, d, e = int(sys.argv[1]), int(sys.argv[2]), int(sys.argv[3]); seed = int(sys.argv[4]) if len(sys.argv) > 4 else 7
p = 32003; NV = n + 2; h = n//2
ell = comb(h+d, d) - (h+1)**2
c2 = Fraction(comb(h+d, d) + comb(h+d-1, d-1)) - (Fraction(3*n*n, 8) + Fraction(9*n, 4) + 2)
print(f'(n,d)=({n},{d}) ell={ell} c2={c2}')
mons = lambda deg: [m for m in itertools.product(range(d-1), repeat=NV) if sum(m) == deg]
M = mons(d); print('|M| =', len(M))
B = [(k, b) for k in range(1, h+1) for b in (mons(d*k-n-2) if d*k-n-2 >= 0 else [])]
print('|B| =', len(B))
def poch(x, u):
    r = Fraction(1)
    for i in range(u): r *= x+i
    return r
def integral(g, K):
    a = [(gi+1) % d for gi in g]
    if 0 in a: return None
    if any(a[2*j]+a[2*j+1] != d for j in range(h+1)): return None
    u = [(g[i]-a[i]+1)//d for i in range(NV)]
    assert sum(u) == K-h-1 and min(u) >= 0
    c = Fraction(factorial(h), factorial(K-1))
    for i in range(NV): c *= poch(Fraction(a[i], d), u[i])
    return c, tuple(u[2*j+1] for j in range(h+1))
add = lambda v, w: tuple(x+y for x, y in zip(v, w))
z = (0,)*(h+1)
Lm = np.zeros((len(B), len(M)), dtype=object); gamL = False
for bi, (k, b) in enumerate(B):
    for mi, m in enumerate(M):
        r = integral(add(b, m), k+1)
        if r:
            if r[1] != z: gamL = True
            Lm[bi, mi] = r[0]*k
print('gamma occurs in L:', gamL)
Q = [[{} for _ in B] for _ in range(h+2)]; bad = set()
for bi, (k, b) in enumerate(B):
    for i in range(len(M)):
        gi = add(b, M[i])
        for j in range(i, len(M)):
            r = integral(add(gi, M[j]), k+2)
            if not r: continue
            c, ge = r
            fac = Fraction(factorial(k+1), factorial(k-1)*(2 if i == j else 1))
            if ge == z: comp = 0
            elif sum(ge) == 1: comp = 1+ge.index(1)
            else: bad.add(ge); continue
            Q[comp][bi][(i, j)] = Q[comp][bi].get((i, j), 0)+c*fac
print('other gamma exponents in Q:', bad)
modp = lambda x: Fraction(x).numerator*pow(Fraction(x).denominator, -1, p) % p
L = np.array([[modp(x) for x in row] for row in Lm], dtype=np.int64)
def null(A):
    A = A.copy() % p; rows, cols = A.shape; piv = []; r = 0
    for c in range(cols):
        pr = next((i for i in range(r, rows) if A[i, c]), None)
        if pr is None: continue
        A[[r, pr]] = A[[pr, r]]; A[r] = A[r]*pow(int(A[r, c]), -1, p) % p
        nz = np.nonzero(A[:, c])[0]
        for i in nz:
            if i != r: A[i] = (A[i]-A[i, c]*A[r]) % p
        piv.append(c); r += 1
        if r == rows: break
    free = [c for c in range(cols) if c not in piv]
    N = np.zeros((cols, len(free)), dtype=np.int64)
    for t, f in enumerate(free):
        N[f, t] = 1
        for i, c in enumerate(piv): N[c, t] = (-A[i, f]) % p
    return N, len(piv)
K, rk = null(L); Pi, _ = null(L.T.copy()); Pi = Pi.T
print('rank L =', rk, '(ell =', ell, ') dim ker =', K.shape[1], 'coker =', Pi.shape[0])
random.seed(seed)
E = (K @ np.array([[random.randrange(p) for _ in range(K.shape[1])] for _ in range(e)], dtype=np.int64).T) % p
import os
if os.environ.get('CTRL'):
    jm = tuple([2,2]+[0]*(NV-2)) if d==4 else tuple([3,3]+[0]*(NV-2))
    v = np.zeros(len(M), dtype=np.int64); v[M.index(jm)] = 1
    print('ctrl join direction in ker L:', not (L @ v % p).any())
    E[:, 0] = v
def qf(comp):
    out = np.zeros((len(B), e, e), dtype=np.int64)
    for bi in range(len(B)):
        for (i, j), c in Q[comp][bi].items():
            out[bi] = (out[bi] + modp(c)*np.outer(E[i], E[j])) % p
        out[bi] = (out[bi]+out[bi].T) % p
    return out
PQ = [np.tensordot(Pi, qf(c), axes=([1], [0])) % p for c in range(h+2)]
S = PQ[0].copy()
for c in range(1, h+2): S = (S - PQ[c]) % p
print('Prop 3.4(3): pi(Q0 - sum Q_j) == 0 on E:', not S.any())
ys = ['y%d' % i for i in range(1, e+1)]
def polystr(A):
    t = []
    for i in range(e):
        for j in range(i, e):
            c = int(A[i, i]) if i == j else int((A[i, j]+A[j, i]) % p)
            if c: t.append('%d*%s*%s' % (c, ys[i], ys[j]))
    return '+'.join(t) if t else '0'
for k in range(h+1):  # chart delta=(0..0,1,s_{k+1},..)
    dl = ['0']*k + ['1'] + ['s%d' % i for i in range(k+1, h+1)]
    polys = []
    for row in range(PQ[1].shape[0]):
        parts = ['(%s)*(%s)' % (dl[j], polystr(PQ[j+1][row])) for j in range(h+1) if dl[j] != '0' and polystr(PQ[j+1][row]) != '0']
        if parts: polys.append('+'.join(parts))
    sv = [x for x in dl if x.startswith('s')]
    fn = '/tmp/p9g_%s%d_%d_ch%d.sing' % ('ctrl_' if os.environ.get('CTRL') else '', n, d, k)
    with open(fn, 'w') as f:
        f.write('LIB "elim.lib";\nring R=%d,(%s),dp;\noption(redSB);\n' % (p, ','.join(sv+ys)))
        f.write('ideal I=\n'+',\n'.join(polys)+';\n')
        f.write('ideal J=sat(I,ideal(%s))[1];\n' % ','.join(ys))
        f.write('ideal G=eliminate(J,%s);\nprint("RESULT"); print(G);\nquit;\n' % '*'.join(ys))
    print('wrote', fn, len(polys))

# ---- added 2026-12-11 for paper9 full version (8e11560) ----
def rank_mod(A):
    A = A.copy() % p; r = 0; rows, cols = A.shape
    for c in range(cols):
        pr = next((i for i in range(r, rows) if A[i, c]), None)
        if pr is None: continue
        A[[r, pr]] = A[[pr, r]]; A[r] = A[r]*pow(int(A[r, c]), -1, p) % p
        for i in np.nonzero(A[:, c])[0]:
            if i != r: A[i] = (A[i]-A[i, c]*A[r]) % p
        r += 1
        if r == rows: break
    return r
if os.environ.get('INDEP'):
    # images of q_j on Sym^2 ker L: matrix coker x pairs
    Kb = K; dk = Kb.shape[1]
    pairs = [(a, b) for a in range(dk) for b in range(a, dk)]
    mats = []
    for comp in range(1, h+2):
        Mx = np.zeros((Pi.shape[0], len(pairs)), dtype=np.int64)
        for bi in range(len(B)):
            for (i, j), c in Q[comp][bi].items():
                cc = modp(c)
                # contribution of t_i t_j (i<=j) to the quadratic form evaluated on kernel coords: K[i,a]K[j,b]
                ki, kj = Kb[i], Kb[j]
                outer = (np.outer(ki, kj) + np.outer(kj, ki)) % p if i != j else (np.outer(ki, kj) * 2) % p
                vec = np.array([outer[a, b] if a != b else outer[a, a] // 1 for a, b in pairs], dtype=np.int64)
                vec = np.array([(outer[a, b] + outer[b, a]) % p if a != b else outer[a, a] for a, b in pairs], dtype=np.int64) * cc % p
                Mx = (Mx + np.outer(Pi[:, bi], vec)) % p
        mats.append(Mx)
    rks = [rank_mod(Mx) for Mx in mats]
    print('INDEP: rank q_j on Sym^2 ker L:', rks, ' rank of stacked (q_0..q_h):', rank_mod(np.vstack(mats)), ' sum:', sum(rks))
if os.environ.get('ONE'):
    polys = [polystr(PQ[1][row]) for row in range(PQ[1].shape[0])]
    polys = [x for x in polys if x != '0']
    fn = '/tmp/p9g_one_%d_%d_e%d.sing' % (n, d, e)
    with open(fn, 'w') as f:
        f.write('ring R=%d,(%s),dp;\noption(redSB);\n' % (p, ','.join(ys)))
        f.write('ideal I=\n'+',\n'.join(polys)+';\nideal G=std(I);\nprint("DIM"); print(dim(G));\nquit;\n')
    print('wrote', fn, len(polys))
