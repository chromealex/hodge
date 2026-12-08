import itertools as it
import json
import sympy as sp

P=[9,3,1]; R=[-4,-4,5,3,1]; F=[960,-3456,-208,4992,4212,-2392,-4719,-2340,494,1248,819,312,78,12,1]
# F=f_1536 in ascending coefficients

def poly_mul(a,b):
 c=[0]*(len(a)+len(b)-1)
 for i,x in enumerate(a):
  for j,y in enumerate(b): c[i+j]+=x*y
 return c

def poly(j):
 a=poly_mul(P,poly_mul(R,poly_mul(R,R)));a[0]+=j;a[1]-=j;return a
assert F==poly(1536)

def derivative(f):return [i*x for i,x in enumerate(f)][1:]
class Ring:
 def __init__(self,f,m):self.f=f;self.m=m;self.n=len(f)-1;self.one=self.scalar(1);self.zero=self.scalar(0)
 def scalar(self,a):return (a%self.m,)+(0,)*(self.n-1)
 def add(self,a,b):return tuple((x+y)%self.m for x,y in zip(a,b))
 def scale(self,a,k):return tuple(x*k%self.m for x in a)
 def sub(self,a,b):return self.add(a,self.scale(b,-1))
 def mul(self,a,b):
  n=self.n;m=self.m;c=poly_mul(a,b)
  for k in range(2*n-2,n-1,-1):
   t=c[k]%m
   for j in range(n):c[k-n+j]-=t*self.f[j]
  return tuple(x%m for x in c[:n])
 def power(self,a,e):
  z=self.one
  while e:
   if e&1:z=self.mul(z,a)
   a=self.mul(a,a);e//=2
  return z
 def ev(self,cs,a):
  z=self.zero
  for x in reversed(cs):z=self.add(self.mul(z,a),self.scalar(x))
  return z
 def elements(self):return it.product(range(self.m),repeat=self.n)

def model():
 x=sp.symbols("x");assert sp.Poly.from_list(R[::-1],x,modulus=7).is_irreducible
 F1=Ring([0,1],7);A1=Ring([0,1],49);F4=Ring(R,7);A4=Ring(R,49)
 def orbit(r):return tuple(F4.power(r,7**i) for i in range(4))
 def reps(roots):
  pending=set(roots);out=[]
  while pending:
   r=min(pending);o=orbit(r);assert len(set(o))==4 and set(o)<=pending
   out.append(r);pending-=set(o)
  return out
 def lift(f,r,B,A):
  w=A.ev(f,r);assert all(x%7==0 for x in w)
  d=B.ev(derivative(f),r);assert d!=B.zero
  z=A.add(r,A.scale(B.mul(tuple(x//7 for x in w),B.power(d,7**B.n-2)),-7))
  assert A.ev(f,z)==A.zero
  return z
 def char(a,B,A):
  z=A.sub(A.power(a,7**B.n-1),A.one);assert all(x%7==0 for x in z)
  return tuple(x//7 for x in z)
 def trace(a,B):
  r=B.zero
  for i in range(B.n):r=B.add(r,B.power(a,7**i))
  assert r[1:]==(0,)*(B.n-1)
  return r[0]
 def roots(f,B):return [r for r in B.elements() if B.ev(f,r)==B.zero]
 lroots=roots(F,F1);rroots=[r for r in roots(F,F4) if any(r[1:])];rr=reps(rroots)
 assert len(lroots)==2 and len(rr)==3
 assert roots(R,F1)==[]; Rroots=roots(R,F4);assert len(Rroots)==4 and len(reps(Rroots))==1
 assert len(roots(P,F1))==2
 bases=[char(A.sub(lift(F,r,B,A),A.one),B,A) for B,A,r in [(F1,A1,r) for r in lroots]+[(F4,A4,r) for r in rr]]
 # Check the two degree-one residue images from the genus-2 projection.
 def image(v):
  d=((v+2)**2+4)%7;out={v}
  for x in range(7):
   N=(v*(x**3-3*x-1)-9*x*(x+1))%7;D=(x**3+3*x*x-1+v*x*(x+1))%7
   assert N or D
   if D and d*((N+2*D)**2+4*D*D)%7 in {0,1,2,4}:out.add(N*pow(D,-1,7)%7)
  return out
 assert [r[0] for r in lroots]==[3,4]
 assert [r[0] for r in roots(P,F1)]==[5,6]
 assert [sorted(image(v)&{3,4,5,6}) for v in (3,4)]==[[3,5],[4,6]]
 # Character differences, up to 1/2 scaling and common scalar.
 # enumerate ordered assignments of all root orbits to the field factors.
 def masks(linear,quartic):
  assert len(linear)==2 and len(quartic)==3 and all(len(o)==4 for o in quartic)
  out=set()
  for l in [linear]:
   for os in it.permutations(quartic):
    for rs in it.product(*os):
     diffs=[F1.sub(l[i],bases[i]) for i in range(2)]+[F4.sub(rs[i],bases[i+2]) for i in range(3)]
     assert sum(trace(d,B) for d,B in zip(diffs,[F1,F1,F4,F4,F4]))%7==0
     v=tuple(x*4%7 for a in diffs for x in a)
     # canonical scalar quotient by subtracting first linear component
     w=list(v[1:]);s=v[0]
     for i in (0,1,5,9):w[i]=(w[i]-s)%7
     out.add(tuple(w))
  return out
 result={'reference_linear_roots':lroots,'reference_quartic_reps':rr,'reference_characters':bases,'linear_projection':[[3,5],[4,6]],'regular':[],'singular':[]}
 allreg=set();allsing=set()
 for j in [1536+7*t for t in range(7)]:
  f=poly(j)
  ls=[char(A1.sub(lift(f,r,F1,A1),A1.one),F1,A1) for r in lroots]
  qs=[[char(A4.sub(lift(f,r,F4,A4),A4.one),F4,A4) for r in orbit(a)] for a in rr]
  s=masks(ls,qs);allreg|=s;result['regular'].append({'j_mod49':j%49,'linear':ls,'quartic':qs,'projected_classes':len(s)})
 # Singular P roots are simple; quartic roots use R(u)/7^k = h.
 ls=[char(A1.sub(lift(P,r,F1,A1),A1.one),F1,A1) for r in roots(P,F1)]
 # enumerate c = j/7^(3k) mod7, and all h satisfying h^3=c*(r-1)/P(r).
 r0=min(Rroots)
 for c in range(1,7):
  target=F4.mul(F4.scale(F4.sub(r0,F4.one),c),F4.power(F4.ev(P,r0),7**4-2))
  hs=[h for h in F4.elements() if F4.power(h,3)==target]
  row={'c':c,'cube_roots':len(hs),'h_reps':hs}
  if len(hs)!=3:
   assert len(hs)==0;result['singular'].append(row);continue
  q1=[];q2=[]
  for h in hs:
   os=[];os2=[]
   for i in range(4):
    r=F4.power(r0,7**i);hh=F4.power(h,7**i)
    u=lift(R,r,F4,A4)
    dr=F4.ev(derivative(R),r)
    shift=F4.mul(hh,F4.power(dr,7**4-2))
    z=A4.add(u,A4.scale(shift,7))
    assert A4.ev(R,z)==A4.scale(hh,7)
    os.append(char(A4.sub(z,A4.one),F4,A4));os2.append(char(A4.sub(u,A4.one),F4,A4))
   q1.append(os);q2.append(os2)
  a=masks(ls,q1);b=masks(ls,q2);allsing|=a|b
  row.update(linear=ls,quartic_k1=q1,quartic_k2plus=q2,projected_k1=len(a),projected_k2plus=len(b))
  result['singular'].append(row)
 result.update(regular_projected=len(allreg),singular_projected=len(allsing),intersection=len(allreg&allsing),union_projected=len(allreg|allsing),union_full=7*len(allreg|allsing),ambient_projected=7**12,ambient_full=7**13)
 return result
if __name__=='__main__':
 import sys
 d=model();print(json.dumps({k:v for k,v in d.items() if k not in ('reference_linear_roots','reference_quartic_reps','reference_characters','regular','singular')}));print([(x['c'],x['cube_roots'],x.get('projected_k1'),x.get('projected_k2plus')) for x in d['singular']]);print([x['projected_classes'] for x in d['regular']]);
 if len(sys.argv)>1:open(sys.argv[1],'w').write(json.dumps(d,indent=2)+'\n')
