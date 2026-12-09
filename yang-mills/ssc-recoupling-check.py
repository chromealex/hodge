from fractions import Fraction as Q
from math import factorial as fac
from sympy.physics.wigner import wigner_6j
from sympy import Rational
import numpy as np

entries=rows=minor=independent=cycles=0
samples=[]
for d in range(2,21):
    n=d-1
    def delta(k):
        return Q(fac(n-k)*fac(k)**2,fac(n+k+1))
    def coeff(k,l):
        a=sum((Q((-1)**z*fac(z+1),fac(z-n-k)**2*fac(z-n-l)**2*fac(2*n-z)*fac(n+k+l-z)**2) for z in range(n+max(k,l),min(2*n,n+k+l)+1)),Q(0))
        return (2*k+1)*(2*l+1)*(delta(k)*delta(l)*a)**2
    B=[[coeff(k,l) for l in range(d)] for k in range(d)]
    for k in range(d):
        assert sum(B[k])==1 and sum(B[l][k] for l in range(d))==1 and B[0][k]==Q(2*k+1,d*d)
        rows+=1
        for l in range(d):
            assert B[k][l]>=0 and B[k][l]==B[l][k]
            entries+=1
            val=sum(B[r][k]*B[r][l] for r in range(d))
            assert val>=Q((2*k+1)*(2*l+1),d**4)
            minor+=1
            if d<=8:
                j=Rational(n,2)
                v=(2*k+1)*(2*l+1)*wigner_6j(j,j,k,j,j,l)**2
                assert Rational(B[k][l].numerator,B[k][l].denominator)==v
                independent+=1
    arr=np.array(B,dtype=float)
    sv=np.linalg.svd(arr,compute_uv=False)[1]
    assert sv**2<=1-1/d**2+1e-12
    if d in (2,3,4,8,12,20):
        samples.append((d,float(sv),float(1-sv)))
    A={(a,n-a,c,n-c):(-1)**(a+c) for a in range(d) for c in range(d)}
    Bp={(a,b,n-a,n-b):(-1)**(a+b) for a in range(d) for b in range(d)}
    Cp={(a,b,n-b,n-a):(-1)**(a+b) for a in range(d) for b in range(d)}
    def ip(x,y):
        return Q(sum(v*y.get(k,0) for k,v in x.items()),d*d)
    assert ip(A,Bp)==Q(1,d) and ip(A,Cp)==Q((-1)**n,d) and ip(Bp,Cp)==Q(1,d)
    assert ip(A,Bp)*ip(Bp,Cp)*ip(Cp,A)==Q((-1)**n,d**3)
    cycles+=1
print(dict(status="PASS",entries=entries,rows=rows,minorization=minor,independent_sympy=independent,sign_cycles=cycles,svd_checks=19,samples=samples))
