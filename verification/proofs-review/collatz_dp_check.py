"""Own re-implementation (mpmath, 60 digits) of the Hercher/Daley m-cycle DP, to cross-check dp.py (research/collatz f12f33b).
Variant A = as dp.py (rung r <= remaining blocks); variant B also allows rungs with r > l (valid: >= 2r runs in M bits
imply sum k of the first l<r blocks <= M - r). usage: collatz_dp_check.py m [--reichelt] [--B]"""
import sys, json, math
from functools import lru_cache
from mpmath import mp, mpf, log, floor
mp.dps = 60
d = log(3)/log(2); X0 = mpf(2)**71; eps = 1/(X0*log(2))*(1 + mpf(10)**-30)
rows = json.load(open(sys.argv[2] if len(sys.argv) > 2 and sys.argv[2].endswith('json') else '/tmp/col/daley_rows.json'))
lad = [tuple(r) for v in rows.values() for r in v]
if '--reichelt' in sys.argv: lad += [tuple(r) for r in json.load(open('/tmp/col/extra_rows.json'))['reichelt']]
lad = sorted(set(lad), key=lambda t: t[1])
for (r, B, M, Bn) in lad: assert B + (d - 1)*(M - r) - r + r*eps < Bn
VB = '--B' in sys.argv
@lru_cache(None)
def f(u, l):
    if l == 0: return 0
    k0 = int(floor(u)); best = k0 + f(u + (d - 1)*k0 - 1 + eps, l - 1)
    for (r, B, M, Bn) in lad:
        if B >= u and (r <= l or VB):
            c = (M - r) + (f(mpf(Bn), l - r) if r <= l else 0)
            best = min(best, c)
    return best
def cf(N):
    x = d; out = []; p0, q0, p1, q1 = 0, 1, 1, 0
    for _ in range(N):
        a = int(floor(x)); p0, q0, p1, q1 = p1, q1, a*p1 + p0, a*q1 + q0; out.append((p1, q1)); x = 1/(x - a)
    return out
m = int(sys.argv[1]); mp.dps = 260; d = log(3)/log(2); conv = cf(225); mp.dps = 60; d = log(3)/log(2)
res = []
for n, (p, q) in enumerate(conv[:220]):
    if q < 2: continue
    mp.dps = 260; lam = abs(p*log(2) - q*log(3)); mp.dps = 60
    if lam >= m/X0: continue
    best = f(log(m/lam + 1)/log(2), m)
    for B in (75, 81, 83, 86, 89, 90, 92, 98, 144):
        if lam <= m/mpf(2)**B: continue
        s = min(int(floor((lam - m/mpf(2)**B)/(1/X0 - 1/mpf(2)**B))) + 1, m)
        g = [0] + [f(mpf(B), c) for c in range(1, m + 1)]
        D = {0: 0}
        for _ in range(s):
            E = {}
            for tot, v in D.items():
                for c in range(1, m - tot + 1):
                    w = v + g[c]
                    if E.get(tot + c, -1) < w: E[tot + c] = w
            D = E
        if m in D: best = min(best, D[m])
    res.append((best/q, n))
res.sort(reverse=True); print('m=%d%s%s worst' % (m, ' +reichelt' if '--reichelt' in sys.argv else '', ' variantB' if VB else ''), [('%.6f' % float(x), n) for x, n in res[:4]])
