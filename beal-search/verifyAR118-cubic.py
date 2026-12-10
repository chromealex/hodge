import itertools,json,sys,math
from functools import lru_cache
from sympy import primerange
from sympy.polys.galoistools import gf_factor
from sympy.polys.domains import ZZ
from ar118_quadratic import mm,add,neg,sc,norm,one,zero,ei,pr
def mulmod(a,b,f,p):
 d=len(f)-1;v=[0]*(2*d-1)
 for i,x in enumerate(a):
  for j,y in enumerate(b):v[i+j]=(v[i+j]+x*y)%p
 for i in range(len(v)-1,d-1,-1):
  if v[i]:
   for j in range(d):v[i-d+j]=(v[i-d+j]-v[i]*f[j])%p
 return v[:d]
def powmod(a,n,f,p):
 d=len(f)-1;r=[1]+[0]*(d-1)
 while n:
  if n&1:r=mulmod(r,a,f,p)
  n//=2
  if n:a=mulmod(a,a,f,p)
 return r
@lru_cache(None)
def local(p,e,a,b,c):
 disc=(a*a*b*b-4*b**3-4*a**3*c-27*c*c+18*a*b*c)%p
 if not disc:return True
 _,fs=gf_factor([1,a,b,c],p,ZZ)
 for f,k in fs:
  assert k==1
  d=len(f)-1;f=f[::-1]
  u=[-f[0]%p] if d==1 else [0,1]+[0]*(d-2)
  v=powmod(u,11,f,p);v=[4*e*x%p for x in v];v[0]=(v[0]-1)%p;v=[x*pow(3,-1,p)%p for x in v]
  if any(v) and powmod(v,(p**d-1)//2,f,p)!=[1]+[0]*(d-1):return False
 return True
def exact(a,b,c):
 x,y,z=one,zero,zero
 for _ in range(11):x,y,z=neg(mm(z,c)),add(x,neg(mm(z,b))),add(y,neg(mm(z,a)))
 x,y,z=add(sc(mm(ei,x),4),neg(one)),sc(mm(ei,y),4),sc(mm(ei,z),4)
 h=[x,y,z];i=[neg(mm(z,c)),add(x,neg(mm(z,b))),add(y,neg(mm(z,a)))];j=[neg(mm(i[2],c)),add(i[0],neg(mm(i[2],b))),add(i[1],neg(mm(i[2],a)))]
 n=add(add(mm(h[0],add(mm(i[1],j[2]),neg(mm(i[2],j[1])))),neg(mm(i[0],add(mm(h[1],j[2]),neg(mm(h[2],j[1])))))),mm(j[0],add(mm(h[1],i[2]),neg(mm(h[2],i[1])))))
 q=3*norm(n);return q>=0 and math.isqrt(q)**2==q,q
def main():
 B=int(sys.argv[1]) if len(sys.argv)>1 else 2
 small=list(itertools.product(range(-B,B+1),repeat=3));vals=[(p,z,e,[sum(c*pow(z,i,p) for i,c in enumerate(a))%p for a in small]) for p,z,e in pr]
 n=pas=0;surv=[]
 for i,a in enumerate(small):
  for j,b in enumerate(small):
   for k,c in enumerate(small):
    n+=1
    if not all(local(p,e,v[i],v[j],v[k]) for p,z,e,v in vals):continue
    pas+=1
    ok,q=exact(a,b,c)
    if ok:surv.append({'a':a,'b':b,'c':c,'normTest':str(q)})
 if B==2:assert (n,pas,len(surv))==(1953125,175,6)
 print(json.dumps({'status':'PASS','B':B,'tested':n,'localSurvivors':pas,'normSquareSurvivors':surv,'primes':pr,'cache':str(local.cache_info())},indent=2))
if __name__=='__main__':main()
