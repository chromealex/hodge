"""For every hit of enum6.py: find imaginary quadratic K inside all factor fields (index-2 subgroups H of G, c not in H,
containing every point stabiliser) and twists making the K-signature (3,3). Reports Weil structures and whether a
factor of odd dimension exists (Lemma R => split after rescaling => Markman)."""
import json, itertools
from enum6 import group_elements, galois_sets, BTYPES, CTYPES
R = json.load(open('enum6_results.json'))
cache = {}
def subgroups_index2(G):
    n = len(G[0]); Gs = [tuple(g) for g in G]; idx = {g: i for i, g in enumerate(Gs)}
    mul = lambda a, b: tuple(a[b[i] - 1] for i in range(n))      # a o b
    out = []
    # index-2 subgroups = kernels of homs G -> {+-1}; brute force over subsets via generators is overkill: test all
    # characters determined on a generating set
    import random
    for chi_bits in range(1, 2 ** min(len(Gs), 12)):
        pass
    # simpler: H index 2 <=> H = {g : f(g) = 0} for a hom f; enumerate homs by values on all elements consistent
    # use: H subgroup of size |G|/2 closed under mul; build via orbits of squares
    sq = {mul(g, g) for g in Gs}
    return out
def homs_to_pm1(G):
    n = len(G[0]); Gs = [tuple(g) for g in G]
    mul = lambda a, b: tuple(a[b[i] - 1] for i in range(n))
    gens = []
    # greedy generating set
    from enum6 import group_elements as ge
    span = {tuple(range(1, n + 1))}
    for g in Gs:
        if g not in span:
            gens.append(g); span = {tuple(x) for x in ge([list(h) for h in gens])}
    homs = []
    for vals in itertools.product([0, 1], repeat=len(gens)):
        f = {tuple(range(1, n + 1)): 0}; frontier = list(f); ok = True
        while frontier and ok:
            new = []
            for x in frontier:
                for g, v in zip(gens, vals):
                    y = mul(g, x); fy = (f[x] + v) % 2
                    if y in f:
                        if f[y] != fy: ok = False; break
                    else: f[y] = fy; new.append(y)
                if not ok: break
            frontier = new
        if ok and any(f.values()): homs.append(f)
    return homs
for r in R:
    factors = [(tuple(t), m) for t, m in r['factors']]
    sizes = [t[1] for t, _ in factors]
    key = tuple(sizes)
    if key not in cache: cache[key] = [group_elements(g) for g in galois_sets(sizes)]
    G = cache[key][r['G']]; n = len(G[0])
    c = tuple(i + 2 if i % 2 == 0 else i for i in range(n))     # (1,2)(3,4)... as images 1-based
    offs = [0]
    for s in sizes: offs.append(offs[-1] + s)
    sigs = [{int(k): v for k, v in sg.items()} for sg in r['sigs']]
    weil = []
    for f in homs_to_pm1(G):
        if f[c] != 1: continue
        # point x -> K-embedding: f(g) for g with g(1st point of block) = x ... must be well defined: f trivial on stabilisers
        lab = {}; ok = True
        for i in range(len(sizes)):
            x0 = offs[i] + 1
            for g in G:
                x = g[x0 - 1]; v = f[tuple(g)]
                if lab.get(x, v) != v: ok = False
                lab[x] = v
        if not ok: continue
        # K-signature per factor (a = sum p over points labelled 0), times multiplicity
        fs = []
        for i, (t, mult) in enumerate(factors):
            a = sum(p for x, p in sigs[i].items() if lab[x + 1] == 0) * mult
            b = sum(p for x, p in sigs[i].items() if lab[x + 1] == 1) * mult
            dim = (BTYPES.get(t) or CTYPES.get(t)) * mult
            fs.append((a, b, dim))
        for tw in itertools.product([0, 1], repeat=len(fs)):
            A = sum(b if w else a for (a, b, _), w in zip(fs, tw)); B = sum(a if w else b for (a, b, _), w in zip(fs, tw))
            if (A, B) == (3, 3):
                weil.append((fs, tw, any(d % 2 for _, _, d in fs)))
    r['weil'] = weil
    print(factors, r['new'], 'Weil structures:', len(weil), 'odd factor:', [w[2] for w in weil][:4])
json.dump(R, open('enum6_classified.json', 'w'), indent=0)
