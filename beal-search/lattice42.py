"""Short-element discovery on the certified maximal-order lattice.
Floating-point embeddings only select candidates. Exact integer arithmetic
computes every reported absolute norm. No support or independence is inferred.
"""
import argparse,itertools,json,math,time
from pathlib import Path
import mpmath as mp
import numpy as np
import sympy as sp
import sympy.polys.matrices.lll as sympy_lll
from convert32 import mul_m,mul_v,RAD
from convert36 import POLYS

def require(ok,msg):
 if not ok:raise ValueError(msg)

def embeddings(f):
 mp.mp.dps=80;x=sp.symbols('x');F=sp.Poly.from_list(f,x)
 roots=sp.nroots(F,n=65,maxsteps=1000)
 roots=[mp.mpc(str(sp.re(a)),str(sp.im(a))) for a in roots if sp.im(a)>=0]
 w=mp.mpc(-mp.mpf('.5'),mp.sqrt(3)/2);em=[]
 for v in roots:
  for ww in [w] if v.imag==0 else [w,w.conjugate()]:
   s=mp.sqrt(((v+2)**2+4)*(3*ww-1));em.extend((v,ww,ss) for ss in (s,-s))
 require(len(em)==28,'embedding count');return em,F

def norm_exact(a,d,f,F):
 A,B=a[:28],a[28:];Q=[x-y for x,y in zip(mul_m(A,A,f),mul_m(mul_m(B,B,f),RAD,f))]
 x,y=Q[:14],Q[14:];P=[u-v+w for u,v,w in zip(mul_v(x,x,f),mul_v(x,y,f),mul_v(y,y,f))]
 n=abs(int(F.resultant(sp.Poly.from_list(P[::-1],F.gen))));require(n and n%d**56==0,'integral norm');return n//d**56

def run(cert,limit=800,bound=100000):
 name=cert['name'];f=POLYS[name];d=cert['basisDenominator'];B=[[int(x) for x in r] for r in cert['basisNumeratorRows']];em,F=embeddings(f)
 C=[]
 for col in zip(*B):
  z=[]
  for v,w,s in em:
   a=sum(mp.polyval(col[14*k:14*(k+1)][::-1],v)*w**(k%2)*s**(k//2) for k in range(4))/d
   z.append(a)
  C.append(z)
 primeproduct=math.prod(map(int,sp.primerange(2,bound+1)))
 # Standard complex Minkowski embedding, common scale sqrt(2) omitted.
 M=sp.Matrix([[int(mp.nint(c*10**26)) for a in row for c in (a.real,a.imag)] for row in C]);start=time.monotonic()
 # SymPy's math.floor conversion can lose integer bits on PythonMPQ.
 # Use exact numerator/denominator division during the rational LLL.
 old_floor=sympy_lll.mfloor
 try:
  sympy_lll.mfloor=lambda q: q.numerator//q.denominator
  R,U=M.lll_transform(delta=sp.Rational(3,4))
 finally:sympy_lll.mfloor=old_floor
 require(U*M==R and abs(U.det())==1,'unimodular LLL transform')
 print(name,'LLL seconds',round(time.monotonic()-start,2),flush=True)
 # Actual integral basis transformation, independent of rounded embedding.
 V=[list(map(int,r)) for r in (U*sp.Matrix(B).T).tolist()]
 # Approximate complex embeddings of the exact short elements. We use
 # high precision for the multiplication by U; float only sorts candidates.
 W=np.array([[complex(sum(int(U[i,k])*C[k][j] for k in range(56))) for j in range(28)] for i in range(56)])
 scored=[]
 def score(a):
  return float(2*np.log(np.maximum(np.abs(a),1e-300)).sum())
 for i in range(56):
  if any(V[i][:28]) and any(V[i][28:]):scored.append((score(W[i]),i,-1,1))
 for i,j in itertools.combinations(range(56),2):
  for s in (-1,1):scored.append((score(W[i]+s*W[j]),i,j,s))
 scored.sort();out=[];seen=set();exact=[];count=0
 for _,i,j,s in scored:
  a=V[i][:] if j<0 else [x+s*y for x,y in zip(V[i],V[j])]
  if not any(a[:28]) or not any(a[28:]):continue
  # Only rational scaling is removed for the anti-norm; for the actual
  # norm the denominator is reduced together with the numerator.
  g=math.gcd(d,*a);a=[x//g for x in a];dd=d//g
  h=tuple(a if next(x for x in a if x)>0 else [-x for x in a])+(dd,)
  if h in seen:continue
  seen.add(h);n=norm_exact(a,dd,f,F);count+=1
  exact.append(n);left=n
  while left!=1:
   g=math.gcd(left,primeproduct)
   if g==1:break
   left//=g
  if left==1:
   factors=sp.factorint(n);require(all(p<=bound and sp.isprime(p) for p in factors) and math.prod(int(p)**int(e) for p,e in factors.items())==n,'norm factorization')
   out.append({'numerator':list(map(str,a)),'denominator':dd,'norm':str(n),'factors':[[int(p),int(e)] for p,e in sorted(factors.items())],'indices':[i,j,s]});print('smooth',name,count,n,flush=True)
  if count>=limit:break
 return {'name':name,'basisIsMaximalOrder':True,'LLLUnimodular':True,'candidateLimit':limit,'tested':count,'primeBound':bound,'smallestExactNorm':str(min(exact)),'maxExactNorm':str(max(exact)),'smoothCandidates':out,'unitCandidates':sum(x['norm']=='1' for x in out),'ordinarySupportNotYetCertified':True}

if __name__=='__main__':
 p=argparse.ArgumentParser(description=__doc__);p.add_argument('certificate',type=Path);p.add_argument('--limit',type=int,default=800);p.add_argument('--bound',type=int,default=100000);p.add_argument('--out',type=Path,required=True);a=p.parse_args();a.out.write_text(json.dumps(run(json.loads(a.certificate.read_text()),a.limit,a.bound),indent=2)+'\n')
