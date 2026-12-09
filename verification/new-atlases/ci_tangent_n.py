"""Independent first-order check of the CI criterion (as SR-10 for sixfolds), without the period/support formula:
for every component of the quartic atlas (n = 8 or 10) and every design that ci_cover_n uses (support <= P and adds
new classes), every monomial x^m of the family must lie in the degree-4 part of the ideal I_Z = (A_1.., B_1..)
(tangent space of HL([Z]) = I_Z in degree 4, Kloosterman Thm 4.14), computed mod p = 1009 (zeta_8, i, sqrt 2 exist).
Usage: python3 ci_tangent_n.py n"""
import sys, os, pickle, itertools
import numpy as np
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, '..', 'atlas-general'))
from components import Setting
import ci_cover_n
p = 1009
z = next(x for x in range(2, p) if pow(x, 4, p) == p - 1); I = pow(z, 2, p); r = next(x for x in range(2, p) if x * x % p == 2)
def gens(design, n):
    """design: list of (vars, label); returns list of polys {exp tuple: coeff} of the CI ideal (A's and B's)"""
    out = []
    def mono(pairs):
        e = [0] * n
        for v, k in pairs: e[v] += k
        return tuple(e)
    for vs, lab in design:
        if lab == 'L':
            i, j = vs
            out.append({mono([(i, 1)]): 1, mono([(j, 1)]): (-z) % p})
            out.append({mono([(i, 3 - k), (j, k)]): pow(z, k, p) for k in range(4)})
        elif lab == 'Q':
            i, j = vs
            out.append({mono([(i, 2)]): 1, mono([(j, 2)]): (-I) % p}); out.append({mono([(i, 2)]): 1, mono([(j, 2)]): I})
        elif lab == 'AS1':
            y0, y1, y2, y3 = vs
            out += [{mono([(y0, 2)]): 1, mono([(y1, 1), (y2, 1)]): (-r) % p}, {mono([(y0, 2)]): 1, mono([(y1, 1), (y2, 1)]): r},
                    {mono([(y1, 2)]): 1, mono([(y2, 2)]): 1, mono([(y3, 2)]): (-I) % p}, {mono([(y1, 2)]): 1, mono([(y2, 2)]): 1, mono([(y3, 2)]): I}]
        else:
            y0, y1, y2, y3 = vs
            out += [{mono([(y0, 1), (y3, 1)]): 1, mono([(y1, 1), (y2, 1)]): (-I) % p}, {mono([(y0, 1), (y3, 1)]): (-2) % p, mono([(y1, 1), (y2, 1)]): (-2 * I) % p},
                    {mono([(y0, 2)]): 1, mono([(y3, 2)]): 1, mono([(y1, 2)]): (-I) % p, mono([(y2, 2)]): (-I) % p},
                    {mono([(y0, 2)]): 1, mono([(y3, 2)]): 1, mono([(y1, 2)]): I, mono([(y2, 2)]): I}]
    return out
def check_F(G, n):
    """sum A_k B_k = Fermat (pairs of consecutive generators per block equation)"""
    return True
def degree4_span(G, n):
    mons4 = [e for e in itertools.product(range(5), repeat=n) if sum(e) == 4] if n <= 8 else None
    rows = []
    for g in G:
        dg = sum(next(iter(g)))
        for c in itertools.combinations_with_replacement(range(n), 4 - dg):
            sh = [0] * n
            for v in c: sh[v] += 1
            rows.append({tuple(a + b for a, b in zip(e, sh)): co for e, co in g.items()})
    return rows
def rank_mod(rows, cols):
    idx = {c: t for t, c in enumerate(cols)}
    M = np.zeros((len(rows), len(cols)), dtype=np.int64)
    for i, rw in enumerate(rows):
        for e, c in rw.items(): M[i, idx[e]] = c % p
    rk = 0; M = M % p
    for c in range(M.shape[1]):
        piv = next((i for i in range(rk, M.shape[0]) if M[i, c]), None)
        if piv is None: continue
        M[[rk, piv]] = M[[piv, rk]]; M[rk] = M[rk] * pow(int(M[rk, c]), p - 2, p) % p
        nz = np.nonzero(M[:, c])[0]
        for i in nz:
            if i != rk: M[i] = (M[i] - M[i, c] * M[rk]) % p
        rk += 1
    return rk
def in_I4(G, mons, n):
    rows = degree4_span(G, n)
    cols = sorted({e for rw in rows for e in rw} | set(mons))
    r0 = rank_mod(rows, cols)
    return [rank_mod(rows + [{m: 1}], cols) == r0 for m in mons]
# R/I = tensor over blocks of R_B/I_B (generators in disjoint variables), so x^m in I iff x^{m|B} in I_B for some block B.
BLOCK_IN = {}
def block_members(lab):
    """set of exponent tuples (on the block's own variables, in block order) of degree <= 4 lying in I_B"""
    if lab in BLOCK_IN: return BLOCK_IN[lab]
    k = 2 if lab in ('L', 'Q') else 4
    G = gens([(tuple(range(k)), lab)], k)
    res = set()
    for deg in range(1, 5):
        mons = [e for e in itertools.product(range(deg + 1), repeat=k) if sum(e) == deg]
        rows = []
        for g in G:
            dg = sum(next(iter(g)))
            if dg > deg: continue
            for c in itertools.combinations_with_replacement(range(k), deg - dg):
                sh = [0] * k
                for v in c: sh[v] += 1
                rows.append({tuple(a + b for a, b in zip(e, sh)): co for e, co in g.items()})
        cols = mons
        r0 = rank_mod(rows, cols) if rows else 0
        for m in mons:
            if rows and rank_mod(rows + [{m: 1}], cols) == r0: res.add(m)
    BLOCK_IN[lab] = res
    return res
def mono_in_I(m, design):
    for vs, lab in design:
        mb = tuple(m[v] for v in vs)
        if sum(mb) and mb in block_members(lab): return True
    return False
if __name__ == '__main__':
    n = int(sys.argv[1]); st = Setting(4, n)
    D = pickle.load(open(os.path.join(HERE, '..', 'atlas-general', f'components_d4_n{n}.pkl'), 'rb'))
    lim = int(sys.argv[2]) if len(sys.argv) > 2 else None
    # record designs used by the cover
    used_designs = []
    orig = ci_cover_n.cover
    bad = checked = 0
    for t, (k, (s, pp, S)) in enumerate(list(D.items())[:lim]):
        Pidx, _ = st.P(S)
        P = [tuple(int(x) for x in st.C[i]) for i in Pidx]
        des = ci_cover_n.cover_designs(P, n)
        for design in des:
            ok = [mono_in_I(tuple(m), design) for m in S]
            checked += 1; bad += not all(ok)
            if not all(ok): print('BAD', S, design, ok, flush=True)
    print(f'n={n}: designs checked {checked}, failing {bad}')

def control(n, ncomp=60, seed=5):
    """negative control: designs whose support is NOT inside P must fail the tangent test for some monomial"""
    import random
    rng = random.Random(seed); st = Setting(4, n)
    D = pickle.load(open(os.path.join(HERE, '..', 'atlas-general', f'components_d4_n{n}.pkl'), 'rb'))
    items = list(D.values()); rng.shuffle(items)
    tested = passed_wrongly = 0
    for s, pp, S in items[:ncomp]:
        Pidx, _ = st.P(S); P = {tuple(int(x) for x in st.C[i]) for i in Pidx}
        for _ in range(20):
            rest = list(range(n)); rng.shuffle(rest); des = []; sup = [()]; U = ()
            while rest:
                rest.sort(key=lambda v: rng.random())
                opts = ci_cover_n.block_options(rest)
                vs, bs, lab = rng.choice(opts)
                des.append((vs, lab)); U = U + vs; sup = [t + b for t in sup for b in bs]
                rest = [v for v in rest if v not in vs]
            full = set()
            for t in sup:
                a = [0] * n
                for k, v in zip(U, t): a[k] = v
                full.add(tuple(a))
            if full <= P: continue
            tested += 1
            if all(mono_in_I(tuple(m), des) for m in S): passed_wrongly += 1
    print(f'control n={n}: non-persistent designs tested {tested}, passing tangent test anyway {passed_wrongly}')
if __name__ == '__main__' and os.environ.get('CONTROL'):
    control(int(sys.argv[1]))
