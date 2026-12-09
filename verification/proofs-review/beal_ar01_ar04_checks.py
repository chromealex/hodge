# Independent checks for Beal AR01 sec.8 (Lattes-type map) and AR04 (involution, height formula, explicit family).
from sympy import symbols, factor, diff, Rational
from math import gcd
t=symbols('t'); f=(t-1)*(t+1)**3/(2*t-1)**3
assert str(factor(f-1))=='t*(t - 2)**3/(2*t - 1)**3'
print('AR01 f-1 =',factor(f-1),'; f\' =',factor(diff(f,t)))

def F(n,x,y):
    a,b=y-x,(n-1)*x+y; g=gcd(a,n); return (a//g,b//g,(a+b)//g),g
cnt=0
for x in range(1,60):
    for y in range(x+1,120):
        if gcd(x,y)!=1: continue
        for n in range(2,40):
            (d,u,w),g=F(n,x,y); m=n//g
            assert (u,w)==(m*x+d,m*x+2*d) and gcd(d,m)==1
            assert w-(x+y)==(m-2)*x+(2-g)*d
            # involution
            (x2,y2,_),_=F(n,d,u); assert (x2,y2)==(x,y); cnt+=1
print('AR04 normal form / height / involution checked on',cnt,'cases')
# explicit family: x=125, b=5 mod 27, 6 mod 121, 1 mod 5, b even
import itertools
M=2*27*121*5
for b in [bb for bb in range(2,10*M) if bb%2==0 and bb%27==5 and bb%121==6 and bb%5==1][:5]:
    x,y=125,b**3; N=y-x; assert N%27==0; g=N//27
    (d,u,w),gg=F(g,x,y); assert gg==g and (d,u,w)==(27,152,179)
    z=x+y; assert z%11==0 and z%121!=0 and y%8==0
print('AR04 explicit CRT family -> (27,152,179) OK')
