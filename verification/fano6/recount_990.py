"""Independent recount of the obstruction number (paper4 §5): among persistent classes of the quartic sixfold atlas not
covered by J3 ∪ QB, count those with (1,...,1) in the subgroup <S, a> of (Z/4)^8.
Membership is tested with an integer Hermite normal form of the lattice spanned by S, a and 4·Z^8 (no use of
components.Setting.perp)."""
import sys, os, pickle
import numpy as np
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, '..', 'atlas-general')); sys.path.insert(0, os.path.join(HERE, '..', 'derived'))
from components import Setting
from coverage_j3 import covered_J3
from quadric_bundle import qb_mask


def hnf(rows, n):
    rows = [list(map(int, r)) for r in rows]
    basis = []
    col = 0
    while rows and col < n:
        rows = [r for r in rows if any(r)]
        piv = [r for r in rows if r[col] != 0]
        if not piv:
            col += 1; continue
        while len([r for r in rows if r[col] != 0]) > 1:
            piv = sorted([r for r in rows if r[col] != 0], key=lambda r: abs(r[col]))
            p = piv[0]
            rows = [r if (r is p or r[col] == 0) else [x - (r[col] // p[col]) * y for x, y in zip(r, p)] for r in rows]
        p = [r for r in rows if r[col] != 0][0]
        if p[col] < 0: p = [-x for x in p]
        basis.append((col, p)); rows = [r for r in rows if r[col] == 0]; col += 1
    return basis


def member(v, basis):
    v = list(v)
    for col, p in basis:
        if v[col] % p[col]: return False
        q = v[col] // p[col]; v = [x - q * y for x, y in zip(v, p)]
    return not any(v)


st = Setting(4, 8)
D = pickle.load(open(os.path.join(HERE, '..', 'atlas-general', 'components_d4_n8.pkl'), 'rb'))
rest = obs = 0
for k, (s, p, S) in D.items():
    Pidx, _ = st.P(S)
    u = covered_J3(st, S, Pidx) | qb_mask(st, S, Pidx)
    for t in np.nonzero(~u)[0]:
        a = st.C[Pidx[t]]
        B = hnf(list(S) + [a] + [[4 * (i == j) for j in range(8)] for i in range(8)], 8)
        rest += 1; obs += member([1] * 8, B)
print('remainder', rest, 'obstructed', obs)
