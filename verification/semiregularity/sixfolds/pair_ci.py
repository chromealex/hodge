"""Persistent 'pair-product' CI threefolds in the Fermat sixfold of degree d (P^7):
Z = V(A_1..A_4), pairing of the 8 variables into 4 pairs (i_k, j_k), A_k = prod_{z in T_k} (x_i - z x_j), T_k a nonempty
proper subset of the d roots of z^d = -1 (deg A_k <= d-1, Kloosterman Thm 4.14 applies).  [Z] = sum of the linear P^3's,
so its period at a pairing-compatible character a is (nonzero const) * prod_k S_{T_k}(a_{i_k}), S_T(b) = sum_{z in T} z^b.
Support = compatible a with every S_{T_k}(a_{i_k}) != 0.  Z covers its support if support is inside P (persistent).
Usage: python3 pair_ci.py d [component-keys-file]"""
import sys, os, itertools, pickle, cmath
from fractions import Fraction
H = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(H, '..', '..', 'atlas-general'))
from components import Setting
d = int(sys.argv[1]); n = 8
roots = [cmath.exp(1j * cmath.pi * (2 * k + 1) / d) for k in range(d)]
patterns = set()
for r in range(1, d):
    for T in itertools.combinations(range(d), r):
        nz = frozenset(b for b in range(1, d) if abs(sum(roots[k] ** b for k in T)) > 1e-9)
        if nz: patterns.add(nz)
patterns = sorted(patterns, key=lambda s: (len(s), sorted(s)))
print('d', d, 'nonzero patterns', len(patterns), [sorted(p) for p in patterns][:12], flush=True)
def matchings(vs):
    if not vs: yield []; return
    a = vs[0]
    for b in vs[1:]:
        for m in matchings([v for v in vs if v not in (a, b)]): yield [(a, b)] + m
M = list(matchings(list(range(8))))
st = Setting(d, n)
D = pickle.load(open(os.path.join(H, '..', '..', 'atlas-general', f'components_d{d}_n{n}.pkl'), 'rb'))
only = None
if len(sys.argv) > 2: only = set(eval(open(sys.argv[2]).read()))
tot = cov = full = 0
for key, (s, pp, S) in D.items():
    if only is not None and tuple(map(tuple, S)) not in only: continue
    Pidx, _ = st.P(S)
    P = {tuple(int(x) for x in st.C[i]) for i in Pidx}
    c = set()
    for mt in M:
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
            for pt in patterns:
                nb = box + [sorted(pt)]
                if all(v in pref[k] for v in itertools.product(*nb)): dfs(k + 1, nb)
        dfs(0, [])
    tot += len(P); cov += len(c); full += len(c) == len(P)
    print(S, '|P|', len(P), 'pair-CI covered', len(c), flush=True)
print('TOTAL d', d, 'classes', tot, 'covered', cov, 'components full', full, 'of', len(D) if only is None else len(only))
