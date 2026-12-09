"""Own re-check of weil-wall WW-10 (JW) on a sample of accepted pieces: own rewrite of the piece Y of V_B1 = f_B1 + u^6
(weilwall_lvdcfc_check.analyse), own search for an LV structure G = v*A + B with K_Z = 0 and Z = {A=B=0} quasi-smooth,
u (the extra coordinate) entering G only as c*u^6 and not in A; then W = {A = 0, B' + c*f_B2(y0,y1) = 0} quasi-smooth
(Singular, affine cone) and K_W = K_Z - 1.  Usage: python3 weilwall_jw_check.py NSAMPLE seed"""
import sys, gzip, random
import sympy as sp
sys.path.insert(0, '.')
from weilwall_lvdcfc_check import analyse, sdim, tostr, WW, PR
def parse_jw(line):
    head, bs, tags = [s.strip() for s in line.split('|')]
    mons = [tuple(int(c) for c in w) for w in head.lstrip('# ').split()]
    b = tuple(int(c) for c in bs.strip('()').split(','))
    return mons, b, tags
def check(line, seed):
    mons, b, tags = parse_jw(line)
    n1 = len(b) - 1                                # B1 variables; b[-1] is the u-coordinate of V_B1
    m1 = [m[:n1] for m in mons if any(m[:n1]) and not any(m[n1:])]
    m2 = [m[n1:] for m in mons if any(m[n1:]) and not any(m[:n1])]
    assert len(m1) + len(m2) == len(mons)
    out, W, M, N = analyse([mm + (0,) for mm in m1], b, seed)
    lines = dict((l.split(' ', 1)[0], l.split(' ', 1)[1]) for l in out.strip().splitlines() if ' ' in l)
    if lines.get('INVAR') != '1' or lines.get('YQS') != '0': return 'Y-bad', W
    Y = sp.symbols('y1:%d' % (M+1))
    G = sp.expand(sp.sympify(lines['G'].replace('^', '**').replace('y(', 'yy('), locals={'yy': lambda i: Y[int(i)-1]}))
    if sum(W) != 12: return 'K_Z!=0', W
    # u = invariant x(N)^1 : find its index (the singleton of the last variable, weight 1)
    from weilwall_lvdcfc_check import invariants
    cols = tuple(tuple(mm[j] for mm in [x + (0,) for x in m1]) for j in range(N))
    inv = invariants(b, cols); ui = [i for i, (w, p) in enumerate(inv) if p == 'x(%d)^1' % N]
    if not ui: return 'no-u', W
    u = Y[ui[0]]
    P = sp.Poly(G, u)
    if set(m[0] for m in P.monoms()) != {0, 6}: return 'u-not-pure', W
    c = P.coeff_monomial(u**6)
    if c.free_symbols: return 'u-coef', W
    rng = random.Random(seed)
    for v in range(M):
        if Y[v] == u or sp.degree(G, Y[v]) != 1: continue
        A = sp.expand(sp.diff(G, Y[v])); B = sp.expand(G.subs(Y[v], 0))
        if not A.free_symbols or u in A.free_symbols: continue
        others = [Y[i] for i in range(M) if i != v]
        dz, ds = sdim([tostr(A, others), tostr(B, others)], M-1, minors2=True)
        if not (dz == M-3 and ds <= 0): continue
        y0, y1 = sp.symbols('z0 z1')
        f2 = y0**6 + y1**6 + sum(rng.randrange(1, PR)*y0**a*y1**bb for a, bb in m2)
        Bp = sp.expand(B - c*u**6 + c*f2)
        wv = [Y[i] for i in range(M) if i != v and Y[i] != u] + [y0, y1]
        dz2, ds2 = sdim([tostr(A, wv), tostr(Bp, wv)], len(wv), minors2=True)
        KW = (6 - W[v]) + 6 - (sum(W) - W[v] - 1 + 2)
        if dz2 == len(wv)-2 and ds2 <= 0 and KW < 0: return 'JW', W, v, KW
    return 'noJW', W
if __name__ == '__main__':
    n, seed = int(sys.argv[1]), int(sys.argv[2]); random.seed(seed)
    L = [l for l in gzip.open(WW+'jw_results_d6_n8.txt.gz', 'rt') if "('JW'" in l]
    ok = bad = 0
    for line in random.sample(L, min(n, len(L))):
        r = None
        for s_ in (3, 5, 7):
            r = check(line, s_)
            if r[0] == 'JW': break
        print(r, flush=True)
        if r[0] == 'JW': ok += 1
        else: bad += 1
    print('JW sample: confirmed %d, not confirmed %d' % (ok, bad))
