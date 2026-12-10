"""RDH-3': search for critical points of the twisted Wilson action on Z_M^2 x T_N^2 (zero-T snapshots -> minimise F = 1/2 |grad S|^2),
then Morse index of the Hessian (left-trivialised, finite differences). gradient: g_l = Im(V_l U_l) (U -> U e^{tX}).
Usage: python3 critpts.py M N nstarts
"""
import sys, os, numpy as np
M_, N_, NST = int(sys.argv[1]), int(sys.argv[2]), int(sys.argv[3])
sys.argv = ['x', 'heal', str(M_), str(N_), '1', '1']
exec(open('dp_heatbath.py').read().split("if mode == 'run':")[0])
rng = np.random.default_rng(int(os.environ.get('SEED','7')))
def qexp(x):
    th = np.linalg.norm(x, axis=-1, keepdims=True); s = np.where(th > 1e-15, np.sin(th) / np.where(th > 1e-15, th, 1), 1.0)
    return np.concatenate([np.cos(th), s * x], -1)
def grad(U):
    return np.stack([qmul(staple(U, mu), U[mu])[..., 1:] for mu in range(4)])
def action(U): return sum(v.sum() for v in energies(U).values())
def move(U, X): return np.stack([qmul(U[mu], qexp(X[mu])) for mu in range(4)])
def hvp(U, Y, e=1e-5): return (grad(move(U, e * Y)) - grad(move(U, -e * Y))) / (2 * e)
def minimise_F(U, iters=25):
    for it in range(iters):
        g = grad(U); gn = np.abs(g).max()
        if gn < 1e-10: break
        H = hessian(U); w, V = np.linalg.eigh(H)
        keep = np.abs(w) > 1e-6
        coef = -(V[:, keep].T @ g.reshape(-1)) / w[keep]        # Newton on non-gauge modes (any index)
        d = (V[:, keep] @ coef).reshape(g.shape)
        lam = 1.0
        while lam > 1e-4:
            Un = move(U, lam * d)
            if (grad(Un) ** 2).sum() < (g ** 2).sum(): U = Un; break
            lam *= 0.5
        else:
            U = move(U, -0.05 * g)       # fallback: descent step
    return U, np.abs(grad(U)).max()
def minimise_F_old(U, iters=4000):
    lr = 0.05
    for it in range(iters):
        g = grad(U); gn = np.abs(g).max()
        if gn < 1e-9: break
        d = hvp(U, g)                     # grad of F = H g
        Unew = move(U, -lr * d)
        if 0.5 * (grad(Unew) ** 2).sum() < 0.5 * (g ** 2).sum(): U = Unew; lr = min(lr * 1.2, 1.0)
        else: lr *= 0.5
        if lr < 1e-12: break
    return U, np.abs(grad(U)).max()
def hessian(U, e=1e-5):
    n = U[..., 1:].size; H = np.zeros((n, n)); base = np.zeros(U[..., 1:].shape)
    for k in range(n):
        Y = base.copy(); Y.reshape(-1)[k] = 1.0
        H[:, k] = hvp(U, Y, e).reshape(-1)
    return 0.5 * (H + H.T)
results = []
for s in range(NST):
    U = vacuum()
    for mu in range(4):
        q = rng.standard_normal(U[mu].shape); U[mu] = q / np.linalg.norm(q, axis=-1, keepdims=True)
    target = rng.choice([40.0, 25.0, 15.0, 8.0, 4.0])
    for t in range(3000):
        update(U, None)
        if action(U) < target: break
    S0 = action(U); U, gmax = minimise_F(U)
    S1 = action(U)
    results.append((s, target, S0, S1, gmax, U.copy()))
    msg = ''
    if gmax < 1e-8 and S1 > 1e-6:
        w = np.linalg.eigvalsh(hessian(U)); msg = f"  index={int(np.sum(w < -1e-5))} zero={int(np.sum(np.abs(w) < 1e-5))} mineig={w[0]:.4f}"
        np.save(f"/tmp/crit_{M_}_{N_}_{os.environ.get('SEED','7')}_{s}.npy", U)
    print(f"start {s}: snapshot S={S0:.3f} -> critical? |g|max={gmax:.1e}  S={S1:.4f}{msg}", flush=True)
crit = [r for r in results if r[4] < 1e-6 and r[3] > 1e-6]
seen = []
for r in sorted(crit, key=lambda r: r[3]):
    if any(abs(r[3] - x) < 1e-3 for x in seen): continue
    seen.append(r[3]); H = hessian(r[5]); w = np.linalg.eigvalsh(H)
    nz = int(np.sum(np.abs(w) < 1e-5)); neg = int(np.sum(w < -1e-5))
    print(f"critical S={r[3]:.4f}: Morse index (neg eigs)={neg}, zero modes={nz} (gauge dim {3*M_*M_*N_*N_ - 3}), min eig={w[0]:.4f}")
print("non-vacuum critical values found:", [round(x, 4) for x in seen])
