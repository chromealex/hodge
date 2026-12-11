"""Lower bound for dim of the locus N of degree-d fourfolds containing a CI (1,1,2) (quadric surface) through Fermat:
dim N >= rank of V = (A_1,A_2,A_3,B_1,B_2,B_3)_d + J_d (image of the differential of (A,B) -> sum A_i B_i), mod p.
A = (x0 - e x1, x2 - e x3, (x4 - e x5)(x4 - e' x5)), e^d = e'^d = -1, F0 = sum A_i B_i.  usage: quadric_locus.py d p [n]"""
import sys
from itertools import combinations_with_replacement
d, p = int(sys.argv[1]), int(sys.argv[2]); n = int(sys.argv[3]) if len(sys.argv) > 3 else 4; N = n + 2
assert (p - 1) % (2*d) == 0
g = next(x for x in range(2, p) if all(pow(x, (p-1)//q, p) != 1 for q in {2, 3, 5, 7, 11, 13} if (p-1) % q == 0))
z = pow(g, (p-1)//(2*d), p)                      # primitive 2d-th root: z^d = -1
roots = [pow(z, 2*k+1, p) for k in range(d)]       # all eta with eta^d = -1
def mono(deg):
    out = []
    for c in combinations_with_replacement(range(N), deg):
        e = [0]*N
        for i in c: e[i] += 1
        out.append(tuple(e))
    return out
def mul(f, h):
    r = {}
    for a, x in f.items():
        for b, y in h.items():
            k = tuple(i+j for i, j in zip(a, b)); r[k] = (r.get(k, 0) + x*y) % p
    return {k: v for k, v in r.items() if v}
def var(i): e = [0]*N; e[i] = 1; return tuple(e)
def lin(i, j, eta): return {var(i): 1, var(j): (-eta) % p}
def prodlin(i, j, etas):
    f = {(0,)*N: 1}
    for e in etas: f = mul(f, lin(i, j, e))
    return f
e0 = roots[0]
k = N//2 - 1
A = [lin(2*i, 2*i+1, e0) for i in range(k)] + [prodlin(N-2, N-1, roots[:2])]
B = [prodlin(2*i, 2*i+1, [r for r in roots if r != e0]) for i in range(k)] + [prodlin(N-2, N-1, roots[2:])]
F0 = {}
for a, b in zip(A, B):
    for k, v in mul(a, b).items(): F0[k] = (F0.get(k, 0) + v) % p
assert {k: v for k, v in F0.items() if v} == {tuple(d if i == j else 0 for i in range(N)): 1 for j in range(N)}
rows = []
for gen in A + B:
    k = sum(next(iter(gen)))
    for m in mono(d - k): rows.append(mul({m: 1}, gen))
for i in range(N):
    for j in range(N):
        e = [0]*N; e[i] += d-1; e[j] += 1; rows.append({tuple(e): 1})
cols = {m: c for c, m in enumerate(mono(d))}
Mx = [[0]*len(cols) for _ in rows]
for r, f in enumerate(rows):
    for k, v in f.items(): Mx[r][cols[k]] = v
# rank mod p
rk = 0; A_ = Mx; ncol = len(cols)
for c in range(ncol):
    piv = next((i for i in range(rk, len(A_)) if A_[i][c]), None)
    if piv is None: continue
    A_[rk], A_[piv] = A_[piv], A_[rk]; iv = pow(A_[rk][c], p-2, p)
    A_[rk] = [x*iv % p for x in A_[rk]]
    for i in range(len(A_)):
        if i != rk and A_[i][c]:
            f = A_[i][c]; A_[i] = [(x - f*y) % p for x, y in zip(A_[i], A_[rk])]
    rk += 1
print(f'd={d}: dim S_d = {ncol}, dim V = {rk}, codim V = {ncol - rk}')
