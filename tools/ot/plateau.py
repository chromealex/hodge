import sys, os, numpy as np
sys.argv = ['x', 'heal', sys.argv[1], sys.argv[2], '1', '1']
src = open('dp_heatbath.py').read().split("if mode == 'run':")[0]
exec(src)
seed = int(os.environ.get('SEED', '0')); rng = np.random.default_rng(seed)
U = vacuum()
for mu in range(4):
    q = rng.standard_normal(U[mu].shape); U[mu] = q / np.linalg.norm(q, axis=-1, keepdims=True)
out = []
for t in range(3000):
    update(U, None)
    en = energies(U); S = sum(v.sum() for v in en.values())
    if t % 25 == 0: out.append((t, S, max(v.max() for v in en.values()), sum((v > 0.05).sum() for v in en.values())))
    if S < 1e-8: break
print(f"M={M} N={N} seed={seed} end t={t} S={S:.3e}")
for o in out: print("  t=%4d S=%9.4f maxE=%.4f #plaq(E>0.05)=%d" % o)
