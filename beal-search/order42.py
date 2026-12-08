"""Exact p-radical multiplier saturation of O_K[omega,s].
Tensor C[i,j,k] is coefficient k of basis_i*basis_j. Each matrix
contraction uses int64 only after an exact overflow bound, otherwise
Python integers. No approximate embedding is used in saturation.
"""
import argparse,json,math,time
from pathlib import Path
import numpy as np
import sympy as sp
from sympy.matrices.normalforms import hermite_normal_form
from convert36 import POLYS
import dyadic34
N=56

def require(ok,msg):
 if not ok: raise ValueError(msg)

def maxabs(a):
 return max((abs(int(x)) for x in a.flat),default=0)

def matmul(a,b):
 a=np.asarray(a);b=np.asarray(b)
 if maxabs(a)*maxabs(b)*a.shape[-1] < 2**62:
  return a.astype(np.int64)@b.astype(np.int64)
 return a.astype(object)@b.astype(object)

def compact(a):
 return a.astype(np.int64) if maxabs(a)<2**62 else a.astype(object)

def rref(a,p,n=None):
 a=(np.asarray(a)%p).astype(np.int64)
 if n is None:n=a.shape[1]
 k=0;piv=[]
 for j in range(n):
  ii=np.flatnonzero(a[k:,j])
  if len(ii)==0:continue
  i=k+int(ii[0]);a[[i,k]]=a[[k,i]];a[k]=a[k]*pow(int(a[k,j]),-1,p)%p
  factors=a[:,j].copy();factors[k]=0
  a=(a-factors[:,None]*a[k])%p
  piv.append(j);k+=1
  if k==len(a):break
 return a[:k],piv

def kernel(a,p,n=N):
 r,piv=rref(a,p,n);free=[j for j in range(n) if j not in piv];out=np.zeros((len(free),n),dtype=np.int64)
 for i,j in enumerate(free):
  out[i,j]=1
  out[i,piv]=-r[:,j]%p
 return out,free

def basis_change(ker,free,n=N):
 rest=[j for j in range(n) if j not in free];k=len(free)
 U=np.concatenate((ker.T,np.eye(n,dtype=np.int64)[:,rest]),axis=1)
 Ui=np.zeros((n,n),dtype=np.int64)
 for i,j in enumerate(free):Ui[i,j]=1
 for i,j in enumerate(rest):
  Ui[k+i,j]=1
  Ui[k+i,free]=-ker[:,j]
 require(np.array_equal(Ui@U,np.eye(n,dtype=np.int64)),'unimodular transform')
 return U,Ui

def transform(C,U,Ui):
 n=len(C)
 a=matmul(U.T,C.reshape(n,-1)).reshape(n,n,n)
 b=matmul(U.T,a.transpose(1,0,2).reshape(n,-1)).reshape(n,n,n).transpose(1,0,2)
 c=matmul(b.reshape(-1,n),Ui.T).reshape(n,n,n)
 return compact(c)

def initial(order):
 dyadic34.F=POLYS[order['name']]
 K=dyadic34.structure(order).transpose(0,2,1).astype(object)
 B=sp.Matrix(order['basis_numerator_rows'])/order['basis_columns_denominator'];bi=B.inv()
 v=np.array([int(x) for x in bi[:,1]],dtype=object);one=np.array([int(x) for x in bi[:,0]],dtype=object)
 require(one[0]==1 and not any(one[1:]),'first basis element one')
 a=v+2*one
 delta=matmul(a.reshape(1,-1),matmul(a.reshape(1,-1),K.reshape(14,-1)).reshape(14,14)).ravel()+4*one
 delta_matrix=matmul(delta.reshape(1,-1),K.reshape(14,-1)).reshape(14,14)
 KD=matmul(K.reshape(-1,14),delta_matrix).reshape(14,14,14)
 def wp(n):return [(1,0),(0,1),(-1,-1)][n%3]
 C=np.zeros((N,N,N),dtype=object)
 for a in range(4):
  for b in range(4):
   j=(a%2)+(b%2);k=a//2+b//2
   if k<2:w=wp(j);T=K
   else:w=tuple(3*x-y for x,y in zip(wp(j+1),wp(j)));k=0;T=KD
   for l,x in enumerate(w):
    if x:C[a*14:(a+1)*14,b*14:(b+1)*14,(2*k+l)*14:(2*k+l+1)*14]=x*T
 require(np.array_equal(C[0],np.eye(N,dtype=np.int64)),'identity tensor')
 require(np.array_equal(C,C.transpose(1,0,2)),'commutative tensor')
 basis=np.zeros((N,N),dtype=object)
 for k in range(4):basis[14*k:14*(k+1),14*k:14*(k+1)]=np.array(order['basis_numerator_rows'],dtype=object)
 return compact(C),basis,int(order['basis_columns_denominator'])

def radical(C,one,p):
 C=(C%p).astype(np.int64);n=len(C)
 def mul(a,b):return np.einsum('i,j,ijk->k',a,b,C)%p
 def powe(a,e):
  r=(one%p).astype(np.int64)
  while e:
   if e&1:r=mul(r,a)
   a=mul(a,a);e//=2
  return r
 F=np.array([powe(a,p) for a in np.eye(n,dtype=np.int64)]).T
 G=F.copy();q=p
 while q<n:G=G@F%p;q*=p
 return kernel(G,p,n),F,G

def multiplier(C,one,p):
 (rad,free),F,G=radical(C,one,p);n=len(C);d=len(rad)
 U,Ui=basis_change(rad,free,n)
 # I has basis U*diag(1_d,p_(n-d)). x/p stabilizes I iff the
 # rad output of x*rad is 0 mod p, its complement 0 mod p^2,
 # and the complement output of x*complement is 0 mod p.
 T=transform(C,U,Ui)
 require(not np.any(T[:,:d,d:]%p),'radical ideal property')
 cons=np.concatenate((T[:,:d,:d].transpose(1,2,0).reshape(-1,n)%p,(T[:,:d,d:]//p).transpose(1,2,0).reshape(-1,n)%p,T[:,d:,d:].transpose(1,2,0).reshape(-1,n)%p),axis=0).astype(np.int64)
 k,free2=kernel(cons,p,n)
 if len(k):
  K=(k@U.T)%p;ker,f=rref(K,p,n)
 else:ker=np.zeros((0,n),dtype=np.int64);f=[]
 return ker,f,d,n-len(ker)

def trace_disc(C):
 tr=np.array([sum(int(C[i,j,j]) for j in range(N)) for i in range(N)],dtype=object)
 T=matmul(C.reshape(-1,N),tr.reshape(-1,1)).reshape(N,N)
 return int(sp.polys.matrices.DomainMatrix.from_Matrix(sp.Matrix(T.tolist())).convert_to(sp.ZZ).det())

def saturate(order):
 C,B,den=initial(order);one=np.eye(N,dtype=np.int64)[:,0]
 D=abs(trace_disc(C));expected=2**84*3**60*13**54
 require(D%expected==0,'discriminant divisibility')
 ratio=D//expected;index=math.isqrt(ratio);require(index*index==ratio,'index square')
 out=[];initial_disc=D
 for p in (2,3,13):
  while True:
   start=time.monotonic();ker,free,d,rank=multiplier(C,one,p);k=len(ker)
   print(order['name'],p,'rad',d,'index exponent',k,'seconds',round(time.monotonic()-start,2),flush=True)
   out.append({'p':p,'radicalDimension':d,'multiplierRank':rank,'indexExponent':k})
   if k==0:break
   U,Ui=basis_change(ker,free);T=transform(C,U,Ui).astype(object)
   scales=np.ones(N,dtype=object);scales[:k]=p
   numer=T*scales[None,None,:];divisor=scales[:,None,None]*scales[None,:,None]
   require(not np.any(numer%divisor),'overorder multiplication not integral')
   C=compact(numer//divisor)
   one=compact(matmul(Ui,one.reshape(-1,1)).ravel()*scales)
   B=matmul(B,U).astype(object)*(p//scales)[None,:];den*=p
   g=math.gcd(den,*[int(x) for x in B.flat]);B//=g;den//=g
   require(D%p**(2*k)==0,'discriminant update');D//=p**(2*k)
   require(np.array_equal(matmul(one.reshape(1,-1),C.reshape(N,-1)).reshape(N,N),np.eye(N,dtype=np.int64)),'transformed identity')
  require(D%expected==0,'overorder discriminant incompatible')
 require(D==expected and abs(trace_disc(C))==expected,'final discriminant')
 require(all(next(x for x in reversed(out) if x['p']==p)['indexExponent']==0 for p in (2,3,13)),'final maximality')
 H=hermite_normal_form(sp.Matrix(B.tolist()));g=math.gcd(den,*map(int,H));H=H/g;den//=g
 require(all(x.q==1 for x in H),'canonical integer basis')
 B=np.array(H.tolist(),dtype=object)
 return {'name':order['name'],'initialDiscriminant':str(initial_disc),'maximalDiscriminant':str(D),'orderIndex':str(index),'steps':out,'basisDenominator':den,'basisNumeratorRows':[[str(x) for x in row] for row in B.tolist()]}

if __name__=='__main__':
 p=argparse.ArgumentParser(description=__doc__);p.add_argument('--orders',type=Path,required=True);p.add_argument('--model',choices=POLYS,required=True);p.add_argument('--out',type=Path,required=True);a=p.parse_args()
 order=next(x for x in json.loads(a.orders.read_text())['models'] if x['name']==a.model)
 a.out.write_text(json.dumps(saturate(order),indent=2)+'\n')
