"""Own check of YM QM-10 sec.4: (a) continuum constants int phi^2, phi'^2, phi''^2 and ratio 8 pi^2;
(b) on small lattices (D=2,3), exact projections ||Pi_{S_B} v||^2 (dense least squares) vs the orientation-wise
local-mean bound (2); (c) n^2 * (sum_B local variance)/||F||^2 for the continuum profile on cubes of side 1/n
(Riemann, fine grid), approaching <= 8 from below."""
import numpy as np, itertools, sympy as sp
t = sp.symbols('t'); phi = sp.sin(sp.pi*t)**2
I0 = sp.integrate(phi**2, (t, 0, 1)); I1 = sp.integrate(sp.diff(phi, t)**2, (t, 0, 1)); I2 = sp.integrate(sp.diff(phi, t, 2)**2, (t, 0, 1))
print('int phi^2, phi\'^2, phi\'\'^2 =', I0, I1, I2, ' ratio =', sp.simplify(I2/I1 + 3*I1/I0), '= 8 pi^2?', sp.simplify(I2/I1 + 3*I1/I0 - 8*sp.pi**2) == 0)
def lattice(D, M):
    E = [(x, i) for x in itertools.product(range(M+1), repeat=D) for i in range(D) if x[i] < M]
    ei = {e: k for k, e in enumerate(E)}
    P = [(x, i, j) for x in itertools.product(range(-1, M+1), repeat=D) for i in range(D) for j in range(i+1, D)]
    pi = {p: k for k, p in enumerate(P)}
    d = np.zeros((len(P), len(E)))
    def sh(x, k, s): y = list(x); y[k] += s; return tuple(y)
    for (x, i, j), r in pi.items():   # boundary of plaquette: e_i(x) + e_j(x+i) - e_i(x+j) - e_j(x)
        for (y, k), s in (((x, i), 1), ((sh(x, i, 1), j), 1), ((sh(x, j, 1), i), -1), ((x, j), -1)):
            if (y, k) in ei: d[r, ei[(y, k)]] += s
    return E, P, d
for D, n, b in ((2, 2, 2), (2, 3, 3), (3, 2, 2), (2, 4, 3)):
    M = n*b; E, P, d = lattice(D, M)
    A = np.array([np.prod(np.sin(np.pi*np.array(x)/M)**2) if i == 0 else 0. for x, i in E]); v = d @ A
    R = bound = 0.
    for k in itertools.product(range(n), repeat=D):
        lo = np.array(k)*b; hi = lo + b
        cols = [c for c, (x, i) in enumerate(E) if np.all(np.array(x) >= lo) and np.all(np.array(x) + np.eye(D, dtype=int)[i] <= hi)]
        dB = d[:, cols]; Q, _ = np.linalg.qr(dB); rk = np.linalg.matrix_rank(dB); U, sv, _ = np.linalg.svd(dB, full_matrices=False)
        Ub = U[:, sv > 1e-10]; pr = Ub @ (Ub.T @ v); R += pr @ pr
        act = np.abs(dB).sum(1) > 0; z = np.zeros(len(P))
        for i in range(D):
            for j in range(i+1, D):
                m = np.array([p[1] == i and p[2] == j for p in P]) & act
                if m.any(): z[m] = v[m].mean()
        assert np.linalg.norm(dB.T @ z) < 1e-9
        bound += np.sum((v - z)[act]**2)
    print('D,n,b', (D, n, b), 'exact sum ||Pi_SB v||^2/||v||^2 = %.4f' % (R/(v@v)), '<= bound %.4f' % (bound/(v@v)), R <= bound + 1e-9)
# (c) continuum: separable local variances for F_{1j} = phi'(x_j) * prod_{3 others} phi, cubes side 1/n
def cont(n, G=4000):
    x = (np.arange(G) + .5)/G; f = np.sin(np.pi*x)**2; g = np.pi*np.sin(2*np.pi*x)
    cell = (x*n).astype(int)
    def stats(h): return np.array([h[cell == c].mean() for c in range(n)]), np.array([(h[cell == c]**2).mean() for c in range(n)])
    mf, sf = stats(f); mg, sg = stats(g)
    tot = (sf.sum())**3*sg.sum() - (mf@mf)**3*(mg@mg)      # sum over cubes of (mean sq - sq mean), times n^-4 cell volume cancels
    return n*n*tot/((f@f/G*n)**3*(g@g/G*n))
for n in (5, 10, 20, 50): print('continuum n=%d: n^2 * ratio = %.4f (<= 8)' % (n, cont(n)))
