import math, json, sys, subprocess, tempfile, os
from pathlib import Path
from fractions import Fraction
from math import gcd
N=34; M=17000; p=5

def prime(l):
 return l>1 and all(l%d for d in range(2,math.isqrt(l)+1))
def compute(a,b,exe):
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
 # Evaluate both levels using the same oriented generator and compatible roots.
 zeta=pow(zM,M//25,l);assert pow(zeta,5,l)!=1 and pow(zeta,25,l)==1
 known=[(153*pow(4,-1,l)%l,867*pow(8,-1,l)%l),(289*pow(4,-1,l)%l,4335*pow(8,-1,l)%l)]
 def calc(q,R,z):
  m=680*q;root=2 if q==5 else 7
  S=sm(m//q,R);Td=add(ip(S),sm(-root,S));assert Td and sm(q,Td) is None and sm(q//5,Td) is not None and ip(Td)==sm(q-root,Td)
  logs={pow(z,k,l):k for k in range(q)};assert len(logs)==q
  Bs=[]
  for Q in known:
   assert valid(Q);values=[]
   for A in points():
    try:
     x=miller(q,Td,add(Q,A))*pow(miller(q,Td,A),-1,l)%l;values.append(logs[pow(x,(l-1)//q,l)])
    except (ValueError,AssertionError,TypeError):continue
    if len(values)==3:break
   assert len(values)==3 and len(set(values))==1;Bs.append(values[0])
  data=f'{l} {m} {q} {R[0]} {R[1]} {i} {z}\n';vals=list(map(int,subprocess.check_output([exe],input=data,text=True).split()))
  assert len(vals)==3+q
  return dict(q=q,generator=list(R),dual=list(Td),zeta=z,orbit=vals[0],moments=vals[1:3],etaCounts=vals[3:],weil=Bs)
 hi=calc(25,P,zeta);R=sm(5,P);assert gaussian(-3400//4,-3400//4,R)==target
 assert miller(3400,R,ip(R))*pow(miller(3400,ip(R),R),-1,l)%l==pow(zM,5,l)
 lo=calc(5,R,pow(zeta,5,l));assert sm(5,tuple(hi['dual']))==tuple(lo['dual'])
 assert [x%5 for x in hi['moments']]==lo['moments'] and [x%5 for x in hi['weil']]==lo['weil']
 return dict(prime=l,gaussian=[a,b],sqrtMinusOne=i,pairing=zM,gaussRoot=rootN,hi=hi,lo=lo)

def replay_stage07(exe):
 old=json.loads(Path(__file__).with_name('theory-stage07-results.json').read_text())
 for r in old['rows']:
  x,y=r['generator']; data=f"{r['prime']} 3400 5 {x} {y} {r['sqrtMinusOne']} {r['zeta']}\n"
  got=list(map(int,subprocess.check_output([exe],input=data,text=True).split()))
  assert got==[r['orbit'],*r['moments'],*r['etaCounts']]
 return len(old['rows'])

def run(exe):
 rows=[]
 for a,b in [(1,17000),(34001,34000),(68001,17000),(51001,51000)]:
  r=compute(a,b,exe);rows.append(r);print('checked',r['prime'],r['hi']['moments'],r['hi']['weil'],file=sys.stderr,flush=True)
 def solutions(rs,q):
  key='hi' if q==25 else 'lo'
  return [[a,b] for a in range(q) for b in range(q) if all((a*r[key]['weil'][0]+b*r[key]['weil'][1])%q==r[key]['moments'][1] for r in rs)]
 assert all(r['hi']['moments'][0]==0 for r in rows)
 k=next(k for k in range(1,len(rows)+1) if len(solutions(rows[:k],25))==1)
 coeff=solutions(rows[:k],25);assert solutions(rows,25)==coeff and [[x%5 for x in coeff[0]]]==solutions(rows,5)==[[2,2]]
 logs=[]
 for x,y in [(Fraction(153,4),Fraction(867,8)),(Fraction(289,4),Fraction(4335,8))]:
  assert y*y==x*x*x-N*N*x
  for _ in range(3):
   a=(3*x*x-N*N)/(2*y);X=a*a-2*x;y=a*(x-X)-y;x=X
  t=-x/y;assert t.numerator%5==0 and t.denominator%5!=0
  logs.append(t.numerator*pow(t.denominator,-1,125)%125//5)
 assert sum(a*b for a,b in zip(coeff[0],logs))%25==0
 scale=coeff[0][0]*pow(logs[1],-1,25)%25
 assert scale==22 and [scale*logs[1]%25,-scale*logs[0]%25]==coeff[0]
 return dict(n=N,p=5,m=2,modulus=M,localScalarMod25=scale,priorResiduesReplayed=replay_stage07(exe),fit=coeff[0],fitPrimes=k,heldOutPrimes=len(rows)-k,normalizedLogsMod25=logs,orbitEvaluations=sum(r['hi']['orbit']+r['lo']['orbit'] for r in rows),rows=rows,tests='PASS')

if __name__=='__main__':
 with tempfile.TemporaryDirectory() as d:
  exe=str(Path(d)/'moments');src=Path(__file__).with_name('theory-stage08-moments.cpp')
  subprocess.run([os.environ.get('CXX','c++'),'-O3','-std=c++17',str(src),'-o',exe],check=True)
  print(json.dumps(run(exe),indent=2))
