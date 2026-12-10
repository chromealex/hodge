import itertools,json,math,sys
from functools import lru_cache
from sympy import primerange
def mm(a,b):
 c=[0,0,0]
 for i in range(3):
  for j in range(3):c[(i+j)%3]+=a[i]*b[j]*(5 if i+j>=3 else 1)
 return tuple(c)
def add(a,b):return tuple(x+y for x,y in zip(a,b))
def neg(a):return tuple(-x for x in a)
def sc(a,c):return tuple(c*x for x in a)
def norm(a):x,y,z=a;return x**3+5*y**3+25*z**3-15*x*y*z
one=(1,0,0);zero=(0,0,0);ei=(41,24,14)
assert mm(ei,(1,-4,2))==one
def exact(a,b):
 c,d=one,zero
 for _ in range(11):c,d=neg(mm(d,b)),add(c,neg(mm(d,a)))
 c=add(sc(mm(ei,c),4),neg(one));d=sc(mm(ei,d),4)
 n=add(add(mm(c,c),neg(mm(a,mm(c,d)))),mm(b,mm(d,d)))
 q=norm(n)
 return q>=0 and math.isqrt(q)**2==q,n,c,d,q
pr=[]
for p in primerange(7,180):
 if p==11:continue
 for z in range(p):
  if z**3%p==5:pr.append((p,z,(41+24*z+14*z*z)%p))
@lru_cache(None)
def local(p,e,a,b):
 disc=(a*a-4*b)%p
 if not disc:return True
 c,d=1,0
 for _ in range(11):c,d=-d*b%p,(c-d*a)%p
 c,d=(4*e*c-1)%p,4*e*d%p
 if pow(disc,(p-1)//2,p)==p-1:
  n=(c*c-a*c*d+b*d*d)%p
  return n==0 or pow(n,(p-1)//2,p)==1
 r=sqrt_table(p)[disc];h=pow(2,-1,p);i3=pow(3,-1,p)
 return all(v==0 or pow(v,(p-1)//2,p)==1 for v in [(c+d*(-a+r)*h)*i3%p,(c+d*(-a-r)*h)*i3%p])
@lru_cache(None)
def sqrt_table(p):return {i*i%p:i for i in range(p)}
def main():
 B=int(sys.argv[1]) if len(sys.argv)>1 else 4
 small=list(itertools.product(range(-B,B+1),repeat=3));vals=[(p,z,e,[sum(c*pow(z,i,p) for i,c in enumerate(a))%p for a in small]) for p,z,e in pr]
 n=pas=0;surv=[]
 for i,a in enumerate(small):
  for j,b in enumerate(small):
   n+=1
   if not all(local(p,e,v[i],v[j]) for p,z,e,v in vals):continue
   pas+=1
   ok,nm,c,d,q=exact(a,b)
   if ok:surv.append({'a':a,'b':b,'normE':nm,'fNum':[c,d],'normQ':str(q)})
 if B==4:assert (n,pas,len(surv))==(531441,21,21)
 print(json.dumps({'status':'PASS','B':B,'tested':n,'localSurvivors':pas,'normSquareSurvivors':surv,'primes':pr,'cache':str(local.cache_info())},indent=2))
if __name__=='__main__':main()
