"""Combined coverage for the quartic sixfold atlas: J3 (derived/DC-2) ∪ QB, and how the rest splits by the
Hodge-level obstruction of level_test.py (class obstructed for every diagonal quotient iff (1,..,1) in <S,a>)."""
import sys, os, pickle
import numpy as np
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, '..', 'atlas-general')); sys.path.insert(0, os.path.join(HERE, '..', 'derived'))
from components import Setting
from coverage_j3 import covered_J3
from quadric_bundle import qb_mask
from level_test import bad_chars
st = Setting(4, 8); B = bad_chars(st)
D = pickle.load(open(os.path.join(HERE, '..', 'atlas-general', 'components_d4_n8.pkl'), 'rb'))
T = dict(P=0, J3=0, QB=0, U=0, rest=0, rest_obstructed=0, full=0)
for k, (s, p, S) in D.items():
    Pidx, _ = st.P(S)
    u = covered_J3(st, S, Pidx) | qb_mask(st, S, Pidx)
    ob = np.array([((B @ st.perp(list(S) + [st.C[i]]).T) % 4 == 0).all(1).any() for i in Pidx])
    T['P'] += len(Pidx); T['U'] += int(u.sum()); T['rest'] += int((~u).sum()); T['rest_obstructed'] += int((~u & ob).sum())
    T['full'] += bool(u.all())
print(T)
