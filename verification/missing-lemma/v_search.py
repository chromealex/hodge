"""Search for rational Hodge classes in the invariant Dwork block V(X_psi), |psi| <= R, height <= B.

Rational basis (validated in v_periods.py / here): Q_j(psi) = sum_{6∤m} b_m (zeta12^(2j+1) psi)^m, j=0..5,
b_m = Gamma(m/6)^6 sin(pi m/6)^5 6^m/(pi^5 Gamma(m)); sum_j Q_j = 0; gamma_j = A^j gamma_0 (Mellin-Barnes
continuation of the fundamental period, Candelas-de la Ossa-Green-Parkes for d = 6). Vanishing cycle at psi = 1:
gamma_3 - gamma_2 (checked numerically to 1e-8).
v = sum_{j<5} v_j gamma_j is a Hodge class at psi  <=>  v.Q(psi) = 0 and v.Q'(psi) = 0  (v ⊥ F^3 = <Omega, dOmega>).
At each grid point the real solutions form a line r(psi) (= H^{2,2}_R); we look for grid points where r(psi) is close
to a line through an integer vector of height <= B and refine candidates by Newton in psi.
Usage: python3 v_search.py R h B   (sector 0 <= arg psi <= pi/3 suffices: psi -> zeta6 psi shifts j)."""
import sys, math
import numpy as np
R = float(sys.argv[1]) if len(sys.argv) > 1 else 0.9
h = float(sys.argv[2]) if len(sys.argv) > 2 else 0.005
B = int(sys.argv[3]) if len(sys.argv) > 3 else 6
TOL = float(sys.argv[4]) if len(sys.argv) > 4 else 0.02
M = int(math.ceil(45/(-math.log(R)))) + 50
mm = np.arange(M+1)
b = np.zeros(M+1)
for m in range(1, M+1):
    if m % 6:
        s5 = math.sin(math.pi*m/6)**5
        b[m] = math.copysign(1, s5)*math.exp(6*math.lgamma(m/6) + m*math.log(6) - 5*math.log(math.pi) - math.lgamma(m) + math.log(abs(s5)))
ph = [np.exp(1j*np.pi*(2*j+1)*mm/6) for j in range(6)]
# use Q_j/psi : coefficients of psi^(m-1)
C = np.array([b*p for p in ph])[:5]          # 5 x (M+1), basis gamma_0..gamma_4
def QdQ(psi):
    psi = np.asarray(psi, dtype=complex)
    pw = psi[:, None]**(mm[None, 1:]-1)       # psi^(m-1), m>=1
    Q = pw @ C[:, 1:].T                         # (K,5): Q_j/psi
    dpw = (mm[None, 2:]-1)*psi[:, None]**(mm[None, 2:]-2)
    dQ = np.concatenate([np.zeros((len(psi), 1)), dpw], axis=1) @ C[:, 1:].T
    return Q, dQ
def hodge_line(Q, dQ):
    A = np.stack([Q.real, Q.imag, dQ.real, dQ.imag], axis=1)   # (K,4,5)
    _, s, Vt = np.linalg.svd(A)
    return Vt[:, -1, :], s
def residual(v, psi):
    Q, dQ = QdQ(np.array([psi]))
    n1 = np.abs(Q[0]).dot(np.abs(v)); n2 = np.abs(dQ[0]).dot(np.abs(v))
    return abs(Q[0].dot(v))/n1 + abs(dQ[0].dot(v))/n2
def refine(v, psi0):
    # Newton on f(psi) = v.Q'(psi)  (zero of derivative), then report full residual; also try zeros of v.Q
    best = (residual(v, psi0), psi0)
    for which in (0, 1):
        psi = psi0
        for it in range(60):
            Q, dQ = QdQ(np.array([psi, psi+1e-7]))
            f = (Q if which == 0 else dQ)[:, :].dot(v)
            df = (f[1]-f[0])/1e-7
            if df == 0: break
            step = f[0]/df
            psi = psi - step
            if abs(psi) > R or abs(step) < 1e-15: break
        if abs(psi) <= R:
            r = residual(v, psi)
            if r < best[0]: best = (r, psi)
    return best
if __name__ == '__main__':
    # validation: Fermat class v_j = (-1)^j in basis gamma_0..gamma_4 (gamma_5 = -sum): v = (2,0,2,0,2)? compute
    vF = np.array([1, -1, 1, -1, 1]) - (-1)*np.ones(5)*0  # coefficient of gamma_5 = -1 -> add +1 to each
    vF = np.array([1, -1, 1, -1, 1]) + 1
    print('Fermat control v =', vF, 'residual at psi=0:', residual(vF, 0.0), ' at psi=0.3:', residual(vF, 0.3))
    rs = np.arange(0, R+1e-12, h)
    pts = []
    for r_ in rs:
        if r_ == 0: pts.append(0j); continue
        n = max(1, int(math.ceil(r_*math.pi/3/h)))
        for k in range(n+1):
            pts.append(r_*np.exp(1j*math.pi/3*k/n))
    pts = np.array(pts)
    print('grid points:', len(pts), 'M =', M, flush=True)
    cands = {}
    for s in range(0, len(pts), 2000):
        P = pts[s:s+2000]
        Q, dQ = QdQ(P)
        L, _ = hodge_line(Q, dQ)
        for i in range(len(P)):
            r = L[i]/np.max(np.abs(L[i]))
            for k in range(1, B+1):
                v = np.round(k*r)
                if not v.any(): continue
                g = math.gcd(*[int(abs(x)) for x in v])
                v = v/g
                ang = np.linalg.norm(r/np.linalg.norm(r) - np.sign(np.dot(r, v))*v/np.linalg.norm(v))
                if ang < TOL:
                    key = tuple(int(x) for x in (v if v[np.nonzero(v)[0][0]] > 0 else -v))
                    if key not in cands or ang < cands[key][0]:
                        cands[key] = (ang, P[i])
    print('candidate integer directions:', len(cands), flush=True)
    out = []
    for key, (ang, psi0) in cands.items():
        res, psi = refine(np.array(key, dtype=float), psi0)
        out.append((res, key, psi, ang))
    out.sort()
    for res, key, psi, ang in out[:15]:
        print('v=%s  psi=%s  residual=%.3e  grid angle=%.3f' % (key, np.round(psi, 8), res, ang))
