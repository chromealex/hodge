"""Independent recount of weil-wall WW-1/PFT on a residual dump (lines 'S : classes').
Own code (no imports from weil-wall): blocks, piece character sets, Hodge-type purity, own FT/Hurwitz bound,
and own acceptance rule (points, curves, (1,1)-surfaces, PFT 3-folds, PFT (2,2) 4-folds)."""
import sys, itertools
from math import gcd, comb
from collections import Counter
d = 6
def blocks(mons, n=8):
    adj = {i: set() for i in range(n)}
    for m in mons:
        s = [i for i in range(n) if m[i]]
        for i in s: adj[i] |= set(s)
    seen, out = set(), []
    for i in range(n):
        if i in seen: continue
        st, comp = [i], []
        while st:
            v = st.pop()
            if v in seen: continue
            seen.add(v); comp.append(v); st += list(adj[v])
        out.append(sorted(comp))
    return out
def lattice(vecs, n):
    S = {(0,)*n}; fr = list(S)
    while fr:
        nf = []
        for s in fr:
            for v in vecs:
                t = tuple((x+y) % d for x, y in zip(s, v))
                if t not in S: S.add(t); nf.append(t)
        fr = nf
    return S
def kappa(b, cols):
    """max over admissible groupings of reflection weight; own implementation via recursive choice of U-sets"""
    N = len(b); best_red = 0
    byc = {}
    for j in range(N): byc.setdefault(cols[j], []).append(j)
    tot = 0
    for cl in byc.values():
        bestc = -1
        # enumerate all set partitions via assigning labels
        def rec(i, parts):
            nonlocal bestc
            if i == len(cl):
                r = 0
                for U in parts:
                    q = d
                    for j in U:
                        q = gcd(q, b[j])
                        for e in cols[j]: q = gcd(q, e)
                    if len(U) == 1: r += q - 1; continue
                    vals = [b[j] for j in U]
                    if len(set(vals)) < len(U): return
                    rp = d
                    for v in vals: rp = gcd(rp, v - vals[0])
                    r += rp*comb(len(U), 2) + (q-1)*len(U)
                bestc = max(bestc, r); return
            j = cl[i]
            for P in parts:
                P.append(j); rec(i+1, parts); P.pop()
            parts.append([j]); rec(i+1, parts); parts.pop()
        rec(0, [])
        tot += bestc
    return d - N - tot
cacheP = {}
def verdict(mons, a):
    tags = []
    for g in blocks(mons):
        gm = [tuple(m[i] for i in g) for m in mons if any(m[i] for i in g)]
        if not gm: continue
        k = (-sum(a[i] for i in g)) % d
        if k: bv = tuple(a[i] for i in g) + (k,); gmp = [m + (0,) for m in gm]
        else: bv = tuple(a[i] for i in g); gmp = gm
        N = len(bv); m = N - 2
        key = (tuple(gmp), bv)
        if key not in cacheP:
            L = lattice(gmp, N)
            chars = [b for b in (tuple((x+y) % d for x, y in zip(bv, l)) for l in L) if 0 not in b]
            types = {sum(b)//d - 1 for b in chars}
            cols = tuple(tuple(mm[j] for mm in gmp) for j in range(N))
            if len(types) > 1: t = ('VAR', m)
            else:
                p = types.pop()
                if m <= 1 or (m == 2 and p == 1): t = ('ok', m)
                elif m == 3 or (m == 4 and 2*p == 4):
                    K = max(kappa(b, cols) for b in chars)
                    t = ('PFT', m) if K < 0 else ('noFano', m)
                else: t = ('hard', m)
            cacheP[key] = t
        tags.append(cacheP[key])
    return tags
T = Counter(); acc = tot = comps = full = 0
for fn in sys.argv[1:]:
    for line in open(fn):
        S, _, rest = line.strip().partition(' : ')
        if not rest.strip(): continue
        mons = [tuple(int(c) for c in w) for w in S.split()]
        cl = rest.split(); comps += 1; ca = 0
        for w in cl:
            a = tuple(int(c) for c in w); tags = verdict(mons, a)
            good = all(t[0] in ('ok', 'PFT') for t in tags)
            acc += good; ca += good; tot += 1
            T[(good, tuple(sorted(t for t in tags if t[0] != 'ok')))] += 1
        full += ca == len(cl)
print('components', comps, 'fully closed', full, '| classes', tot, 'accepted', acc)
for k, v in T.most_common(): print(v, k)
