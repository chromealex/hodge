import sympy as sp
from typeIII_disc import qmul,conj,trd
a,b,m1,m2,m3=sp.symbols('a b m1 m2 m3')
mu=(0,m1,m2,m3)
one=(1,0,0,0);J=(0,0,1,0);I=(0,1,0,0)
def E1(x,y): return trd(qmul(qmul(x,mu,a,b),conj(y),a,b))
s=sp.Symbol('s')  # s^2=a
B=[one,J]
M=sp.Matrix(2,2,lambda r,c: E1(qmul(I,B[r],a,b),B[c])+s*E1(B[r],B[c]))
print(M)
d=sp.expand(M.det()); d=sp.expand(d.subs(s**2,a)); print(sp.factor(d))
