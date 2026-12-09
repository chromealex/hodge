"""Задача 1: точки конуса второго порядка вне координатных компонент. Левенберг–Марквардт из случайных стартов
(возмущения точек C^I и полностью случайные), затем: носитель, ранг якобиана (локальная размерность) и тест 3-го порядка."""
import sys, pickle
import numpy as np
D = pickle.load(open('/Volumes/KINGSTON/Hodge/missing-lemma-results/deform_cone.pkl', 'rb'))
quad, I = D['quad'], D['I']
rng = np.random.default_rng(int(sys.argv[1]) if len(sys.argv) > 1 else 3)
NP = int(sys.argv[2]) if len(sys.argv) > 2 else 20
EPS = float(sys.argv[3]) if len(sys.argv) > 3 else 0.3
idx = [(A, i, j, c) for A in range(120) for (i, j), c in quad[A].items()]
qA = np.array([t[0] for t in idx]); qi = np.array([t[1] for t in idx]); qj = np.array([t[2] for t in idx]); qc = np.array([t[3] for t in idx])
def qv(s):
    out = np.zeros(120, complex); np.add.at(out, qA, qc*s[qi]*s[qj]); return out
def qjac(s):
    J = np.zeros((120, 120), complex); np.add.at(J, (qA, qi), qc*s[qj]); np.add.at(J, (qA, qj), qc*s[qi]); return J
pts = []
for t in range(NP):
    s = np.zeros(120, complex)
    if t % 2 == 0 and EPS > 0:
        s[I] = rng.normal(size=36) + 1j*rng.normal(size=36); s /= np.linalg.norm(s)
        s += EPS*(rng.normal(size=120) + 1j*rng.normal(size=120))/np.sqrt(240)
    else:
        s = (rng.normal(size=120) + 1j*rng.normal(size=120))
    s /= np.linalg.norm(s)
    lam = 1e-2
    for it in range(3000):
        f = qv(s); J = qjac(s)
        # LM step with normalization constraint (tangent to sphere)
        Jt = J.conj().T
        ds = -np.linalg.solve(Jt @ J + lam*np.eye(120), Jt @ f)
        s_new = s + ds; s_new /= np.linalg.norm(s_new)
        if np.linalg.norm(qv(s_new)) < np.linalg.norm(f): s = s_new; lam = max(lam/3, 1e-12)
        else: lam *= 5
        if np.linalg.norm(qv(s)) < 1e-14 or lam > 1e8: break
    f = np.linalg.norm(qv(s)); J = qjac(s)
    rk = np.linalg.matrix_rank(J, tol=1e-8*np.linalg.norm(J, 2))
    supp = int((np.abs(s) > 1e-7).sum()); offI = np.linalg.norm(np.delete(s, I))
    print('start %s: |q| = %.1e  rank Jq = %d (tangent dim %d)  support %d  |s off I| = %.2e' % ('near I' if t % 2 == 0 else 'random', f, rk, 120-rk, supp, offI), flush=True)
    if f < 1e-10: pts.append(s)
pickle.dump(pts, open('/Volumes/KINGSTON/Hodge/missing-lemma-results/deform_cone3_pts.pkl', 'wb'))
