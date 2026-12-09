"""Задача 1, порядки 2-3. Конус второго порядка в 120-мерном касательном пространстве K, его размерность в случайных
точках (Гаусс–Ньютон), и проверка препятствия третьего порядка в найденных точках."""
import sys, time, pickle, itertools
import numpy as np
from deform_v import *
rng = np.random.default_rng(int(sys.argv[1]) if len(sys.argv) > 1 else 1)
NPTS = int(sys.argv[2]) if len(sys.argv) > 2 else 10
t0 = time.time()
J = J1()
U, sv, Vh = np.linalg.svd(J)
r1 = int((sv > 1e-9*sv[0]).sum())
Uc = U[:, r1:].conj().T          # coker projection (c1 x 462)
Nk = Vh[r1:, :].conj().T         # kernel basis (462 x k1)
Jp = np.linalg.pinv(J, rcond=1e-9)
print('rank J1 =', r1, 'coker', Uc.shape[0], 'ker', Nk.shape[1], flush=True)
# H2 with first index in K: T2[A, a(K), j(all)]  (ordered-pair coefficient of s_{K_a} s_j; full symmetric sum = 2x for a!=j)
nK = len(KI)
T2 = np.zeros((462, nK, 462), complex)
for a in range(nK):
    for j in range(462):
        M = add(MON[KI[a]], MON[j])
        for A in partnersA(M):
            T2[IDX[A], a, j] += 3*val(add(A, M))
print('T2 done', time.time()-t0, flush=True)
# H3 on K only: T3[A, a, b, c] over K-indices (ordered)
T3A, T3a, T3b, T3c, T3v = [], [], [], [], []
for a, b, c in itertools.combinations_with_replacement(range(nK), 3):
    M = add(MON[KI[a]], MON[KI[b]], MON[KI[c]])
    for A in partnersA(M):
        x = -4*val(add(A, M))
        if x:
            T3A.append(IDX[A]); T3a.append(a); T3b.append(b); T3c.append(c)
            T3v.append(x*len(set(itertools.permutations((a, b, c)))))
T3A, T3a, T3b, T3c, T3v = map(np.array, (T3A, T3a, T3b, T3c, T3v))
print('cubic terms:', len(T3v))
def h3f(s):
    out = np.zeros(462, complex)
    np.add.at(out, T3A, T3v*s[T3a]*s[T3b]*s[T3c])
    return out
print('T3 done', time.time()-t0, flush=True)
T2K = T2[:, :, KI]
Q2 = np.einsum('ca,aij->cij', Uc, T2K)          # quadrics on C^K
# number of independent quadrics
flat = np.array([Q2[:, i, j] + (Q2[:, j, i] if i != j else 0) for i in range(nK) for j in range(i, nK)]).T
sq = np.linalg.svd(flat, compute_uv=False)
nq = int((sq > 1e-9*sq[0]).sum())
print('independent quadrics on K:', nq, flush=True)
# reduce to independent quadric combinations
Uq, sq2, _ = np.linalg.svd(flat, full_matrices=False)
B = Uq[:, :nq].conj().T @ np.eye(Uc.shape[0])
Qr = np.einsum('qc,cij->qij', B, Q2)
def qv(s): return np.einsum('qij,i,j->q', Qr, s, s)
def qjac(s): return np.einsum('qij,j->qi', Qr, s) + np.einsum('qij,i->qj', Qr, s)
results = []
for trial in range(NPTS):
    s = rng.normal(size=nK) + 1j*rng.normal(size=nK); s /= np.linalg.norm(s)
    for it in range(200):
        f = qv(s); Jq = qjac(s)
        ds = np.linalg.lstsq(Jq, -f, rcond=1e-10)[0]
        s = s + ds; s /= np.linalg.norm(s)
        if np.linalg.norm(f) < 1e-14: break
    f = qv(s); Jq = qjac(s)
    svq = np.linalg.svd(Jq, compute_uv=False)
    rk = int((svq > 1e-8*svq[0]).sum())
    # third order
    s1 = np.zeros(462, complex); s1[KI] = s
    h2 = np.einsum('aij,i,j->a', T2K, s, s)
    s2p = -Jp @ h2
    resid2 = np.linalg.norm(J @ s2p + h2)/max(np.linalg.norm(h2), 1e-300)
    h3 = h3f(s)
    rhs = Uc @ (2*(np.einsum('aij,i->aj', T2, s) @ s2p) + h3)
    Mk = Uc @ (2*(np.einsum('aij,i->aj', T2, s) @ Nk))
    sol = np.linalg.lstsq(Mk, -rhs, rcond=1e-9)[0]
    res3 = np.linalg.norm(Mk @ sol + rhs)/max(np.linalg.norm(rhs), 1e-300)
    rkM = np.linalg.matrix_rank(Mk, tol=1e-8*np.linalg.norm(Mk, 2))
    nz = int((np.abs(s) > 1e-6).sum())
    print('pt %d: |q|=%.1e  rank Jq=%d (loc.dim %d)  support %d  order2 solvable resid %.1e | order3: |rhs|=%.2e rank Mk=%d resid %.2e'
          % (trial, np.linalg.norm(f), rk, nK-rk, nz, resid2, np.linalg.norm(rhs), rkM, res3), flush=True)
    results.append((s, rk, res3))
pickle.dump(results, open('/Volumes/KINGSTON/Hodge/missing-lemma-results/deform_points_%s.pkl' % (sys.argv[1] if len(sys.argv) > 1 else '1'), 'wb'))
