import math, json, sys
from fractions import Fraction
from math import gcd
N=34; M=3400; p=5

def prime(l):
 return l>1 and all(l%d for d in range(2,math.isqrt(l)+1))
def compute(a,b):
 l=a*a+b*b
 assert prime(l) and a%M==1 and b%M==0
 i=-a*pow(b,-1,l)%l; assert i*i%l==l-1
 def add(P,Q):
  if P is None:return Q
  if Q is None:return P
  x,y=P; X,Y=Q
  if x==X:
   if (y+Y)%l==0:return None
   s=(3*x*x-N*N)*pow(2*y,-1,l)%l
  else:s=(Y-y)*pow(X-x,-1,l)%l
  u=(s*s-x-X)%l;v=(s*(x-u)-y)%l
  return u,v
 def sm(k,P):
  if k<0:return sm(-k,(P[0],-P[1]%l)) if P else None
  Q=None
  while k:
   if k&1:Q=add(Q,P)
   P=add(P,P);k//=2
  return Q
 def ip(P):return (-P[0]%l,i*P[1]%l) if P else None
 def gaussian(a,b,P):return add(sm(a,P),sm(b,ip(P)))
 def valid(P):return P is None or (P[1]**2-P[0]**3+N*N*P[0])%l==0
 # Frobenius psi=a+bi because primary, twist is split (a=1 and b=0 modulo 68).
 order=(a-1)**2+b*b
 # Find a cyclic O_K/M-generator using projection by CM Frobenius-1/M.
 # This Gaussian cofactor maps E(F_l) onto E[M].
 def points():
  # l=1 mod 4, Tonelli-Shanks
  Q=l-1;s=0
  while Q%2==0:Q//=2;s+=1
  z=2
  while pow(z,(l-1)//2,l)!=l-1:z+=1
  for x in range(1,10000):
   v=(x*x*x-N*N*x)%l
   if not v:continue
   if pow(v,(l-1)//2,l)!=1:continue
   c=pow(z,Q,l);t=pow(v,Q,l);R=pow(v,(Q+1)//2,l);e=s
   while t!=1:
    j=1;tt=t*t%l
    while tt!=1:j+=1;tt=tt*tt%l
    d=pow(c,1<<(e-j-1),l);R=R*d%l;t=t*d*d%l;c=d*d%l;e=j
   yield x,R
 # all Gaussian primes dividing M; test each E[M/q] not annihilating the generator
 divs=[(M//2,M//2),(M*2//5,-M//5),(M*2//5,M//5),(M*4//17,-M//17),(M*4//17,M//17)]
 for U in points():
  P=gaussian((a-1)//M,b//M,U)
  assert valid(P) and sm(M,P) is None
  if P is not None and all(gaussian(c,d,P) is not None for c,d in divs):break
 else:raise ValueError('no generator')
 def line(U,V,X):
  assert U and V and X
  x,y=U;u,v=V;xx,yy=X
  W=add(U,V)
  if W is None:return (xx-x)%l
  m=((3*x*x-N*N)*pow(2*y,-1,l) if U==V else (v-y)*pow(u-x,-1,l))%l
  return (yy-y-m*(xx-x))*pow(xx-W[0],-1,l)%l
 def miller(n,U,X):
  v=1;R=U
  for digit in bin(n)[3:]:
   v=v*v*line(R,R,X)%l;R=add(R,R)
   if digit=='1':v=v*line(R,U,X)%l;R=add(R,U)
  assert R is None and v
  return v
 # normalize the O/M generator using the quadratic Gauss sum and the rational E1[pi^3] generator.
 zM=miller(M,P,ip(P))*pow(miller(M,ip(P),P),-1,l)%l
 assert pow(zM,M,l)==1 and all(pow(zM,M//r,l)!=1 for r in (2,5,17))
 zD=pow(zM,M//136,l)
 gn=sum(((1 if t%8 in (1,7) else -1)*(1 if pow(t%17,8,17)==1 else -1))*pow(zD,t,l) for t in range(136) if gcd(t,136)==1)%l
 rootN=gn*pow(2,-1,l)%l; assert rootN*rootN%l==N
 target=(N*i%l,N*rootN*(1-i)%l)
 for rotations in range(4):
  if gaussian(-M//4,-M//4,P)==target:break
  P=ip(P)
 else:raise ValueError('orientation')
 assert miller(M,P,ip(P))*pow(miller(M,ip(P),P),-1,l)%l==zM
 # check direct pairing against independently shifted divisor expression.
 for R in points():
  try:
   v=miller(M,P,add(ip(P),R))*pow(miller(M,P,R),-1,l)%l
   Rn=(R[0],-R[1]%l)
   w=miller(M,ip(P),add(P,Rn))*pow(miller(M,ip(P),Rn),-1,l)%l
  except (ValueError,AssertionError,TypeError):continue
  assert v*pow(w,-1,l)%l==zM;break
 else:raise ValueError('pairing control')
 # O_K/M orbit of P: unique primary representative per unit orbit.
 A=[None];B=[None]
 for k in range(1,M): A.append(add(A[-1],P));B.append(add(B[-1],ip(P)))
 # theta for auxiliary ideal (3): Delta^8 / psi_3(x)^12
 delta=64*N**6%l
 q=(l-1)//5
 # accumulate fifth-power residues directly: constant and poly parts.
 for z0 in range(2,100):
  zeta=pow(z0,q,l)
  if zeta!=1:break
 logs={pow(zeta,k,l):k for k in range(5)};assert len(logs)==5
 logDelta=logs[pow(delta,q,l)]
 moments=[0,0];count=0;counts=[0]*5
 products=[1,1]
 # reduction: exponent of psi3 is -12 == 3 mod5; constant exponent 8 == 3
 for aa in range(1,M,2):
  for bb in range((1-aa)%4,M,4):
   norm=aa*aa+bb*bb
   if norm%5==0 or norm%17==0:continue
   Q=add(A[aa],B[bb]);assert Q is not None
   x=Q[0];xx=x*x%l
   pol=(3*xx*xx-6*N*N*xx-N**4)%l;assert pol
   theta=(8*logDelta-12*logs[pow(pol,q,l)])%5
   sign=(1 if norm%8 in (1,7) else -1)*(1 if pow(norm%17,8,17)==1 else -1)
   rho_bar=sign*(aa-2*bb)%5; assert rho_bar
   e=((pow((aa+7*bb)%25,4,25)-pow((aa-7*bb)%25,4,25))//5)%5
   w=pow(rho_bar,-1,5)
   moments[0]=(moments[0]+theta*w)%5;moments[1]=(moments[1]+theta*w*e)%5
   count+=1;counts[e]+=1
   if a==3401 and b==3400:
    theta_val=pow(delta,8,l)*pow(pol,-12,l)%l
    products[0]=products[0]*pow(theta_val,w,l)%l
    products[1]=products[1]*pow(theta_val,w*e%5,l)%l
 assert count==819200 and counts==[163840]*5
 if a==3401 and b==3400:assert [logs[pow(x,q,l)] for x in products]==moments
 # Weil function for dual CM 5-torsion (i eigenvalue -2 mod5), evaluated on degree-zero divisors.
 S=sm(M//5,P); Td=add(ip(S),sm(-2,S));assert Td and sm(5,Td) is None and ip(Td)==sm(3,Td)
 def f(X):
  U=Td;v=1
  for k in range(1,5):
   v=v*line(U,Td,X)%l;U=add(U,Td)
  assert U is None and v
  return v
 pointsKnown=[(153*pow(4,-1,l)%l,867*pow(8,-1,l)%l),(289*pow(4,-1,l)%l,4335*pow(8,-1,l)%l)]
 Bs=[]
 for Q in pointsKnown:
  assert valid(Q)
  values=[]
  for R in points():
   try:
    x=f(add(Q,R))*pow(f(R),-1,l)%l
    values.append(logs[pow(x,q,l)])
   except (ValueError,AssertionError):continue
   if len(values)==3:break
  assert len(values)==3 and len(set(values))==1
  Bs.append(values[0])
 return dict(prime=l,gaussian=[a,b],pairing=zM,gaussRoot=rootN,rotations=rotations,sqrtMinusOne=i,groupOrder=order,generator=list(P),zeta=zeta,dualTorsion=list(Td),orbit=count,etaCounts=counts,moments=moments,weil=Bs)

def run():
 pairs=[(3401,3400),(1,6800),(6801,3400),(3401,10200),(10201,10200),(6801,13600),(13601,6800),(1,17000)]
 rows=[]
 for a,b in pairs:
  row=compute(a,b);rows.append(row);print('checked',row['prime'],file=sys.stderr,flush=True)
 def solutions(rs):
  return [[x,y] for x in range(5) for y in range(5) if all((x*r['weil'][0]+y*r['weil'][1])%5==r['moments'][1] for r in rs)]
 assert all(r['moments'][0]==0 for r in rows)
 assert any(r['moments'][1] for r in rows)
 # Fit using the first two primes, then independently check the six held-out primes.
 coeff=solutions(rows[:2]);assert coeff==[[2,2]] and solutions(rows)==coeff
 logs=[]
 for x,y in [(Fraction(153,4),Fraction(867,8)),(Fraction(289,4),Fraction(4335,8))]:
  assert y*y==x*x*x-N*N*x
  for _ in range(3):
   a=(3*x*x-N*N)/(2*y);X=a*a-2*x;y=a*(x-X)-y;x=X
  t=-x/y;assert t.numerator%5==0 and t.denominator%5!=0
  logs.append(t.numerator*pow(t.denominator,-1,125)%125)
 assert sum(c*l for c,l in zip(coeff[0],logs))%25==0
 return dict(n=N,p=p,m=1,modulus=M,auxiliary=3,orbitPerPrime=819200,orbitEvaluations=819200*len(rows),coefficientFit=coeff[0],fitPrimes=2,heldOutPrimes=len(rows)-2,formalParametersMod125=logs,rows=rows,tests='PASS')

if __name__=='__main__':
 print(json.dumps(run(),indent=2))
