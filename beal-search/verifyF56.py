"""Independent exact F56 certificate. Run with Python 3, SymPy and NumPy (not -O)."""
import sys,json,hashlib,math
from pathlib import Path
import numpy as np
import sympy as s
B=31480; rad=14; m=31
assert 8000**6*math.factorial(7)**2*2**6 < B**2*6283**6*7
P=list(map(int,s.primerange(2,B+1)))
# At unramified p not 1 mod7 the unique root is rational; all remaining orbits have length ord_7(p).
counts={}
for p in P:
 if p in (2,7):counts[p]=1
 elif p%7==1:counts[p]=7 if pow(rad,(p-1)//7,p)==1 else 0
 else:
  d=next(i for i in range(1,7) if pow(p,i,7)==1)
  counts[p]=1+(6//d if p**d<=B else 0)
N=sum(counts.values()); assert N==3418
raw=Path(sys.argv[1]).read_bytes()
assert hashlib.sha256(raw).hexdigest()=="6a3ffab679a94d75c5c75a15ae0dd827dc536fd061f4647a30b4bfdcc41a4e75"
V=np.array([[int(ch)-4 for ch in row] for row in raw.decode().split()],dtype=np.int64)
assert V.shape==(N+12,7) and np.max(np.abs(V))<=4
# Find split primes deterministically, using all of the first eight.
pr=[]
for p in range(((B-1)//434+1)*434+1, 2000000,434):
 if s.isprime(p) and pow(rad,(p-1)//7,p)==1:
  g=int(s.primitive_root(p)); L=np.full(p,-1,dtype=np.int64); x=1
  for i in range(p-1):
   assert L[x]==-1; L[x]=i; x=x*g%p
  assert x==1 and np.all(L[1:]>=0)
  roots=[i for i in range(p) if pow(i,7,p)==rad]
  assert len(roots)==7
  pr.append((p,g,L,roots))
  if len(pr)==8:break
assert len(pr)==8
print('split primes', [p for p,_,_,_ in pr],file=sys.stderr,flush=True)
# Exact independent norms, gcds, and factor coverage.
x=s.Symbol('x'); f=x**7-rad
keys={}; found={}; rows=[]; checks=0
for i,v in enumerate(V):
 g=sum(int(c)*x**j for j,c in enumerate(v)); n=abs(int(s.resultant(f,g,x))); assert n>0
 row={}
 for p in P:
  if n==1:break
  if n%p:continue
  e=0
  while n%p==0:n//=p;e+=1
  if p in (2,7):
   assert v[0]%p==0;c=(0,1)
  else:
   h=s.gcd(s.Poly(f,x,modulus=p),s.Poly(g,x,modulus=p)); c=tuple(int(a)%p for a in reversed(h.all_coeffs()))
   assert h.is_irreducible,(i,p,c)
  d=len(c)-1;assert d>0 and p**d<=B and e%d==0
  k=(p,c)
  if k not in keys:keys[k]=len(keys);found[p]=found.get(p,0)+1
  row[keys[k]]=e//d%31;checks+=1
 assert n==1,(i,n)
 rows.append(row)
assert len(keys)==N and all(found.get(p,0)==counts[p] for p in P)
print('norms and coverage PASS',checks,file=sys.stderr,flush=True)
# Record characters in the same elimination to construct virtual units.
order=sorted(keys,key=lambda k:(k[0],k[1])); remap={keys[k]:i for i,k in enumerate(order)}
W=[]
for p,g,L,roots in pr:
 for r in roots:
  y=np.zeros(len(V),dtype=np.int64)
  for j in range(6,-1,-1):y=(y*r+V[:,j])%p
  assert np.all(y!=0);W.append(L[y]%31)
W=np.array(W,dtype=np.int64).T
piv={}; dep=[]
for i,row in enumerate(rows):
 a={remap[j]:e for j,e in row.items() if e}; w=W[i].copy()
 while a:
  j=max(a);v=a[j]
  if j not in piv:
   inv=pow(v,-1,31);a={k:c*inv%31 for k,c in a.items()};piv[j]=(a,w*inv%31);break
  b,z=piv[j];w=(w-v*z)%31
  for k,c in b.items():
   h=(a.get(k,0)-v*c)%31
   if h:a[k]=h
   elif k in a:del a[k]
 else:dep.append(w)
assert len(piv)==N and len(dep)==12
print('rank PASS',len(piv),file=sys.stderr,flush=True)
# Three independent virtual units suffice by Dirichlet and Cl[31]=0.
D=np.array(dep,dtype=np.int64);basis=[];rref={}
for i,row in enumerate(D):
 a=row.copy()
 for j,b in sorted(rref.items()):a=(a-a[j]*b)%31
 nz=np.flatnonzero(a)
 if len(nz):
  j=int(nz[0]);rref[j]=a*pow(int(a[j]),-1,31)%31;basis.append(i)
assert len(basis)==3,(basis,D.tolist())
M=D[basis].T
print('unit basis indices',basis,file=sys.stderr,flush=True)
U=np.array([[a,b,c] for a in range(31) for b in range(31) for c in range(31)],dtype=np.int64)
profiles=[(t,j,n) for t in range(1,7) for j in range(1,7) for n in range(31)]
steps=[]
for z,(p,g,L,roots) in enumerate(pr):
 S=U@M[z*7:(z+1)*7].T%31;maps=[]
 for o in range(8):
  idx=[i for i in range(7) if i!=o];ss=S[:,idx];keys2=(ss[:,1:]-ss[:,[0]])%31
  # Allow noninjective projections; store every baseline shift in each fiber.
  dic={}
  for row,shift in zip(keys2,ss[:,0]):dic.setdefault(tuple(row),set()).add(int(shift))
  maps.append((idx,dic))
 acc=set();counts2=[]
 for j in range(1,7):
  T=np.array([pow(r,j,p) for r in roots]);assert len(set(T))==7;c=0
  for t in range(p):
   v=L[(T+t)%p];zz=np.flatnonzero(v==-1);assert len(zz)<=1;o=int(zz[0]) if len(zz) else 7
   idx,dic=maps[o];v=v[idx];key=tuple((v[1:]-v[0])%31)
   hits=dic.get(key)
   if hits is None:continue
   nrm=(-pow(t,7,p)-pow(rad,j,p))%p;assert (nrm==0)==(o!=7);ch=int(L[nrm]%7) if nrm else -1
   for hit in hits:
    shift=(hit-int(v[0]))%31
    for n in range(31):
     if (n*int(L[2])-j*9*int(L[7]))%31==shift:acc.add((j,n,ch))
   c+=1
  counts2.append(c)
 before=len(profiles);profiles=[(t,j,n) for t,j,n in profiles if t*int(L[31])%7==0 or (j,n,t*int(L[31])%7) in acc or (j,n,-1) in acc]
 steps.append(dict(p=p,before=before,after=len(profiles),counts=counts2,survivors=profiles if len(profiles)<=50 else None))
 print(steps[-1],file=sys.stderr,flush=True)
 if not profiles:break
assert not profiles and [step["after"] for step in steps]==[6,0]
print(json.dumps(dict(status='PASS',relationSha256=hashlib.sha256(raw).hexdigest(),generators=N,relationCount=len(V),idealChecks=checks,rank=len(piv),unitBasis=basis,unitCharacterRank=len(basis),steps=steps,remaining=len(profiles)),indent=2))
