#!/usr/bin/env python3
"""Verify explicit unit products by membership in powers of prime ideal lattices."""
import argparse, itertools as it, json, math, warnings
from pathlib import Path
import sympy as sp
from sympy.matrices.normalforms import hermite_normal_form as hnf
import proof_order16 as order
warnings.filterwarnings('ignore',category=sp.utilities.exceptions.SymPyDeprecationWarning)
N=14

def require(ok,msg):
 if not ok: raise ValueError(msg)

def verify(base,orders,certificate):
 x=sp.symbols('x');results=[]
 require(certificate['schema']==1 and len(certificate['models'])==3,'certificate shape')
 for m,b,z in zip(base['models'],orders['models'],certificate['models']):
  require(m['name']==b['name']==z['name'],'model name')
  f=sp.Poly.from_list(m['field_polynomial_descending'],x);fc=list(map(int,f.all_coeffs()[::-1]));B=sp.Matrix(b['basis_numerator_rows']);den=b['basis_columns_denominator']; matrices,one,disc,idx=order.structure(f,B/den);ms=[sp.Matrix(a) for a in matrices];eye=sp.eye(N)
  require(disc==int(b['field_discriminant']),'maximal order discriminant')
  def multiplication(a):return sum((int(t)*M for t,M in zip(a,ms) if t),sp.zeros(N))
  def mul(a,b,p):return [int(v)%p for v in multiplication(a)*sp.Matrix(b)]
  def power(a,e,p):
   r=one
   while e:
    if e&1:r=mul(r,a,p)
    e//=2
    if e:a=mul(a,a,p)
   return r
  def bad(p):
   cols=[list(eye[:,j]) for j in range(N)]
   F=[list(r) for r in zip(*[power(v,p,p) for v in cols])];G=F;k=p
   while k<N:G=order.matmul(G,F,p);k*=p
   fixed=order.kernel([[F[i][j]-int(i==j) for j in range(N)] for i in range(N)],p)
   ids=[]
   for a in it.product(range(p),repeat=len(fixed)):
    v=[sum(t*w[i] for t,w in zip(a,fixed))%p for i in range(N)]
    if any(v) and mul(v,v,p)==v:ids.append(v)
   atoms=sorted(e for e in ids if not any(w!=e and mul(w,e,p)==w for w in ids))
   require(len(atoms)==len(fixed),'primitive idempotents')
   out=[]
   for e in atoms:
    E=[list(r) for r in zip(*[mul(e,v,p) for v in cols])];Gproj=order.matmul(G,E,p)
    dim=len(order.rref(E,p)[1]);d=len(order.rref(Gproj,p)[1]);out.append((dim//d,d,Gproj))
   return out
  def good(p):
   fs=sorted(tuple(int(c)%p for c in g.all_coeffs()[::-1]) for g,e in sp.Poly(f,x,modulus=p).factor_list()[1])
   out=[]
   for g in fs:
    d=len(g)-1
    def rem(a):
     a=[int(t)%p for t in a]
     for k in range(N-1,d-1,-1):
      t=a[k]
      for j,c in enumerate(g):a[k-d+j]=(a[k-d+j]-t*c)%p
     return a[:d]
    Q=[list(row) for row in zip(*[rem(B[:,i]) for i in range(N)])]
    out.append((1,d,Q))
   return out
  labels=[];primes={};lattices={}
  for p in list(sp.primerange(2,z['bound']+1)):
   data=bad(p) if p in (2,3,13) else good(p)
   require(sum(e*d for e,d,G in data)==N,'local degrees')
   ids=[]
   for k,(e,d,G) in enumerate(data):
    if p**d>z['bound']:continue
    i=len(labels);labels.append([p,k,d,e]);ids.append(i)
    ker=order.kernel(G,p)
    H=hnf(sp.Matrix(N,len(ker)+N,lambda i,j:ker[j][i] if j<len(ker) else p*int(i==j-len(ker))))
    require(abs(int(H.det()))==p**d,'prime ideal index')
    lattices[i]=[eye,H];primes[i]=(p,d)
  require(labels==z['labels'],'factor base labels')
  def get_power(i,k):
   L=lattices[i];p,d=primes[i];H=L[1]
   while len(L)<=k:
    prev=L[-1];product=sp.Matrix.hstack(*[multiplication(H[:,j])*prev for j in range(N)])
    W=hnf(product);require(abs(int(W.det()))==p**(d*len(L)),'ideal power index');L.append(W)
   return L[k]
  def contained(a,H):return all(v.q==1 for v in H.inv()*sp.Matrix(a))
  # Independently reconstruct every valuation by integral-lattice membership.
  chars=[];actual=[];norms=0;valuation_checks=0
  q=7**(4 if m['name']=='864c1' else 14)
  for r in z['elements']:
   a=r['c'];require(len(a)==N and any(a),'element coordinates')
   norm=abs(int(multiplication(a).det(method='domain-ge')));require(str(norm)==r['norm'] and norm%7!=0,'exact element norm');norms+=1
   claimed=dict(r['factors']);require(len(claimed)==len(r['factors']) and all(0<=i<len(labels) and k>0 for i,k in claimed.items()),'factor indices')
   # For each claimed positive exponent check membership in P^k, but not P^(k+1).
   # Product of ideal norms equals |Norm(a)|, hence no hidden factors.
   product=1
   for i,k in claimed.items():
    p,d=primes[i];require(contained(a,get_power(i,k)),'valuation too high');require(not contained(a,get_power(i,k+1)),'valuation too low');product*=p**(d*k);valuation_checks+=2
   require(product==norm,'incomplete principal ideal factorization');actual.append(claimed)
   # independent character evaluation: use integer multiplication matrices
   # modulo 49 (not power-basis convolution) and convert back to power basis.
   c=power(a,q-1,49);difference=[(u-v)%49 for u,v in zip(c,one)]
   require(all(v%7==0 for v in difference),'not unit at 7')
   v=B*sp.Matrix([u//7 for u in difference]);chars.append([int(t)*pow(den,-1,7)%7 for t in v])
  vectors=[]
  for u in z['units']:
   terms=[(int(i),int(e)) for i,e in u['terms']];require(len({i for i,e in terms})==len(terms) and all(0<=i<len(actual) and e for i,e in terms),'unit terms')
   v=[sum(e*actual[i].get(j,0) for i,e in terms) for j in range(len(labels))];require(not any(v),'not a unit product')
   c=[sum(e*chars[i][j] for i,e in terms)%7 for j in range(N)];require(c==u['char'],'unit character mismatch');vectors.append(c)
  rank=len(order.rref(vectors,7)[1]);require(len(vectors)==rank==7,'not full unit class basis')
  results.append(dict(name=m['name'],elements=norms,valuation_membership_checks=valuation_checks,units=len(vectors),local_rank=rank,characters=vectors))
 return dict(status='PASS',models=results,total_units=sum(r['units'] for r in results),class_groups='NOT_COMPUTED')

if __name__=='__main__':
 p=argparse.ArgumentParser(description=__doc__);p.add_argument('base',type=Path);p.add_argument('orders',type=Path);p.add_argument('certificate',type=Path);p.add_argument('--out',type=Path);a=p.parse_args();d=verify(*(json.loads(t.read_text()) for t in (a.base,a.orders,a.certificate)));print(json.dumps(d,indent=2));
 if a.out:a.out.write_text(json.dumps(d,indent=2)+'\n')
