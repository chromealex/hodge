# AC-3: closed form of S1.  For 4 points x1..x4:  sum_{i<j} (xi-xj)^4 / ((xi-xk)(xi-xl)(xj-xk)(xj-xl)) = 10,
# {k,l} = complement of {i,j}; product of the 6 terms = 1.  So u_ij = term/10 maps (x1..x4)/Aff -> Z_{5/3}.
# Also the 3-point analogue: sum over pairs (xi-xj)^2/((xi-xk)(xj-xk)) = -3 (cf. Fermat cubic identity).
from sympy import symbols, simplify, factor, prod, Rational
from itertools import combinations
x=symbols('x1:5')
def term(i,j,pts):
    k,l=[m for m in pts if m not in (i,j)]
    return (x[i]-x[j])**4/((x[i]-x[k])*(x[i]-x[l])*(x[j]-x[k])*(x[j]-x[l]))
T=[term(i,j,range(4)) for i,j in combinations(range(4),2)]
print('sum =',simplify(sum(T)),' prod =',simplify(prod(T)))
T3=[(x[i]-x[j])**2/((x[i]-x[k])*(x[j]-x[k])) for (i,j,k) in [(0,1,2),(0,2,1),(1,2,0)]]
print('3-point sum =',simplify(sum(T3)),' prod =',simplify(prod(T3)))
