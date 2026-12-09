"""Criterion LV (weil-wall PROOFS WW-5) for the 6-dimensional (3,3) pieces of quintic sixfolds (d = 5).
Same algorithm as weil-wall/linear_var.py (PFT reflection group H_b, basic invariants, rewrite F as weighted
polynomial G of degree d, look for a coordinate v with deg_v G = 1, test Z = {A = B = 0} quasi-smooth + Fano in
Singular) with the degree 6 replaced by d.  Also checks quasi-smoothness of Y itself and the well-formedness
condition of WW-5 (codim(Z cap Pi_p, Z) >= 2 for every prime p).
Usage: python3 lv_d5.py residual_jf_d5_n8.txt  -> lv_d5_results.txt"""
import sys, os, random, subprocess
from collections import defaultdict, Counter
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'weil-wall'))
import classify_pieces, piece_ft, close_pieces, pft_sanity, linear_var
D = 5
for mod in (classify_pieces, piece_ft, close_pieces, pft_sanity, linear_var): mod.d = D
from close_pieces import piece_chars, judge
from classify_pieces import groups_of
from linear_var import invariants, pmul, ppow, solve_mod
P = 10009; linear_var.P = P

def rewrite(b, cols, gm, rng, U=None):
    N = len(b); inv = invariants(b, cols, U); W = [w for w, _ in inv]
    F = defaultdict(int)
    for i in range(N):
        e = [0] * N; e[i] = D; F[tuple(e)] += 1
    for m in gm:
        e = tuple(list(m) + [0] * (N - len(m))); F[e] = (F[e] + rng.randrange(1, P)) % P
    F = {k: v for k, v in F.items() if v}
    mons = []
    def rec(i, left, cur):
        if i == len(W):
            if left == 0: mons.append(tuple(cur))
            return
        for k in range(left // W[i] + 1): rec(i + 1, left - k * W[i], cur + [k])
    rec(0, D, [])
    polys = []
    for mo in mons:
        p = {tuple([0] * N): 1}
        for (w, pol), k in zip(inv, mo):
            if k: p = pmul(p, ppow(pol, k, N))
        polys.append(p)
    keys = sorted(set(k for p in polys for k in p) | set(F))
    rows = [[p.get(k, 0) for p in polys] for k in keys]
    sol = solve_mod(rows, [F.get(k, 0) for k in keys], len(polys))
    if sol is None: return None
    return W, {mo: c for mo, c in zip(mons, sol) if c}

def ptxt(pol, names):
    if not pol: return '0'
    return '+'.join(f'{c}' + ''.join(f'*{v}^{e}' for v, e in zip(names, mo) if e) for mo, c in pol.items())

def singular(script):
    return subprocess.run(['Singular', '-q'], input=script + '\nquit;\n', capture_output=True, text=True, timeout=600).stdout.split()

def check_Z(Wz, A, B):
    """returns (dim sing locus of cone over {A=B=0}, dim cone, well-formed?)"""
    names = [f'z{j}' for j in range(len(Wz))]
    s = f"ring r = {P}, ({','.join(names)}), dp; poly A = {ptxt(A, names)}; poly B = {ptxt(B, names)};\n"
    s += "ideal I = A, B; ideal S = I + minor(jacob(I), 2); S = std(S); print(dim(S)); ideal I1 = std(I); print(dim(I1));\n"
    primes = sorted({p for w in Wz for p in (2, 3, 5, 7) if w % p == 0})
    for p in primes:
        zero = [names[j] for j, w in enumerate(Wz) if w % p]
        s += f"ideal T{p} = I, {','.join(zero) if zero else '0'}; T{p} = std(T{p}); print(dim(T{p}));\n"
    out = [int(x) for x in singular(s)]
    sdim, zdim = out[0], out[1]
    wf = all(t <= zdim - 2 for t in out[2:])
    return sdim, zdim, wf

def check_Y(W, G):
    names = [f'y{j}' for j in range(len(W))]
    s = f"ring r = {P}, ({','.join(names)}), dp; poly G = {ptxt(G, names)}; ideal S = G, jacob(G); S = std(S); print(dim(S));"
    return int(singular(s)[0])

def analyse(b, cols, gm, rng):
    r = rewrite(b, cols, gm, rng)
    if r is None: return ('norewrite',)
    W, G = r; n = len(W); best = None
    ysing = check_Y(W, G)
    for v in range(n):
        if max(mo[v] for mo in G) != 1: continue
        A = {tuple(x for j, x in enumerate(mo) if j != v): c for mo, c in G.items() if mo[v] == 1}
        B = {tuple(x for j, x in enumerate(mo) if j != v): c for mo, c in G.items() if mo[v] == 0}
        Wz = [w for j, w in enumerate(W) if j != v]
        if all(sum(mo) == 0 for mo in A): return ('toric', W, v, ysing)
        K = (D - W[v]) + D - sum(Wz)
        sdim, zdim, wf = check_Z(Wz, A, B)
        res = ('LV', W, v, K, sdim, zdim, wf, ysing)
        if sdim <= 0 and K < 0 and zdim == n - 3 and wf and ysing <= 0: return res
        best = best or res
    return best or ('nolinear', W, ysing)

def good(r):
    return r[0] == 'toric' or (r[0] == 'LV' and r[4] <= 0 and r[3] < 0 and r[5] == len(r[1]) - 3 and r[6] and r[7] <= 0)

if __name__ == '__main__':
    out = open('lv_d5_results.txt', 'w'); seeds = [1, 2, 3]
    T = Counter(); percomp = []
    for line in open(sys.argv[1]):
        S, _, rest = line.strip().partition(' : ')
        mons = [tuple(int(c) for c in m) for m in S.split()]
        cache = {}; acc = 0; tot = 0
        for w in rest.split():
            a = tuple(int(c) for c in w)
            if all(t[0] in ('ok', 'PFT') for t in judge(mons, a)): continue
            tot += 1
            (g,) = [g for g in groups_of(mons) if len(g) == 8]
            gm = mons; bvec = a; cols = tuple(tuple(m[i] for m in gm) for i in range(8))
            ok = True; info = []
            for b in piece_chars(gm, bvec):
                if b not in cache:
                    rr = None
                    for sd in seeds:
                        rr = analyse(b, cols, gm, random.Random(sd))
                        if good(rr): break
                    cache[b] = rr
                info.append(cache[b])
                if not good(cache[b]): ok = False
            acc += ok; T[(ok, tuple(sorted({str(x[:2]) for x in info})))] += 1
            out.write(f"{S} | {w} | {int(ok)} | {info}\n"); out.flush()
        percomp.append((S, tot, acc)); print(S, 'hard', tot, 'LV', acc, flush=True)
    for k, v in T.most_common(): print(v, k)
