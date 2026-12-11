"""RDH-6: abelian smeared-flux domains inside the twist-eater vacuum on Z_M^2 x T_N^2 (N odd), zero-T dynamics.
Modes:  disk M N R sweeps     -> abelian state inside disk |x - c| < R (R^2 directions), vacuum outside; prints S(t),
                                 domain area A(t) = #R^2 sites with torus energy > half the abelian value
        wall M N sweeps       -> abelian for x0 < M/2 (strip, two flat walls); prints wall positions/area vs t
Env M1 (anisotropic), THETA1 (x1 Polyakov angle in domain), W (strip width), GAUGE=random|id: relative global gauge rotation of the abelian state (default random).
"""
import sys, os, numpy as np
MODE = sys.argv[1]; M_, N_ = int(sys.argv[2]), int(sys.argv[3])
rest = sys.argv[4:]
sys.argv = ['x', 'heal', str(M_), str(N_), '1', '1']
here = os.path.dirname(os.path.abspath(__file__))
exec(open(os.path.join(here, 'dp_heatbath.py')).read().split("if mode == 'run':")[0])
if os.environ.get('M1'):                       # anisotropic slab Z_M x Z_M1 x T_N^2 (M, M1 even)
    dims = (M_, int(os.environ['M1']), N_, N_); X = np.indices(dims); CL = [classes(mu) for mu in range(4)]
TH1 = float(os.environ.get('THETA1', '0'))      # Polyakov angle along x1 inside the abelian domain
def abelian():
    N = N_; psi = np.pi * (N * N + 1) / N ** 2
    U = np.zeros((4,) + dims + (4,)); U[..., 0] = 1.0
    a3 = psi * X[2]; a2 = np.where(X[2] == N - 1, -psi * N * X[3], 0.0)
    U[3][..., 0] = np.cos(a3); U[3][..., 3] = np.sin(a3)
    U[2][..., 0] = np.cos(a2); U[2][..., 3] = np.sin(a2)
    U[1][..., 0] = np.cos(TH1 / dims[1]); U[1][..., 3] = np.sin(TH1 / dims[1])
    return U
def site_torus_energy(U):
    return energies(U)[(2, 3)].sum(axis=(2, 3))
def action(U): return sum(v.sum() for v in energies(U).values())
eA = N_ ** 2 * (1 - np.cos(np.pi / N_ ** 2))
rng2 = np.random.default_rng(int(os.environ.get('SEED', '1')))
A = abelian()
if os.environ.get('GAUGE', 'random') == 'random':
    g = rng2.standard_normal(4); g /= np.linalg.norm(g)
    for mu in range(4): A[mu] = qmul(qmul(g, A[mu]), qconj(g))
U = vacuum()
if MODE == 'disk':
    R, sweeps = float(rest[0]), int(rest[1])
    c0, c1 = (dims[0] - 1) / 2, (dims[1] - 1) / 2; inside = ((X[0] - c0) ** 2 + (X[1] - c1) ** 2) < R ** 2
else:
    sweeps = int(rest[0]); W = int(os.environ.get('W', M_ // 2)); inside = X[0] < W
for mu in range(4): U[mu][inside] = A[mu][inside]
S0 = action(U); out = []
def crossings(prof):
    f = prof / eA - 0.5; xs = []
    for i in range(len(f)):
        j = (i + 1) % len(f)
        if f[i] * f[j] < 0: xs.append(i + f[i] / (f[i] - f[j]))
    return xs
for t in range(sweeps + 1):
    if os.environ.get('TRACK'):
        print("track", t, f"{action(U):.6f}", " ".join(f"{x:.4f}" for x in crossings(site_torus_energy(U).mean(axis=1))), flush=True)
    if t % int(os.environ.get('EVERY', max(1, sweeps // 40))) == 0 or t < 5 or t == sweeps:
        e = site_torus_energy(U); area = int((e > eA / 2).sum())
        prof = (e > eA / 2).sum(axis=1) if MODE == 'wall' else None
        line = f"t={t} S={action(U):.4f} area={area}"
        if MODE == 'wall':
            line += " width(x0)=" + str(int((e > eA / 2).any(axis=1).sum()))
            if os.environ.get('PROF'): line += " prof=" + "".join("0123456789X"[min(10, int(round(10 * v / eA)))] for v in e.mean(axis=1))
        print(line, flush=True)
        if t > 0 and action(U) < 1e-8: break
    update(U, None)
print(f"abelian energy per R2 site eA={eA:.5f}; final S={action(U):.5f}")
