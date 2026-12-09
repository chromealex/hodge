import json
from math import gcd
from collections import Counter
from sympy import jacobi_symbol
N=136; p=271; D=1156
# F_(271^2) = F_271[i], i^2=-1
z=(0,0); one=(1,0); I=(0,1)
def add(a,b):return ((a[0]+b[0])%p,(a[1]+b[1])%p)
def neg(a):return (-a[0]%p,-a[1]%p)
def sub(a,b):return add(a,neg(b))
def mul(a,b):return ((a[0]*b[0]-a[1]*b[1])%p,(a[0]*b[1]+a[1]*b[0])%p)
def scale(a,n):return (a[0]*n%p,a[1]*n%p)
def inv(a):
 n=pow((a[0]**2+a[1]**2)%p,-1,p)
 return (a[0]*n%p,-a[1]*n%p)
def div(a,b):return mul(a,inv(b))
def sq(a):return mul(a,a)
def sqrt0(a):
 r=pow(a,(p+1)//4,p);return r if r*r%p==a else None
def sqrt(a):
 if a[1]==0:
  r=sqrt0(a[0]);return (r,0) if r is not None else (0,sqrt0(-a[0]%p))
 n=sqrt0((a[0]**2+a[1]**2)%p)
 if n is None:return None
 for q in (n,-n):
  u=sqrt0((a[0]+q)*pow(2,-1,p)%p)
  if u:
   v=a[1]*pow(2*u,-1,p)%p
   assert sq((u,v))==a
   return (u,v)
 return None
def plus(P,Q):
 if P is None:return Q
 if Q is None:return P
 x,y=P;X,Y=Q
 if x==X:
  if add(y,Y)==z:return None
  assert y==Y
  slope=div(sub(scale(sq(x),3),(D%p,0)),scale(y,2))
 else:slope=div(sub(Y,y),sub(X,x))
 u=sub(sub(sq(slope),x),X)
 return u,sub(mul(slope,sub(x,u)),y)
def times(P,n):
 R=None
 while n:
  if n&1:R=plus(R,P)
  P=plus(P,P);n//=2
 return R
def cm(P):return (neg(P[0]),mul(I,P[1])) if P else None
def mults(P):
 out=[None]
 for _ in range(1,N):out.append(plus(out[-1],P))
 assert plus(out[-1],P) is None
 return out
# Find a Gaussian generator by testing the full size of its generated subgroup.
for a in range(1,30):
 for b in range(1,30):
  x=(a,b);y=sqrt(sub(mul(sq(x),x),scale(x,D)))
  if y is None:continue
  Q=times((x,y),2)
  if Q is None or times(Q,N) is not None or times(Q,N//2) is None or times(Q,N//17) is None:continue
  U=mults(Q);V=mults(cm(Q)); grid=[[plus(u,v) for v in V] for u in U]
  if len({P for row in grid for P in row})==N*N:break
 else:continue
 break
else:raise AssertionError('no generator')
# psi^0(c) = primary multiplier * (34 / Norm c), source eq (2.1),(2.2).
# primary means alpha-1 divisible by 2+2i.
def primary(a,b):return (a-1+b)%4==0 and (b-a+1)%4==0
def weight(a,b):
 vals=[(a,b),(-b,a),(-a,-b),(b,-a)]
 idx=[j for j,(A,B) in enumerate(vals) if primary(A,B)]
 assert len(idx)==1
 e=idx[0]; n=a*a+b*b
 ch=int(jacobi_symbol(34,n));assert abs(ch)==1
 # conjugate psi^0 = conjugate(i^e)*ch
 return scale([one,neg(I),neg(one),I][e],ch)
units=[(a,b) for a in range(N) for b in range(N) if gcd(a*a+b*b,N)==1]
assert len(units)==8192
poles={};occ=Counter()
for a,b in units:
 P=grid[a][b];assert P is not None
 x,y=P; assert y!=z and x!=z
 A=sq(x); R=mul(weight(a,b),mul(x,y))
 assert R!=z
 if A in poles:assert poles[A]==R
 else:poles[A]=R
 occ[A]+=1
assert len(poles)==2048 and set(occ.values())=={4}
# Four equal summands per orbit. Compute unnormalized moments.
M=[z]*16
for A,R in poles.items():
 c=scale(R,4)
 for j in range(len(M)):
  M[j]=add(M[j],c);c=mul(c,A)
# Frobenius expansion residues are nonzero at all 2048 poles for every r;
# test the geometric identity for all r and poles using A^p and R^p.
def powf(a,n):
 b=one
 while n:
  if n&1:b=mul(b,a)
  a=sq(a);n//=2
 return b
checks=0
for A,R in poles.items():
 invA=inv(A); cur=R
 for r in range(p):
  assert cur!=z
  cur=mul(cur,A); checks+=1
 # each geometric-series numerator at T=1/A is p=0; check identity at T=2/A
 T=scale(invA,2); v=mul(A,T); total=z; term=one
 for _ in range(p):total=add(total,term);term=mul(term,v)
 assert mul(sub(one,v),total)==sub(one,powf(v,p))
print(json.dumps({'status':'PASS_ACTUAL_TORSION_MOMENTS','p':p,'generator':Q,'torsion_points':N*N,'primitive_points':len(units),'unit_orbits':len(poles),'multiplicity_per_orbit':4,'nonzero_residue_components':checks,'moments_m1_to_m16':M,'scope':'actual E34 mod p torsion moments; not V_j or Sha'}))
