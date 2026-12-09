"""Independent recount of J and JF (fano6/jf_recount.jf_mask, own vectorised JF) on the quintic sixfold atlas
(d=5, n=8, 9 components); compares JF with k3-quotients/coverage_k3.covered_JK and dumps the residual classes
in the 'S : a a a' format used by weil-wall/close_pieces.py.
Usage: python3 recount_jf.py > recount_jf_d5_n8.txt   (writes residual_jf_d5_n8.txt)"""
import sys, os, pickle
import numpy as np
HERE = os.path.dirname(os.path.abspath(__file__))
for sub in ('atlas-general', 'k3-quotients', 'fano6'):
    sys.path.insert(0, os.path.join(HERE, '..', sub))
from components import Setting
from coverage_j import covered_J
from coverage_k3 import covered_JK
from jf_recount import jf_mask
d = 5; st = Setting(d, 8)
D = pickle.load(open(os.path.join(HERE, '..', 'atlas-general', 'components_d5_n8.pkl'), 'rb'))
tot = J = JF = U = full = mism = 0
res = open(os.path.join(HERE, 'residual_jf_d5_n8.txt'), 'w')
for k, (s, p, S) in D.items():
    Pidx, _ = st.P(S); A = st.C[Pidx]
    cj = covered_J(st, S, Pidx); jf = jf_mask(d, S, A); ref = covered_JK(st, S, Pidx, fano3=True, f4=True)[0]
    u = cj | jf; mism += int((jf != ref).any())
    tot += len(Pidx); J += int(cj.sum()); JF += int(jf.sum()); U += int(u.sum()); full += bool(u.all())
    name = ' '.join(''.join(map(str, m)) for m in S)
    print(f'{name:40s} |P|={len(Pidx):5d} J={int(cj.sum()):5d} JuJF={int(u.sum()):5d}')
    left = [''.join(map(str, a)) for a, c in zip(A, u) if not c]
    if left: res.write(name + ' : ' + ' '.join(left) + '\n')
print(f'd=5 n=8: classes {tot}, J {J}, JF {JF}, J|JF {U}, full components {full}/{len(D)}, JF-vs-covered_JK mismatching components {mism}')
