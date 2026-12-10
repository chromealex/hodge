"""OT-2 numerics: Bakry-Emery (= Lott-Villani-Sturm CD(K,inf)) curvature of the
gauge-orbit space B = SU(2)^E / G (full gauge group, free action mod centre) with the
pushforward Wilson measure exp(-beta S), S = sum_p (1 - 1/2 Re tr U_p).

Background: irreducible critical point 'twist-eater' U_l = i sigma_mu for spatial
directions mu = 1..min(d,3)... (all plaquettes central, spatial ones = -I), or the
reducible witness 'one link -I' (option red) for comparison on the total space.
Lie algebra basis e_a = i sigma_a, |e_a| = 1, so SU(2) = unit S^3 and Ric_M = 2.

Along the horizontal unit vector X minimising Hess_M S on the horizontal space:
   Ric_inf^B(X,X) = Ric_B(X,X) + beta Hess_M S(X,X) + Hess Psi(X,X),
   Ric_B(X,X) = Ric_M^hor(X) + 3 sum_k |A_X nu_k|^2   (O'Neill, exact),
   Psi = -log vol(G-orbit) = -1/2 log det(D^T D).
Prints lambda_hor = Hess_M S(X,X), the beta-independent part c0 and beta_q = c0/|lambda_hor|.
Usage: python3 orbit_witness.py d L
"""
import itertools, sys
import numpy as np

d = int(sys.argv[1]); L = int(sys.argv[2])
sig = [np.array([[0, 1], [1, 0]], complex), np.array([[0, -1j], [1j, 0]]), np.array([[1, 0], [0, -1]], complex)]
E = [1j * s for s in sig]                       # e_a = i sigma_a
def coords(Y):                                  # Y in su(2) -> coefficients in e_a
    return np.array([np.real(np.trace(-Y @ e)) / 2 for e in E])  # <e_a,e_b> = 1/2 tr(e_a^dag e_b)
def Ad(U):
    return np.array([coords(U @ e @ U.conj().T) for e in E]).T
def expsu2(Z):                                  # Z coefficients -> exp(sum Z_a e_a)
    th = np.linalg.norm(Z)
    if th < 1e-15: return np.eye(2, dtype=complex)
    n = Z / th
    return np.cos(th) * np.eye(2) + np.sin(th) * sum(n[a] * E[a] for a in range(3))
eps = np.zeros((3, 3, 3))
for a, b, c in [(0, 1, 2), (1, 2, 0), (2, 0, 1)]: eps[a, b, c] = 1; eps[b, a, c] = -1
def br(x, y):                                   # [x,y] = -2 eps_abc x_a y_b e_c
    return -2 * np.einsum('abc,a,b->c', eps, x, y)

V = list(itertools.product(range(L), repeat=d)); vid = {v: i for i, v in enumerate(V)}; nV = len(V)
links = []
for v in V:
    for mu in range(d):
        w = list(v); w[mu] = (w[mu] + 1) % L
        links.append((vid[v], vid[tuple(w)], mu))
nE = len(links); lid = {(u, mu): k for k, (u, w, mu) in enumerate(links)}
plaqs = []
for v in V:
    for mu in range(d):
        for nu in range(mu + 1, d):
            vm = list(v); vm[mu] = (vm[mu] + 1) % L
            vn = list(v); vn[nu] = (vn[nu] + 1) % L
            plaqs.append((lid[(vid[v], mu)], lid[(vid[tuple(vm)], nu)], lid[(vid[tuple(vn)], mu)], lid[(vid[v], nu)]))

U0 = [E[mu] if mu < 3 else np.eye(2, dtype=complex) for (_, _, mu) in links]   # twist eater
U0 = [E[mu] if mu < 3 else np.eye(2, dtype=complex) for (_, _, mu) in links]

def hessS(U):
    Q = np.zeros((3 * nE, 3 * nE)); svals = []
    for (l1, l2, l3, l4) in plaqs:
        P = U[l1] @ U[l2] @ U[l3].conj().T @ U[l4].conj().T
        s = np.real(np.trace(P)) / 2; svals.append(s)
        assert abs(abs(s) - 1) < 1e-12, "background must be a central (critical) point"
        B = np.zeros((3, 3 * nE))
        B[:, 3*l1:3*l1+3] += Ad(U[l1])
        B[:, 3*l2:3*l2+3] += Ad(U[l1] @ U[l2])
        B[:, 3*l3:3*l3+3] -= Ad(U[l1] @ U[l2])
        B[:, 3*l4:3*l4+3] -= Ad(U[l1] @ U[l2] @ U[l3].conj().T)
        Q += s * B.T @ B
    return Q, np.array(svals)
def Dmat(U):                                    # Z_l = Ad(U_l^{-1}) xi_u - xi_w
    D = np.zeros((3 * nE, 3 * nV))
    for k, (u, w, mu) in enumerate(links):
        D[3*k:3*k+3, 3*u:3*u+3] += Ad(U[k].conj().T)
        D[3*k:3*k+3, 3*w:3*w+3] -= np.eye(3)
    return D

Q, svals = hessS(U0)
D = Dmat(U0); G = D.T @ D
ev_G = np.linalg.eigvalsh(G)
Pv = D @ np.linalg.solve(G, D.T); Ph = np.eye(3 * nE) - Pv
lamM = np.linalg.eigvalsh(Q)[0]
w, Vec = np.linalg.eigh(Ph @ Q @ Ph)
X = Vec[:, 0]; lam = w[0]
assert np.linalg.norm(Pv @ X) < 1e-8
Xl = X.reshape(nE, 3)
def Psi(t):
    U = [U0[k] @ expsu2(t * Xl[k]) for k in range(nE)]
    Dt = Dmat(U); return -0.5 * np.linalg.slogdet(Dt.T @ Dt)[1]
h = 1e-3
HessPsi = (Psi(h) - 2 * Psi(0) + Psi(-h)) / h**2
# O'Neill: nabla_X of Killing field (u,a): on links starting at u: -1/2 [X_l, Ad(U^-1) e_a];
#          on links ending at u: -1/2 [X_l, e_a]
Wm = np.zeros((3 * nE, 3 * nV)); Km = np.zeros((3 * nE, 3 * nV))
I3 = np.eye(3)
for k, (u, wv, mu) in enumerate(links):
    AdInv = Ad(U0[k].conj().T)
    for a in range(3):
        Wm[3*k:3*k+3, 3*u+a] += -0.5 * br(Xl[k], AdInv @ I3[a])
        Wm[3*k:3*k+3, 3*wv+a] += -0.5 * br(Xl[k], I3[a])
HW = Ph @ Wm
Aterm = np.trace(np.linalg.solve(G, HW.T @ HW))
# exact Ric_M^hor(X) = 2 - sum_k K_M(X, nu_k), K_M(X,nu)= sum_l 1/4 |[X_l, nu_l]|^2
C = np.zeros((3 * nE, 3 * nV))
for k in range(nE):
    for j in range(3 * nV):
        C[3*k:3*k+3, j] = 0.5 * br(Xl[k], D[3*k:3*k+3, j])
RicHor = 2 - np.trace(np.linalg.solve(G, C.T @ C))
c0 = RicHor + 3 * Aterm + HessPsi
print(f"d={d} L={L} nE={nE} plaquettes -I: {int(np.sum(svals<0))}/{len(svals)}  min eig FP(G)={ev_G[0]:.4f}")
print(f"  total space: lambda_min HessS = {lamM:.4f}  -> BE threshold beta < {2/-lamM:.4f}")
print(f"  horizontal : lambda_hor = {lam:.4f}; RicHor={RicHor:.4f} 3|A_X|^2={3*Aterm:.4f} HessPsi={HessPsi:.4f}")
print(f"  c0 = {c0:.4f}  ->  Ric_inf^B(X,X) = c0 - {-lam:.4f} beta < 0 for beta > beta_q = {c0/-lam:.4f}")
