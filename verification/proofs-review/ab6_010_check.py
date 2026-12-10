"""Own checks for AB6-010: (a) genus and eigenspace dims of y^18 = x(x-1)^4(x-t)^4 (inf exponent 9);
(b) Weil-type signature on new part; (c) Shioda-Katsura split of (alpha_1,alpha_2,alpha_3) into three Hodge pairs;
(d) Hilbert symbol test for -4608 over Q(sqrt-3)."""
from math import gcd
import cypari2; pari = cypari2.Pari()
n, a = 18, (1, 4, 4, 9)
g = 1 + (-2*n + sum(n - gcd(x, n) for x in a)) // 2
print('genus', g)
units = [j for j in range(1, n) if gcd(j, n) == 1]
dims = {j: sum(1 for x in a if (j*x) % n) - 2 for j in range(1, n)}
print('sum dims', sum(dims.values()), '= 2g:', sum(dims.values()) == 2*g, ' new part dims', {j: dims[j] for j in units})
# h^{1,0}_j for y^n = prod (x-b)^a : dim H^{1,0} of character j  = sum_i <-j a_i/n> - 1  (Chevalley-Weil / Bouw)
h10 = {j: sum(((-j*x) % n) for x in a)//n - 1 for j in units}
print('h10', h10)
# K = Q(sqrt-3) inside Q(zeta18): embeddings j with zeta18^(3j) = zeta6 (one embedding of K) -> j = 1 mod 6
cls = [j for j in units if (3*j) % 18 == 3]
print('j over one emb of K', cls, 'signature (sum h10, sum h01):', (sum(h10[j] for j in cls), sum(dims[j]-h10[j] for j in cls)))
def hodge(v, tgt): return all(sum((u*x) % n for x in v) == tgt*n for u in units)
al = [tuple((j*x) % n for x in a) for j in cls]
chars = []
for (a0, a1, a2, a3) in al:
    s = (a0+a1) % n
    chars += [(a0, a1, (-s) % n), (a2, a3, s)]
print('curve chars', chars)
pairs = [(c1, c2) for i, c1 in enumerate(chars) for c2 in chars[i+1:] if hodge(c1+c2, 3)]
print('Hodge pairs', pairs)
print('Hilbert symbols (4608,-3)_p for p=2,3:', pari.hilbert(4608, -3, 2), pari.hilbert(4608, -3, 3), ' norm from K?', pari('bnfisnorm(bnfinit(y^2+3),4608)'))
# (e) Hodge classes of A_t at generic t: invariants of Hg_C = SL2^3 x T2 in wedge^m H^1.
# basis vectors: factor k in {0,1,2} (j=1,7,13), sl2 weight +-1, torus sign s=+-1 (V_j vs V_-j); torus weight s*e_k mod (e0+e1+e2).
import itertools
from collections import Counter
basis = [(k, w, s) for k in range(3) for w in (1, -1) for s in (1, -1)]
def tw(vecs):  # torus weight vector mod (1,1,1): normalise by subtracting last coordinate
    t = [0, 0, 0]
    for k, w, s in vecs: t[k] += s
    return (t[0]-t[2], t[1]-t[2])
res = []
for m in range(0, 13):
    cnt = Counter()
    for S in itertools.combinations(basis, m):
        wt = [0, 0, 0]
        for k, w, s in S: wt[k] += w
        cnt[(tuple(wt), tw(S))] += 1
    inv = 0
    for eps in itertools.product((0, 1), repeat=3):
        inv += (-1)**sum(eps) * cnt[(tuple(2*e for e in eps), (0, 0))]
    res.append(inv)
print('Hodge classes in H^m (m=0..12):', res)
