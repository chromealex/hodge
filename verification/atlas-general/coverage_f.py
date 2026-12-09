"""Generalized Fano-quotient criterion (fano-quotients/README.md, F4) for monomial components of degree-d fourfolds.

For a component with monomial set S and a persistent character a, let r_j = gcd(d, a_j, m_j for m in S).
H = prod_j mu_{r_j} (acting on x_j alone) preserves every member X_s and fixes the class of a.
Hurwitz: the only ramification in codim 1 is along x_j = 0 with index r_j, so
    pi^* K_{X/H} = (d - n - sum_j (r_j - 1)) H.
If sum_j (r_j - 1) > d - n, then X/H is a klt Fano fourfold, rationally connected (Zhang 2006); its resolution is
uniruled, so HC holds there (Conte-Murre 1978) and the H-invariant Hodge classes of X_s are algebraic (transfer).
Only for n = 6 (fourfolds): Conte-Murre is a statement about H^4 of fourfolds.
"""
import sys, pickle, os, itertools
from math import gcd
from functools import reduce
import numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from components import Setting


def covered_F(st, S, Pidx):
    d, n = st.d, st.n
    if n != 6:                      # Conte-Murre is a fourfold statement
        return np.zeros(len(Pidx), bool)
    base = [reduce(gcd, [d] + [m[j] for m in S]) for j in range(n)]
    A = st.C[Pidx]
    r = np.gcd(A, np.array(base)[None, :])
    return (r - 1).sum(1) > d - n


if __name__ == '__main__':
    d, n = int(sys.argv[1]), int(sys.argv[2])
    st = Setting(d, n)
    D = pickle.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), f'components_d{d}_n{n}.pkl'), 'rb'))
    tot = cov = full = 0
    rows = []
    for k, (s, p, S) in D.items():
        Pidx, _ = st.P(S)
        assert len(Pidx) == p
        c = covered_F(st, S, Pidx)
        tot += p; cov += int(c.sum()); full += bool(c.all())
        rows.append((s, p, int(c.sum()), ' '.join(''.join(map(str, m)) for m in S)))
    print(f'd={d} n={n}: components {len(D)}, persistent classes {tot}, covered by F {cov}, fully covered components {full}')
    for r in sorted(rows):
        print('  |S|=%d |P|=%d F=%d  %s' % r)
