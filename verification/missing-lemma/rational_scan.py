"""Targeted search: rational fibres psi = a/b (real, the most arithmetic fibres) for a rational Hodge class in V of
ANY height up to ~10^3, by LLL on the four real linear conditions v.Re Q = v.Im Q = v.Re Q' = v.Im Q' = 0.
|psi| < 0.97: series (v_search); |psi| > 1.03: Frobenius + connection (v_outer).  Usage: python3 rational_scan.py amax"""
import sys, math
from fractions import Fraction as Fr
import numpy as np
amax = int(sys.argv[1]) if len(sys.argv) > 1 else 30
sys.argv = ['v_outer.py', '0.95', '0.5', '2', '1', '0.0']
exec(open('v_outer.py').read().split("if __name__ == '__main__':")[0])
C = connect(40000)
import v_search as VS
def lll(Bm, delta=0.75):
    Bm = [list(map(float, r)) for r in Bm]; n = len(Bm)
    def dot(a, b): return sum(x*y for x, y in zip(a, b))
    def gs(Bm):
        Bs = []; mu = [[0.0]*n for _ in range(n)]
        for i in range(n):
            v = Bm[i][:]
            for j in range(i):
                mu[i][j] = dot(Bm[i], Bs[j])/dot(Bs[j], Bs[j]); v = [a-mu[i][j]*b for a, b in zip(v, Bs[j])]
            Bs.append(v)
        return Bs, mu
    Bs, mu = gs(Bm); k = 1
    while k < n:
        for j in range(k-1, -1, -1):
            q = round(mu[k][j])
            if q:
                Bm[k] = [a-q*b for a, b in zip(Bm[k], Bm[j])]; Bs, mu = gs(Bm)
        if dot(Bs[k], Bs[k]) >= (delta-mu[k][k-1]**2)*dot(Bs[k-1], Bs[k-1]): k += 1
        else:
            Bm[k], Bm[k-1] = Bm[k-1], Bm[k]; Bs, mu = gs(Bm); k = max(k-1, 1)
    return Bm
def QdQ_at(psi):
    if abs(psi) < 0.97:
        Q, dQ = VS.QdQ(np.array([psi])); return Q[0], dQ[0]
    lw = -6*math.log(psi)  # real psi > 1, arg w = 0 branch (same as grid convention)
    F = frob(np.array([math.exp(lw)+0j]), np.array([lw+0j]))[0]
    return F[0] @ C, F[1] @ C
res = []
K = 1e11
seen = set()
for b_ in range(1, amax+1):
    for a_ in range(1, 3*amax+1):
        f = Fr(a_, b_)
        if f.denominator != b_ or f in seen: continue
        seen.add(f); psi = float(f)
        if 0.97 <= psi <= 1.03 or psi > 4.5: continue
        Q, dQ = QdQ_at(psi)
        A = np.stack([Q.real, Q.imag, dQ.real, dQ.imag])
        A = A/np.max(np.abs(A))
        Bm = [[1 if i == j else 0 for j in range(5)] + list(K*A[:, i]) for i in range(5)]
        R = lll(Bm)
        v = np.array(R[0][:5]); err = np.linalg.norm(np.array(R[0][5:]))/K
        h = np.max(np.abs(v))
        rel = (abs(Q@v)/np.abs(Q)@np.abs(v) + abs(dQ@v)/np.abs(dQ)@np.abs(v))
        res.append((rel, str(f), tuple(int(x) for x in v), h))
res.sort()
print('rational psi scanned:', len(res))
for r in res[:12]: print('psi=%s  v=%s  height=%d  residual=%.2e' % (r[1], r[2], r[3], r[0]))
