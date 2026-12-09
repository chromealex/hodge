"""Criterion FH (PROOFS WW-8, draft): Y = Y_b in P(1^a, 2^k, 3^e) (a = 2: m = 5 cubic-fourfold fibration over P^1;
a = 3: m = 6 over P^2).  Gamma = diagonal symmetries of F_B that act diagonally on the invariant coordinates of Y and
by one and the same character on the weight-1 coordinates (so Gamma acts trivially on the base P^{a-1}).
Fibre: cubic fourfold in P^5 with coordinates s = x0^2, z_i, w = y/x0.  Its H^{3,1} is spanned by Res(Omega/F^2),
Gamma-character chi31 = 2c(x0) + sum c(z_i) + [c(y) - c(x0)].  If no character +-b of the piece equals +-chi31 on
Gamma, the piece lies in the fibrewise-Hodge part of R^4 (+ local terms).  Characters are vectors in (Z/6)^N, Gamma^perp
is spanned by the F_B monomials, the block conditions and c(x_i) - c(x0); membership is tested mod 2 and mod 3."""
import sys, random
from math import gcd
from close_pieces import piece_chars
from pft_sanity import best_partition
from piece_ft import gcd_list
from linear_var import invariants
d = 6
QOV = {}
def coord_chars(b, cols, N):
    """char vector (in Z^N) of each invariant coordinate, in the order of invariants()"""
    U = best_partition(b, cols); out = []; cons = []
    for u in U:
        q = gcd(d, gcd_list([b[i] for i in u] + [e for i in u for e in cols[i]]))
        if len(u) == 1:
            q = QOV.get(u[0], q)  # optional smaller quotient (subgroup of H_b), see WW-11
            e = [0] * N; e[u[0]] = q; out.append(e); continue
        vals = [b[i] for i in u]; rp = gcd(d, gcd_list([v - vals[0] for v in vals[1:]])); n = len(u)
        for i in u[1:]:
            e = [0] * N; e[i] = rp; e[u[0]] = -rp; cons.append(e)
        for k in range(1, n):
            e = [0] * N; e[u[0]] = rp * k; out.append(e)
        e = [0] * N
        for i in u: e[i] = q
        out.append(e)
    return out, cons
def in_span(v, gens, p):
    rows = [[x % p for x in g] for g in gens]; v = [x % p for x in v]
    # gaussian elimination over F_p
    M = []; 
    for r in rows:
        r = r[:]
        for (piv, br) in M:
            if r[piv]: f = r[piv]; r = [(x - f * y) % p for x, y in zip(r, br)]
        nz = next((i for i, x in enumerate(r) if x), None)
        if nz is None: continue
        iv = pow(r[nz], p - 2, p); r = [x * iv % p for x in r]
        M2 = []
        for (piv, br) in M:
            if br[nz]: f = br[nz]; br = [(x - f * y) % p for x, y in zip(br, r)]
            M2.append((piv, br))
        M = M2 + [(nz, r)]
    for (piv, br) in M:
        if v[piv]: f = v[piv]; v = [(x - f * y) % p for x, y in zip(v, br)]
    return not any(v)
def trivial_on(v, gens):
    return in_span(v, gens, 2) and in_span(v, gens, 3)
def fh_check(b, cols, gm, N):
    from linear_var import invariants
    inv = invariants(b, cols); W = [w for w, _ in inv]
    ch, cons = coord_chars(b, cols, N)
    xs = [j for j in range(len(W)) if W[j] == 1]; zs = [j for j in range(len(W)) if W[j] == 2]; ys = [j for j in range(len(W)) if W[j] == 3]
    a = len(xs)
    if a not in (2, 3) or len(ys) > 1 or a + len(zs) + len(ys) != len(W) or len(zs) + len(ys) != 5: return ('notFH', W)
    gens = [list(m) + [0] * (N - len(m)) for m in gm] + cons + [[1] * N]
    x0 = ch[xs[0]]
    for j in xs[1:]: gens.append([p - q for p, q in zip(ch[j], x0)])
    chi = [2 * x for x in x0]
    for j in zs: chi = [p + q for p, q in zip(chi, ch[j])]
    for j in ys: chi = [p + q - r for p, q, r in zip(chi, ch[j], x0)]
    bad = []
    for bb in (list(b), [-x for x in b]):
        for sg in (1, -1):
            if trivial_on([p - sg * q for p, q in zip(bb, chi)], gens): bad.append(sg)
    triv = trivial_on(list(b), gens)
    return ('FH' if not bad else 'FH31', W, a, triv)
if __name__ == '__main__':
    from collections import Counter
    C = Counter()
    for line in open(sys.argv[1]):
        cnt, ok, rest = line.split(' ', 2); left, bv, _ = rest.split(' | ', 2)
        gm = [tuple(int(c) for c in m) for m in left.split()]; bvec = tuple(int(c) for c in bv)
        N = len(bvec); cols = tuple(tuple(mm[i] for mm in gm) if i < len(gm[0]) else tuple(0 for _ in gm) for i in range(N))
        res = [fh_check(b, cols, gm, N) for b in piece_chars(gm, bvec)]
        good = all(r[0] == 'FH' for r in res)
        key = (N - 2, tuple(sorted(res[0][1])), res[0][0] if good else ('mixed' if any(r[0]=='FH' for r in res) else res[0][0]), any(r[-1] for r in res if len(r) > 3))
        C[key] += int(cnt)
        print(cnt, int(good), left, '|', bv, '|', res, flush=True)
    for k, v in sorted(C.items()): print('#', v, k, file=sys.stderr)
