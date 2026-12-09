"""Quartic sixfold atlas: union of J3 (derived/coverage_j3.py), QB-V (fano6/quadric_bundle.py) and QS (coverage_qb.py)."""
import sys, os, pickle
HERE = os.path.dirname(os.path.abspath(__file__))
for p in ('atlas-general', 'derived', 'fano6'):
    sys.path.insert(0, os.path.join(HERE, '..', p))
import numpy as np
from components import Setting
from coverage_j3 import covered_J3
from coverage_qs import covered_QB
import quadric_bundle as qbv
st = Setting(4, 8)
D = pickle.load(open(os.path.join(HERE, '..', 'atlas-general', 'components_d4_n8.pkl'), 'rb'))
fn = qbv.qb_mask
T = dict(P=0, J3=0, QS=0, QBV=0, J3_QS=0, all=0, full_J3_QS=0, full_all=0)
for kk, (s, p, S) in D.items():
    Pidx, _ = st.P(S)
    j3 = covered_J3(st, S, Pidx); qs = covered_QB(st, S, Pidx)[0]; qv = np.asarray(fn(st, S, Pidx), bool)
    T['P'] += p; T['J3'] += int(j3.sum()); T['QS'] += int(qs.sum()); T['QBV'] += int(qv.sum())
    T['J3_QS'] += int((j3 | qs).sum()); T['all'] += int((j3 | qs | qv).sum())
    T['full_J3_QS'] += bool((j3 | qs).all()); T['full_all'] += bool((j3 | qs | qv).all())
print(T, flush=True)
