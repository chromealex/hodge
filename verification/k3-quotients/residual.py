"""Signatures of classes left after the union (old criteria | JF) for an atlas."""
import sys, os, pickle
from collections import Counter
import numpy as np
HERE = os.path.dirname(os.path.abspath(__file__))
for sub in ('atlas-general', 'derived', 'diagonal', 'fano6'):
    sys.path.insert(0, os.path.join(HERE, '..', sub))
from components import Setting
from coverage_j import blocks
from coverage_k3 import covered_JK, piece_info
d, n = int(sys.argv[1]), int(sys.argv[2]); st = Setting(d, n)
use_qb = len(sys.argv) > 3
if use_qb: from coverage_qs import covered_QB
D = pickle.load(open(os.path.join(HERE, '..', 'atlas-general', f'components_d{d}_n{n}.pkl'), 'rb'))
sig = Counter(); comp = []
for k, (s, p, S) in D.items():
    Pidx, _ = st.P(S)
    u = covered_JK(st, S, Pidx, fano3=True, f4=True)[0]
    if use_qb: u = u | covered_QB(st, S, Pidx)[0]
    r = 0
    for t, ai in enumerate(Pidx):
        if u[t]: continue
        r += 1
        sig[tuple(sorted((pi[2], pi[3], sum(pi[4]) - d) for pi in (piece_info(st, S, B, st.C[ai]) for B in blocks(S, n))))] += 1
    if r: comp.append((r, len(Pidx), ' '.join(''.join(map(str, m)) for m in S)))
print('residual', sum(sig.values()), 'in', len(comp), 'components')
for c in sorted(comp, reverse=True): print('  ', c)
print('signatures (dim, p, sum g - d):')
for k, v in sig.most_common(): print('  ', k, v)
