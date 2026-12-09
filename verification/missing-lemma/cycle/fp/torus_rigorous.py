"""Reduce S1 ∩ T to a 1-dim problem.  log|u_i| = log(1/10) + sum_k E_ik log|l_k|, l = (t, t-1, t-tau, tau, tau-1).
T: log|u_i| = log r for i in I (|I| = 4)  =>  L = (log|l_k|) lies on the line L* + s n (n = ker E_I).
For each s: |tau|, |tau-1| fix tau up to conjugation, |t|, |t-1| fix t up to conjugation; remaining equation
g(s) = |t - tau| - exp(L*_3 + s n_3) = 0 for the two relative conjugation choices. Roots located on the admissible
s-intervals by a dense grid (mpmath, 40 digits) + bisection; then the small-root condition and the local sign."""
import sys, itertools, mpmath as mp
mp.mp.dps = 40
E = mp.matrix([[-1,-1, 2,-2,-2],[-1,-1,-2, 2, 2],[-1, 0, 2,-2, 2],[-1, 4,-2, 2,-2],[ 0,-1, 2, 2,-2],[ 4,-1,-2,-2, 2]])
sg = [1,1,1,1,-1,-1]
r = mp.mpf(sys.argv[1]) if len(sys.argv) > 1 else mp.mpf('0.1')
def pt(R1, R2):  # z with |z| = R1, |z-1| = R2, upper half plane
    x = (R1**2 - R2**2 + 1)/2; y2 = R1**2 - x**2
    return None if y2 < 0 else mp.mpc(x, mp.sqrt(y2))
def logu(tau, t):
    l = [t, t-1, t-tau, tau, tau-1]
    return [mp.log(mp.mpf(sg[i])/10) + sum(E[i,k]*mp.log(l[k]) for k in range(5)) for i in range(6)]
def solve_line(I):
    A = mp.matrix([[E[i,k] for k in range(5)] for i in I]); b = mp.matrix([mp.log(r) - mp.log(mp.mpf(1)/10)]*4)
    # particular solution (min-norm) and kernel vector
    At = A.T; Lp = At*mp.lu_solve(A*At, b)
    # kernel: 5th basis via cofactors
    n = mp.matrix(5,1)
    for k in range(5):
        M = mp.matrix([[A[i,j] for j in range(5) if j != k] for i in range(4)]); n[k] = (-1)**k*mp.det(M)
    return Lp, n
total = {}
for I0, I5 in itertools.permutations(range(6), 2):
    I = [i for i in range(6) if i not in (I0, I5)]
    Lp, n = solve_line(I)
    def g(s, rel):
        R = [mp.e**(Lp[k] + s*n[k]) for k in range(5)]
        tau = pt(R[3], R[4]); t = pt(R[0], R[1])
        if tau is None or t is None: return None
        if rel: t = mp.conj(t)
        return abs(t - tau) - R[2]
    roots = []
    S = mp.linspace(-12, 12, 24001)
    for rel in (0, 1):
        prev = None
        for s in S:
            v = g(s, rel)
            if v is not None and prev is not None and prev[1] is not None and (v == 0 or (v > 0) != (prev[1] > 0)):
                a, b = prev[0], s
                for _ in range(120):
                    m = (a+b)/2; gm = g(m, rel)
                    if gm is None: break
                    if (gm > 0) == (g(a, rel) > 0): a = m
                    else: b = m
                roots.append((rel, (a+b)/2))
            prev = (s, v)
    cnt = 0; pts = []
    for rel, s in roots:
        R = [mp.e**(Lp[k] + s*n[k]) for k in range(5)]
        tau = pt(R[3], R[4]); t = pt(R[0], R[1]); t = mp.conj(t) if rel else t
        for (ta, tt) in [(tau, t), (mp.conj(tau), mp.conj(t))]:
            lu = logu(ta, tt); u = [mp.e**x for x in lu]
            if abs(u[I5]) >= abs(u[I0]): continue
            # sign: det of real Jacobian of (log|u_i|, i in I) wrt (Re tau, Im tau, Re t, Im t)
            l = [tt, tt-1, tt-ta, ta, ta-1]; dl = [(0,1),(0,1),(-1,1),(1,0),(1,0)]
            J = mp.matrix(4,4)
            for a_, i in enumerate(I):
                dtau = sum(E[i,k]*dl[k][0]/l[k] for k in range(5)); dt = sum(E[i,k]*dl[k][1]/l[k] for k in range(5))
                J[a_,0] = mp.re(dtau); J[a_,1] = -mp.im(dtau); J[a_,2] = mp.re(dt); J[a_,3] = -mp.im(dt)
            d = mp.det(J); cnt += 1 if d > 0 else -1; pts.append((mp.nstr(ta,8), mp.nstr(tt,8), mp.nstr(d,5)))
    total[(I0, I5)] = cnt
    print(I0, I5, 'roots', len(roots), 'points', len(pts), 'signed', cnt, flush=True)
