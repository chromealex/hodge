"""RDH-3': abelian uniform-flux critical point on the twisted slab Z_M^2 x T_N^2 (N odd).
Torus links abelian e^{i sigma_3 a}, raw plaquette angle psi = pi (N^2+1)/N^2 (so eps*P = e^{i sigma_3 pi/N^2}),
x0,x1 links = 1. Energy per torus plaquette 1-cos(pi/N^2), S = M^2 N^2 (1-cos(pi/N^2)).
Prints S, |grad|, Hessian spectrum near zero: Morse index, zero modes, gauge-orbit rank.
Usage: python3 abelian_flux.py M N [theta]   (theta: Polyakov angle of uniform U0=U1=e^{i sigma_3 theta/M}; then Lanczos lowest eigs)
"""
import sys, os, numpy as np
M_, N_ = int(sys.argv[1]), int(sys.argv[2]); TH = float(sys.argv[3]) if len(sys.argv) > 3 else None
sys.argv = ['critpts.py', str(M_), str(N_), '0']
exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'critpts.py')).read().split("results = []")[0])
def abelian(N, M):
    psi = np.pi * (N * N + 1) / N ** 2
    U = np.zeros((4,) + dims + (4,)); U[..., 0] = 1.0
    x2, x3 = X[2], X[3]
    a3 = psi * x2
    a2 = np.where(x2 == N - 1, -psi * N * x3, 0.0)
    U[3][..., 0] = np.cos(a3); U[3][..., 3] = np.sin(a3)
    U[2][..., 0] = np.cos(a2); U[2][..., 3] = np.sin(a2)
    return U
U = abelian(N_, M_)
S = action(U); g = np.abs(grad(U)).max()
print(f"M={M_} N={N_}: S={S:.6f} (formula {M_**2*N_**2*(1-np.cos(np.pi/N_**2)):.6f}), |grad|max={g:.1e}")
if TH is not None:
    for mu in (0, 1): U[mu][..., 0] = np.cos(TH / M_); U[mu][..., 3] = np.sin(TH / M_)
    w = np.linalg.eigvalsh(hessian(U))[:4]
    print(f"  theta={TH:.4f}: S={action(U):.6f} |grad|={np.abs(grad(U)).max():.1e} lowest Hessian eigs {np.round(w,5)}")
    sys.exit()
H = hessian(U); w = np.linalg.eigvalsh(H)
print(f"  Morse index={int(np.sum(w < -1e-6))}, zero modes={int(np.sum(np.abs(w) < 1e-6))} (gauge orbit dim {3*M_*M_*N_*N_-1}), lowest eigs {np.round(w[:4],6)}, first positive {w[w>1e-6][:3].round(5)}")
