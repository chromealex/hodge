"""Sextic sixfold atlas (d=6, n=8): J ∪ QS ∪ QB per class, with QS taken from the reviewer's independent recount
(proofs-review/qs_recount_d.py writes /tmp/rv/qs_cov_<i>.pkl: list of (S words, sorted covered characters)).
Usage: python3 union_d6.py /tmp/components_d6_n8.pkl /tmp/rv"""
import sys, os, glob, pickle
import numpy as np
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, '..', 'atlas-general'))
from components import Setting
from coverage_j import covered_J
from quadric_bundle import qb_mask
st = Setting(6, 8)
D = pickle.load(open(sys.argv[1], 'rb'))
QS = {}
for f in glob.glob(os.path.join(sys.argv[2], 'qs_cov_*.pkl')):
    for Sw, cov in pickle.load(open(f, 'rb')):
        QS[frozenset(Sw)] = set(tuple(c) for c in cov)
index = {tuple(int(x) for x in a): i for i, a in enumerate(st.C)}
T = dict(P=0, J=0, QS=0, QB=0, J_QS=0, J_QS_QB=0, full_J_QS=0, full_all=0, missing=0)
for k, (s, p, S) in D.items():
    key = frozenset(''.join(map(str, m)) for m in S)
    if key not in QS:
        T['missing'] += 1; continue
    Pidx, _ = st.P(S)
    cj = covered_J(st, S, Pidx); cb = qb_mask(st, S, Pidx)
    qs = np.zeros(len(Pidx), bool)
    pos = {int(i): t for t, i in enumerate(Pidx)}
    for c in QS[key]:
        if c in index and index[c] in pos: qs[pos[index[c]]] = True
    T['P'] += len(Pidx); T['J'] += int(cj.sum()); T['QS'] += int(qs.sum()); T['QB'] += int(cb.sum())
    T['J_QS'] += int((cj | qs).sum()); T['J_QS_QB'] += int((cj | qs | cb).sum())
    T['full_J_QS'] += bool((cj | qs).all()); T['full_all'] += bool((cj | qs | cb).all())
print(T)
