"""Shioda-Katsura piece types of residual sextic-sixfold classes.
For component S (monomials in x0..x7) and class a in (Z/6)^8:
 groups g = connected components of 'share a monomial'; k_g = -sum_{i in g} a_i mod 6 (w-character);
 P_g(a) = {b in {1..5}^{g+w} : b = (a|g, k_g) mod L_g}, L_g = Z/6-span of monomial exponents of S on g;
 Hodge type of b: q = sum(b)/6 - 1 on Y_g = {f_g + w^6 = 0} in P^{|g|} (dim |g|-1).
Class lives in tensor_g P_g (groups with k_g = 0 contribute H(f_g=0), marked 'split').
Usage: python3 classify_pieces.py dumpfile"""
import sys, itertools
from collections import Counter, defaultdict
d = 6
def span_mod(vecs, n):
    # all elements of Z/6-span (small: brute closure)
    S = {tuple([0]*n)}
    frontier = list(S)
    while frontier:
        new = []
        for s in frontier:
            for v in vecs:
                t = tuple((x + y) % d for x, y in zip(s, v))
                if t not in S: S.add(t); new.append(t)
        frontier = new
    return S
def groups_of(mons):
    par = list(range(8))
    def f(x):
        while par[x] != x: x = par[x]
        return x
    for m in mons:
        vs = [i for i in range(8) if m[i]]
        for v in vs[1:]: par[f(v)] = f(vs[0])
    G = defaultdict(list)
    for i in range(8): G[f(i)].append(i)
    return sorted(G.values())
cache = {}
def piece(g, gm, bvec):
    """g: vars; gm: monomials on g (tuples len |g|); bvec: (a|g, k). returns hodge vector."""
    n = len(g) + 1
    key = (tuple(gm), bvec)
    if key in cache: return cache[key]
    L = span_mod([tuple(list(m) + [0]) for m in gm], n)
    h = Counter()
    for l in L:
        b = tuple((x + y) % d for x, y in zip(bvec, l))
        if 0 in b: continue
        h[sum(b) // d - 1] += 1
    dimY = len(g) - 1
    hv = tuple(h[q] for q in range(dimY + 1))
    cache[key] = hv
    return hv
def classify(line):
    S, _, rest = line.partition(' : ')
    mons = [tuple(int(c) for c in m) for m in S.split()]
    gs = groups_of(mons)
    out = []
    for w in rest.split():
        a = tuple(int(c) for c in w)
        desc = []
        for g in gs:
            k = (-sum(a[i] for i in g)) % d
            gm = [tuple(m[i] for i in g) for m in mons if any(m[i] for i in g)]
            if k == 0:
                desc.append(('split', len(g), len(gm)))
                continue
            if not gm:  # pure Fermat variable(s)
                desc.append(('F', len(g), k))
                continue
            hv = piece(g, gm, tuple([a[i] for i in g] + [k]))
            desc.append(('V' if sum(1 for x in hv if x) > 1 else 'R', len(g), k, hv, tuple(gm)))
        out.append((a, desc))
    return S, gs, out
if __name__ == '__main__':
    T = Counter(); ex = {}
    for line in open(sys.argv[1]):
        if ' : ' not in line or not line.split(' : ')[1].strip(): continue
        S, gs, out = classify(line.strip())
        for a, desc in out:
            sig = tuple(sorted((x[0], x[1]) + ((x[3],) if x[0] in 'VR' else ()) for x in desc))
            T[sig] += 1; ex.setdefault(sig, (S, a))
    for sig, c in T.most_common(): print(c, sig, ex[sig])
