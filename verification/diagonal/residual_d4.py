"""Remaining quartic-sixfold classes after J | QB: how many fail the Hodge-level test of fano6/level_test.py
(i.e. are obstructed for every diagonal-quotient + decomposition-of-the-diagonal argument)."""
import sys, os, pickle
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, '..', 'atlas-general')); sys.path.insert(0, os.path.join(HERE, '..', 'fano6'))
import numpy as np
from components import Setting
from coverage_j import covered_J
from coverage_qs import covered_QB
from level_test import bad_chars
st = Setting(4, 8); B = bad_chars(st)
D = pickle.load(open(os.path.join(HERE, '..', 'atlas-general', 'components_d4_n8.pkl'), 'rb'))
rem = obs = 0
for kk, (s, p, S) in D.items():
    Pidx, _ = st.P(S)
    u = covered_J(st, S, Pidx) | covered_QB(st, S, Pidx)[0]
    for t, ai in enumerate(Pidx):
        if u[t]: continue
        rem += 1
        Yp = st.perp(list(S) + [st.C[ai]])
        if ((B @ Yp.T) % 4 == 0).all(1).any(): obs += 1
print('remaining', rem, 'level-obstructed', obs, 'level-unobstructed', rem - obs)
