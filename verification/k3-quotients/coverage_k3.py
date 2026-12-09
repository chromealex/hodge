"""Criterion JK: Shioda-Katsura join pieces carried by K3 quotients (K3-QUOTIENTS.md, PROOFS.md K3-1).

Extends J (atlas-general/coverage_j.py) and J3 (derived/coverage_j3.py).  For a persistent class a of the family
X_s = {sum x_i^d + sum_{m in S} s_m x^m = 0} and a non-Fermat block B, the Shioda-Katsura piece of a is
H^{dim}(V_B)_ch, V_B = S_B = {f_B + u^d = 0} (s_B != 0) or Y_B = {f_B = 0} (s_B == 0), ch = character on the variables
of V_B.  J accepts dim <= 1 and dim 2 of type (1,1); J3 accepts dim 3 when V_B is a Fano threefold (d <= 4).
JK additionally accepts a 2-dimensional piece of type (2,0)/(0,2) if V_B has a diagonal quotient by
H = prod mu_{e_j} (e_j | g_j = gcd(d, ch_j, exponents of variable j in S)) with sum e_j = d:  V_B/H is then a K3
surface with canonical singularities (proof in PROOFS.md K3-1), the piece contains its transcendental lattice T,
the piece is a constant Hodge structure (constant type on the block coset => finite monodromy), so T(K_s) is
constant and the flat transport T(K_0) -> T(K_s) is a rational Hodge isometry, algebraic by Buskin/Huybrechts.
Since a (2,0)-piece forces sum g_j <= d (otherwise V_B/H is a del Pezzo-type surface with p_g = 0), the test is
sum_j g_j == d.

Option fano3=True also accepts 3-dimensional pieces whose block threefold has a diagonal quotient with sum g_j > d
(klt Fano threefold quotient => level 1, as in J3); this is J3 for d > 4 and is reported separately ('J3q').
"""
import sys, os, pickle
from math import gcd
import numpy as np
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, '..', 'atlas-general'))
from components import Setting
from coverage_j import blocks, subgroup


def piece_info(st, S, B, a):
    d = st.d
    ab = [int(a[i]) for i in B]; s = sum(ab) % d
    ch = ab if s == 0 else ab + [d - s]
    dim = len(ch) - 2; p = sum(ch) // d - 1
    gs = []
    for k, c in enumerate(ch):
        g = gcd(d, c)
        if k < len(B):
            for m in S:
                g = gcd(g, m[B[k]])
        gs.append(g)
    return ab, ch, dim, p, gs


def covered_JK(st, S, Pidx, fano3=False, k3=True, f4=False):
    """returns (mask, kinds) ; kinds[t] = set of tags used ('K3', 'F3') for covered classes"""
    d, n = st.d, st.n
    bl = blocks(S, n)
    groups = {tuple(B): subgroup([tuple(m[i] % d for i in B) for m in S if any(m[i] for i in B)], d, len(B))
              for B in bl}
    out = np.zeros(len(Pidx), bool)
    kinds = [set() for _ in Pidx]
    for t, ai in enumerate(Pidx):
        a = st.C[ai]
        ok = True
        for B in bl:
            ab, ch, dim, p, gs = piece_info(st, S, B, a)
            if dim >= 5:
                ok = False; break
            if dim == 4:
                # pure (2,2) piece (checked below: constant middle type); every class algebraic on V_B
                # iff HC(H^4) for V_B: true if a diagonal quotient V_B/H is klt Fano (sum g > d) or d <= 5
                if f4 and p == 2 and (sum(gs) > d or d <= 5):
                    kinds[t].add('F4')
                elif p == 2 and sum(gs) == d:
                    kinds[t].add('K0'); ok = False; break
                else:
                    ok = False; break
            if dim == 2 and p != 1:
                if k3 and sum(gs) == d:
                    kinds[t].add('K3')
                else:
                    ok = False; break
            if dim == 3:
                if d <= 4:
                    kinds[t].add('J3')
                elif fano3 and sum(gs) > d:
                    kinds[t].add('F3')
                else:
                    ok = False; break
            types = set()
            for g in groups[tuple(B)]:
                c = [(x + y) % d for x, y in zip(ab, g)]
                if 0 in c:
                    continue
                cs = sum(c) % d
                ce = c if cs == 0 else c + [d - cs]
                if len(ce) != len(ch):
                    ok = False; break
                types.add(sum(ce) // d - 1)
            if not ok or len(types) > 1:
                ok = False; break
        out[t] = ok
    return out, kinds
