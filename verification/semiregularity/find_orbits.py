"""For each T1/T2 Aoki-Shioda cone Z (d=10) whose class meets open characters of the pencil
Fermat + t*x^m, find cyclic subgroups K=<g> of G = mu_10^6/diag such that the K-orbit
W = sum_{h in K} hZ has class in (persistent block) + Q h^2: chi_a(g) != 1 for every Hodge a in supp[Z]
that is not persistent, chi_a(g) = 1 for at least one open a.  Usage: python3 find_orbits.py"""
import json, pickle, itertools, sys
from math import gcd
d = 10
A = json.load(open('as_support_641.txt'))
res = pickle.load(open(sys.argv[1] if len(sys.argv) > 1 else '/tmp/open10.pkl', 'rb'))
def chi(a, g): return sum(x * y for x, y in zip(a, g)) % d   # exponent of zeta_d
def order(g):
    for k in range(1, d + 1):
        if all((k * x) % d == 0 for x in g): return k
out = {}
for m, (P, op) in res.items():
    P = set(P); op = set(op)
    for key, sup in A.items():
        sup = [tuple(a) for a in sup]
        tgt = [a for a in sup if a in op]
        if not tgt: continue
        bad = [a for a in sup if a not in P]
        best = []
        for g in itertools.product(range(d), repeat=5):
            g = (0,) + g   # diag quotient
            if not any(g): continue
            if any(chi(a, g) == 0 for a in bad): continue
            hit = [a for a in tgt if chi(a, g) == 0]
            if hit: best.append((order(g), g, len(hit)))
        best.sort()
        out[f"{m} {key}"] = best[:5]
        print(m, key, 'targets', len(tgt), 'bad', len(bad), 'best', best[:3], flush=True)
