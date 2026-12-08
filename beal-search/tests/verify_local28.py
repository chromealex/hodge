import json,sys,itertools
from pathlib import Path

def verify(base,cert):
 f=next(m['field_polynomial_descending'] for m in base['models'] if m['name']=='864b1')
 bits=cert['bits']; modulus=3**bits
 # Independent exact Z[w] arithmetic, w²=-w-1. No truncation in products.
 def c(n):return (n,0)
 one=c(1);w=(0,1);pi=(-1,1)
 def add(a,b):return tuple(x+y for x,y in zip(a,b))
 def scale(a,n):return tuple(x*n for x in a)
 def sub(a,b):return add(a,scale(b,-1))
 def mul(a,b):return (a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]-a[1]*b[1])
 def sq(a):return mul(a,a)
 def power(a,n):
  b=one
  for _ in range(n):b=mul(b,a)
  return b
 def val(a):
  def ord(n):
   if n==0:return 10000
   k=0
   while n%3==0:n//=3;k+=1
   return k
  return min(2*ord(a[0]+a[1]),2*ord(a[1])+1)
 def exactdiv(a,n):
  assert all(x%n==0 for x in a);return tuple(x//n for x in a)
 def rep(a):
  a,b=(int(x) for x in a);return (a-b,b)
 def ev(poly,x):
  a=c(0)
  for n in poly:a=add(mul(a,x),c(n))
  return a
 t=rep(cert['vroot']);v=rep(cert['v']);v0=add(c(12),scale(mul(pi,t),9))
 H=exactdiv(ev(f,v0),243);Hprime=exactdiv(mul(ev([z*(14-i) for i,z in enumerate(f[:-1])],v0),scale(pi,9)),243)
 assert val(Hprime)==0 and val(H)>=2*bits-2
 hres=val(H);vbound=min(hres+5,val(sub(v,v0)))
 assert vbound>=2*bits
 delta=add(sq(add(v,c(2))),c(4))
 ss=[rep(a) for a in cert['radicandRoots']];omegas=[w,sq(w)]
 se=[]
 for s,o in zip(ss,omegas):
  e=min(vbound,val(sub(sq(s),mul(delta,sub(scale(o,3),one)))));assert e>0 and val(s)==0;se.append(e)
 def res(a):return tuple(x%9 for x in a)
 table={}
 for ex in itertools.product(range(3),repeat=3):
  z=one
  for g,n in zip([w,add(one,sq(pi)),add(one,power(pi,3))],ex):z=mul(z,power(g,n))
  for a in [z,scale(z,-1)]:
   k=res(a);assert k not in table;table[k]=ex
 assert len(table)==54
 def char(a):
  n=val(a);assert n<2*bits-4
  for _ in range(n):a=exactdiv(mul(a,(-2,-1)),3)
  return [n%3,*table[res(a)]]
 rows=[];bounds=[]
 for b in cert['basis']:
  x=rep(b['x']);y=rep(b['y']);x2=sq(x);x3=mul(x2,x);xx=add(x2,x)
  N=sub(mul(v,sub(sub(x3,scale(x,3)),one)),scale(xx,9));D=add(sub(add(x3,scale(x2,3)),one),mul(v,xx))
  rhs=mul(delta,add(sq(add(N,scale(D,2))),scale(sq(D),4)))
  r=min(vbound,val(sub(sq(y),rhs)));d=val(y);assert r>2*d
  H=sub(N,mul(v,D));Z=sub(y,mul(delta,D));row=[]
  for i,(o,s) in enumerate(zip(omegas,ss)):
   h=sub(scale(o,3),v);a=add(mul(h,Z),mul(sub(delta,s),H));b1=add(mul(h,Z),mul(add(delta,s),H));bound=min(vbound,r-d,se[i]);assert bound>=max(val(a),val(b1))+4
   ca,cb=char(a),char(b1);assert [ca,cb]==b['details'][i]['chars'];row.extend((a-b)%3 for a,b in zip(ca,cb));bounds.append(bound-max(val(a),val(b1)))
  assert row==b['row'];rows.append(row)
 a=[r[:] for r in rows];k=0
 for j in range(8):
  i=next((i for i in range(k,len(a)) if a[i][j]),None)
  if i is None:continue
  a[i],a[k]=a[k],a[i];a[k]=[x*pow(a[k][j],-1,3)%3 for x in a[k]]
  for i in range(len(a)):
   if i!=k:a[i]=[(x-a[i][j]*y)%3 for x,y in zip(a[i],a[k])]
  k+=1
 assert k==4 and all(r[0]==r[4] for r in rows) and any(r[0] for r in rows)
 return dict(status='PASS',method='exact Z[omega] arithmetic without truncating products',rank=k,rref=a,valuationProjectionRank=1,minimumClassPrecisionMargin=min(bounds),vrootResidual=hres,vrootDerivative=val(Hprime))
if __name__=='__main__':
 base,cert=(json.loads(Path(p).read_text()) for p in sys.argv[1:3]);print(json.dumps(verify(base,cert),indent=2))
