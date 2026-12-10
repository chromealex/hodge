import itertools,math,json
from sympy import isprime
ps=[]
for p in range(7,300):
 if not isprime(p) or p==11:continue
 xs=[x for x in range(p) if x**3%p==5]
 if len(xs)==3:
  eps=[(41+24*x+14*x*x)%p for x in xs]; sq={x*x%p for x in range(p)}
  table=[]
  for d in range(1,9):
   if d%p==0:table.append(None);continue
   v=pow(d,-1,p)
   table.append([{u for u in range(p) if (4*e*pow(u*v%p,11,p)-1)*pow(3,-1,p)%p in sq} for e in eps])
  ps.append((p,xs,table))
  if len(ps)==6:break
def mul(a,b):
 r=[0]*3
 for i in range(3):
  for j in range(3):r[(i+j)%3]+=a[i]*b[j]*(5 if i+j>=3 else 1)
 return r
def pw(a,n):
 r=[1,0,0]
 while n:
  if n&1:r=mul(r,a)
  a=mul(a,a);n//=2
 return r
def norm(a):
 x,y,z=a;return x**3+5*y**3+25*z**3-15*x*y*z
assert mul([1,-4,2],[41,24,14])==[1,0,0]
cnt=0;passed=0;normsq=[];B=20;D=8
for d in range(1,D+1):
 for a,b,c in itertools.product(range(-B,B+1),repeat=3):
  if not (a or b or c) or math.gcd(math.gcd(math.gcd(a,b),c),d)>1:continue
  cnt+=1;ok=True
  for p,xs,tab in ps:
   t=tab[d-1]
   if t is not None and any((a+b*x+c*x*x)%p not in s for x,s in zip(xs,t)):ok=False;break
  if not ok:continue
  passed+=1
  v=mul([41,24,14],pw([a,b,c],11));v=[4*x for x in v];v[0]-=d**11
  n=3*d*norm(v)
  if n>=0 and math.isqrt(n)**2==n:normsq.append([a,b,c,d])
print(json.dumps({'status':'PASS','B':B,'D':D,'primes':[p for p,_,_ in ps],'tested':cnt,'passedLocal':passed,'normSquare':normsq}))
