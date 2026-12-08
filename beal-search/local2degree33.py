"""864a1: local 3-isogeny at the degree-two K completion, exact finite arithmetic."""
import itertools,json,sys
F=[1,12,78,312,819,1248,494,-2340,-4719,-2392,4212,4992,-208,-1704,-792]

def audit(bits=24,depth=4,localizer=None):
 m=3**bits
 # Basis 1,i,pi,i*pi; i^2=-1, pi^2=3.
 def c(n):return (n%m,0,0,0)
 zero=c(0);one=c(1);ii=(0,1,0,0);pi=(0,0,1,0)
 def add(a,b):return tuple((x+y)%m for x,y in zip(a,b))
 def scale(a,n):return tuple(x*n%m for x in a)
 def sub(a,b):return add(a,scale(b,-1))
 def mul(a,b):
  out=[0]*4
  for j,x in enumerate(a):
   for k,y in enumerate(b):
    p=(j//2)+(k//2);q=j%2+k%2
    out[2*(p%2)+q%2]+=x*y*(3 if p==2 else 1)*(-1 if q==2 else 1)
  return tuple(x%m for x in out)
 def powe(a,n):
  b=one
  while n:
   if n%2:b=mul(b,a)
   a=mul(a,a);n//=2
  return b
 def ord3(x):
  if not x:return bits
  n=0
  while x%3==0:x//=3;n+=1
  return n
 def val(a):return min(2*bits,*(2*ord3(x)+j//2 for j,x in enumerate(a)))
 def divpi(a):
  assert a[0]%3==a[1]%3==0
  b=(a[2],a[3],a[0]//3,a[1]//3)
  assert val(sub(mul(pi,b),a))>=2*bits-1
  return b
 pp=[powe(pi,j) for j in range(2*bits)]
 def res(a):return (a[0]%3,a[1]%3)
 def rem4(a):return tuple(x%9 for x in a)
 # Expand f(12+9*pi*T)/243 exactly in Z[pi].
 def em(a,b):return (a[0]*b[0]+3*a[1]*b[1],a[0]*b[1]+a[1]*b[0])
 def ea(a,b):return tuple(x+y for x,y in zip(a,b))
 H=[(0,0)]
 for z in F:
  q=[(0,0)]*(len(H)+1)
  for j,a in enumerate(H):q[j]=ea(q[j],em(a,(12,0)));q[j+1]=ea(q[j+1],em(a,(0,9)))
  q[0]=ea(q[0],(z,0));H=q
 assert all(x%243==0 for a in H for x in a)
 H=[tuple(x//243 for x in a) for a in H]
 assert [a[0]%3 for a in H]==[1,0,2]+[0]*13
 H=[(a%m,0,b%m,0) for a,b in H]
 def ev(poly,x):
  a=zero
  for b in poly[::-1]:a=add(mul(a,x),b)
  return a
 digits=[(a,b,0,0) for a,b in itertools.product(range(3),repeat=2)]
 def lift(t,fun,prec,base):
  assert val(fun(t))>=1
  for j in range(1,prec):
   good=[u for d in base if val(fun(u:=add(t,mul(d,pp[j]))))>=j+1]
   assert len(good)==1
   t=good[0]
  return t
 base=[c(i) for i in range(3)]
 t=lift(one,lambda x:ev(H,x),2*bits-2,base)
 der=ev([scale(H[j],j) for j in range(1,len(H))],t)
 assert val(der)==0
 vr=val(ev(H,t));v=add(c(12),scale(mul(pi,t),9));vbound=min(vr+5,2*bits)
 assert vbound==2*bits and val(ev([c(x) for x in F[::-1]],v))>=2*bits-2
 omega=scale(sub(mul(pi,ii),one),pow(2,-1,m));assert add(add(mul(omega,omega),omega),one)==zero
 delta=add(powe(add(v,c(2)),2),c(4))
 def sqrt(a,inK=False):
  n=val(a)
  if n>=2*bits-12 or n%2:return None
  b=a
  for _ in range(n):b=divpi(b)
  if inK:
   assert b[1]==b[3]==0
   cand=base
  else:cand=digits
  y=next((x for x in cand if res(powe(x,2))==res(b)),None)
  if y is None:return None
  y=lift(y,lambda x:sub(powe(x,2),b),2*bits-n-3,cand)
  y=mul(y,pp[n//2]);r=min(val(sub(powe(y,2),a)),vbound);d=val(y)
  assert r>2*d
  if inK:assert y[1]==y[3]==0
  return y,r-d,r
 s,sbound,sres=sqrt(mul(delta,sub(scale(omega,3),one)));assert val(s)==0
 # U1/U4: 729 residues; exact quotient of order 243.
 gens=[add(one,pi),add(one,mul(ii,pi)),add(one,pp[2]),add(one,mul(ii,pp[2])),add(one,mul(ii,pp[3]))]
 cube=powe(gens[0],3);assert val(sub(cube,one))==3
 lookup={}
 for ex in itertools.product(range(3),repeat=5):
  a=one
  for g,n in zip(gens,ex):a=mul(a,powe(g,n))
  for n in range(3):
   k=rem4(mul(a,powe(cube,n)));assert k not in lookup;lookup[k]=ex
 assert len(lookup)==729
 for a in lookup:assert lookup[rem4(powe(a,3))]==(0,)*5
 def char(a):
  n=val(a);assert n<2*bits-10
  for _ in range(n):a=divpi(a)
  return [n%3,*[2*x%3 for x in lookup[rem4(powe(a,8))]]]
 if localizer is not None:
  return localizer(v,omega,s,one,zero,c,mul,add,sub,char,val,min(vbound,sbound),2,4)
 def curve(x):
  x2=powe(x,2);x3=mul(x2,x);xx=add(x2,x)
  N=sub(mul(v,sub(sub(x3,scale(x,3)),one)),scale(xx,9));D=add(sub(add(x3,scale(x2,3)),one),mul(v,xx));return N,D,mul(delta,add(powe(add(N,scale(D,2)),2),scale(powe(D,2),4)))
 def rank(rows):
  a=[r[:] for r in rows];k=0
  for j in range(6):
   i=next((i for i in range(k,len(a)) if a[i][j]),None)
   if i is None:continue
   a[i],a[k]=a[k],a[i];a[k]=[x*pow(a[k][j],-1,3)%3 for x in a[k]]
   for i in range(k+1,len(a)):a[i]=[(x-a[i][j]*y)%3 for x,y in zip(a[i],a[k])]
   k+=1
  return k
 basis=[];trials=roots=usable=0
 for ds in itertools.product(range(3),repeat=depth):
  x=zero
  for j,d in enumerate(ds):x=add(x,scale(pp[j],d))
  trials+=1;N,D,rhs=curve(x);root=sqrt(rhs,True)
  if root is None:continue
  roots+=1;y,ybound,yres=root
  for yy in (y,scale(y,-1)):
   H=sub(N,mul(v,D));Z=sub(yy,mul(delta,D));cc=sub(scale(omega,3),v)
   a=add(mul(cc,Z),mul(sub(delta,s),H));b=add(mul(cc,Z),mul(add(delta,s),H));va,vb=val(a),val(b)
   bound=min(vbound,sbound,ybound)
   if bound-2*max(va,vb)<4:continue
   row=[(x-y)%3 for x,y in zip(char(a),char(b))];usable+=1
   if rank([q['row'] for q in basis]+[row])>len(basis):basis.append(dict(x=x,y=yy,row=row,valuations=[va,vb],bound=bound,yResidual=yres,yVal=val(yy)))
   if len(basis)==3:break
  if len(basis)==3:break
 return dict(bits=bits,degree=4,K_ef=[2,1],M_ef=[2,2],v=v,t=t,vrootResidual=vr,vrootDerivative=val(der),vErrorLowerBound=vbound,radicandRoot=s,radicandResidual=sres,radicandErrorLowerBound=sbound,unitResidueChecks=len(lookup),rank=len(basis),trials=trials,roots=roots,usable=usable,basis=basis)
if __name__=='__main__':print(json.dumps(audit(bits=int(sys.argv[1]) if len(sys.argv)>1 else 24),indent=2))
