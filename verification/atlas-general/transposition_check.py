"""Independent minimal check of the d = 6 case of FS: one transposition.

For a sextic fourfold family symmetric under x_i <-> x_j (equal columns), sigma = (i j) and its twists
t sigma t^-1 are reflections; X_s / <reflection> is a smooth Fano fourfold (K_X = 0, branch divisor = hyperplane
section; the isolated fixed point e_i - e_j is not on X_s for small s). Averages: e_a - zeta^{(t_i - t_j)(a_j - a_i)} e_{sigma a}.
Two twists with different phases give e_a alone if sigma a has the same automorphism-coset as a; if not, the
coset projection already isolates e_a. Either way: a is covered iff a_i != a_j (mod 6) for some swappable pair.
(No rank computations; purely combinatorial.)"""
import sys, os, pickle, numpy as np
from components import Setting

def covered_T(st, S, Pidx):
    n = st.n
    pairs = [(i, j) for i in range(n) for j in range(i + 1, n) if all(m[i] == m[j] for m in S)]
    A = st.C[Pidx]
    out = np.zeros(len(Pidx), bool)
    for i, j in pairs:
        out |= A[:, i] != A[:, j]
    return out

if __name__ == '__main__':
    st = Setting(6, 6)
    D = pickle.load(open('components_d6_n6.pkl', 'rb'))
    from coverage_f import covered_F
    from coverage_j import covered_J
    tot = cov = full = 0; cT = 0
    for k, v in D.items():
        S = v[2]; Pidx, _ = st.P(S)
        t = covered_T(st, S, Pidx); u = t | covered_F(st, S, Pidx) | covered_J(st, S, Pidx)
        tot += len(Pidx); cov += int(u.sum()); cT += int(t.sum()); full += bool(u.all())
    print('d=6 atlas: classes', tot, 'transposition alone', cT, 'T|F|J', cov, 'full components', full, '/', len(D))
