from math import factorial
import json
D0=1156
# basis x^a y^b, b=0 or 1. Polynomial arithmetic modulo p^k.
def add(A,B,m):
 C=A.copy()
 for k,v in B.items(): C[k]=(C.get(k,0)+v)%m
 return {k:v for k,v in C.items() if v}
def scale(A,c,m): return {k:v*c%m for k,v in A.items() if v*c%m}
def mul(A,B,m):
 C={}
 for (a,b),v in A.items():
  for (c,d),w in B.items():
   n=a+c; e=b+d
   terms={(n,e):v*w} if e<2 else {(n+3,0):v*w,(n+1,0):-D0*v*w}
   C=add(C,terms,m)
 return C
def power(A,n,m):
 C={(0,0):1}
 while n:
  if n&1:C=mul(C,A,m)
  A=mul(A,A,m);n//=2
 return C
def der(A,m):
 C={}
 for (a,b),v in A.items():
  if not b:
   T={(a-1,1):2*a*v} if a else {}
  else:
   T={(a+2,0):(2*a+3)*v,(a,0):-(2*a+1)*D0*v}
  C=add(C,T,m)
 return C
def iterate(A,n,m):
 for _ in range(n):A=der(A,m)
 return A
def B(A,p):
 C=iterate(A,p,p*p)
 assert all(v%p==0 for v in C.values())
 return {k:v//p for k,v in C.items() if v//p}
X={(1,0):1};Y={(0,1):1};ONE={(0,0):1}
rows=[]
for p in (7,11,19,23,31,43,47,59):
 funcs=[X,Y,add(X,Y,p*p),mul(X,Y,p*p),add(power(X,2,p*p),Y,p*p)]
 n=0
 for f in funcs:
  assert not iterate(f,p,p);n+=1
  fp=power(f,p,p*p)
  for g in [ONE,X,Y]:
   left=B(mul(fp,g,p*p),p)
   right=add(mul(power(f,p,p),B(g,p),p),scale(mul(power(der(f,p),p,p),g,p),-1,p),p)
   assert left==right,(p,f,g,left,right);n+=1
  for l in (1,2,3):
   left=power(f,p,p*p)
   for _ in range(l):left=B(left,p)
   right=scale(power(iterate(f,l,p),p,p),(-1)**l,p)
   assert left==right,(p,l);n+=1
  for l in (1,2,3):
   m=p**(l+1);T=iterate(f,p*l,m)
   assert all(v%(p**l)==0 for v in T.values());n+=1
   normalized={k:v//p**l for k,v in T.items() if v//p**l}
   actual=f
   for _ in range(l):actual=B(actual,p)
   assert normalized==actual;n+=1
   assert (factorial(p*l)//p**l)%p==((-1)**l*factorial(l))%p;n+=1
 # nonzero commutator with x^p
 assert B(power(X,p,p*p),p)==scale(power(der(X,p),p,p),-1,p)
 assert B(power(X,p,p*p),p);n+=2
 rows.append({'p':p,'checks':n})
print(json.dumps({'status':'PASS_EXACT_FROBENIUS_OPERATOR','rows':rows,'checks':sum(r['checks'] for r in rows),'scope':'invariant derivative algebra only; no actual critical L-values'}))
