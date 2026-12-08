"""Exact replay of mixed septic descent. Python 3 + SymPy + NumPy. Do not use -O."""
import sys,json,hashlib,math
from pathlib import Path
import numpy as np
import sympy as s
S=int(sys.argv[1]); assert 1<=S<=6
B=31480; rad=2*7**S; m=31
assert 8000**6*math.factorial(7)**2*2**6 < B**2*6283**6*7
P=list(map(int,s.primerange(2,B+1)))
counts={}
for p in P:
 if p in (2,7):counts[p]=1
 elif p%7==1:counts[p]=7 if pow(rad,(p-1)//7,p)==1 else 0
 else:
  d=next(i for i in range(1,7) if pow(p,i,7)==1)
  counts[p]=1+(6//d if p**d<=B else 0)
N=sum(counts.values())
raw=Path(sys.argv[2]).read_bytes(); lines=raw.decode().split()
assert all(len(row)==7 and all(ch in '012345678' for ch in row) for row in lines)
V=np.array([[int(ch)-4 for ch in row] for row in lines],dtype=np.int64)
assert V.shape==(N+12,7) and np.max(np.abs(V))<=4
pr=[]
for p in range(((B-1)//434+1)*434+1, 2000000,434):
 if s.isprime(p) and pow(rad,(p-1)//7,p)==1:
  g=int(s.primitive_root(p)); L=np.full(p,-1,dtype=np.int64); x=1
  for i in range(p-1):
   assert L[x]==-1; L[x]=i; x=x*g%p
  assert x==1 and np.all(L[1:]>=0)
  roots=[i for i in range(p) if pow(i,7,p)==rad%p]
  assert len(roots)==7
  pr.append((p,g,L,roots))
  if len(pr)==8:break
assert len(pr)==8
print('split primes', [p for p,_,_,_ in pr],file=sys.stderr,flush=True)
# Independent norm: clear the integral-basis denominators, take exact resultant, divide by denominator^7.
x=s.Symbol('x'); f=s.Poly(x**7-rad,x,domain=s.ZZ)
H=6*S//7; den=7**H; scale=[7**(H-S*j//7) for j in range(7)]
keys={}; found={}; rows=[]; checks=0
# Monic gcd polynomial mod p, independent of generator's arithmetic implementation.
for i,v in enumerate(V):
 g=s.Poly.from_list([int(v[j])*scale[j] for j in range(6,-1,-1)],gens=x,domain=s.ZZ)
 result=abs(int(f.resultant(g))); assert result>0 and result%den**7==0
 n=result//den**7; row={}
 for p in P:
  if n==1:break
  if n%p:continue
  e=0
  while n%p==0:n//=p;e+=1
  if p in (2,7):
   assert v[0]%p==0;c=(0,1)
  else:
   h=s.gcd(f.set_modulus(p),g.set_modulus(p)); c=tuple(int(a)%p for a in reversed(h.all_coeffs()))
   assert h.is_irreducible,(i,p,c)
  d=len(c)-1;assert d>0 and p**d<=B and e%d==0
  k=(p,c)
  if k not in keys:keys[k]=len(keys);found[p]=found.get(p,0)+1
  row[keys[k]]=e//d%31;checks+=1
 assert n==1,(i,n)
 rows.append(row)
assert len(keys)==N and all(found.get(p,0)==counts[p] for p in P)
print('norms and coverage PASS',checks,file=sys.stderr,flush=True)
order=sorted(keys,key=lambda k:(k[0],k[1])); remap={keys[k]:i for i,k in enumerate(order)}
W=[]
for p,g,L,roots in pr:
 for r in roots:
  # Evaluate actual maximal-order basis (all denominators are units).
  b=np.array([pow(r,j,p)*pow(7,-(S*j//7),p)%p for j in range(7)],dtype=np.int64)
  y=V@b%p;assert np.all(y!=0);W.append(L[y]%31)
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
 # Full finite lookup: include every baseline value for each difference vector.
 Y=U@M[z*7:(z+1)*7].T%31;maps=[]
 for o in range(8):
  idx=[i for i in range(7) if i!=o];ss=Y[:,idx];keys2=(ss[:,1:]-ss[:,[0]])%31
  # encode at most six digits base 31, fits signed 32 bits but use int64
  w=31**np.arange(len(idx)-1,dtype=np.int64)
  keys2=keys2@w
  dic={}
  for key,shift in zip(keys2,ss[:,0]):dic.setdefault(int(key),set()).add(int(shift))
  maps.append((idx,dic,w))
 acc=set();counts2=[]
 for j in range(1,7):
  T=np.array([pow(r,j,p) for r in roots],dtype=np.int64);assert len(set(T))==7;c=0
  vals=L[(np.arange(p,dtype=np.int64)[:,None]+T[None,:])%p];assert (np.sum(vals==-1,axis=1)<=1).all()
  for o,(idx,dic,w) in enumerate(maps):
   ts=np.flatnonzero((vals[:,o]==-1) if o<7 else np.all(vals!=-1,axis=1))
   v=vals[ts][:,idx]; kv=((v[:,1:]-v[:,[0]])%31)@w
   for t,v0,key in zip(ts,v[:,0],kv):
    hits=dic.get(int(key))
    if hits is None:continue
    nrm=(-pow(int(t),7,p)-pow(rad,j,p))%p;assert (nrm==0)==(o!=7);ch=int(L[nrm]%7) if nrm else -1
    for hit in hits:
     shift=(hit-int(v0))%31
     for n in range(31):
      if (n*int(L[2])-S*j*9*int(L[7]))%31==shift:acc.add((j,n,ch))
    c+=1
  counts2.append(c)
 before=len(profiles);profiles=[(t,j,n) for t,j,n in profiles if t*int(L[31])%7==0 or (j,n,t*int(L[31])%7) in acc or (j,n,-1) in acc]
 steps.append(dict(p=p,before=before,after=len(profiles),counts=counts2,survivors=profiles if len(profiles)<=50 else None))
 print(steps[-1],file=sys.stderr,flush=True)
 if not profiles:break
print(json.dumps(dict(status='PASS' if not profiles else 'OPEN',slope=S,radicand=rad,relationSha256=hashlib.sha256(raw).hexdigest(),generators=N,relationCount=len(V),idealChecks=checks,rank=len(piv),unitBasis=basis,unitCharacterRank=len(basis),steps=steps,remaining=len(profiles),remainingProfiles=profiles),indent=2))
if profiles: sys.exit(1)
