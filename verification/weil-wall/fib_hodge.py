"""Criterion FH (PROOFS WW-8).  Y = Y_b ⊂ P(1^a, rest), a >= 2 weight-1 coordinates x, other weights in {2, 3, 4}.
Over the base P^{a-1} (coordinates x) Y \\ B is the open part {s != 0} of T, a family of degree-3 hypersurfaces in the
fibre P(1, ..., 1, 2^f) with fibre coordinates s = x0^2, z (weight 2), w = y/x0 (weight 3), v (weight 4, fibre weight 2):
monomial x^a z^b y^c v^e  ->  t^{a'} s^{(|a|+|c|)/2} z^b w^c v^e.
Gamma = diagonal symmetries of F_B acting diagonally on the invariant coordinates and by one character on all x
(trivially on the base).  Characters of H^{n-q,q}_prim of the fibre: chi(monomial in R_{(q+1)3 - sum w}) + sum chi_i,
from the equivariant Hilbert series of the Jacobian ring prod(1 - chi_i^{-1} T^{3-w_i}) / prod(1 - chi_i T^{w_i}).
'bad' characters: fibre dim 4 -> q = 1, 3 parts; fibre dim 2, 3 -> all primitive parts.  Accept the character b of the
piece if b is not ≡ a bad character mod Gamma^perp, T is quasi-smooth (all charts of the base) and Y is quasi-smooth.
Usage: fib_hodge.py pieces...   prints per piece: cnt ok gm | bvec | verdicts."""
import sys, random, subprocess
from collections import defaultdict
import linear_var as LV
from close_pieces import piece_chars
from linear_var import rewrite, invariants
from knorrer import y_quasismooth, ptxt
from fibre_chars import coord_chars, trivial_on
def rref(gens, p):
    M = []
    for r in gens:
        r = [x % p for x in r]
        for (piv, br) in M:
            if r[piv]: f = r[piv]; r = [(x - f * y) % p for x, y in zip(r, br)]
        nz = next((i for i, x in enumerate(r) if x), None)
        if nz is None: continue
        iv = pow(r[nz], p - 2, p); r = [x * iv % p for x in r]
        M = [(pv, [(x - br[nz] * y) % p for x, y in zip(br, r)] if br[nz] else br) for pv, br in M] + [(nz, r)]
    return M
def canon(v, M2, M3):
    """canonical representative of the character v (Z^N) in (Z/6)^N / Gamma^perp, as (v mod 2 reduced, v mod 3 reduced)"""
    out = []
    for p, M in ((2, M2), (3, M3)):
        r = [x % p for x in v]
        for (piv, br) in M:
            if r[piv]: f = r[piv]; r = [(x - f * y) % p for x, y in zip(r, br)]
        out.append(tuple(r))
    return tuple(out)
def unc(c):
    m2, m3 = c
    return [(3 * a + 4 * b) % 6 for a, b in zip(m2, m3)]
def series_chars(ws, chis, N, tmax, M2, M3):
    """dict t -> list of char vectors (multiset) of R_t, t <= tmax"""
    d = 3; S = {(0, canon([0] * N, M2, M3)): 1}
    def add(c, chi, j):
        return canon([0] * 0 or [a + j * x for a, x in zip(unc(c), chi)], M2, M3)
    def mul(S, w, chi, sign):  # multiply by (1 + sign*chi T^w) or by 1/(1 - chi T^w)
        out = defaultdict(int)
        for (t, c), k in S.items():
            if sign == 'inv':
                j = 0
                while t + j * w <= tmax:
                    out[(t + j * w, add(c, chi, j))] += k; j += 1
            else:
                out[(t, c)] += k
                if t + w <= tmax: out[(t + w, add(c, chi, 1))] -= k
        return {kk: v for kk, v in out.items() if v}
    for w, chi in zip(ws, chis): S = mul(S, w, chi, 'inv')
    for w, chi in zip(ws, chis): S = mul(S, d - w, tuple(-x for x in chi), 'neg')
    res = defaultdict(list)
    for (t, c), k in S.items():
        assert k > 0, ('negative coefficient', t, c, k)
        res[t] += [c] * k
    return res
def build(b, cols, gm, N, rng):
    inv = invariants(b, cols); W = [w for w, _ in inv]; ch, cons = coord_chars(b, cols, N)
    xs = [j for j in range(len(W)) if W[j] == 1]
    if len(xs) < 2 or any(w not in (1, 2, 3, 4) for w in W): return None
    oth = [j for j in range(len(W)) if W[j] != 1]
    fw = [1] + [{2: 1, 3: 1, 4: 2}[W[j]] for j in oth]
    x0 = ch[xs[0]]
    fch = [tuple(2 * x for x in x0)] + [tuple(p - (q if W[j] == 3 else 0) for p, q in zip(ch[j], x0)) for j in oth]
    gens = [list(m) + [0] * (N - len(m)) for m in gm] + cons + [[1] * N] + [[p - q for p, q in zip(ch[j], x0)] for j in xs[1:]]
    return W, xs, oth, fw, fch, gens
def bad_chars(fw, fch, N, gens):
    M2, M3 = rref(gens, 2), rref(gens, 3)
    n = len(fw) - 2; sw = sum(fw); tot = [sum(c[i] for c in fch) for i in range(N)]
    tm = (n + 1) * 3 - sw
    R = series_chars(fw, fch, N, max(tm, 0), M2, M3)
    bad = []
    for q in range(n + 1):
        if n == 4 and q == 2: continue
        t = (q + 1) * 3 - sw
        if t < 0: continue
        bad += [canon([x + y for x, y in zip(unc(c), tot)], M2, M3) for c in R.get(t, [])]
    return n, bad, M2, M3
def t_quasismooth(W, G, xs, oth, fw):
    P = LV.P
    for ci in xs:
        ts = [j for j in xs if j != ci]
        F = {}
        for mo, c in G.items():
            k2 = sum(mo[j] for j in xs) + sum(mo[j] for j in oth if W[j] == 3)
            if k2 % 2: return False
            key = tuple(mo[j] for j in ts) + (k2 // 2,) + tuple(mo[j] for j in oth)
            F[key] = (F.get(key, 0) + c) % P
        F = {k: v for k, v in F.items() if v}
        names = [f't{i}' for i in range(len(ts))] + ['s'] + [f'f{j}' for j in range(len(oth))]
        sc = f"ring r = {P}, ({','.join(names)}), dp;\npoly F = {ptxt(F, names)};\nprint(dim(std(F + jacob(F))));\nquit;\n"
        dm = int(subprocess.run(['Singular', '-q'], input=sc, capture_output=True, text=True, timeout=900).stdout.split()[0])
        if dm > len(ts): return False
    return True
def fh(b, cols, gm, N, seeds=(3, 5, 7)):
    bl = build(b, cols, gm, N, None)
    if bl is None: return ('notFH',)
    W, xs, oth, fw, fch, gens = bl
    n, bad, M2, M3 = bad_chars(fw, fch, N, gens)
    if n != 4: return ('FHdim', tuple(sorted(W)), n)   # WW-8 needs cubic-fourfold fibres
    cb = canon(list(b), M2, M3)
    if cb in set(bad): return ('FHbad', tuple(sorted(W)), n)
    for sd in seeds:
        W2, G = rewrite(b, cols, gm, random.Random(sd * 1000003 + sum(b) * 31 + b[0]))
        if t_quasismooth(W2, G, xs, oth, fw) and y_quasismooth(W2, G): return ('FH', tuple(sorted(W)), n, sd)
    return ('FHsing', tuple(sorted(W)), n)
if __name__ == '__main__':
    for fn in sys.argv[1:]:
        for line in open(fn):
            cnt, ok, rest = line.split(' ', 2); left, bv, _ = rest.split(' | ', 2)
            gm = [tuple(int(c) for c in m) for m in left.split()]; bvec = tuple(int(c) for c in bv)
            N = len(bvec); cols = tuple(tuple(mm[i] for mm in gm) if i < len(gm[0]) else tuple(0 for _ in gm) for i in range(N))
            res = []
            for b in piece_chars(gm, bvec):
                r = fh(b, cols, gm, N); res.append(r)
                if r[0] != 'FH': break
            print(cnt, int(all(r[0] == 'FH' for r in res)), left, '|', bv, '|', res, flush=True)
