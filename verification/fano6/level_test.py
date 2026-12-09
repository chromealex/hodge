"""Hodge-level obstruction test for the sixfold route via Laterveer's criterion (see FANO6.md, section 3).

For a monomial family X_s = {sum x_i^d + sum_{m in S} s_m x^m = 0} in P^7 (sixfolds) and a persistent character a,
H_a = {g in (Z/d)^8 : g.m = 0 for m in S, g.a = 0} acts on every X_s and fixes e_a.  Y_a = X_s / H_a.
H^6_prim(Y_a) = span of e_b, b a character in the subgroup <S, a> (Pontryagin duality), with Hodge type
q = sum(b)/d - 1 (constant in the family: the action is equivariant).
Laterveer's criterion needs (necessary) H^6(Y_a) of Hodge level <= 2: no invariant b with q in {0,1,5,6}.
Output: per component, number of J-uncovered persistent classes that pass this necessary test.
"""
import sys, os, pickle, itertools
import numpy as np
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, '..', 'atlas-general'))
from components import Setting
from coverage_j import covered_J


def bad_chars(st):
    d, n = st.d, st.n
    s = st.C.sum(1) // d - 1
    return st.C[np.isin(s, [0, 1, n - 3, n - 2])]


def run(d, n=8, diag_only_uncovered=True):
    st = Setting(d, n)
    B = bad_chars(st)
    D = pickle.load(open(os.path.join(HERE, '..', 'atlas-general', f'components_d{d}_n{n}.pkl'), 'rb'))
    tot = dict(P=0, J=0, pass_=0, passJ=0, full=0)
    rows = []
    for k, (s, p, S) in D.items():
        Pidx, _ = st.P(S)
        cj = covered_J(st, S, Pidx)
        ok = np.zeros(len(Pidx), bool)
        for t, ai in enumerate(Pidx):
            Yp = st.perp(list(S) + [st.C[ai]])
            inv = ((B @ Yp.T) % d == 0).all(1)
            ok[t] = not inv.any()
        tot['P'] += p; tot['J'] += int(cj.sum()); tot['pass_'] += int(ok.sum())
        tot['passJ'] += int((ok | cj).sum()); tot['full'] += bool((ok | cj).all())
        rows.append((s, p, int(cj.sum()), int(ok.sum()), int((ok & ~cj).sum()), int((ok | cj).sum()),
                     ' '.join(''.join(map(str, m)) for m in S)))
    print(f'd={d} n={n}: components {len(D)}; bad characters {len(B)};', tot)
    for r in sorted(rows):
        print('  |S|=%d |P|=%d J=%d level<=2=%d new(not J)=%d J|L=%d  %s' % r)


if __name__ == '__main__':
    run(int(sys.argv[1]), int(sys.argv[2]) if len(sys.argv) > 2 else 8)
