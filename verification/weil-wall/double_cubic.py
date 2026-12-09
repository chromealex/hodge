"""Criterion DC (PROOFS WW-6).  Y = {G = 0} in P(1, 2^k, 3) (one weight-1 coordinate x, one weight-3 coordinate y).
Completing the square in y: Y = {c y^2 + C(x^2, z) = 0}; on U = {x != 0} (x = 1, a copy of A^{k+1}) Y equals
{c y^2 + C(1, z) = 0}, which is also the chart {s != 0} of the cubic Ybar = {C(s, z) + c s w^2 = 0} in P^{k+1}.
Y \\ U = {x = 0} is homeomorphic to P^{k-1} (Tate).  If Ybar is smooth: m = 5 -> H^5(Y) in N^2; m = 6 -> Hodge
classes algebraic (smooth cubics of dim 5, 6 have CH_0 = CH_1 = Q, ELV / Otwinowska; Laterveer, Vial).
Retests characters of failing pieces (fails.txt lines); prints accepted pieces."""
import sys, random
from close_pieces import piece_chars
from linear_var import analyse, rewrite, P
from knorrer import y_quasismooth, sing_dim, ptxt, pmul, padd
def dc_check(W, G):
    n = len(W)
    xs = [j for j in range(n) if W[j] == 1]; ys = [j for j in range(n) if W[j] == 3]; zs = [j for j in range(n) if W[j] == 2]
    if len(xs) != 1 or len(ys) != 1 or len(zs) + 2 != n: return ('notDC',)
    x, y = xs[0], ys[0]
    c2 = 0; L = {}; B = {}
    for mo, c in G.items():
        e = mo[y]
        rest = tuple(mo[j] for j in range(n) if j != y)
        if e == 2: c2 = (c2 + c) % P
        elif e == 1: L[rest] = (L.get(rest, 0) + c) % P
        else: B[rest] = (B.get(rest, 0) + c) % P
    if not c2: return ('DCdeg',)
    # G = c2 y^2 + y L + B  ->  c2 (y + L/(2c2))^2 + B - L^2/(4 c2)
    inv4 = pow(4 * c2 % P, P - 2, P)
    Rp = padd(B, {k: v * inv4 % P for k, v in pmul(L, L).items()}, -1)
    others = [j for j in range(n) if j != y]; xi = others.index(x)
    C = {}
    for mo, c in Rp.items():
        if mo[xi] % 2: return ('oddx',)
        e = list(mo); e[xi] //= 2; C[tuple(e)] = c   # x^2 -> s (degree in (s, z) is 3)
    # Ybar: C(s, z) + c2 * s * w^2   (variables: others (s at position xi) + w)
    names = [f'v{j}' for j in range(len(others))] + ['w']
    Yb = {tuple(list(k) + [0]): v for k, v in C.items()}
    e = [0] * (len(others) + 1); e[xi] = 1; e[-1] = 2; Yb[tuple(e)] = (Yb.get(tuple(e), 0) + c2) % P
    sd = sing_dim([ptxt(Yb, names)], names)
    return ('DC', sd)
if __name__ == '__main__':
    SEEDS = [3, 5, 7]
    for fn in sys.argv[1:]:
        for line in open(fn):
            cnt, ok, rest = line.split(' ', 2)
            if ok == '1': continue
            left, bv, _ = rest.split(' | ', 2)
            gm = [tuple(int(c) for c in m) for m in left.split()]; bvec = tuple(int(c) for c in bv)
            n = len(bvec); cols = tuple(tuple(mm[i] for mm in gm) if i < len(gm[0]) else tuple(0 for _ in gm) for i in range(n))
            good = True; info = []
            for b in piece_chars(gm, bvec):
                done = False
                for sd in SEEDS:
                    rng = random.Random(sd * 1000003 + sum(b) * 31 + b[0])
                    W, G = rewrite(b, cols, gm, rng)
                    r = dc_check(W, G)
                    if r[0] != 'DC': break
                    if r[1] <= 0 and y_quasismooth(W, G): info.append(('DC', W, sd)); done = True; break
                if not done:
                    # keep earlier criteria as fallback (LV/KN/CU passes recorded elsewhere)
                    good = False; info.append(('noDC', W, r)); break
            if good: print(cnt, int(good), left, '|', bv, '|', info, flush=True)
