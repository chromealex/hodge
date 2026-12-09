"""Задача 1: препятствие третьего порядка на компоненте конуса второго порядка (носитель из pickle).
Для s1 в компоненте: s2 = -J1^+ h2(s1) + k, k in ker J1; условие порядка 3: Uc[2 H2(s1, s2) + H3(s1)] = 0.
Если невязка ненулевая при общем s1, общая точка компоненты не продолжается до 3-го порядка."""
import sys, pickle, itertools, time
import numpy as np
exec(open('deform_orders.py').read().split("T2K = T2[:, :, KI]")[0])
T2K = T2[:, :, KI]
mode = sys.argv[3] if len(sys.argv) > 3 else 'I'
D = pickle.load(open('/Volumes/KINGSTON/Hodge/missing-lemma-results/deform_cone.pkl', 'rb'))
supp = D['I'] if mode in ('I', 'P', 'E') else pickle.load(open('/Volumes/KINGSTON/Hodge/missing-lemma-results/deform_cone2.pkl', 'rb'))['S']
print('support size', len(supp))
quad = D['quad']
def qfull(s):  # the 120 quadrics on C^K
    return np.array([sum(c*s[i]*s[j] for (i, j), c in quad[A].items()) for A in range(120)])
def qjacK(s):
    Jq = np.zeros((120, 120), complex)
    for A in range(120):
        for (i, j), c in quad[A].items():
            Jq[A, i] += c*s[j]; Jq[A, j] += c*s[i]
    return Jq
PTS = pickle.load(open('/Volumes/KINGSTON/Hodge/missing-lemma-results/deform_cone3_pts.pkl', 'rb')) if mode == 'P' else None
for trial in range(NPTS if mode not in ('P', 'E') else (len(PTS) if mode == 'P' else 120)):
    s = np.zeros(nK, complex)
    s[supp] = rng.normal(size=len(supp)) + 1j*rng.normal(size=len(supp))
    if mode == 'E': s = np.zeros(nK, complex); s[trial] = 1
    elif mode == 'P': s = PTS[trial].copy()
    elif mode != 'I':   # project onto the cone inside C^S by Newton (support fixed)
        for it in range(100):
            f = qfull(s); Jq = qjacK(s)[:, supp]
            ds = np.linalg.lstsq(Jq, -f, rcond=1e-12)[0]; s[supp] += ds
            if np.linalg.norm(f) < 1e-13*np.linalg.norm(s)**2: break
    s /= np.linalg.norm(s)
    h2 = np.einsum('aij,i,j->a', T2K, s, s)
    s2p = -Jp @ h2
    h3 = h3f(s)
    rhs = Uc @ (2*(np.einsum('aij,i->aj', T2, s) @ s2p) + h3)
    Mk = Uc @ (2*(np.einsum('aij,i->aj', T2, s) @ Nk))
    sol = np.linalg.lstsq(Mk, -rhs, rcond=1e-10)[0]
    res3 = np.linalg.norm(Mk @ sol + rhs)/np.linalg.norm(rhs)
    svM = np.linalg.svd(Mk, compute_uv=False); rkM = int((svM > 1e-6*svM[0]).sum())
    Um, _, _ = np.linalg.svd(Mk); Pim = Um[:, :rkM]
    res3 = np.linalg.norm(rhs - Pim @ (Pim.conj().T @ rhs))/np.linalg.norm(rhs)
    print('   singular values of Mk near rank cut:', np.round(svM[rkM-2:rkM+2]/svM[0], 9))
    Jq = qjacK(s); rq = np.linalg.matrix_rank(Jq, tol=1e-9*np.linalg.norm(Jq, 2))
    if mode == 'E': print('direction', K[trial], end=' ')
    print('pt %d: |q(s)| = %.1e (coker part of h2 %.1e)  rank Jq = %d  rank Mk = %d  |rhs| = %.2e  rel. residual order 3 = %.3e'
          % (trial, np.linalg.norm(qfull(s)), np.linalg.norm(Uc @ h2), rq, rkM, np.linalg.norm(rhs), res3), flush=True)
