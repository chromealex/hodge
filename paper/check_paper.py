"""Checks the explicit formulas of paper/dwork-hodge.tex (Lemma 6.1 and Prop. 5.1).
Uses verification/cycle_span.py for the family equations. Run: python3 paper/check_paper.py"""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'verification'))
import cycle_span as cs
from sympy import expand, Poly, symbols
from collections import Counter
from itertools import permutations
x0, x1, x2, x3, x4, x5 = X = cs.X
lam, al, im, r, d = cs.lam, cs.al, cs.im, cs.r, cs.d
Dl = lambda u, v, w: (u-v)*(u-w)*(v-w)
claimed = {
 'I': 864*lam*Dl(x0**2, x1**2, x2**2)*Dl(x3**2, x4**2, x5**2),
 'II': 648*im*al*(x2-x3)*(x4-x5)*(x2*x3-x4*x5)*(x2**2+x2*x3+x3**2)*(x4**2+x4*x5+x5**2)
       * sum(x0**(4-j)*(al*x1)**j for j in range(5)),
 'C': -432*d*r*x0*(x1-x2)*(x0**2+r*x1*x2)*(x1**2+x1*x2+x2**2)*Dl(x3**2, x4**2, x5**2),
}
cs.check_identities(0); cs.check_identities(symbols('t'))
for name, (G, rels) in cs.families(0).items():
    D = cs.jac_det(G)
    red = sum(c*Poly({e: 1}, *X).as_expr() for e, c in D.terms() if max(e) <= 4)
    assert cs.reduce_rel(red - claimed[name], rels) == 0, name
    assert all(max(e) <= 4 for e in Poly(expand(claimed[name]), *X).monoms()), name
    ms = Counter(tuple(sorted(a+1 for a in e)) for e in Poly(expand(claimed[name]), *X).monoms())
    print(name, 'determinant ok; multisets', sorted(ms))
print('all paper formulas ok')
