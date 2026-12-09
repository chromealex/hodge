"""Criterion FC (PROOFS WW-7): Y = {G = 0} in P(1, 1, 2^k, 3^e), e in {0, 1}: two weight-1 coordinates x0, x1.
After completing the square in y (if e = 1): G = c y^2 + R(x, z), and every monomial x^a z^b of R has |a| even.
T = {sum_mono coeff * x^a s^{|a|/2} z^b + c s w^2 = 0} in the P^{k+e}-bundle P(O(-2) + O^k (+ O(1))) over P^1 is a
family of cubic hypersurfaces in P^{k+e}; T ∩ {s != 0} = Y \\ B, B = Y ∩ {x0 = x1 = 0}.
Checks: Y quasi-smooth, T smooth (both charts of P^1), and for e = 0 the cubic B = {R(0,0,z) = 0} in P^{k-1} smooth.
Usage: fib_cubic.py remaining_pieces...   prints accepted pieces (same format as LV/KN outputs)."""
import sys, random, subprocess
import linear_var as LV
from close_pieces import piece_chars
from linear_var import rewrite
from knorrer import y_quasismooth, sing_dim, ptxt, pmul, padd
def chart_smooth(F, names):
    """F polynomial in (t, fibre coords); smooth hypersurface in A^1 x P^r  <=>  singular locus of the cone has dim <= 1."""
    P = LV.P
    sc = f"ring r = {P}, ({','.join(names)}), dp;\npoly F = {ptxt(F, names)};\nideal S = std(F + jacob(F));\nprint(dim(S));\nquit;\n"
    return int(subprocess.run(['Singular', '-q'], input=sc, capture_output=True, text=True, timeout=900).stdout.split()[0]) <= 1
def fc_check(W, G):
    P = LV.P; n = len(W)
    xs = [j for j in range(n) if W[j] == 1]; ys = [j for j in range(n) if W[j] == 3]; zs = [j for j in range(n) if W[j] == 2]
    if len(xs) != 2 or len(ys) > 1 or len(xs) + len(ys) + len(zs) != n: return ('notFC',)
    e = len(ys)
    if e:
        y = ys[0]; c2 = 0; L = {}; B = {}
        for mo, c in G.items():
            k = mo[y]; rest = tuple(mo[j] for j in range(n) if j != y)
            if k == 2: c2 = (c2 + c) % P
            elif k == 1: L[rest] = (L.get(rest, 0) + c) % P
            else: B[rest] = (B.get(rest, 0) + c) % P
        if not c2: return ('FCdeg',)
        inv4 = pow(4 * c2 % P, P - 2, P)
        R = padd(B, {k: v * inv4 % P for k, v in pmul(L, L).items()}, -1)
        others = [j for j in range(n) if j != y]
    else:
        R = dict(G); others = list(range(n)); c2 = 0
    xi = [others.index(j) for j in xs]; zi = [others.index(j) for j in zs]
    # fibre polynomial in chart x_{xi[a]} = 1, t = other x
    out = []
    for a in (0, 1):
        tpos, onepos = xi[1 - a], xi[a]
        F = {}
        for mo, c in R.items():
            ax = mo[xi[0]] + mo[xi[1]]
            if ax % 2: return ('oddx',)
            key = (mo[tpos], ax // 2) + tuple(mo[j] for j in zi) + ((0,) if e else ())
            F[key] = (F.get(key, 0) + c) % P
        if e:
            key = (0, 1) + (0,) * len(zi) + (2,); F[key] = (F.get(key, 0) + c2) % P
        F = {k: v for k, v in F.items() if v}
        names = ['t', 's'] + [f'z{j}' for j in range(len(zi))] + (['w'] if e else [])
        out.append(chart_smooth(F, names))
    if not all(out): return ('Tsing',)
    if not e:
        Bz = {}
        for mo, c in R.items():
            if mo[xi[0]] + mo[xi[1]] == 0:
                key = tuple(mo[j] for j in zi); Bz[key] = (Bz.get(key, 0) + c) % P
        names = [f'z{j}' for j in range(len(zi))]
        if sing_dim([ptxt({k: v for k, v in Bz.items() if v}, names)], names) > 0: return ('Bsing',)
    return ('FC', e)
if __name__ == '__main__':
    SEEDS = [3, 5, 7]
    for fn in sys.argv[1:]:
        for line in open(fn):
            cnt, ok, rest = line.split(' ', 2)
            left, bv, _ = rest.split(' | ', 2)
            gm = [tuple(int(c) for c in m) for m in left.split()]; bvec = tuple(int(c) for c in bv)
            n = len(bvec); cols = tuple(tuple(mm[i] for mm in gm) if i < len(gm[0]) else tuple(0 for _ in gm) for i in range(n))
            good = True; info = []
            for b in piece_chars(gm, bvec):
                done = False
                for sd in SEEDS:
                    rng = random.Random(sd * 1000003 + sum(b) * 31 + b[0])
                    W, G = rewrite(b, cols, gm, rng)
                    r = fc_check(W, G)
                    if r[0] in ('notFC', 'oddx', 'FCdeg'): break
                    if r[0] == 'FC' and y_quasismooth(W, G): info.append(('FC', W, sd)); done = True; break
                if not done: good = False; info.append(('noFC', W, r)); break
            print(cnt, int(good), left, '|', bv, '|', info, flush=True)
