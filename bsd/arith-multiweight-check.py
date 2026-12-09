from fractions import Fraction as F
from itertools import product
import json
import sympy as s
x=s.symbols('x')
Y=s.symbols('Y1:4')
P=s.interpolate(list(zip((1,2,3),Y)),x).expand()
assert P == s.expand(3*Y[0]-3*Y[1]+Y[2]+(-5*Y[0]+8*Y[1]-3*Y[2])*x/2+(Y[0]-2*Y[1]+Y[2])*x*x/2)
checks=0
for p in (7,11,19,23,31,43,47,59):
 for m in range(3,(p+1)//2+1):
  n=2*m-3
  det=1
  for i in range(1,n+1):
   det=det*i*i%p
   for j in range(i+1,n+1): det=det*(j-i)%p
  assert det!=0
  checks+=1
# Exact illustrative polynomials: model only, not actual Hecke values.
p=11; mod=p**4
rows=0; rescued=0; cubic_only=0
for a,b,c in product(range(p*p),range(p),range(p)):
 b2=p*p*a;b3=p**3*b;b4=p**3*c
 vs=[(b2*j*j+b3*j**3+b4*j**4)%mod for j in (1,2,3)]
 ys=[v*pow(j*j,-1,mod)%mod for j,v in enumerate(vs,1)]
 inv2=pow(2,-1,mod)
 out=[(3*ys[0]-3*ys[1]+ys[2])%mod,((-5*ys[0]+8*ys[1]-3*ys[2])*inv2)%mod,((ys[0]-2*ys[1]+ys[2])*inv2)%mod]
 assert out==[b2,b3,b4]
 assert (not any(vs))==(not any(out))
 if vs[0]==0 and any(vs[1:]): rescued+=1
 if b2==0 and any(vs): cubic_only+=1
 rows+=1
C=s.symbols('C1:5'); poly=s.expand(sum(C[i-1]*s.prod(x-k for k in range(i)) for i in range(1,5)))
assert [poly.coeff(x,i) for i in range(1,5)]==[C[0]-C[1]+2*C[2]-6*C[3],C[1]-3*C[2]+11*C[3],C[2]-6*C[3],C[3]]
print(json.dumps(dict(status='PASS_EXACT_MULTIWEIGHT_MODEL',vandermonde_checks=checks,model_rows=rows,model_rescues=rescued,model_nonzero_higher_only=cubic_only,actual_critical_values=0,new_primary_closures=0)))
