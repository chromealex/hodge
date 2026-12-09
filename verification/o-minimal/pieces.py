"""Eigen-piece decomposition of the VHS over monomial families through the Fermat sextic fourfold,
and the typical/atypical count of Baldi-Klingler-Ullmo / Khelifa-Urbanik (O-MINIMAL.md).

Family Phi_S = {sum x_i^6 + sum_{m in S} s_m x^m}, symmetry group G_S = {g in mu_6^6 : g^m = 1, m in S}/diag.
H^4_prim splits into G_S-eigenspaces V = coset (a + <S>) of Fermat characters a in {1..5}^6, sum a = 0 mod 6
(Griffiths residue x^{a-1} Omega / F^{|a|/6}); Hodge type of a: q = |a|/6 - 1. Dimensions and Hodge numbers of V are
constant on the family. Q-piece W = V + conj(V) (conj a = 6 - a); (Z/6)^* = {1,5} so W is a Q-sub-VHS.

c(W) = #F^3-characters in W = h40+h31+h13+h04 of V:  expected codimension of the locus where W acquires a new
Q(zeta_6)-line of Hodge classes (lambda_chi in F^2 V and conj in F^2 conj V; see O-MINIMAL.md section 3).
rk(W) = number of m in S acting non-trivially on W at Fermat (x^m: a -> a+m, nonzero in R iff a+m <= 5): rank of the
differential of the W-period map at Fermat; a lower bound for the dimension of its period image.
"""
import itertools, pickle, sys, os
import numpy as np
from collections import Counter

CH = [a for a in itertools.product(range(1, 6), repeat=6) if sum(a) % 6 == 0]
CHS = set(CH)
TYPE = {a: sum(a) // 6 - 1 for a in CH}          # q


def span_mod6(S):
    L = {(0,) * 6}
    frontier = list(L)
    gens = [tuple(x % 6 for x in m) for m in S]
    while frontier:
        nf = []
        for v in frontier:
            for g in gens:
                w = tuple((x + y) % 6 for x, y in zip(v, g))
                if w not in L:
                    L.add(w); nf.append(w)
        frontier = nf
    return L


def pieces(S):
    L = span_mod6(S)
    seen = set(); out = []
    for a in CH:
        if a in seen:
            continue
        V = sorted({tuple((x + y) % 6 for x, y in zip(a, l)) for l in L} & CHS)
        seen.update(V)
        out.append(V)
    # pair with conjugates
    idx = {}
    for i, V in enumerate(out):
        for a in V:
            idx[a] = i
    Ws = []; done = set()
    for i, V in enumerate(out):
        if i in done:
            continue
        j = idx[tuple(6 - x for x in V[0])]
        done.update({i, j})
        chars = V if i == j else V + out[j]
        h = Counter(TYPE[a] for a in V)
        hv = tuple(h.get(q, 0) for q in range(5))          # (h40,h31,h22,h13,h04) of V
        c = hv[0] + hv[1] if i == j else hv[0] + hv[1] + hv[3] + hv[4]   # = dim F^3 W
        h22W = sum(1 for a in chars if TYPE[a] == 2)
        rk = sum(1 for m in S if any(all(x + y <= 5 for x, y in zip(a, m)) for a in chars))
        # Green's infinitesimal criterion at Fermat: rows = (3,1)-characters of W, cols = m in S,
        # entry = z_{6-(a+m)} (coefficient of a generic real (2,2)-class lambda), see O-MINIMAL.md section 3.
        rows31 = [a for a in chars if TYPE[a] == 1]
        z = {}
        rng = np.random.default_rng(1)
        M = np.zeros((len(rows31), len(S)), complex)
        for r, a in enumerate(rows31):
            for k, mm in enumerate(S):
                b = tuple(x + y for x, y in zip(a, mm))
                if all(x <= 5 for x in b):
                    key = tuple(6 - x for x in b)
                    if key not in z:
                        z[key] = rng.normal() + 1j * rng.normal()
                    M[r, k] = z[key]
        grank = np.linalg.matrix_rank(M) if M.size else 0
        Ws.append(dict(green=grank, h40=hv[0] + hv[4], hv=hv, selfconj=(i == j), c=c, h22=h22W, rk=rk, rep=V[0], rank=len(chars)))
    return Ws


def classify(S):
    m = len(S)
    res = Counter(); detail = []
    for W in pieces(S):
        if W['h22'] == 0:
            kind = 'no22'
        elif W['c'] == 0:
            kind = 'persistent'
        elif W['rk'] == 0:
            kind = 'constant'
        elif W['h40'] == 0 and W['green'] == W['c']:
            kind = 'typical'          # Green's criterion holds at Fermat: new Hodge classes in W on a dense set
        elif W['c'] <= m:
            kind = 'borderline'       # c <= dim family but Green fails at Fermat (h40 > 0 or rank < c): undecided
        else:
            kind = 'atypical'         # c > dim family: any sub-locus is atypical (BKU)
        res[kind] += W['rank'] if kind != 'persistent' else W['h22']
        detail.append((kind, W))
    return res, detail


if __name__ == '__main__':
    # sanity: whole H^4_prim of the Fermat sextic fourfold
    print('Hodge numbers of H^4_prim:', [sum(1 for a in CH if TYPE[a] == q) for q in range(5)])
    D = pickle.load(open(os.path.join(os.path.dirname(__file__), '..', 'atlas-general', 'components_d6_n6.pkl'), 'rb'))
    comps = sorted(D.values(), key=lambda v: (v[0], -v[1]))
    print('components:', len(comps))
    rows = []
    for dim, P, S in comps:
        res, det = classify(S)
        assert res['persistent'] == P, (S, res['persistent'], P)
        typ = [W for k, W in det if k == 'typical']
        rows.append((dim, P, S, res, typ))
    tot = Counter()
    for dim, P, S, res, typ in rows:
        for k in res:
            tot[k] += 1 if res[k] else 0
        hv = sorted({W['hv'] for W in typ})
        print(f"dim {dim:2d} |P|={P:5d} typical-pieces={len(typ):3d} (chars {res['typical']:4d}) "
              f"borderline={res['borderline']:4d} atypical={res['atypical']:5d} const={res['constant']:4d} "
              f"S={S if len(S) <= 3 else str(S[:3]) + '...'} typHV={hv[:4]}")
    print('components with: ', dict(tot))
