# Reviewer: independent high-precision check of pi2-search #11 (CYDB 7.18): sum C(2n,n) a_n (16n^2-1) (-1/3072)^n = 12 sqrt3/pi^2
import json, sys
from fractions import Fraction
from math import comb
from mpmath import mp, mpf, sqrt, pi
ops=json.load(open(sys.argv[1]))
o=next(x for x in ops if x.get('new_number')=='7.18')
c=list(map(int,o['operator'].split())); ordr,deg=c[0],c[1]; c=c[2:]
P=[c[5*j:5*j+5] for j in range(deg+1)]   # x^j * sum_i P[j][i] theta^i
def ev(p,t): return sum(p[i]*t**i for i in range(5))
N=700; a=[Fraction(1)]
for n in range(1,N):
    s=sum(ev(P[j],n-j)*a[n-j] for j in range(1,deg+1) if n-j>=0)
    a.append(-s/ev(P[0],n))
assert all(x.denominator==1 for x in a)
sol=list(map(int,o['sol'].split())); assert [int(x) for x in a[:len(sol)]]==sol, "sol mismatch"
mp.dps=120; z=mpf(-1)/3072; s=mpf(0)
for n in range(N): s+=comb(2*n,n)*int(a[n])*z**n*(16*n*n-1)
print('log10|S - 12sqrt3/pi^2| =', float(mp.log10(abs(s-12*sqrt(3)/pi**2))))
