"""Criterion QB (FANO6.md §5): quadric-bundle quotients of monomial sixfold families of even degree d.

X_s = {sum x_i^d + sum_{m in S} s_m x^m = 0} in P^7.  For a coordinate set J put K_J = prod_{j in J} mu_2 acting by
x_j -> -x_j^{?}: precisely g_j = (d/2) e_j in (Z/d)^8 (order 2).  K_J preserves X_s iff m_j*(d/2) = 0 mod d, i.e. m_j even,
for all m in S; it fixes e_a iff a_j*(d/2) = 0 mod d, i.e. a_j even.  For y_j = x_j^2 the quotient is a hypersurface in
P(1^{8-|J|}, 2^{|J|}) of degree d.  It is QUADRATIC in the y's iff d = 4 (x_j^4 = y_j^2), or more generally use
mu_{d/2}: g_j = 2 e_j, y_j = x_j^{d/2}, requires m_j in {0, d/2}, a_j = d/2.  We use the second form (works for d = 4 too).
Weighted projection to P^{7-|J|} (the x's) gives, after the weighted blow-up of P(2^{|J|}), a morphism whose closed
fibres are quadrics in P^{|J|} containing the constant form Q0(y) = sum y_j^2 + sum_{m = y_j y_k} s_m y_j y_k (rank |J|
near Fermat).  |J| >= 4  =>  base dim <= 3, fibres quadrics of rank >= 4 and dim >= 3 with CH_0 = CH_1 = Q.
"""
import sys, os, pickle
import numpy as np
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, '..', 'atlas-general'))
from components import Setting
from coverage_j import covered_J


def qb_mask(st, S, Pidx, minJ=None):
    d = st.d
    if minJ is None:                              # dimension N = n-2: base dim n-1-|J| <= 3 and fibre CH_i = Q for i <= (N-4)/2
        minJ = 2 if st.n == 6 else st.n - 4
    assert d % 2 == 0, 'QB needs even d'
    h = d // 2
    S = np.array(S)
    goodcol = np.isin(S, [0, h]).all(0)          # coordinates where every monomial has exponent 0 or d/2
    A = st.C[Pidx]
    J = (A == h) & goodcol[None, :]
    return J.sum(1) >= minJ


def run(d, n=8):
    st = Setting(d, n)
    D = pickle.load(open(os.path.join(HERE, '..', 'atlas-general', f'components_d{d}_n{n}.pkl'), 'rb'))
    tot = dict(P=0, J=0, QB=0, JQB=0, full=0, newQB=0)
    rows = []
    for k, (s, p, S) in D.items():
        Pidx, _ = st.P(S)
        cj = covered_J(st, S, Pidx)
        q = qb_mask(st, S, Pidx)
        u = cj | q
        tot['P'] += p; tot['J'] += int(cj.sum()); tot['QB'] += int(q.sum()); tot['JQB'] += int(u.sum())
        tot['full'] += bool(u.all()); tot['newQB'] += int((q & ~cj).sum())
        rows.append((s, p, int(cj.sum()), int(q.sum()), int((q & ~cj).sum()), int(u.sum()),
                     ' '.join(''.join(map(str, m)) for m in S)))
    print(f'd={d} n={n}: components {len(D)}', tot)
    for r in sorted(rows):
        print('  |S|=%d |P|=%d J=%d QB=%d new=%d J|QB=%d  %s' % r)


if __name__ == '__main__':
    run(int(sys.argv[1]), int(sys.argv[2]) if len(sys.argv) > 2 else 8)
