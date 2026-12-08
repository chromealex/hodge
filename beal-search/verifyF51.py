import json, math
from itertools import product
from sympy import symbols, Poly, groebner, diff
x,y,z=symbols('x y z'); v=(x,y,z)
F=-331*x**4+16170*x**3*z+3*x*x*y*y-328683*x*x*z*z-13860*x*y*z*z+3823050*x*z**3+2*y**3*z-993*y*y*z*z+219122*y*z**3-21344400*z**4
terms=Poly(F,*v).terms()
def count(p,n):
 q=p**n; t=symbols('t')
 if n==1: f=[0]
 else:
  f=next(list(c) for c in product(range(p),repeat=n) if Poly(t**n+sum(c[i]*t**i for i in range(n)),t,modulus=p).is_irreducible)
 digits=[[(a//p**i)%p for i in range(n)] for a in range(q)]
 def enc(c):return sum((a%p)*p**i for i,a in enumerate(c))
 def mul(a,b):
  c=[0]*(2*n-1)
  for i,u in enumerate(digits[a]):
   for j,w in enumerate(digits[b]):c[i+j]+=u*w
  for i in range(2*n-2,n-1,-1):
   for j in range(n):c[i-n+j]-=c[i]*f[j]
  return enc(c[:n])
 powers=[[1,a,mul(a,a),0,0] for a in range(q)]
 for a in range(q):powers[a][3]=mul(powers[a][2],a);powers[a][4]=mul(powers[a][3],a)
 def zero(a,b,c):
  s=[0]*n
  for (i,j,k),coef in terms:
   w=digits[mul(int(coef)%p,mul(mul(powers[a][i],powers[b][j]),powers[c][k]))]
   for h in range(n):s[h]+=w[h]
  return all(w%p==0 for w in s)
 return sum(zero(a,b,1) for a in range(q) for b in range(q))+sum(zero(a,1,0) for a in range(q))+zero(1,0,0)
rows=[]
for p in [3,5,11]:
 if any(list(groebner([g.subs(u,1) for g in [F,*[diff(F,w) for w in v]]],*[w for w in v if w!=u],modulus=p))!=[1] for u in v):continue
 N=[count(p,n) for n in (1,2,3)]; s=[p**n+1-N[n-1] for n in (1,2,3)]; c=[1]
 for k in (1,2,3):
  a=-sum(c[k-i]*s[i-1] for i in range(1,k+1));assert a%k==0;c.append(a//k)
 L=c+[p*c[2],p*p*c[1],p**3];rows.append(dict(p=p,N=N,L=L,order=sum(L)))
 print(rows[-1],flush=True)
 if len(rows)>=2:break
print(json.dumps(dict(rows=rows,gcd=math.gcd(*(r['order'] for r in rows)))))
