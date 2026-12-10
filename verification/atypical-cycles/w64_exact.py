# Exact check of a surface S64 in Z_c, c = 1/729 (w = 64, psi = 1/2) on M_{0,5} (points 0,1,inf,tau,t),
# and of the symmetry of S1 (orbit of the stabiliser S_4 of the point t).
from sympy import *
import itertools
tau,t=symbols('tau t')
z=[0,1,None,tau,t]
pairs=[(a,b) for a in range(5) for b in range(a+1,5)]
def mono(h):
    r=Integer(1)
    for (a,b),v in zip(pairs,h):
        if a==2 or b==2: continue
        r*=(z[b]-z[a])**v
    return r
orb=[(-1, -1, 2, 0, 1, -1, 1, 0, 0, -1), (-1, -1, 2, 0, 1, 0, 0, -1, 1, -1), (-1, 2, -1, 0, -1, 1, 1, 0, -1, 0), (-1, 2, -1, 0, 0, 1, 0, -1, -1, 1), (2, -1, -1, 0, -1, 0, -1, 1, 1, 0), (2, -1, -1, 0, 0, -1, -1, 1, 0, 1)]
ms=[mono(h) for h in orb]
a=symbols('a0:6')
expr=together(sum(ai*mi for ai,mi in zip(a,ms))-1)
num=Poly(numer(expr),tau,t)
sol=solve(num.coeffs(),a,dict=True)
print('solutions',sol)
s=sol[0]; u=[simplify(s[ai]*mi) for ai,mi in zip(a,ms)]
print('u =',[factor(x) for x in u])
print('sum u =',simplify(sum(u)),' prod u =',simplify(prod(u)))
J=Matrix([[diff(log(x),v) for v in (tau,t)] for x in u]); print('rank',J.subs({tau:Rational(3,7),t:Rational(-2,5)}).rank())
