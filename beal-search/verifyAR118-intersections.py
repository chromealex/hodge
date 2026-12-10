import itertools,json,sys,time
from functools import lru_cache
import sympy as sp
from sympy.polys.galoistools import gf_factor
from sympy.polys.domains import ZZ,QQ
from sympy.polys.rings import ring
X=sp.real_root(5,3);E=QQ.algebraic_field(X);R,u=ring('u',E)
def ec(a):return sum((E.convert(c)*E.from_sympy(X)**i for i,c in enumerate(a)),E.zero)
e=ec((1,-4,2));yP=-(E.from_sympy(X)+2)/(E.from_sympy(X)-2)
yp=tuple(reversed(yP.to_list()))
assert tuple(map(str,yp))==('13/3','8/3','4/3')
pr=[]
for p in sp.primerange(7,180):
 if p==11:continue
 for z in range(p):
  if z**3%p==5:pr.append((p,z,(1-4*z+2*z*z)%p))
@lru_cache(None)
def mask(p,z,e,cs,known):
 d=[0]*12;d[11]=4;d[0]=-e
 for i,a in enumerate(cs):
  for j,b in enumerate(cs):d[i+j]-=3*e*a*b
 d=[v%p for v in reversed(d)]
 if known:
  q=[d[0]]
  for a in d[1:-1]:q.append((q[-1]+a)%p)
  assert (q[-1]+d[-1])%p==0;d=q
 _,fac=gf_factor(d,p,ZZ);bits=1
 for f,m in fac:
  for _ in range(m):bits|=bits<<(len(f)-1)
 return bits&62
def mod(a,p,z):return sum(int(sp.numer(c))*pow(int(sp.denom(c)),-1,p)*pow(z,i,p) for i,c in enumerate(a))%p
def check(cs,known):
 bits=62
 for p,z,ep in pr:
  bits &= mask(p,z,ep,tuple(mod(c,p,z) for c in cs),known)
  if not bits:return False
 return True
def factor(cs,known):
 v=sum((ec(c)*u**i for i,c in enumerate(cs)),R.zero);f=4*u**11-e*(1+3*v*v)
 if known:f=f.exquo(u-1)
 _,fs=f.factor_list()
 return [(g,m) for g,m in fs if 1<=g.degree()<=5],[(g.degree(),m) for g,m in fs]
def coeff(g):return [[int(k),[str(c) for c in reversed(v.to_list())]] for (k,),v in sorted(g.items())]
def main():
 B=int(sys.argv[1]) if len(sys.argv)>1 else 2
 small=list(itertools.product(range(-B,B+1),repeat=3))
 families=[('linear',((a,b) for a in small for b in small if next((k for k in a+b if k),0)>0),False),('throughP',((tuple(yp[i]-b[i] for i in range(3)),tuple(b[i]-c[i] for i in range(3)),c) for b in small for c in small),True)]
 out=[];counts=[]
 for name,candidates,known in families:
  n=pas=0
  for cs in candidates:
   n+=1
   if not check(cs,known):continue
   pas+=1
   factors,degrees=factor(cs,known)
   if factors:out.append({'family':name,'v':[[str(c) for c in a] for a in cs],'degrees':degrees,'factors':[{'u':coeff(g),'multiplicity':m} for g,m in factors]})
  counts.append({'family':name,'tested':n,'localSurvivors':pas})
 if B==2:assert [r['tested'] for r in counts]==[7812,15625] and not any(r['localSurvivors'] for r in counts)
 print(json.dumps({'status':'PASS','B':B,'primes':pr,'counts':counts,'factors':out,'cache':str(mask.cache_info())},indent=2))
if __name__=='__main__':main()
