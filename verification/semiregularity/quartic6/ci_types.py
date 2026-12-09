"""Per-type coverage of the quartic sixfold atlas by persistent CI threefolds (each type alone)."""
import sys, os, json, pickle, itertools
H = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(H, '..', '..', 'atlas-general'))
from components import Setting
sup = json.load(open(os.path.join(H, 'ci_rep_supports_1009.json')))
perms = list(itertools.permutations(range(8)))
st = Setting(4, 8)
D = pickle.load(open(os.path.join(H, '..', '..', 'atlas-general', 'components_d4_n8.pkl'), 'rb'))
Ps = []
for k, (s, pp, S) in D.items():
    Pidx, _ = st.P(S); Ps.append({tuple(int(x) for x in st.C[i]) for i in Pidx})
for name, su in sup.items():
    imgs = {frozenset(tuple(a[pi[k]] for k in range(8)) for a in map(tuple, su)) for pi in perms}
    cov = full = 0
    for P in Ps:
        c = set()
        for im in imgs:
            if im <= P: c |= im
        cov += len(c); full += len(c) == len(P)
    print(f"{name:8s} support {len(su):3d}  covers {cov:6d} / 52419 classes, {full:3d} / 183 components")
