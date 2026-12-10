from fractions import Fraction as F
from math import gcd,isqrt
import json
A=-1156
p=61
M=p**3
m=p**4
P=(F(-16),F(120)); Q=(F(-2),F(48))
def add(P,Q):
    if P is None:return Q
    if Q is None:return P
    x,y=P; u,v=Q
    if x==u and y==-v:return None
    s=(3*x*x+A)/(2*y) if x==u else (v-y)/(u-x)
    X=s*s-x-u
    return X,s*(x-X)-y
def times(P,n):
    R=None
    while n:
        if n&1:R=add(R,P)
        n//=2
        if n:P=add(P,P)
    return R
def h(P,N):
    x,y=times(P,N)
    a,d2=x.numerator,x.denominator;b,d3=y.numerator,y.denominator
    d=isqrt(d2)
    assert d*d==d2 and d**3==d3 and gcd(a,d)==gcd(b,d)==1
    assert b*b==a**3+A*a*d**4 and d%p==0
    for l in (2,17):
        assert d%l==0 or (2*b)%l!=0 or (3*a*a+A*d**4)%l!=0
    u=-a*pow(b,-1,m)%m; w=pow(u,p-1,m)-1
    assert w%p==0
    return (w//p-w*w//p*pow(2,-1,M)+w**3//p*pow(3,-1,M))*pow((p-1)*N*N,-1,M)%M
N=1+sum((y*y-x*x*x-A*x)%p==0 for x in range(p) for y in range(p)); assert N==72
pts=[P,Q,add(P,Q)]
hs=[h(T,N) for T in pts]
assert hs==[h(T,2*N) for T in pts]
c=(hs[2]-hs[0]-hs[1])*pow(2,-1,M)%M
det=(hs[0]*hs[1]-c*c)%M
assert det%p==0 and det%p**2!=0
print(json.dumps(dict(p=p,N=N,modulus=M,heights=hs,cross=c,det=det,detOverPModP=det//p%p,scaling=True)))
