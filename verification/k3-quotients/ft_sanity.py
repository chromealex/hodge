"""Independent sanity check of criterion FT (no shared code with coverage_ft.py apart from Setting):
for a class a, build the group H = prod_U G(r', r'/q, |U|) x prod_j mu_{r_j} explicitly as monomial matrices,
check (1) H preserves every monomial of S with coefficient 1, (2) H fixes v_a = sum sgn e_{sigma a} (in the Griffiths
residue normalisation  g^* e_b = det-free action: x^{b-1} Omega, Omega -> sgn(perm) * zeta^{sum c} Omega),
(3) count reflections in PGL_6 by brute force and compute K = d - 6 - sum (e_R - 1),
(4) dimension of H-invariants in H^{4,0}(X) (characters b with sum b = d) and in H^{3,1}."""
import sys, itertools
from math import gcd, comb
from functools import reduce
from collections import defaultdict
import numpy as np

def build(d, S, a):
    n = 6
    cols = defaultdict(list)
    for i in range(n): cols[tuple(m[i] for m in S)].append(i)
    base = [reduce(gcd, [d] + [m[j] for m in S]) for j in range(n)]
    Us = []
    for T in cols.values():
        if len(T) >= 2 and len({a[i] for i in T}) == len(T): Us.append(T)
    used = {i for U in Us for i in U}
    gens = []
    # permutations inside each U
    for U in Us:
        for x, y in zip(U, U[1:]):
            p = list(range(n)); p[x], p[y] = p[y], p[x]; gens.append((tuple(p), (0,) * n))
        rp = reduce(gcd, [d] + [a[i] - a[U[0]] for i in U])
        q = reduce(gcd, [base[i] for i in U] + [a[i] for i in U])
        for x, y in zip(U, U[1:]):
            c = [0] * n; c[x] = d // rp; c[y] = -d // rp % d; gens.append((tuple(range(n)), tuple(c)))
        if q > 1:
            c = [0] * n; c[U[0]] = d // q; gens.append((tuple(range(n)), tuple(c)))
    for j in range(n):
        if j in used: continue
        r = gcd(base[j], a[j])
        if r > 1:
            c = [0] * n; c[j] = d // r; gens.append((tuple(range(n)), tuple(c)))
    # element (p, c): x_i -> zeta^{c_i} x_{p(i)}  (as a substitution);  compose by closure, modulo scalars
    def mul(g, h):   # first h then g, as substitutions: x_i -> zeta^{h_i} x_{h(i)} -> ...
        (pg, cg), (ph, ch) = g, h
        p = tuple(pg[ph[i]] for i in range(n)); c = tuple((ch[i] + cg[ph[i]]) % d for i in range(n))
        return p, c
    def norm(g):
        p, c = g; s = c[0]; return p, tuple((x - s) % d for x in c)
    e = (tuple(range(n)), (0,) * n); G = {norm(e)}; fr = [norm(e)]
    while fr:
        g = fr.pop()
        for h in gens:
            k = norm(mul(h, g))
            if k not in G: G.add(k); fr.append(k)
    return G, Us

def sgnp(p):
    s = 1; p = list(p)
    for i in range(len(p)):
        while p[i] != i:
            j = p[i]; p[i], p[j] = p[j], p[i]; s = -s
    return s

def check(d, S, a, skip31=False):
    n = 6; G, Us = build(d, S, a)
    z = lambda k: np.exp(2j * np.pi * k / d)
    # (1) family preserved: substitution x_i -> zeta^{c_i} x_{p(i)} maps x^m to zeta^{c.m} x^{p_*m}
    for p, c in G:
        for m in S:
            pm = [0] * n
            for i in range(n): pm[p[i]] += m[i]
            assert tuple(pm) in S and sum(ci * mi for ci, mi in zip(c, m)) % d == 0, 'family not preserved'
        for i in range(n): assert (d * c[i]) % d == 0
    # action on e_b (b = exponent+1): x^{b-1} Omega -> zeta^{c.b} sgn(p) x^{p_*(b)-1} Omega   (Omega = sum +- x_i dx..)
    def act(g, b):
        p, c = g; pb = [0] * n
        for i in range(n): pb[p[i]] = b[i]
        return tuple(pb), sgnp(p) * z(sum(ci * bi for ci, bi in zip(c, b)))
    # (2) v_a fixed
    orbit = {}
    for g in G:
        b, ph = act(g, a); orbit[b] = orbit.get(b, 0) + ph
    # (3) reflections: g is a pseudo-reflection in PGL if for some scalar lambda, the matrix lambda*M has eigenvalue 1 with mult 5
    from fractions import Fraction
    def eigs(g):
        p, c = g; seen = [False] * n; out = []
        for i in range(n):
            if seen[i]: continue
            cyc = []; j = i
            while not seen[j]: seen[j] = True; cyc.append(j); j = p[j]
            L = len(cyc); s_ = sum(c[j] for j in cyc)
            out += [Fraction(s_, d * L) + Fraction(k, L) for k in range(L)]
        return [x - (x.numerator // x.denominator) for x in out]   # exponents mod 1
    nrefl = 0     # number of non-identity elements fixing a hyperplane pointwise = sum over hyperplanes of (e_R - 1)
    for g in G:
        if g == (tuple(range(n)), (0,) * n): continue
        cnt = defaultdict(int)
        for x in eigs(g): cnt[x] += 1
        if max(cnt.values()) == n - 1: nrefl += 1
    K = d - 6 - nrefl
    # (4) invariant H^{4,0}, H^{3,1}
    def invdim(level):
        bs = [b for b in itertools.product(range(1, d), repeat=n) if sum(b) == d * (level + 1)]
        bset = set(bs); seen = set(); dim = 0
        for b in bs:
            if b in seen: continue
            vec = defaultdict(complex)
            for g in G:
                bb, ph = act(g, b); vec[bb] += ph
            orb = set(vec); seen |= orb
            if any(abs(v) > 1e-6 for v in vec.values()): dim += 1
        return dim
    return dict(order=len(G), U=Us, reflections=nrefl, K=K, va_nonzero=any(abs(v) > 1e-6 for v in orbit.values()),
                h40_inv=invdim(0), h31_inv=None if skip31 or d > 10 else invdim(1))

if __name__ == '__main__':
    d = int(sys.argv[1]); S = [tuple(int(x) for x in m.split(',')) for m in sys.argv[2].split(';')]
    a = tuple(int(x) for x in sys.argv[3].split(','))
    print(d, S, a, check(d, S, a))
