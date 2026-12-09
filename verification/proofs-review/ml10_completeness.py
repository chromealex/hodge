"""Completeness of S1 cap T: vectorised scan of g_+-(s) on a long range with fine grid, counting sign changes and
near-tangencies (local minima of |g| without sign change), plus asymptotic behaviour of the realisability interval."""
import numpy as np, itertools
from ml10_S1_check import E
def scan(I, r, S=400.0, N=8_000_000):
    A = E[list(I)]; rhs = np.full(4, np.log(10*r))
    lp = np.linalg.lstsq(A, rhs, rcond=None)[0]; k = np.linalg.svd(A)[2][-1]
    s = np.linspace(-S, S, N); l = lp[None, :] + s[:, None]*k[None, :]; e = np.exp(np.clip(l, -700, 700))
    def tri(a, b):
        x = (a*a - b*b + 1)/2; y2 = a*a - x*x; return x, y2
    x1, y1 = tri(e[:, 0], e[:, 1]); x2, y2 = tri(e[:, 3], e[:, 4])
    ok = (y1 >= 0) & (y2 >= 0)
    out = {}
    for sg in (1, -1):
        d = np.sqrt((x1-x2)**2 + (np.sqrt(np.abs(y1)) - sg*np.sqrt(np.abs(y2)))**2)
        g = np.where(ok, np.log(d) - l[:, 2], np.nan)
        valid = ok[:-1] & ok[1:]
        ch = np.sum(valid & (np.sign(g[:-1]) != np.sign(g[1:])))
        ag = np.abs(g); mins = valid[1:] & ok[:-2] & (ag[1:-1] < ag[:-2]) & (ag[1:-1] < ag[2:]) & (ag[1:-1] < 1e-3)
        out[sg] = (int(ch), int(np.sum(mins)))
    okidx = np.where(ok)[0]
    rng = (s[okidx[0]], s[okidx[-1]]) if len(okidx) else None
    # number of connected validity intervals
    nint = int(np.sum(np.diff(ok.astype(int)) == 1) + ok[0])
    return out, rng, nint
for i0, i5 in itertools.permutations(range(6), 2):
    I = [i for i in range(6) if i not in (i0, i5)]
    print((i0, i5), *scan(I, 0.1), flush=True)
