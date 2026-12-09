"""Persistent Fermat-adapted CI threefolds over the WHOLE quartic sixfold atlas (183 components, atlas-general):
how many persistent classes each component gets from CI cycles alone (independent of J/QS/JF), and the 5 residual ones.
Usage: python3 ci_atlas.py [p]"""
import sys, os, json, pickle, itertools
H = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(H, '..', '..', 'atlas-general'))
from components import Setting
p = sys.argv[1] if len(sys.argv) > 1 else '1009'
sup = json.load(open(os.path.join(H, f'ci_rep_supports_{p}.json')))
perms = list(itertools.permutations(range(8)))
imgs = set()
for name, su in sup.items():
    for pi in perms:
        imgs.add(frozenset(tuple(a[pi[k]] for k in range(8)) for a in map(tuple, su)))
print('distinct CI supports up to torus:', len(imgs), flush=True)
st = Setting(4, 8)
D = pickle.load(open(os.path.join(H, '..', '..', 'atlas-general', 'components_d4_n8.pkl'), 'rb'))
tot = cov = full = 0
for k, (s, pp, S) in D.items():
    Pidx, _ = st.P(S)
    P = {tuple(int(x) for x in st.C[i]) for i in Pidx}
    c = set()
    for im in imgs:
        if im <= P: c |= im
    tot += len(P); cov += len(c); full += (len(c) == len(P))
print('atlas d=4 n=8: components', len(D), 'classes', tot, 'covered by persistent CI', cov, 'components full', full)
