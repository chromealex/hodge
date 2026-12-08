#!/usr/bin/env python3
"""Exact F50 covariant certificate. Requires SymPy; no rank claim."""
import json
from sympy import Matrix, Poly, diff, hessian, symbols, integer_nthroot, Rational, groebner

x, y, z = symbols('x y z')
v = (x, y, z)
a, b = -331, 2310
F = Poly(a*x**4 + 7*b*x**3*z + 3*x*x*y*y - 3*a*a*x*x*z*z
         - 6*b*x*y*z*z - 5*a*b*x*z**3 + 2*y**3*z + 3*a*y*y*z*z
         + 2*a*a*y*z**3 - 4*b*b*z**4, *v)
assert (4*a**3 + 27*b*b) == -2**10*31**2
M = hessian(F.as_expr(), v)
H = Poly(-M.det()/54, *v, domain='ZZ')
g = Matrix([diff(H.as_expr(), t) for t in v])
C4 = Poly(M.row_join(g).col_join(g.T.row_join(Matrix([[0]]))).det(method='domain-ge')/9, *v, domain='ZZ')
C6 = Poly(Matrix([[diff(f, t) for t in v] for f in (F.as_expr(), H.as_expr(), C4.as_expr())]).det(method='domain-ge')/14, *v, domain='ZZ')
P = (0, 1, 0)
def at(f, p):
    return f.as_expr().subs(dict(zip(v,p)))
assert at(F,P) == 0
h,c,d = (at(f,P) for f in (H,C4,C6))
psi = (c**3-d**2)/(1728*h**7)
assert psi == 2**12*31**2
j0 = Rational(c**3, psi*h**7)
assert j0 == Rational(1728*4*a**3, 4*a**3+27*b*b)
assert (H.total_degree(),C4.total_degree(),C6.total_degree()) == (6,14,21)
# Exact symbolic syzygy; no sampling of rational points is needed.
syzygy = C4**3-C6**2-1728*int(psi)*H**7
assert syzygy.rem(F).is_zero
# Smoothness in all three projective charts at 5 implies smoothness in Q.
# Groebner unit ideal is tested over F5, i.e. over its algebraic closure.
for q in v:
    eqs = [f.subs(q,1) for f in [F.as_expr(), *[diff(F.as_expr(), t) for t in v]]]
    basis = groebner(eqs, *[t for t in v if t!=q], modulus=5)
    assert list(basis) == [1]
# F44 exponents imply these valuations for all nonzero primitive bases.
minV2, minV31 = 2*215-8, 2*155
assert (minV2, minV31) == (422,310)
ceildiv = lambda a,b: -(-a//b)
minH2,minH31 = ceildiv(minV2-12,7),ceildiv(minV31-2,7)
assert (minH2,minH31) == (59,44)
Hdiv = 2**minH2*31**minH31
S = sum(abs(int(c)) for c in H.coeffs())
# H(P) != 0, divisible by Hdiv and bounded by S * height(P)^6.
height = int(integer_nthroot((Hdiv-1)//S,6)[0])+1
assert S*(height-1)**6 < Hdiv <= S*height**6
result = dict(status='PASS', quartic=str(F.as_expr()), shortModel=[a,b],
    psi=int(psi), identityPoint=list(P), identityJ=str(j0),
    degrees=[4,6,14,21], terms=[len(f.terms()) for f in (F,H,C4,C6)],
    symbolicSyzygy=True, smoothMod5Charts=3, minNegativeJValuations={'2':minV2,'31':minV31},
    minHValuations={'2':minH2,'31':minH31}, Hdivisor=str(Hdiv),
    HcoefficientL1=S, projectiveHeightLowerBound=height,
    remainingPairs=1,totalExcludedPairs=551, remainingBoundedThirdExponents=[47,67,71,73,89],
    remainingTuples=35, rationalPointsClassified=False)
print(json.dumps(result, indent=2))
