from fractions import Fraction as Q
from math import factorial
import numpy as np
import sympy as sp

entries=rows=casimir=counts=spec=0
samples=[]
for d in range(2,41):
    n=d-1
    f=[factorial(i) for i in range(4*d)]
    D=[Q(f[n-k]*f[k]**2,f[n+k+1]) for k in range(d)]
    R=[]
    for k in range(d):
        row=[]
        for l in range(d):
            a=sum((Q((-1)**z*f[z+1],f[z-n-k]**2*f[z-n-l]**2*f[2*n-z]*f[n+k+l-z]**2) for z in range(n+max(k,l),min(2*n,n+k+l)+1)),Q(0))
            v=(2*k+1)*(2*l+1)*(D[k]*D[l]*a)**2
            assert 0<=v<=Q((2*k+1)*(2*l+1),d*d)
            row.append(v);entries+=1
        R.append(row)
    v=[Q(k*(k+1))-Q(n*(n+2),3) for k in range(d)]
    assert sum(v)==0
    for k in range(d):
        assert sum(R[k])==1 and all(R[k][l]==R[l][k] for l in range(d));rows+=1
        assert sum(R[k][l]*v[l] for l in range(d))==-v[k]/2;casimir+=1
    L=0
    while 8*(L+1)**3<=d*d:L+=1
    for k in range(L):assert sum(R[k][:L])<=Q(1,4)
    t=int(n%2==0); c=int(n%3==0)-int(n%3==1)
    plus=Q(d+3*t+2*c,6); minus=Q(d-3*t+2*c,6); std=Q(d-c,3)
    assert all(x.denominator==1 and x>=0 for x in (plus,minus,std))
    assert plus+minus+2*std==d and plus-minus==t and plus+minus-std==c
    weights=[n-2*r for r in range(d)]
    assert sum(3*x+y==0 for x in weights for y in weights)-sum(3*x+y==2 for x in weights for y in weights)==c
    counts+=1
    eig=np.linalg.eigvalsh(np.array(R,dtype=float))
    r=max(abs(eig[0]),abs(eig[-2]))
    assert abs(eig[0]+.5)<1e-12 and abs(eig[-1]-1)<1e-12
    assert 1-r*r+1e-12>=max(1/d**2,(2*L+1)/(5*d*d));spec+=1
    if d in (2,3,4,8,16,20,30,40): samples.append((d,float(eig[0]),float(eig[-2]),int(plus*plus+minus*minus+std*std)))
    if d==4:
        mat=sp.Matrix([[sp.Rational(x.numerator,x.denominator) for x in row] for row in R]); x=sp.Symbol('x')
        assert sp.expand(mat.charpoly(x).as_expr()-(x-1)*(2*x+1)*(200*x*x-86*x-9)/400)==0
print(dict(status='PASS',entries=entries,rows=rows,casimir=casimir,character_checks=counts,spectral_checks=spec,d4_characteristic_check=1,samples=samples))
