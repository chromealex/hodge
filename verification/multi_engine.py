"""Cycle engine for multi-parameter monomial families of Fermat sextics in P^5.

Family: F_s = sum x_i^6 + sum_j s_j x^{m_j}. A cycle family is given by
G = [A1,B1,A2,B2,A3,B3] (polynomials in X, the s_j and auxiliary parameters) and
rels = {aux: polynomial relation in aux and s}. The engine checks
F_s = sum A_i B_i modulo rels with all s_j symbolic, computes the Villaflor class
at s = 0 on every branch (mod a split prime), closes it under the torus mu_6^6
(each g maps the member over s to that over g.s, so g.S is again a family) and
under the coordinate permutations preserving {m_j}, and compares with the exact
persistent characters of persistence.py.
"""
from itertools import permutations
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import cycle_engine as ce
from persistence import persistent_characters
from sympy import expand, Integer, symbols

X = ce.X
D = 6


def family_F(monos, s):
    F = sum(v**D for v in X)
    for m, sj in zip(monos, s):
        term = sj
        for v, e in zip(X, m):
            term *= v**e
        F += term
    return expand(F)


def run(monos, families):
    s = symbols(f's0:{len(monos)}')
    persistent = set(persistent_characters(D, 6, monos))
    perms = [p for p in permutations(range(6))
             if {tuple(m[p[i]] for i in range(6)) for m in monos} == set(map(tuple, monos))]
    report, union = {}, set()
    for name, fam in families.items():
        G, rels = fam(s)
        assert ce.reduce_rel(family_F(monos, s) - sum(G[2*i]*G[2*i+1] for i in range(3)), rels) == 0, name
        zero = {sj: Integer(0) for sj in s}
        fam0 = lambda tt, G=G, rels=rels: ([g.subs(zero) for g in G],
                                           {v: expand(r.subs(zero)) for v, r in rels.items()})
        chars, p = ce.fermat_characters(D, fam0)
        S = {tuple(a[q[i]] for i in range(6)) for a in chars for q in perms}
        report[name] = {'characters': len(S), 'outside_persistent': len(S - persistent)}
        union |= S
    report['total'] = {'persistent': len(persistent), 'covered': len(union & persistent),
                       'outside': len(union - persistent)}
    return report
