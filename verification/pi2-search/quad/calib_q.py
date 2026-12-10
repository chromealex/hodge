from math import comb
from qsc import qtest
from sc import primes_between
import sys; sys.path.insert(0,'..')
P=primes_between(11,300)
b=[comb(2*n,n)**4*comb(3*n,n) for n in range(300)]
# z0 = ((5 sqrt5 - 11)/8)^3 / 1728 ; (5w-11)^3 = A + B w
a0,b0=-11,5
A,B=1,0
for _ in range(3): A,B=A*a0+B*b0*5, A*b0+B*a0
print('cube',A,B)
print('AG 5~', qtest(b,5,A,B,512,P))
print('control', qtest(b,5,A+1,B,512,P))
