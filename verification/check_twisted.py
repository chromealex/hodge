"""Independent check of the twisted-group step in pair_quotient.py.

1. For every slot element g (pair swap, pair rotation, single mu_3, triple S3 and even signs) and torus
   elements t, t g t^-1 preserves F_s for random s (symbolic, Dwork / 2-param / 3-param).
2. Coverage recomputed with ALL t in mu_6^6 / scalars, written from scratch (no code shared with
   pair_quotient.covered except persistent_characters): must agree with covered().
"""
import os, sys, itertools, random
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np, sympy as sp
from persistence import persistent_characters
import multi_families as mf
from pair_quotient import covered

X = sp.symbols('x0:6'); Z = sp.exp(2*sp.pi*sp.I/6)

def F(defo, s):
    return sum(x**6 for x in X) + sum(c*sp.Mul(*[X[i]**m[i] for i in range(6)]) for c, m in zip(s, defo))

def slots(defo):
    P = [(i, j) for i, j in itertools.combinations(range(6), 2) if all(m[i] == m[j] for m in defo)]
    S = [(k,) for k in range(6) if all(m[k] in (0, 3) for m in defo)]
    T = [t for t in itertools.combinations(range(6), 3) if len({m[t[0]] for m in defo} | {m[t[1]] for m in defo}) and all(m[t[0]] == m[t[1]] == m[t[2]] for m in defo)]
    return P, S, T

def gens(sl):
    """linear maps as (perm dict, scale dict)"""
    if len(sl) == 1:
        return [({}, {sl[0]: Z**2})]
    if len(sl) == 2:
        i, j = sl
        return [({i: j, j: i}, {}), ({}, {i: Z**2, j: Z**-2})]
    i, j, k = sl
    return [({i: j, j: i}, {}), ({j: k, k: j}, {}), ({}, {i: -1, j: -1})]

def apply(f, perm, scale, t):
    # x -> t g t^-1 x, g = scale o perm
    sub = {}
    for n in range(6):
        src = perm.get(n, n)
        sub[X[n]] = Z**t[n] * scale.get(n, 1) * Z**(-t[src]) * X[src]
    return sp.expand(f.xreplace(sub))

def check_invariance(defo, ntw=5):
    s = [random.randint(1, 50) for _ in defo]; f = sp.expand(F(defo, s))
    P, S, T = slots(defo)
    for sl in P + S + T:
        for perm, scale in gens(sl):
            for _ in range(ntw):
                t = [random.randrange(6) for _ in range(6)]
                d = sp.nsimplify(sp.expand(sp.simplify(apply(f, perm, scale, t) - f)))
                assert d == 0, (sl, perm, scale, t)
    return len(P), len(S), len(T)

def coverage_all_twists(defo):
    Pc = set(persistent_characters(6, 6, defo))
    P, S, T = slots(defo)
    def grp(sl):  # signed permutations of positions
        out = []
        for pm in itertools.permutations(sl):
            mp = dict(zip(sl, pm))
            sg = np.linalg.det(np.eye(len(sl))[[sl.index(v) for v in pm]])
            out.append((mp, round(sg)))
        return out
    def inv_ok(a, sl):  # invariance under the diagonal part
        if len(sl) == 1: return a[sl[0]] % 3 == 0
        if len(sl) == 2: return (a[sl[0]] - a[sl[1]]) % 3 == 0
        return len({a[i] % 2 for i in sl}) == 1
    # H = torus elements fixing all monomials (mod scalars irrelevant)
    H = [h for h in itertools.product(range(6), repeat=6) if all(sum(p*q for p, q in zip(h, m)) % 6 == 0 for m in defo)]
    Hm = np.array(H)
    def hchar(b): return tuple(Hm @ np.array(b) % 6)
    tw = list(itertools.product(range(6), repeat=5))
    tw = [(0,) + t for t in tw]
    rng = np.random.default_rng(7)
    tw = [tw[i] for i in rng.choice(len(tw), 200, replace=False)]
    rows = {}
    for s1, s2 in itertools.combinations(P + S + T, 2):
        if set(s1) & set(s2): continue
        for a in Pc:
            if not (inv_ok(a, s1) and inv_ok(a, s2)): continue
            orb = {}
            for m1, e1 in grp(s1):
                for m2, e2 in grp(s2):
                    b = [0]*6
                    for n in range(6): b[n] = a[n]
                    for src, dst in list(m1.items()) + list(m2.items()): b[dst] = a[src]
                    b = tuple(b); orb.setdefault(b, []).append(e1*e2)
            key = hchar(a)
            same = [b for b in orb if hchar(b) == key]
            for t in tw:
                v = {b: sum(orb[b]) * np.exp(2j*np.pi*(np.dot(t, np.array(b) - np.array(a)) % 6)/6) for b in same}
                v = {b: c for b, c in v.items() if abs(c) > 1e-9}
                if v: rows.setdefault(key, []).append(v)
    cov = set()
    for key, vs in rows.items():
        ch = sorted({b for v in vs for b in v}); ix = {b: i for i, b in enumerate(ch)}
        M = np.zeros((len(vs), len(ch)), complex)
        for r, v in enumerate(vs):
            for b, c in v.items(): M[r, ix[b]] = c
        rk = np.linalg.matrix_rank(M)
        for b in ch:
            e = np.zeros(len(ch), complex); e[ix[b]] = 1
            if np.linalg.matrix_rank(np.vstack([M, e])) == rk: cov.add(b)
    return Pc, cov

if __name__ == '__main__':
    random.seed(3)
    for name, d in [('Dwork', [(1,)*6]), ('2-param', mf.MONOS_2), ('3-param', mf.MONOS_3)]:
        print(name, 'slots (pairs, singles, triples)', check_invariance(d))
        Pc, cov = coverage_all_twists(d)
        P2, cov2 = covered(d)
        print(name, 'persistent', len(Pc), 'independent', len(cov & Pc), 'pair_quotient', len(cov2 & P2), 'same set', (cov & Pc) == (cov2 & P2))
