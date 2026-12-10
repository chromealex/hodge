"""OT-A6: Gaussian (quadratic) gauge field on the T2F slab Z_M^2 x T_N^2 around SU(2) twist eaters.
H = sum_p B_p^T B_p (Hessian of the twisted Wilson action at the vacuum, adjoint, left-trivialised links),
no gauge fixing. Checks: (a) dim ker H = 3 * #sites (pure gauge only; untwisted has extra toron zero modes),
(b) entrywise Dobrushin row sum, (c) chromatic Gauss-Seidel contraction of the H-seminorm per sweep vs the
bound 1 - lambda_min(D) lambda_+ / ||M||^2.
Usage: python3 gauge_gs_twist.py M N twist(1/0) [dense]
"""
import sys, itertools, numpy as np, scipy.sparse as sp
M, N, tw = int(sys.argv[1]), int(sys.argv[2]), int(sys.argv[3]); dense = len(sys.argv) > 4
sig = [np.array([[0,1],[1,0]],complex), np.array([[0,-1j],[1j,0]]), np.array([[1,0],[0,-1]],complex)]
E = [1j*s for s in sig]
def coords(Y): return np.array([np.real(np.trace(-Y @ e))/2 for e in E])
def Ad(U): return np.array([coords(U @ e @ U.conj().T) for e in E]).T
I2 = np.eye(2, dtype=complex)
dims = (M, M, N, N); sites = list(itertools.product(*[range(k) for k in dims])); sid = {s:i for i,s in enumerate(sites)}
nS = len(sites); nL = 4*nS
def lid(s, mu): return 4*sid[s] + mu
def shift(s, mu): t = list(s); t[mu] = (t[mu]+1) % dims[mu]; return tuple(t)
Ub = {2: E[0], 3: E[1]} if tw else {}
U = lambda mu: Ub.get(mu, I2)
rows, cols, vals = [], [], []
for s in sites:
    for mu in range(4):
        for nu in range(mu+1, 4):
            l1, l2, l3, l4 = lid(s,mu), lid(shift(s,mu),nu), lid(shift(s,nu),mu), lid(s,nu)
            U1, U2, U3 = U(mu), U(nu), U(mu)
            blocks = [(l1, Ad(U1)), (l2, Ad(U1@U2)), (l3, -Ad(U1@U2)), (l4, -Ad(U1@U2@U3.conj().T))]
            for la, Ba in blocks:
                for lb, Bb in blocks:
                    Mb = Ba.T @ Bb
                    for a in range(3):
                        for b in range(3):
                            if abs(Mb[a,b]) > 1e-12:
                                rows.append(3*la+a); cols.append(3*lb+b); vals.append(Mb[a,b])
n = 3*nL
H = sp.csr_matrix((vals,(rows,cols)), shape=(n,n)); H.sum_duplicates(); H.eliminate_zeros()
d = H.diagonal(); off = abs(H - sp.diags(d))
print(f"M={M} N={N} twist={tw} dofs={n} sites={nS}  diag in [{d.min():.2f},{d.max():.2f}]  Dobrushin row sum max={np.max(off.sum(1).A.ravel()/d):.3f}")
if dense:
    w = np.linalg.eigvalsh(H.toarray()); k = int(np.sum(w < 1e-8))
    lp = w[k]; print(f"  dim ker H = {k}  (3*#sites = {3*nS})   lambda_+ = {lp:.4f}")
else:
    lp = None
# chromatic order: colour links by (parity of site, direction) -> 2*4 classes; no two links of a class share a plaquette
colour = np.array([ (sum(s) % 2)*4 + mu for s in sites for mu in range(4) for a in range(3)])
order = np.argsort(colour, kind='stable'); P = sp.csr_matrix((np.ones(n), (np.arange(n), order)), shape=(n,n))
Hp = (P @ H @ P.T).tocsr(); Mlo = sp.tril(Hp, 0, format='csr'); Up = sp.triu(Hp, 1, format='csr')
from scipy.sparse.linalg import spsolve_triangular
rng = np.random.default_rng(0); x = rng.standard_normal(n); e0 = x @ (Hp @ x); einit = e0; ratios = []
for t in range(3000):
    x = -spsolve_triangular(Mlo, Up @ x, lower=True)
    e1 = x @ (Hp @ x)
    if e1 < 1e-10 * einit: break
    ratios.append(e1/e0); e0 = e1
q = float(np.exp(np.mean(np.log(ratios[-10:])))); print(f"  sweeps used {len(ratios)}")
normM = None
if dense:
    normM = np.linalg.norm(Mlo.toarray(), 2)
    print(f"  ||M||={normM:.3f}  bound on ||G||_H^2: {1 - d.min()*lp/normM**2:.5f}")
print(f"  observed asymptotic H-seminorm contraction per sweep (||G||_H^2 rate) = {q:.5f}")
