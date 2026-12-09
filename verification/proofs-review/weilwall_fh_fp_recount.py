"""Own re-check of weil-wall WW-8 (FH) and WW-9 (FP) character criteria on samples of accepted AND rejected pieces.
Uses own invariants/G (from weilwall_lvdcfc_check.analyse) and own Gamma enumeration + equivariant Jacobian ring.
FH: fibre cubic fourfold coords s=x0^2, z (wt 2), w=y/x0 (wt 3); H^{3,1} char = sum chi; accept iff b != +-sum chi on Gamma.
FP: pencil x_i1 = lam x_i0 (two weight-1 coords), member in P(1,W''), coords mu (char of x_i0) + others;
    m=5: accept iff +-b not among chars of H^{4,0}+H^{3,1} (and conjugates); m=6: not among chars of H^5.
Quasi-smoothness conditions are NOT rechecked here (only Y via Singular inside analyse).
Usage: python3 weilwall_fh_fp_recount.py NSAMPLE seed"""
import sys, gzip, random, itertools, re
import numpy as np
sys.path.insert(0, '.')
from weilwall_lvdcfc_check import parse, analyse, invariants, WW
import weilwall_lvdcfc_check as LVC
from math import gcd, comb
D = 6
def monos_of(poly):
    out = []
    for term in poly.split('+'):
        e = {}
        for f in term.split('*'):
            m = re.match(r'x\((\d+)\)\^(\d+)', f); e[int(m.group(1))-1] = int(m.group(2))
        out.append(e)
    return out
def all_best(b, cols):
    # all maximal reflection partitions per column class (ties!), as list of full partitions
    N = len(b); byc = {}
    for j in range(N): byc.setdefault(cols[j], []).append(j)
    per = []
    for cl in byc.values():
        cands = []
        def rec(i, parts):
            if i == len(cl):
                r = 0
                for U in parts:
                    q = D
                    for j in U:
                        q = gcd(q, b[j])
                        for e in cols[j]: q = gcd(q, e)
                    if len(U) == 1: r += q-1; continue
                    vals = [b[j] for j in U]
                    if len(set(vals)) < len(U): return
                    rp = D
                    for v in vals: rp = gcd(rp, v-vals[0])
                    r += rp*comb(len(U), 2) + (q-1)*len(U)
                cands.append((r, [list(U) for U in parts])); return
            j = cl[i]
            for Pp in parts:
                Pp.append(j); rec(i+1, parts); Pp.pop()
            parts.append([j]); rec(i+1, parts); parts.pop()
        rec(0, [])
        mx = max(r for r, _ in cands); per.append([P for r, P in cands if r == mx])
    return [sum(c, []) for c in itertools.product(*per)]
PARTITION = None
def setup(mons, b):
    N = len(b); L = len(mons[0])
    if N == L+1: mons = [m+(0,) for m in mons]
    cols = tuple(tuple(m[j] for m in mons) for j in range(N))
    if PARTITION is not None: LVC.best_partition = lambda b_, c_: PARTITION
    inv = invariants(b, cols)
    # Gamma: g in (Z/6)^N, block monomials invariant, each invariant has a single character, weight-1 invs equal char
    G = np.array(list(itertools.product(range(D), repeat=N)), dtype=np.int64)
    keep = np.ones(len(G), bool)
    for m in mons: keep &= (G @ np.array(m)) % D == 0
    invchars = []
    for w, p in inv:
        ms = monos_of(p); vecs = []
        for e in ms:
            v = np.zeros(N, np.int64)
            for j, k in e.items(): v[j] = k
            vecs.append(v)
        for v in vecs[1:]: keep &= (G @ (v - vecs[0])) % D == 0
        invchars.append((w, vecs[0]))
    keep &= G.sum(axis=1) % D == 0          # characters of the sextic are defined modulo the diagonal
    Gam = G[keep]
    return inv, invchars, Gam, np.array(b, np.int64)
def key(v, Gam): return ((Gam @ v) % D).tobytes()
def restrict(Gam, v): return Gam[(Gam @ v) % D == 0]
def fh(invchars, Gam, b):
    W = [w for w, _ in invchars]
    w1 = [v for w, v in invchars if w == 1]
    for v in w1[1:]: Gam = restrict(Gam, v - w1[0])   # one character on all weight-1 coordinates
    x0 = [v for w, v in invchars if w == 1][0]
    chi = 2*x0
    for w, v in invchars:
        if w == 2: chi = chi + v
        if w == 3: chi = chi + v - x0
    kb, kmb, kc = key(b, Gam), key(-b, Gam), key(chi, Gam)
    return kb != kc and kmb != kc
def jac_chars(coords, deg_list, Gam):
    """coords: list of (weight, charvec) for a degree-6 hypersurface; return {degree: set(charkeys)} of Jacobian ring
    monomial chars for degrees in deg_list (equivariant Hilbert series)."""
    maxd = max(deg_list)
    if maxd < 0: return {d: set() for d in deg_list}
    # series as dict degree -> dict charkey-vector(tuple) -> multiplicity ; use char vectors in (Z/6)^N directly
    ser = {0: {tuple([0]*len(coords[0][1])): 1}}
    def mul_series(A, B):
        C = {}
        for da, ca in A.items():
            for db, cb in B.items():
                d = da+db
                if d > maxd: continue
                t = C.setdefault(d, {})
                for va, ma in ca.items():
                    for vb, mb in cb.items():
                        v = tuple((x+y) % D for x, y in zip(va, vb)); t[v] = t.get(v, 0) + ma*mb
        return C
    for w, chi in coords:
        geo = {}
        for k in range(0, maxd//w + 1): geo[k*w] = {tuple((k*chi) % D): 1}
        ser = mul_series(ser, geo)
        num = {0: {tuple([0]*len(chi)): 1}, 6-w: {tuple((-chi) % D): -1}}
        ser = mul_series(ser, num)
    out = {}
    for d in deg_list:
        out[d] = {key(np.array(v), Gam) for v, m in ser.get(d, {}).items() if m != 0}
        # multiplicities can cancel only within equal vectors; collapse to keys with nonzero total
        tot = {}
        for v, m in ser.get(d, {}).items():
            kk = key(np.array(v), Gam); tot[kk] = tot.get(kk, 0) + m
        out[d] = {kk for kk, m in tot.items() if m != 0}
    return out
ALLW = False
def fp(invchars, Gam, b, m):
    w1 = [i for i, (w, _) in enumerate(invchars) if w == 1]
    pairs = list(itertools.combinations(w1, 2))
    if ALLW: pairs = [(i, j) for i, j in itertools.combinations(range(len(invchars)), 2) if invchars[i][0] == invchars[j][0]]
    kb, kmb = key(b, Gam), key(-b, Gam)
    Gam0 = Gam
    for i0, i1 in pairs:
        Gam = restrict(Gam0, invchars[i1][1] - invchars[i0][1]); kb, kmb = key(b, Gam), key(-b, Gam)
        coords = [(invchars[i0][0], invchars[i0][1])] + [(w, v) for j, (w, v) in enumerate(invchars) if j not in (i0, i1)]
        sw = sum(w for w, _ in coords); total = None
        qs = range(0, 2) if m == 5 else range(0, 6)
        degs = [6*(q+1) - sw for q in qs]
        J = jac_chars(coords, [d for d in degs if d >= 0], Gam)
        tot = sum((sum(np.array([0]), np.array([0])) for _ in []), 0)
        S = set()
        sumchi = sum(v for _, v in coords)
        for d in degs:
            if d < 0: continue
            # chars of residue: monomial char + sum chi
            for kk in J[d]: S.add(kk)
        # shift by sum chi: recompute keys as (monomial + sumchi); do it via values
        shift = (Gam @ sumchi) % D
        Sh = set()
        for kk in S:
            vals = np.frombuffer(kk, dtype=np.int64)
            Sh.add(((vals + shift) % D).tobytes())
        if m == 5:
            Sh |= {((-np.frombuffer(k, dtype=np.int64)) % D).tobytes() for k in list(Sh)}
        if kb not in Sh and kmb not in Sh: return True
    return False
if __name__ == '__main__':
    n, seed = int(sys.argv[1]), int(sys.argv[2]); random.seed(seed)
    FH = list(gzip.open(WW+'fh_results_d6_n8.txt.gz', 'rt'))
    FP = list(gzip.open(WW+'fp_results_d6_n8.txt.gz', 'rt'))
    tally = {}
    def run(kind, lines, crit):
        for line in lines:
            mons, b, tags = parse(line)
            global PARTITION
            N = len(b); mm = [m_+(0,)*(N-len(m_)) for m_ in mons]; cols = tuple(tuple(x[j] for x in mm) for j in range(N))
            mine = False; nties = 0
            for P in all_best(b, cols):
                nties += 1; PARTITION = P
                inv, invchars, Gam, bv = setup(mons, b)
                W = tuple(sorted(w for w, _ in invchars)); m = len(b) - 2
                if crit(invchars, Gam, bv, m): mine = True; break
            PARTITION = None
            theirs = ("('%s'" % kind) in tags
            ok = mine == theirs
            tally.setdefault((kind, theirs), [0, 0])[0 if ok else 1] += 1
            print(kind, 'W', W, 'ties', nties, 'theirs', theirs, 'mine', mine, 'OK' if ok else 'DIFF', flush=True)
    fhtypes = [(1,1,2,2,2,2,2), (1,1,2,2,2,2,3), (1,1,1,2,2,2,2,3)]
    def typ(line):
        mons, b, tags = parse(line); m = re.findall(r"\('FH(?:bad)?', \(([\d, ]+)\)", tags)
        return tuple(int(x) for x in m[0].split(',')) if m else None
    acc = [l for l in FH if "('FH'," in l]; bad = [l for l in FH if "('FHbad'" in l and typ(l) in fhtypes]
    run('FH', random.sample(acc, min(n, len(acc))) + random.sample(bad, min(n//2, len(bad))), lambda ic, G, b, m: fh(ic, G, b))
    acc = [l for l in FP if "('FP'," in l]; bad = [l for l in FP if "('FPbad'" in l]
    run('FP', random.sample(acc, min(n, len(acc))) + random.sample(bad, min(n//2, len(bad))), fp)
    FP2 = list(gzip.open(WW+'fp2_results_d6_n8.txt.gz', 'rt')); globals()['ALLW'] = True
    acc = [l for l in FP2 if "('FP'," in l]; bad = [l for l in FP2 if "('FPbad'" in l]
    run('FP', [('FP2', l) for l in []] or (random.sample(acc, min(n, len(acc))) + random.sample(bad, min(n//2, len(bad)))), fp)
    print('TALLY ((criterion, theirs-accepted): [agree, disagree]):', tally)
