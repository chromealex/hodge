"""Check YM 'unique flat magnetic orbit' + basin PL inequality numerically on the twisted N x N SU(2) fibre.
(a) gradient flow from random fields: limits with S~0 have winding holonomies A,B with Re A=Re B=0, A.B perpendicular
    (i.e. AB=-BA) -> single orbit invariants; (b) PL inequality |grad S|^2 >= (gamma/n) S on random fields with
    S <= theta S_*(N), and the path-length/distance bound d <= D_theta exp(-gamma tau/2)."""
import numpy as np, sys
rng = np.random.default_rng(int(sys.argv[1]) if len(sys.argv) > 1 else 0)
def qmul(a, b):
    a0, a1, a2, a3 = np.moveaxis(a, -1, 0); b0, b1, b2, b3 = np.moveaxis(b, -1, 0)
    return np.stack([a0*b0-a1*b1-a2*b2-a3*b3, a0*b1+a1*b0+a2*b3-a3*b2, a0*b2-a1*b3+a2*b0+a3*b1, a0*b3+a1*b2-a2*b1+a3*b0], -1)
def qinv(a): return a*np.array([1, -1, -1, -1])
def qexp(v):  # v imaginary 3-vector
    t = np.linalg.norm(v, axis=-1, keepdims=True); s = np.where(t > 0, np.sin(t)/np.where(t > 0, t, 1), 1)
    return np.concatenate([np.cos(t), s*v], -1)
def plaq(U, N):
    U1, U2 = U[0], U[1]
    Q = qmul(qmul(qmul(U1, np.roll(U2, -1, 0)), qinv(np.roll(U1, -1, 1))), qinv(U2))
    sig = np.ones((N, N)); sig[N-1, N-1] = -1
    return Q*sig[..., None]
def S(U, N): return np.sum(1-plaq(U, N)[..., 0])
def grad(U, N, h=1e-6):
    # Riemannian gradient via left-invariant derivative U -> exp(h X) U, finite differences (central)
    G = np.zeros(U.shape[:-1]+(3,))
    for d in range(2):
        for i in range(N):
            for j in range(N):
                for k in range(3):
                    X = np.zeros(3); X[k] = h
                    Up = U.copy(); Up[d, i, j] = qmul(qexp(X), U[d, i, j])
                    Um = U.copy(); Um[d, i, j] = qmul(qexp(-X), U[d, i, j])
                    G[d, i, j, k] = (S(Up, N)-S(Um, N))/(2*h)
    return G  # derivative w.r.t. unit-speed rotation angle 2h? exp(hX) moves by geodesic distance h on S^3
def flow(U, N, steps, dt):
    for _ in range(steps):
        G = grad(U, N); U = qmul(qexp(-dt*G), U); U /= np.linalg.norm(U, axis=-1, keepdims=True)
    return U
def windings(U, N):
    A = np.array([1., 0, 0, 0]); B = np.array([1., 0, 0, 0])
    for i in range(N): A = qmul(A, U[0, i, 0])
    for j in range(N): B = qmul(B, U[1, 0, j])
    return A, B
N = 4; n = N*N
Sstar = n*(1-np.cos(np.pi/n))
# (a) relaxation from random fields
for trial in range(3):
    U = rng.normal(size=(2, N, N, 4)); U /= np.linalg.norm(U, axis=-1, keepdims=True)
    U = flow(U, N, 600, 0.05)
    A, B = windings(U, N)
    print('trial', trial, 'S=%.2e' % S(U, N), 'ReA=%.1e ReB=%.1e  u.v=%.1e' % (A[0], B[0], np.dot(A[1:], B[1:])))
# (b) PL inequality near the flat orbit: flat rep A=i,B=j in a tree gauge = take flow limit, perturb
theta = 0.8; gam = 4*(1-np.sin(np.pi*np.sqrt(theta)/2))
F = U.copy(); worst = np.inf
for t in range(40):
    eps = rng.uniform(0.002, 0.08)
    V = qmul(qexp(eps*rng.normal(size=(2, N, N, 3))), F)
    s = S(V, N)
    if s > theta*Sstar or s < 1e-10: continue
    g2 = np.sum(grad(V, N)**2)
    worst = min(worst, g2/s*n)
print('PL: min n|grad S|^2/S over samples = %.4f  vs gamma(theta=%.1f) = %.4f' % (worst, theta, gam))
