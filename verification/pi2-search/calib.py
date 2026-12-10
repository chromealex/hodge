from sc import *
from math import comb
import time
N=400
C=lambda n,k: comb(n,k)
tests = {
 'G3 -1/4':([C(2*n,n)**5 for n in range(N)], Fraction(-1,4096)),
 'G3 -1/2^10':([C(2*n,n)**5 for n in range(N)], Fraction(-1,2**20)),
 'Aalpha':([C(2*n,n)**2*sum(C(n,i)**2*C(2*i,i)*C(2*n-2*i,n-i) for i in range(n+1)) for n in range(N)], Fraction(-1,2**8)),
 'Atheta':([C(2*n,n)**2*sum(16**(n-i)*C(2*i,i)**3*C(2*n-2*i,n-i) for i in range(n+1)) for n in range(N)], Fraction(-1,2**13)),
 'sextic -1/80^3':([C(2*n,n)**2*C(3*n,n)**2*C(6*n,3*n) for n in range(N)], Fraction(-1,2**18*3**6*5**3)),
 'G7':([C(2*n,n)**3*C(4*n,2*n)*C(8*n,4*n) for n in range(N)], Fraction(1,2**18*7**4)),
 'control G3 -1/5000':([C(2*n,n)**5 for n in range(N)], Fraction(-1,5000)),
 'control Aalpha -1/300':([C(2*n,n)**2*sum(C(n,i)**2*C(2*i,i)*C(2*n-2*i,n-i) for i in range(n+1)) for n in range(N)], Fraction(-1,300)),
}
P=primes_between(11,200)
for k,(b,z) in tests.items():
    t=time.time(); r=lattice_test(b,z,P); print(k, r, round(time.time()-t,3))
