import json,itertools,sys
from pathlib import Path
import sympy as sp
import numpy as np
F=[1,12,78,312,819,1248,494,-2340,-4719,-2392,4212,4992,-208,-1704,-792]

def req(b,msg):
 if not b:raise ValueError(msg)

def rr(a,p):
 a=[list(map(lambda x:int(x)%p,r)) for r in a];k=0;pv=[]
 for j in range(len(a[0])):
  i=next((i for i in range(k,len(a)) if a[i][j]),None)
  if i is None:continue
  a[i],a[k]=a[k],a[i];a[k]=[x*pow(a[k][j],-1,p)%p for x in a[k]]
  for i in range(len(a)):
   if i!=k:a[i]=[(x-a[i][j]*y)%p for x,y in zip(a[i],a[k])]
  pv.append(j);k+=1
 return a[:k],pv

def kernel(a,p):
 r,ps=rr(a,p);out=[]
 for j in range(len(a[0])):
  if j in ps:continue
  x=[0]*len(a[0]);x[j]=1
  for i,k in enumerate(ps):x[k]=-r[i][j]%p
  out.append(x)
 return out

def structure(order):
 B=sp.Matrix(order['basis_numerator_rows'])/order['basis_columns_denominator'];Bi=B.inv();n=14
 V=sp.zeros(n)
 for i in range(n-1):V[i+1,i]=1
 V[:,n-1]=sp.Matrix([-c for c in F[:0:-1]])
 ps=[sp.eye(n)]
 for _ in range(1,n):ps.append(V*ps[-1])
 out=[]
 for j in range(n):
  A=Bi*sum((B[i,j]*ps[i] for i in range(n)),sp.zeros(n))*B
  req(all(x.q==1 for x in A),'nonintegral multiplication');out.append(np.array(A.tolist(),dtype=np.int64))
 return np.array(out)

class Ring:
 def __init__(self,C,bits):
  self.bits=bits;self.mod=2**bits;self.C=C%self.mod
  self.basis=np.eye(28,dtype=np.int64);self.one=self.basis[0];self.w=self.basis[14];self.zero=np.zeros(28,dtype=np.int64)
 def mk(self,a):return np.array(a,dtype=np.int64)%self.mod
 def add(self,a,b):return (a+b)%self.mod
 def scale(self,a,s):return a*s%self.mod
 def mul(self,a,b):
  # Multiplication in the integral basis, tensordot over coefficient indices.
  def prod(x,y):return np.einsum('i,ijk,k->j',x,self.C,y)%self.mod
  x,y=a[:14],a[14:];u,v=b[:14],b[14:]
  xu=prod(x,u);yv=prod(y,v);xv=prod(x,v);yu=prod(y,u)
  return np.concatenate(((xu-yv)%self.mod,(xv+yu-yv)%self.mod))
 def pow(self,a,n):
  b=self.one
  while n:
   if n&1:b=self.mul(a,b)
   a=self.mul(a,a);n//=2
  return b

def local_fields(order,bits=16):
 R=Ring(structure(order),bits);m=R.mod
 # Mod-2 Frobenius fixed subspace consists of idempotents (one per component).
 frob=np.array([R.mul(a,a)%2 for a in R.basis]).T
 ker=kernel((frob-np.eye(28,dtype=np.int64)).tolist(),2)
 req(len(ker)==5,'five components')
 ids=[]
 for ds in itertools.product(range(2),repeat=5):
  a=np.array(ds)@np.array(ker)%2
  if a.any():ids.append(a)
 atoms=[a for a in ids if not any(not np.array_equal(a,b) and np.array_equal(R.mul(a,b)%2,b) for b in ids)]
 req(len(atoms)==5,'primitive idempotents')
 out=[]
 for a in atoms:
  # Degree of component, rank of multiplication by idempotent.
  _,pv=rr([R.mul(a,b)%2 for b in R.basis],2);d=len(pv);e=d//2
  req(d in [4,8],'local degree')
  for _ in range(bits.bit_length()):
   a=R.mul(R.mul(a,a),R.add(R.scale(R.one,3),R.scale(a,-2)))
  req(np.array_equal(R.mul(a,a),a),'idempotent lift')
  # projected K generators; residue removal by fourth power (stable mod nilpotent)
  kproj=[R.mul(a,b) for b in R.basis[:14]]
  krank=len(rr([b%2 for b in kproj],2)[1]);req(krank in (e,d),'K dimension')
  # Find uniformizer in projected K. Subtract a Teichmueller lift via x^(4^k).
  pi=None;src=None
  for i,b in enumerate(kproj):
   # residue of x^(4^k) agrees with x; at precision mod 2, nilpotents killed.
   t=R.add(b,R.scale(R.pow(b,4**2),-1))
   if R.pow(t,e-1).any() and np.any(R.pow(t,e-1)%2) and not np.any(R.pow(t,e)%2):
    pi=t;src=i;break
  req(pi is not None,'uniformizer')
  # Basis a, a*w, pi, pi*w, ... (a is component identity).
  bs=[];t=a
  for i in range(e):
   bs.extend([t,R.mul(t,R.w)]);t=R.mul(t,pi)
  B=np.array(bs).T;_,rows=rr(B.T,2);req(len(rows)==d,'local basis')
  A=sp.Matrix(B[rows,:].tolist());det=int(A.det());req(det%2,'odd minor')
  inverse=np.array((A.adjugate()*pow(det,-1,m)).applyfunc(lambda x:int(x)%m).tolist(),dtype=np.int64)
  def coord(x):
   z=inverse@x[rows]%m
   req(np.array_equal(B@z%m,x),'local coord')
   return list(map(int,z))
  v=coord(kproj[1]);g=coord(t);g=[-c%m for c in g]
  req(all(c%2==0 for c in g) and any(c%4==2 for c in g[:2]),'Eisenstein')
  out.append(dict(e=e,f=2,kdegree=krank,atom=atoms.index(a) if False else len(out),uniformizerBasisIndex=src,pi=coord(pi),v=v,g=g,idempotent=list(map(int,a))))
 return out

if __name__=='__main__':
 order=json.loads(Path(sys.argv[1]).read_text());bits=int(sys.argv[2]) if len(sys.argv)>2 else 16
 print(json.dumps(local_fields(order,bits),indent=2))
