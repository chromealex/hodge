"""Independent check of rank mod p: random elements of F_p[G]-span via exact FFT convolution on (Z/6)^5."""
import numpy as np, pickle, sys
from ihc_core import full
from modp import rank_mod
p = int(sys.argv[1]); sel = sys.argv[2]; nsamp = int(sys.argv[3])
rng = np.random.default_rng(7)
gens = pickle.load(open('/tmp/gens3.pkl','rb'))
keys = [k for k in gens if sel=='all' or k[0] in sel.split(',')]
Fh = [np.fft.fftn(full(gens[k]).astype(float)) for k in keys]
rows = []
for s in range(nsamp):
    acc = np.zeros((6,)*5, complex)
    for idx in rng.choice(len(keys), size=min(len(keys), 6), replace=False):
        c = rng.integers(0, p, size=(6,)*5).astype(float)
        acc += Fh[idx]*np.fft.fftn(c)
    v = np.fft.ifftn(acc).real
    assert abs(v-np.round(v)).max() < 1e-6
    rows.append(np.round(v).astype(np.int64).ravel() % p)
print(p, sel, 'rank', rank_mod(np.array(rows), p))
