"""Independent check of ML-10 (cycle S1 on X_{5/3}/G). Own code.
(1) exact: sum u_i = 1, prod u_i = 10^-6 for the table in CYCLE-FOUND.md (sympy);
(2) intersection S1 . T for the toric cycles T(I; i0,i5) = {|u_k| = r, k in I; u_i5 = small root}:
    u_k are monomials in f = (t, t-1, t-tau, tau, tau-1) => log|u_k| linear in l = log|f|.  |u_k| = r (k in I) is a
    LINEAR system for l in R^5 -> a line l(s).  A point l is realised by (t,tau) in M_{0,5} iff both triangles
    (|t|,|t-1|,1), (|tau|,|tau-1|,1) exist and |t-tau| matches one of the two relative-conjugation values.  So
    S1 cap T reduces to roots of two 1-variable functions g_+-(s): exhaustive dense scan + bisection (no random starts).
    Local sign: det of [T_S (complex orientation), i*e_k] in coordinates w = log u_I.  Also the small-root condition."""
import sympy as sp, numpy as np, itertools, mpmath as mp
t, tau = sp.symbols('t tau')
F = [t, t-1, t-tau, tau, tau-1]
E = np.array([[-1,-1,2,-2,-2],[-1,-1,-2,2,2],[-1,0,2,-2,2],[-1,4,-2,2,-2],[0,-1,2,2,-2],[4,-1,-2,-2,2]])
SG = [1,1,1,1,-1,-1]
U = [sp.Rational(SG[i],10)*sp.prod([F[j]**int(E[i,j]) for j in range(5)]) for i in range(6)]
assert sp.simplify(sp.together(sum(U)) - 1) == 0
assert sp.simplify(sp.prod(U) - sp.Rational(1,10**6)) == 0
print('exact: sum u = 1, prod u = 10^-6  OK')
# Jacobian of map rank 2?
Jac = sp.Matrix([[sp.diff(sp.log(u), v) for v in (tau, t)] for u in U])
print('rank of dlog u generic:', Jac.subs({t: sp.Rational(3,7)+sp.I/3, tau: sp.Rational(-2,5)+sp.I}).rank())
def tri(a, b):   # point z with |z|=a, |z-1|=b, Im z >= 0, or None
    x = (a*a - b*b + 1)/2; y2 = a*a - x*x
    return None if y2 < 0 else complex(x, np.sqrt(y2))
def solve(I, r, N=400000, S=40.0):
    A = E[list(I)]; rhs = np.full(4, np.log(10*r))
    lp = np.linalg.lstsq(A, rhs, rcond=None)[0]
    _, sv, Vt = np.linalg.svd(A); assert sv.min() > 1e-9, 'rank<4'
    k = Vt[-1]
    pts = []
    def g(s, sgn):
        l = lp + s*k; e = np.exp(l)
        z = tri(e[0], e[1]); w = tri(e[3], e[4])
        if z is None or w is None: return None
        if sgn < 0: w = w.conjugate()
        return abs(z - w) - e[2], z, w
    ss = np.linspace(-S, S, N)
    for sgn in (1, -1):
        prev = None
        for s in ss:
            v = g(s, sgn)
            if v is None: prev = None; continue
            if prev is not None and np.sign(v[0]) != np.sign(prev[1]) :
                a_, b_ = prev[0], s
                for _ in range(80):
                    m = (a_+b_)/2; vm = g(m, sgn)
                    if vm is None: break
                    if np.sign(vm[0]) == np.sign(g(a_, sgn)[0]): a_ = m
                    else: b_ = m
                vm = g((a_+b_)/2, sgn)
                pts.append(((a_+b_)/2, sgn, vm[1], vm[2]))
            prev = (s, v[0])
    # also: asymptotic check that g has constant sign near +-S (no roots escaping)
    ends = [g(x, sg) for x in (-S, S) for sg in (1, -1)]
    return pts, k, ends
uf = [sp.lambdify((t, tau), u, 'numpy') for u in U]
duf = [[sp.lambdify((t, tau), sp.diff(sp.log(u), v), 'numpy') for v in (t, tau)] for u in U]
def sign_at(I, tt, ta):
    J = np.array([[duf[k][0](tt, ta), duf[k][1](tt, ta)] for k in I])   # d w_k / d(t,tau)
    cols = []
    for j in range(2):
        for c in (1, 1j):
            v = J[:, j]*c; cols.append(np.ravel(np.column_stack([v.real, v.imag])))
    for kk in range(4):
        v = np.zeros(4, complex); v[kk] = 1j; cols.append(np.ravel(np.column_stack([v.real, v.imag])))
    return np.sign(np.linalg.det(np.array(cols).T))
if __name__ == '__main__':
    import sys
    res = {}
    for r in (0.08, 0.1, 0.13):
        for i0, i5 in itertools.permutations(range(6), 2):
            I = [i for i in range(6) if i not in (i0, i5)]
            pts, k, ends = solve(I, r)
            tot = 0; info = []
            for s, sgn, z, w in pts:
                # pts: conj pair (z,w) and (conj z, conj w) both solutions
                for (tt, ta) in ((z, w), (z.conjugate(), w.conjugate())):
                    u = np.array([f(tt, ta) for f in uf])
                    small = abs(u[i5]) < abs(u[i0])
                    resid = max(abs(abs(u[i]) - r) for i in I)
                    sg = sign_at(I, tt, ta) if small else 0
                    tot += sg; info.append((round(resid, 12), small, int(sg)))
            res[(r, i0, i5)] = tot
            print('r', r, 'i0,i5', (i0, i5), 'roots', len(pts), 'pts', info, 'SUM', int(tot), flush=True)
    print('distinct sums:', sorted(set(res.values())))
