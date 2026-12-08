import json,itertools,sys
F=[1,12,78,312,819,1248,494,-2340,-4719,-2392,4212,4992,-208,-3456,960]

def audit(bits=24,depth=6,replay=None,localizer=None):
 m=3**bits
 def add(a,b):return ((a[0]+b[0])%m,(a[1]+b[1])%m)
 def neg(a):return (-a[0]%m,-a[1]%m)
 def sub(a,b):return add(a,neg(b))
 def scale(a,n):return (a[0]*n%m,a[1]*n%m)
 def mul(a,b):return ((a[0]*b[0]-3*a[1]*b[1])%m,(a[0]*b[1]+a[1]*b[0]-3*a[1]*b[1])%m)
 def sq(a):return mul(a,a)
 def c(n):return (n%m,0)
 zero=c(0);one=c(1);pi=(0,1);w=add(one,pi)
 def ord3(a):
  if not a:return bits
  n=0
  while a%3==0:n+=1;a//=3
  return n
 def val(a):return min(2*bits,2*ord3(a[0]),2*ord3(a[1])+1)
 def divpi(a):
  assert a[0]%3==0
  b=((a[1]-a[0])%m,(-a[0]//3)%m)
  assert val(sub(mul(pi,b),a))>=2*bits-1
  return b
 def ppow(a,n):
  b=one
  while n:
   if n%2:b=mul(a,b)
   a=sq(a);n//=2
  return b
 powers=[ppow(pi,i) for i in range(2*bits)]
 def res(a,k):return tuple(a[i]%3**max(0,(k+1-i)//2) for i in range(2))
 # Exact expansion of f(pi*T) before division by 3.
 def ea(a,b):return (a[0]+b[0],a[1]+b[1])
 def em(a,b):return (a[0]*b[0]-3*a[1]*b[1],a[0]*b[1]+a[1]*b[0]-3*a[1]*b[1])
 H=[(0,0)]
 for z in F:
  q=[(0,0)]*(len(H)+1)
  for i,a in enumerate(H):q[i]=ea(q[i],em(a,(0,0)));q[i+1]=ea(q[i+1],em(a,(0,1)))
  q[0]=ea(q[0],(z,0));H=q
 assert all(x%3==0 for a in H for x in a)
 H=[tuple(x//3 for x in a) for a in H];assert [a[0]%3 for a in H]==[2,0,1]+[0]*13
 def ev(H,x):
  r=zero
  for a in H[::-1]:r=add(mul(r,x),a)
  return r
 def lift(t,fun,precision):
  assert val(fun(t))>=1
  for k in range(1,precision):
   candidates=[add(t,scale(powers[k],d)) for d in range(3)]
   good=[z for z in candidates if val(fun(z))>=k+1]
   assert len(good)==1,(k,len(good));t=good[0]
  return t
 vroot=lift(one,lambda x:ev(H,x),2*bits-2);v=mul(pi,vroot);assert val(ev([c(x) for x in F[::-1]],v))>=2*bits-2
 vr=val(ev(H,vroot));vd=val(ev([scale(a,j) for j,a in enumerate(H)][1:],vroot));assert vd==0
 vbound=min(vr+1,2*bits)
 delta=add(sq(add(v,c(2))),c(4)); ws=[w,sq(w)]
 def sqrt(a):
  n=val(a)
  if n>=2*bits-10 or n%2:return None
  b=a
  for i in range(n):b=divpi(b)
  if b[0]%3!=1:return None
  y=lift(one,lambda t:sub(sq(t),b),2*bits-n-3)
  y=mul(y,powers[n//2]);r=min(val(sub(sq(y),a)),vbound);assert r>2*val(y)
  return y
 ss=[sqrt(mul(delta,sub(scale(o,3),one))) for o in ws];assert all(s is not None for s in ss)
 sbounds=[min(val(sub(sq(s),mul(delta,sub(scale(o,3),one)))),vbound)-val(s) for o,s in zip(ws,ss)]
 # units mod pi^4 / +/-1; U1/U4 represented by omega, 1+pi², 1+pi³.
 gens=[w,add(one,powers[2]),add(one,powers[3])];lookup={}
 for ex in itertools.product(range(3),repeat=3):
  a=one
  for g,n in zip(gens,ex):a=mul(a,ppow(g,n))
  for b in (a,neg(a)):
   k=res(b,4);assert k not in lookup;lookup[k]=ex
 assert len(lookup)==54
 # All unit cubes mod pi^4 are +/-1.
 for a in lookup:
  assert res(ppow(a,3),4) in (res(one,4),res(neg(one),4))
 def char(a):
  n=val(a);assert n<2*bits-10
  b=a
  for i in range(n):b=divpi(b)
  return (n%3,)+lookup[res(b,4)]
 if localizer is not None:
  return [localizer(v,o,s,one,zero,c,mul,add,sub,char,val,min(sb,2*bits-4),2,4) for o,s,sb in zip(ws,ss,sbounds)]
 def rank(rows):
  a=[list(r) for r in rows];k=0
  for j in range(8):
   i=next((i for i in range(k,len(a)) if a[i][j]%3),None)
   if i is None:continue
   a[k],a[i]=a[i],a[k];a[k]=[x*pow(a[k][j],-1,3)%3 for x in a[k]]
   for i in range(k+1,len(a)):a[i]=[(x-a[i][j]*y)%3 for x,y in zip(a[i],a[k])]
   k+=1
  return k
 def curve(x):
  x2=sq(x);x3=mul(x2,x);xx=add(x2,x)
  N=sub(mul(v,sub(sub(x3,scale(x,3)),one)),scale(xx,9));D=add(sub(add(x3,scale(x2,3)),one),mul(v,xx))
  rhs=mul(delta,add(sq(add(N,scale(D,2))),scale(sq(D),4)));return N,D,rhs
 def evalpt(x,y):
  N,D,rhs=curve(x);H=sub(N,mul(v,D));Z=sub(y,mul(delta,D));yy=val(y);er=min(val(sub(sq(y),rhs)),vbound)-yy
  assert er>yy
  row=[];details=[]
  for o,s,se in zip(ws,ss,sbounds):
   z=sub(scale(o,3),v);a=add(mul(z,Z),mul(sub(delta,s),H));b=add(mul(z,Z),mul(add(delta,s),H));na,nb=val(a),val(b)
   bound=min(er,se,vbound,2*bits-4)
   if bound-2*max(na,nb)<4:return None
   ca,cb=char(a),char(b);row.extend((i-j)%3 for i,j in zip(ca,cb));details.append(dict(valuations=[na,nb],chars=[ca,cb],error=bound))
  return dict(x=x,y=y,row=row,details=details,rootResidual=val(sub(sq(y),rhs)),yVal=yy)
 basis=[];rows=[];trials=roots=usable=0
 def inputs():
  if replay is not None:
   yield from replay;return
  # increasing depth, dedup residues represented by integer coordinates
  for i in range(3**depth):
   x=zero;j=i
   for k in range(depth):x=add(x,scale(powers[k],j%3));j//=3
   yield x
 for x in inputs():
  trials+=1;y=sqrt(curve(x)[2])
  if y is None:continue
  roots+=1
  for yy in (y,neg(y)):
   b=evalpt(x,yy)
   if b is None:continue
   usable+=1
   if rank(rows+[b['row']])>len(rows):basis.append(b);rows.append(b['row']);print('new',len(rows),b['row'],x,file=sys.stderr)
   if len(rows)==4:break
  if len(rows)==4:break
 return dict(bits=bits,depth=depth,v=v,vroot=vroot,scaledPolynomialReduction=[a[0]%3 for a in H],vrootResidual=vr,vrootDerivative=vd,vErrorLowerBound=vbound,radicandErrorLowerBounds=sbounds,radicandRoots=ss,radicandResiduals=[val(sub(sq(s),mul(delta,sub(scale(o,3),one)))) for o,s in zip(ws,ss)],unitClasses=len(lookup),trials=trials,roots=roots,usable=usable,rank=len(rows),basis=basis)
if __name__=='__main__':
 a=audit(depth=int(sys.argv[1]) if len(sys.argv)>1 else 6,bits=int(sys.argv[2]) if len(sys.argv)>2 else 24);print(json.dumps(a,indent=2))
