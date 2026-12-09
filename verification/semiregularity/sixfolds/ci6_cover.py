"""Sextic sixfold atlas (d=6, n=8, 771 components): coverage by persistent Fermat-adapted CI threefolds.
Designs: 4 pair blocks (pattern supports, as pair_ci.py), quad block (AS1/AS2/H, any of 24 arrangements) + 2 pair blocks,
two quad blocks.  Supports factor over blocks (checked against Singular for representatives in ci6_supports.py),
so a design covers L x R inside P.  Usage: python3 ci6_cover.py [p] [start] [step] -> prints per component, TOTAL."""
import sys, os, json, pickle, itertools
from multiprocessing import Pool
H = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(H, '..', '..', 'atlas-general'))
from components import Setting
d = 6
p = sys.argv[1] if len(sys.argv) > 1 else '10009'
S6 = json.load(open(os.path.join(H, f'ci6_supports_{p}.json')))
PATS = [(3,), (2, 4), (1, 3, 5), (1, 2, 4, 5), (1, 2, 3, 4, 5)]
# quad local supports from 'Q+P(3,)+P(3,)' designs (pairs (4,5),(6,7) fixed at (3,3))
QL = {}
for q in ('AS1', 'AS2', 'H'):
    su = S6[f'{q}+P(3,)+P(3,)']
    assert all(a[4:] == [3, 3, 3, 3] for a in su)
    QL[q] = [tuple(a[:4]) for a in su]
# factorisation check against Singular for all quad+pair designs
HL6 = [tuple(a[:6]) for a in S6['HH+P(3,)']]
assert all(tuple(a[6:]) == (3, 3) for a in S6['HH+P(3,)'])
for name, su in S6.items():
    parts = name.split('+')
    if parts[0] == 'HH':
        t = eval(parts[1][1:]); t = (t,) if isinstance(t, int) else t
        assert {l + (b, 6 - b) for l in HL6 for b in t} == {tuple(a) for a in su}, name
        continue
    if len(parts) == 3:
        q = parts[0]; t1 = eval(parts[1][1:]); t2 = eval(parts[2][1:])
        if isinstance(t1, int): t1 = (t1,)
        if isinstance(t2, int): t2 = (t2,)
        pred = {l + (b1, 6 - b1, b2, 6 - b2) for l in QL[q] for b1 in t1 for b2 in t2}
        assert pred == {tuple(a) for a in su}, name
    else:
        q1, q2 = parts
        pred = {l1 + l2 for l1 in QL[q1] for l2 in QL[q2]}
        assert pred == {tuple(a) for a in su}, name
quad_arr = set()
for q, L in QL.items():
    for pi in itertools.permutations(range(4)):
        quad_arr.add(frozenset(tuple(l[pi[k]] for k in range(4)) for l in L))
quad_arr = [sorted(x) for x in quad_arr]
def pair_sets():
    out = []
    for (a, b), (c, e) in [((0, 1), (2, 3)), ((0, 2), (1, 3)), ((0, 3), (1, 2))]:
        for t1 in PATS:
            for t2 in PATS:
                s = set()
                for b1 in t1:
                    for b2 in t2:
                        v = [0] * 4; v[a] = b1; v[b] = 6 - b1; v[c] = b2; v[e] = 6 - b2; s.add(tuple(v))
                out.append(frozenset(s))
    return out
PAIR4 = pair_sets()
RLOC = PAIR4 + [frozenset(q) for q in quad_arr]
def matchings(vs):
    if not vs: yield []; return
    a = vs[0]
    for b in vs[1:]:
        for m in matchings([v for v in vs if v not in (a, b)]): yield [(a, b)] + m
M8 = list(matchings(list(range(8))))
def pair_only(P):
    c = set()
    for mt in M8:
        comp = {tuple(a[i] for i, j in mt) for a in P if all((a[i] + a[j]) % d == 0 for i, j in mt)}
        if not comp: continue
        pref = [set(), set(), set(), set()]
        for v in comp:
            for k in range(4): pref[k].add(v[:k + 1])
        def dfs(k, box):
            if k == 4:
                for v in itertools.product(*box):
                    a = [0] * 8
                    for (i, j), b in zip(mt, v): a[i] = b; a[j] = d - b
                    c.add(tuple(a))
                return
            for pt in PATS:
                nb = box + [pt]
                if all(v in pref[k] for v in itertools.product(*nb)): dfs(k + 1, nb)
        dfs(0, [])
    return c
def with_quads(P):
    c = set()
    for Qv in itertools.combinations(range(8), 4):
        Rv = [v for v in range(8) if v not in Qv]
        proj = {}
        for a in P:
            proj.setdefault(tuple(a[v] for v in Qv), set()).add(tuple(a[v] for v in Rv))
        for L in quad_arr:
            if not all(l in proj for l in L): continue
            inter = set.intersection(*[proj[l] for l in L])
            if not inter: continue
            Rcov = set()
            for R in RLOC:
                if R <= inter: Rcov |= R
            for l in L:
                for rr in Rcov:
                    a = [0] * 8
                    for v, x in zip(Qv, l): a[v] = x
                    for v, x in zip(Rv, rr): a[v] = x
                    c.add(tuple(a))
    return c
hh_arr = sorted({tuple(sorted(tuple(l[pi[k]] for k in range(6)) for l in HL6)) for pi in itertools.permutations(range(6))})
def with_hh(P):
    c = set()
    for Hv in itertools.combinations(range(8), 6):
        Rv = [v for v in range(8) if v not in Hv]
        proj = {}
        for a in P:
            proj.setdefault(tuple(a[v] for v in Hv), set()).add(tuple(a[v] for v in Rv))
        for L in hh_arr:
            if not all(l in proj for l in L): continue
            inter = set.intersection(*[proj[l] for l in L])
            for t in PATS:
                R = {(b, 6 - b) for b in t}
                if R <= inter:
                    for l in L:
                        for rr in R:
                            a = [0] * 8
                            for v, x in zip(Hv, l): a[v] = x
                            for v, x in zip(Rv, rr): a[v] = x
                            c.add(tuple(a))
    return c
st = Setting(d, 8)
D = pickle.load(open(os.path.join(H, '..', '..', 'atlas-general', 'components_d6_n8.pkl'), 'rb'))
keys = list(D.keys())
def work(key):
    s, pp, S = D[key]
    Pidx, _ = st.P(S)
    P = {tuple(int(x) for x in st.C[i]) for i in Pidx}
    c1 = pair_only(P); c2 = with_quads(P) | with_hh(P)
    return (tuple(map(tuple, S)), len(P), len(c1), len(c1 | c2))
if __name__ == '__main__':
    start = int(sys.argv[2]) if len(sys.argv) > 2 else 0
    step = int(sys.argv[3]) if len(sys.argv) > 3 else 1
    ks = keys[start::step]
    tot = c1t = ct = full = 0
    with Pool(int(os.environ.get('NPROC', '4'))) as pool:
        for S, nP, n1, n in pool.imap_unordered(work, ks):
            tot += nP; c1t += n1; ct += n; full += (n == nP)
            print(S, '|P|', nP, 'pairs', n1, 'all CI', n, flush=True)
    print('TOTAL comps', len(ks), 'classes', tot, 'pair-only', c1t, 'all CI', ct, 'components full', full)
