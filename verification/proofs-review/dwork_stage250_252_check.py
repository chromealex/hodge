import sympy as sp
z=sp.symbols('z'); N=14
from fractions import Fraction as Fr
def coeffs(j):
    a=[Fr(1)]
    for n in range(1,N):
        num=(6*(n-1)+j+1)**5; den=1
        for k in range(5): den*=(6*n+j-k)
        a.append(a[-1]*Fr(num,den))
    return a
A=[coeffs(j) for j in range(5)]
# factorial formula
import math
for j in range(5):
    for n in range(N):
        p=1
        for r in range(n): p*=(6*r+j+1)**6
        assert A[j][n]==Fr(math.factorial(j)*p, math.factorial(6*n+j)), (j,n)
# check ODE in t for G_j=t^j A_j(t^6): theta(theta-1)..(theta-4) G = t^6 (theta+1)^5 G
for j in range(5):
    for n in range(1,N):
        e=6*n+j; lhs=A[j][n]; 
        for k in range(5): lhs*= (e-k)
        rhs=A[j][n-1]*(6*(n-1)+j+1)**5
        assert lhs==rhs
# F_ij = (j+D)^i A_j, D=6z d/dz : on z^n coefficient multiplies by (j+6n)^i
J=[1,-4,6,-4,1]
def F(i,j): return [A[j][n]*(j+6*n)**i for n in range(N)]
def mul(a,b): return [sum(a[k]*b[n-k] for k in range(n+1)) for n in range(N)]
def H(i,k): 
    s=[Fr(0)]*N
    for j in range(5):
        m=mul(F(i,j),F(k,4-j))
        s=[s[n]+J[j]*m[n] for n in range(N)]
    return s
ser=lambda f: [sp.Rational(c) for c in sp.Poly(sp.series(f,z,0,N).removeO(),z).all_coeffs()[::-1]]+[0]*N
for (i,k) in [(0,0),(0,1),(1,1),(0,2),(1,2),(0,3)]:
    assert all(c==0 for c in H(i,k)), (i,k)
g=24/(1-z)
for (i,k,f) in [(0,4,g),(1,3,-g),(2,2,g)]:
    s=ser(f)[:N]; assert [sp.Rational(c.numerator,c.denominator) for c in H(i,k)]==s,(i,k)
print("factorial formula, ODE, isotropy H00=H01=H11=H02=H12=H03=0, H04=g,H13=-g,H22=g with g=24/(1-z): OK to z^%d"%(N-1))
# Gamma normalization: Gamma((j+1)/6)^6 / (pi^3 R^(2-j)) rational?
import mpmath as mp
mp.mp.dps=40
R=mp.gamma(mp.mpf(1)/3)**6/mp.pi**3
for j in range(5):
    v=mp.gamma(mp.mpf(j+1)/6)**6/(mp.pi**3*R**(2-j))
    print(j, v, mp.identify(v))
