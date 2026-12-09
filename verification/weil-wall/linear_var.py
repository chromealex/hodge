"""Criterion LV (linear variable) for the PFT quotient Y_b = V_B/H_b of a hard piece (m = 5, 6).
1. Basic invariants of H_b (product of mu_{q} on singletons and G(r', r'/q, n) on each U): y = x^q; p_k = sum x_i^{r'k}
   (k < n), e = (prod x_i)^q.  F_B (Fermat + block monomials with random coefficients mod P, + u^6) is rewritten as a
   weighted polynomial G of degree 6 in these coordinates (linear algebra mod P).
2. Look for a coordinate v with deg_v G = 1: G = v*A + B.  Then (PROOFS WW-5) H^m(Y) = Gamma_*(H^{m-2}(Z))(-1) + Tate with
   Z = {A = B = 0} in P(weights without v).  Accept if Z is quasi-smooth (Singular: singular locus of the affine cone is
   the origin) and Fano: deg A + deg B < sum of weights of Z.
Usage: python3 linear_var.py pieces.pkl [limit]  (writes lv_results.txt)."""
import sys, pickle, itertools, random, subprocess, os, tempfile
from math import gcd
from collections import defaultdict
from close_pieces import piece_chars
from pft_sanity import best_partition
from piece_ft import gcd_list
d = 6
QOV = {}; P = 10009
def invariants(b, cols, U=None):
    """list of (weight, poly) with poly = dict{exponent tuple: coeff}"""
    N = len(b); U = U or best_partition(b, cols); inv = []
    for u in U:
        q = gcd(d, gcd_list([b[i] for i in u] + [e for i in u for e in cols[i]]))
        if len(u) == 1:
            q = QOV.get(u[0], q)  # optional smaller quotient (subgroup of H_b), see WW-11
            e = [0] * N; e[u[0]] = q; inv.append((q, {tuple(e): 1})); continue
        vals = [b[i] for i in u]; rp = gcd(d, gcd_list([v - vals[0] for v in vals[1:]])); n = len(u)
        for k in range(1, n):
            pol = {}
            for i in u:
                e = [0] * N; e[i] = rp * k; pol[tuple(e)] = 1
            inv.append((rp * k, pol))
        e = [0] * N
        for i in u: e[i] = q
        inv.append((n * q, {tuple(e): 1}))
    return inv
def pmul(a, b):
    out = defaultdict(int)
    for ea, ca in a.items():
        for eb, cb in b.items():
            out[tuple(x + y for x, y in zip(ea, eb))] = (out[tuple(x + y for x, y in zip(ea, eb))] + ca * cb) % P
    return {k: v for k, v in out.items() if v}
def ppow(a, k, N):
    r = {tuple([0] * N): 1}
    for _ in range(k): r = pmul(r, a)
    return r
def solve_mod(rows, rhs, ncols):
    """solve sum_j rows[i][j] c_j = rhs[i] mod P (least: any solution), rows dense lists"""
    M = [r[:] + [v] for r, v in zip(rows, rhs)]
    piv = []; r = 0
    for c in range(ncols):
        pr = next((i for i in range(r, len(M)) if M[i][c] % P), None)
        if pr is None: continue
        M[r], M[pr] = M[pr], M[r]; iv = pow(M[r][c], P - 2, P)
        M[r] = [x * iv % P for x in M[r]]
        for i in range(len(M)):
            if i != r and M[i][c]:
                f = M[i][c]; M[i] = [(x - f * y) % P for x, y in zip(M[i], M[r])]
        piv.append(c); r += 1
    for i in range(r, len(M)):
        if M[i][-1] % P: return None
    sol = [0] * ncols
    for i, c in enumerate(piv): sol[c] = M[i][-1]
    return sol
def rewrite(b, cols, gm, rng, U=None):
    N = len(b); inv = invariants(b, cols, U); W = [w for w, _ in inv]
    # F
    F = defaultdict(int)
    for i in range(N):
        e = [0] * N; e[i] = 6; F[tuple(e)] += 1
    for m in gm:
        e = tuple(list(m) + [0] * (N - len(m))); F[e] = (F[e] + rng.randrange(1, P)) % P
    F = {k: v for k, v in F.items() if v}
    # monomials in invariants of weighted degree 6
    mons = []
    def rec(i, left, cur):
        if i == len(W):
            if left == 0: mons.append(tuple(cur))
            return
        for k in range(left // W[i] + 1): rec(i + 1, left - k * W[i], cur + [k])
    rec(0, 6, [])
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
    G = {mo: c for mo, c in zip(mons, sol) if c}
    return W, G
def singular_check(W, A, B, varnames):
    """quasi-smooth + returns True/False via Singular: dim of singular locus of affine cone of {A=B=0} must be 0."""
    def ptxt(pol):
        if not pol: return '0'
        return '+'.join(f'{c}' + ''.join(f'*{v}^{e}' for v, e in zip(varnames, mo) if e) for mo, c in pol.items())
    script = f"""ring r = {P}, ({','.join(varnames)}), dp;
poly A = {ptxt(A)}; poly B = {ptxt(B)};
ideal I = A, B;
matrix J = jacob(I);
ideal S = I + minor(J, 2);
S = std(S);
print(dim(S));
ideal I1 = std(I); print(dim(I1));
quit;
"""
    out = subprocess.run(['Singular', '-q'], input=script, capture_output=True, text=True, timeout=600).stdout.split()
    return int(out[0]), int(out[1])
def analyse(b, cols, gm, rng, U=None):
    r = rewrite(b, cols, gm, rng, U)
    if r is None: return ('norewrite',)
    W, G = r; n = len(W); best = None
    for v in range(n):
        if max(mo[v] for mo in G) != 1: continue
        A = {tuple(x if j != v else 0 for j, x in enumerate(mo)): c for mo, c in G.items() if mo[v] == 1}
        Bp = {mo: c for mo, c in G.items() if mo[v] == 0}
        Wz = [w for j, w in enumerate(W) if j != v]
        degA = 6 - W[v]
        if all(sum(mo) == 0 for mo in A):  # A constant: Y = weighted P
            return ('toric', W, v)
        K = degA + 6 - sum(Wz)
        names = [f'z{j}' for j in range(n)]
        A2 = {tuple(x for j, x in enumerate(mo) if j != v): c for mo, c in A.items()}
        B2 = {tuple(x for j, x in enumerate(mo) if j != v): c for mo, c in Bp.items()}
        sdim, zdim = singular_check(Wz, A2, B2, [nm for j, nm in enumerate(names) if j != v])
        res = ('LV', W, v, K, sdim, zdim)
        if sdim <= 0 and K < 0 and zdim == n - 3: return res
        best = best or res
    return best or ('nolinear', W)
if __name__ == '__main__':
    pieces, blocks = pickle.load(open(sys.argv[1], 'rb'))
    lim = int(sys.argv[2]) if len(sys.argv) > 2 else None
    rng = random.Random(1)
    items = sorted(pieces.items(), key=lambda kv: (-kv[1], str(kv[0])))[:lim]
    part, npart = int(os.environ.get('PART', 0)), int(os.environ.get('NPART', 1))
    items = items[part::npart]
    out = open(os.environ.get('OUT', 'lv_results.txt'), 'w')
    acc = 0; tot = 0
    for (gm, bvec), cnt in items:
        n = len(bvec)
        cols = tuple(tuple(mm[i] for mm in gm) if i < len(gm[0]) else tuple(0 for _ in gm) for i in range(n))
        ok = True; info = []
        for b in piece_chars(list(gm), bvec):
            r = analyse(b, cols, gm, rng); info.append(r)
            if not (r[0] == 'LV' and r[4] <= 0 and r[3] < 0 and r[5] == len(r[1]) - 3): ok = False; break
        acc += cnt * ok; tot += cnt
        out.write(f"{cnt} {int(ok)} {' '.join(''.join(map(str, m)) for m in gm)} | {''.join(map(str, bvec))} | {info}\n"); out.flush()
    print('pieces', len(items), 'class-weight accepted', acc, 'of', tot)
