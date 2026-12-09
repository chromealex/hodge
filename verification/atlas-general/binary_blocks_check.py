"""Check of Theorem G1 (README §6): for families whose monomials live in disjoint pairs of variables, every
persistent character passes the J test (all non-Fermat pieces are points or curves)."""
import sys, itertools, numpy as np
from components import Setting
from coverage_j import covered_J

for d, n in [(4, 6), (5, 6), (6, 6), (7, 6), (8, 6), (9, 6), (10, 6), (4, 8), (5, 8), (6, 8)]:
    st = Setting(d, n)
    res = []
    for npairs in range(1, n // 2 + 1):
        S = []
        for b in range(npairs):
            for al in range(2, d - 1):
                m = [0] * n; m[2 * b] = al; m[2 * b + 1] = d - al; S.append(tuple(m))
        Pidx, _ = st.P(S)
        c = covered_J(st, S, Pidx)
        res.append((npairs, len(Pidx), int(c.sum())))
    print(d, n, res, flush=True)
