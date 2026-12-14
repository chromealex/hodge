# Hadamard X*Y in t (both swap involutions): check fixed points t=+-sqrt(kX kY) are singular/apparent.
import sys, flint, sympy as sp, itertools
from blocks import BLOCKS, coeffs
from guessop import guess
th,z=sp.symbols('theta t')
names=['A','B','C','D','E','F']
pairs=[(x,y) for i,x in enumerate(names) for y in names[i:]]
for X,Y in pairs:
    uX=coeffs(BLOCKS[X],160); uY=coeffs(BLOCKS[Y],160)
    a=[int(uX[n]*uY[n]) for n in range(160)]
    for J in range(1,9):
        ns=guess(a,J,4,20)
        if ns: break
    v=ns[0]
    P=[sum(v[j*5+d]*th**d for d in range(5)) for j in range(J+1)]
    lc=sp.factor(sum(sp.Poly(P[j],th).coeff_monomial(th**4)*z**j for j in range(J+1)))
    cX=BLOCKS[X][2]; cY=BLOCKS[Y][2]
    fp=sp.sqrt(sp.Rational(1,cX*cY))
    vals=[sp.simplify(lc.subs(z,s)) for s in (fp,-fp)]
    print(X,Y,'J',J,'lc',lc,'| fixed pts', fp, -fp, 'lc there', vals)
