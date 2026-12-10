"""Lemma A-2 numerics: Gibbs-sampler transport (GST) for the Gaussian top level of T2F.

Adjoint field on Z_M^2 (R^2 directions, periodic) x Z_N^2 (torus).  Around SU(2) twist eaters the
adjoint holonomies are Ad(i sigma_1)=diag(1,-1,-1), Ad(i sigma_2)=diag(-1,1,-1): colour component a
is a scalar with (anti)periodic torus bc; component 1 = periodic in u, antiperiodic in v.
H = -Delta_cov (+ eps).  Entrywise Dobrushin row sum = 2d/(2d+eps) (=1 at eps=0: blind to the twist).
Systematic-scan Gibbs sampler with Gaussian noise = stochastic Gauss-Seidel:
   x <- (D+Lo)^{-1}(-Up x + D^{1/2} z_s),  X(z) = sum_s G^s (D+Lo)^{-1} D^{1/2} z_{-s},  G = -(D+Lo)^{-1}Up.
Jacobian J_{l,(i,s)} = [G^s (D+Lo)^{-1} D^{1/2}]_{l i}.  We print the noise->field influence profile
I(r) = max_{l: |x_l - x_i|_R2 = r} sum_s |J_{l,(i,s)}| and fit its decay rate, next to the covariance decay.
Usage: python3 gibbs_transport_twist.py M N twist(1/0) eps
"""
import sys, numpy as np, scipy.sparse as sp
from scipy.sparse.linalg import spsolve_triangular, spsolve
M, N, tw, eps = int(sys.argv[1]), int(sys.argv[2]), int(sys.argv[3]), float(sys.argv[4])
dims = (M, M, N, N); n = M * M * N * N
idx = lambda c: np.ravel_multi_index(c, dims)
rows, cols, vals = [], [], []
for c in np.ndindex(*dims):
    i = idx(c)
    rows.append(i); cols.append(i); vals.append(8.0 + eps)
    for mu in range(4):
        for s in (1, -1):
            c2 = list(c); c2[mu] += s; sign = 1.0
            if c2[mu] in (-1, dims[mu]):
                c2[mu] %= dims[mu]
                if tw and mu == 3: sign = -1.0          # antiperiodic in v (twist, colour 1)
            rows.append(i); cols.append(idx(tuple(c2))); vals.append(-sign)
H = sp.csr_matrix((vals, (rows, cols)), shape=(n, n))
H.sum_duplicates()
Dl = sp.tril(H, 0, format='csr'); Up = sp.triu(H, 1, format='csr')
d = H.diagonal()
i0 = idx((0, 0, 0, 0))
v = spsolve_triangular(Dl, np.sqrt(d) * np.eye(1, n, i0).ravel(), lower=True)
acc = np.abs(v).copy(); s = 0
while np.abs(v).max() > 1e-14 and s < 200000:
    v = -spsolve_triangular(Dl, Up @ v, lower=True); acc += np.abs(v); s += 1
cov = spsolve(H.tocsc(), np.eye(1, n, i0).ravel())
A = acc.reshape(dims); C = np.abs(cov).reshape(dims)
lam = 2 * (1 - np.cos(np.pi / N)) if tw else 0.0
m_tree = np.arccosh(1 + (lam + eps) / 2)
print(f"M={M} N={N} twist={tw} eps={eps}  Dobrushin entrywise row sum={8/(8+eps):.4f}  sweeps={s}  tree mass m={m_tree:.4f}")
prof = []
for r in range(M // 2 + 1):
    I = max(A[r, 0].max(), A[0, r].max()); Cr = max(C[r, 0].max(), C[0, r].max()); prof.append((r, I, Cr))
    print(f"  r={r:2d}  influence sum_s|J| = {I:.3e}   |cov| = {Cr:.3e}")
rs = np.array([p[0] for p in prof[2:M // 2 - 1]]); I = np.array([p[1] for p in prof[2:M // 2 - 1]]); Cv = np.array([p[2] for p in prof[2:M // 2 - 1]])
print(f"  fitted decay rate: influence {-np.polyfit(rs, np.log(I), 1)[0]:.4f}, covariance {-np.polyfit(rs, np.log(Cv), 1)[0]:.4f}")
