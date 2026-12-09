"""Rational Hodge classes in Dwork block V on the large-complex-structure side |psi| > 1 (|w| < 1, w = psi^-6).

1. Frobenius basis g_0..g_4 at w = 0 for theta^5 - w prod_{k=1..5}(theta + k/6) (MUM point).
2. Connection: the rational periods Q_j (v_search.py, series for |psi| < 1) are continued by RK4 along
   psi = tau e^{i pi/6}, tau: 0.8 -> 1.25 (w on the negative real axis, no singularities), and matched with g_k.
3. Search on a log-polar grid in w (|w| in [wmin, wmax], arg w in [-2pi, 0] <=> arg psi in [0, pi/3]) exactly as in
   v_search.py: Hodge line r(w), integer directions of height <= B, Newton refinement.
Usage: python3 v_outer.py wmax wmin nr B TOL
"""
import sys, math
import numpy as np
import mpmath as mp
wmax = float(sys.argv[1]) if len(sys.argv) > 1 else 0.9
wmin = float(sys.argv[2]) if len(sys.argv) > 2 else 1e-3
nr = int(sys.argv[3]) if len(sys.argv) > 3 else 200
B = int(sys.argv[4]) if len(sys.argv) > 4 else 10
TOL = float(sys.argv[5]) if len(sys.argv) > 5 else 0.01
NF = int(math.ceil(40/(-math.log(max(wmax, 0.262))))) + 40
# --- Frobenius coefficients c_l(n), l = 0..4
mp.mp.dps = 30
cl = np.zeros((5, NF+1))
for n in range(NF+1):
    L = [mp.loggamma(6*n+1) - 6*mp.loggamma(n+1) - 6*n*mp.log(6)]
    L.append(6*mp.digamma(6*n+1) - 6*mp.digamma(n+1) - 6*mp.log(6))
    for j in range(2, 5):
        L.append(6**j*mp.polygamma(j-1, 6*n+1) - 6*mp.polygamma(j-1, n+1))
    # exp(sum_{j>=1} L_j eps^j / j!) taylor coefficients e_0..e_4
    a = [mp.mpf(0)] + [L[j]/mp.factorial(j) for j in range(1, 5)]
    e = [mp.mpf(1)] + [mp.mpf(0)]*4
    for k in range(1, 5):
        e[k] = sum(j*a[j]*e[k-j] for j in range(1, k+1))/k
    c0 = mp.exp(L[0])
    for l in range(5): cl[l, n] = float(c0*e[l])
nn = np.arange(NF+1)
def frob(w, logw):
    """returns (K,5,5): [point, derivative order theta^d (d=0..4), basis k] of g_k = sum_i log^i/i! H_{k-i}."""
    w = np.asarray(w, dtype=complex); logw = np.asarray(logw, dtype=complex)
    pw = w[:, None]**nn[None, :]
    # theta^d H_l
    TH = np.zeros((len(w), 5, 5), dtype=complex)   # [K, d, l]
    for d in range(5):
        TH[:, d, :] = pw @ (cl*(nn[None, :]**d)).T
    out = np.zeros((len(w), 5, 5), dtype=complex)
    # theta^d (log^i/i! H) = sum_s binom(d,s) theta^s(log^i/i!) theta^{d-s} H ; theta^s(log^i/i!) = log^{i-s}/(i-s)!
    for k in range(5):
        for i in range(k+1):
            l = k-i
            for d in range(5):
                acc = 0
                for s in range(0, min(d, i)+1):
                    acc = acc + math.comb(d, s)*logw**(i-s)/math.factorial(i-s)*TH[:, d-s, l]
                out[:, d, k] += acc
    return out
# --- inner series (theta_psi^d Q_j)
Mq = 600
mm = np.arange(Mq+1); b = np.zeros(Mq+1)
for m in range(1, Mq+1):
    if m % 6:
        s5 = math.sin(math.pi*m/6)**5
        b[m] = math.copysign(1, s5)*math.exp(6*math.lgamma(m/6) + m*math.log(6) - 5*math.log(math.pi) - math.lgamma(m) + math.log(abs(s5)))
def inner(psi):
    out = np.zeros((5, 5), dtype=complex)   # [d (theta_w^d), j]
    for j in range(5):
        cj = b*np.exp(1j*np.pi*(2*j+1)*mm/6)*psi**mm
        for d in range(5):
            out[d, j] = np.sum(cj*mm**d)*(-1/6)**d
    return out
E = [1, 0, 0, 0, 0, 0]  # elementary symmetric of k/6, k=1..5 -> prod(theta+k/6) coefficients
for k in range(1, 6):
    E = [E[0]] + [E[i] + E[i-1]*k/6 for i in range(1, 6)]
# prod = theta^5 + E1 theta^4 + ... + E5
def rhs(u, Y):
    w = -math.exp(u)
    t5 = w/(1-w)*(E[1]*Y[4] + E[2]*Y[3] + E[3]*Y[2] + E[4]*Y[1] + E[5]*Y[0])
    return np.array([Y[1], Y[2], Y[3], Y[4], t5])
def connect(steps=20000):
    ta, tb = 0.8, 1.25
    psia = ta*np.exp(1j*np.pi/6)
    Y = inner(psia)                    # columns j
    ua, ub = -6*math.log(ta), -6*math.log(tb)
    hstep = (ub-ua)/steps; u = ua
    for _ in range(steps):
        k1 = rhs(u, Y); k2 = rhs(u+hstep/2, Y+hstep/2*k1); k3 = rhs(u+hstep/2, Y+hstep/2*k2); k4 = rhs(u+hstep, Y+hstep*k3)
        Y = Y + hstep/6*(k1+2*k2+2*k3+k4); u += hstep
    wb = -math.exp(ub); logwb = ub - 1j*math.pi
    G = frob(np.array([wb]), np.array([logwb]))[0]   # [d, k]
    C = np.linalg.solve(G, Y)          # Y[:, j] = G @ C[:, j]
    return C
if __name__ == '__main__':
    C1 = connect(20000); C2 = connect(40000)
    print('connection RK4 convergence (max rel diff 20k vs 40k steps):', np.max(np.abs(C1-C2))/np.max(np.abs(C2)))
    C = C2
    # sanity 1: g_0 is the fundamental period = continuation of the torus cycle -> expect Q_j combination proportional to g_0
    # sanity 2: monodromy at w = 0 (log w -> log w + 2 pi i) must be an integer matrix in the gamma basis
    N = np.zeros((5, 5), dtype=complex)  # T on Frobenius coefficient vectors: g_k(log+2pi i) = sum_i (2pi i)^i/i! g_{k-i}
    for k in range(5):
        for i in range(k+1):
            N[k-i, k] += (2j*np.pi)**i/math.factorial(i)
    # Q = g . C  -> Q(after) = g . N . C ; in gamma basis: T = C^{-1} N C
    T = np.linalg.solve(C, N @ C)
    print('MUM monodromy in gamma basis (rounded), max deviation from integers:', np.max(np.abs(T-np.round(T.real))))
    print(np.round(T.real).astype(int))
    # grid search
    rs = np.exp(np.linspace(math.log(wmax), math.log(wmin), nr))
    pts = []; logs = []
    for r_ in rs:
        n = max(8, int(2*math.pi/(abs(math.log(rs[1]/rs[0])) if nr > 1 else 0.01)))
        for k in range(n+1):
            th = -2*math.pi*k/n
            pts.append(r_*np.exp(1j*th)); logs.append(math.log(r_) + 1j*th)
    pts = np.array(pts); logs = np.array(logs)
    print('grid points:', len(pts), 'NF =', NF, flush=True)
    def QdQ(wv, lv):
        F = frob(wv, lv)                        # [K, d, k]
        Q = F[:, 0, :] @ C; dQ = F[:, 1, :] @ C
        return Q, dQ
    def residual(v, w, lw):
        Q, dQ = QdQ(np.array([w]), np.array([lw]))
        return abs(Q[0].dot(v))/np.abs(Q[0]).dot(np.abs(v)) + abs(dQ[0].dot(v))/np.abs(dQ[0]).dot(np.abs(v))
    cands = {}
    for s in range(0, len(pts), 2000):
        Q, dQ = QdQ(pts[s:s+2000], logs[s:s+2000])
        A = np.stack([Q.real, Q.imag, dQ.real, dQ.imag], axis=1)
        _, _, Vt = np.linalg.svd(A)
        Lr = Vt[:, -1, :]
        for i in range(len(Lr)):
            r = Lr[i]/np.max(np.abs(Lr[i]))
            for k in range(1, B+1):
                v = np.round(k*r)
                if not v.any(): continue
                g = math.gcd(*[int(abs(x)) for x in v]); v = v/g
                ang = np.linalg.norm(r/np.linalg.norm(r) - np.sign(np.dot(r, v))*v/np.linalg.norm(v))
                if ang < TOL:
                    key = tuple(int(x) for x in (v if v[np.nonzero(v)[0][0]] > 0 else -v))
                    if key not in cands or ang < cands[key][0]:
                        cands[key] = (ang, pts[s+i], logs[s+i])
    print('candidate integer directions:', len(cands), flush=True)
    out = []
    for key, (ang, w0, l0) in cands.items():
        v = np.array(key, dtype=float)
        best = (residual(v, w0, l0), l0)
        for which in (0, 1):
            lw = l0
            for it in range(60):
                wv = np.exp(np.array([lw, lw+1e-7])); Q, dQ = QdQ(wv, np.array([lw, lw+1e-7]))
                f = (Q if which == 0 else dQ).dot(v); df = (f[1]-f[0])/1e-7
                if df == 0: break
                st = f[0]/df; lw = lw - st
                if abs(st) < 1e-14 or abs(np.exp(lw)) > wmax*1.05: break
            if abs(np.exp(lw)) <= wmax*1.05:
                r = residual(v, np.exp(lw), lw)
                if r < best[0]: best = (r, lw)
        out.append((best[0], key, best[1], ang))
    out.sort()
    for res, key, w, ang in out[:15]:
        print("v=%s  |w|=%.10f  arg(w)/pi=%.8f  psi=%s  residual=%.3e" % (key, abs(np.exp(w)), w.imag/np.pi, np.round(np.exp(-w/6), 8), res))
