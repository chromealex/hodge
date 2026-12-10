"""DP-1 / DP-2: SU(2) heat bath on the twisted T2F slab Z_M^2 x T_N^2 (uniform twist eps=-1 on all torus plaquettes,
equivalent to one 't Hooft flux for odd N). Quaternions q = (a0, a) <-> a0 + i a.sigma. Chromatic scan (no two links of a
class share a plaquette). Kennedy–Pendleton heat bath.
Modes:  run  M N beta sweeps k   -> plaquette 'bad' indicator b = 1{E_p > k <E_p>}; prints p, persistence
                                     P(b_{t+tau}=1 | b_t=1), and pair ratio P(b_p b_p')/p^2 for neighbouring plaquettes
        heal M N trials radius     -> zero-temperature dynamics (U <- conj(V)/|V|) from vacuum + random blob; healing stats
"""
import sys, numpy as np
rng = np.random.default_rng(12345)
def qmul(p, q):
    a0, a = p[..., 0], p[..., 1:]; b0, b = q[..., 0], q[..., 1:]
    r0 = a0 * b0 - (a * b).sum(-1)
    r = a0[..., None] * b + b0[..., None] * a - np.cross(a, b)   # i sigma convention: (i a.s)(i b.s) = -(a.b) - i (a x b).s
    return np.concatenate([r0[..., None], r], -1)
def qconj(p): return np.concatenate([p[..., :1], -p[..., 1:]], -1)
mode = sys.argv[1]; M, N = int(sys.argv[2]), int(sys.argv[3])
dims = (M, M, N, N)
def vacuum():
    U = np.zeros((4,) + dims + (4,)); U[..., 0] = 1.0
    if TW:
        U[2] = 0; U[2][..., 1] = 1.0   # i sigma_1
        U[3] = 0; U[3][..., 2] = 1.0   # i sigma_2
    return U
import os; TW = os.environ.get('TWIST', '1') == '1'
eps = np.ones((4, 4))
if TW: eps[2, 3] = eps[3, 2] = -1.0
sh = lambda A, mu, s: np.roll(A, -s, axis=mu)   # A(x + s e_mu)
def plaq(U, mu, nu):
    return qmul(qmul(U[mu], sh(U[nu], mu, 1)), qmul(qconj(sh(U[mu], nu, 1)), qconj(U[nu])))
def energies(U):
    return {(mu, nu): 1 - eps[mu, nu] * plaq(U, mu, nu)[..., 0] for mu in range(4) for nu in range(mu + 1, 4)}
def staple(U, mu):
    V = np.zeros(dims + (4,))
    for nu in range(4):
        if nu == mu: continue
        f = qmul(qmul(sh(U[nu], mu, 1), qconj(sh(U[mu], nu, 1))), qconj(U[nu]))
        b = qmul(qmul(qconj(sh(sh(U[nu], mu, 1), nu, -1)), qconj(sh(U[mu], nu, -1))), sh(U[nu], nu, -1))
        V += eps[mu, nu] * (f + b)
    return V            # local weight exp(beta * Re(U V))
X = np.indices(dims)
def classes(mu):
    others = [nu for nu in range(4) if nu != mu]
    key = sum(((X[nu] % (2 if nu < 2 else 3)) * (6 ** i)) for i, nu in enumerate(others))
    return [key == k for k in np.unique(key)]
CL = [classes(mu) for mu in range(4)]
def kp_sample(kappa):
    out = np.empty_like(kappa); todo = np.arange(kappa.size)
    while todo.size:
        k = kappa[todo]; r = rng.random((4, todo.size))
        lam2 = -(np.log(r[0]) + np.cos(2 * np.pi * r[1]) ** 2 * np.log(r[2])) / (2 * k)
        ok = r[3] ** 2 <= 1 - lam2
        out[todo[ok]] = 1 - 2 * lam2[ok]; todo = todo[~ok]
    return out
def update(U, beta):
    for mu in range(4):
        for m in CL[mu]:
            V = staple(U, mu)[m]; nV = np.linalg.norm(V, axis=-1); Vh = V / nV[:, None]
            if beta is None:
                new = qconj(Vh)
            else:
                a0 = kp_sample(beta * nV); n = rng.standard_normal((a0.size, 3)); n /= np.linalg.norm(n, axis=1)[:, None]
                R = np.concatenate([a0[:, None], np.sqrt(np.clip(1 - a0 ** 2, 0, None))[:, None] * n], 1)
                new = qmul(R, qconj(Vh))
            U[mu][m] = new
    return U
if mode == 'run':
    beta, sweeps, kthr = float(sys.argv[4]), int(sys.argv[5]), float(sys.argv[6])
    U = vacuum()
    for _ in range(200): update(U, beta)
    Es = []
    for t in range(sweeps):
        update(U, beta); Es.append(np.stack([v for v in energies(U).values()]))
    Es = np.array(Es)                     # (T, 6 planes, M,M,N,N)
    mean = Es.mean()
    print(f"M={M} N={N} beta={beta} <E_p>={mean:.5f} (Gaussian ~ {0.75/beta:.5f}) sweeps={sweeps}")
    for kt in (3.0, 4.0, 6.0):
        b = Es > kt * mean; p = b.mean(); out = f"  thr {kt}x: p={p:.3e}; P(bad t+tau|bad t) tau=1,2,5: "
        out += ", ".join(f"{(b[tau:] & b[:-tau]).mean()/p:.4f}" for tau in (1, 2, 5))
        out += f"; same-time pair ratio P(both)/p^2 shift1 x0: {(b & np.roll(b,1,axis=2)).mean()/p**2:.2f}, shift1 torus: {(b & np.roll(b,1,axis=4)).mean()/p**2:.2f}"
        out += f"; same plaquette-site other plane: {(b[:,0] & b[:,1]).mean()/(b[:,0].mean()*b[:,1].mean()+1e-30):.2f}"
        print(out)
elif mode == 'heal':
    trials, rad = int(sys.argv[4]), int(sys.argv[5]); res = []
    for tr in range(trials):
        U = vacuum(); c = [rng.integers(0, k) for k in dims]
        for mu in range(4):
            for dx in np.ndindex(*(rad,) * 4):
                x = tuple((c[i] + dx[i]) % dims[i] for i in range(4))
                q = rng.standard_normal(4); U[mu][x] = q / np.linalg.norm(q)
        S0 = sum(v.sum() for v in energies(U).values()); hist = [S0]; tgood = -1
        for t in range(int(os.environ.get("TMAX","400"))):
            update(U, None); en = energies(U); hist.append(sum(v.sum() for v in en.values()))
            if tgood < 0 and max(v.max() for v in en.values()) < 1e-2: tgood = t + 1
            if hist[-1] < 1e-10: break
        res.append((S0, t + 1, hist[-1], hist[min(3, len(hist) - 1)], tgood))
    res = np.array(res); healed = res[:, 2] < 1e-8
    print(f"heal M={M} N={N} blob={rad}^4 all 4 dirs random: trials {trials}, healed to vacuum {healed.sum()}, "
          f"median sweeps {np.median(res[healed,1]) if healed.any() else -1}, S0 median {np.median(res[:,0]):.2f}, "
          f"S after 3 sweeps median {np.median(res[:,3]):.3e}, sweeps to max E_p<0.01: median {np.median(res[:,4])} max {res[:,4].max()}, residual S of unhealed: {np.round(res[~healed,2],3)[:10]}")
