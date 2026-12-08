"""Targeted good-prime ideal-power lattices in a certified maximal order.
Numerical embedding selects candidates only; congruences, indices and norms are exact.
"""
import argparse,itertools,json,math
from pathlib import Path
import mpmath as mp
import numpy as np
import sympy as sp
import sympy.polys.matrices.lll as sympy_lll
from lattice42 import embeddings,norm_exact
from convert36 import POLYS
from order42 import require
N=56

def peval(f,x,m):
 z=0
 for a in f:z=(z*x+a)%m
 return z

def lift(x,p,k,fun,der):
 require(fun(x)%p==0 and der(x)%p!=0,'simple residue root');m=p
 for _ in range(1,k):
  x+=m*((-fun(x)//m)*pow(der(x),-1,p)%p);m*=p
  require(fun(x)%m==0,'Hensel lift')
 return x

def ideal_eval(cert,label,k):
 p,w,fac,s=json.loads(label);f=POLYS[cert['name']]
 require(p not in (2,3,13) and sp.isprime(p) and w is not None and len(fac)==2 and len(s)==1,'degree-one good prime')
 require(fac[1]==[1,0] and fac[0][1]==s[0][1]==0,'label shape')
 v=-fac[0][0]%p;z=s[0][0];m=p**k
 require(0<z<p and z<(-z)%p,'oriented square root')
 d=cert['basisDenominator'];require(math.gcd(d,p)==1,'basis denominator')
 df=[a*(len(f)-1-i) for i,a in enumerate(f[:-1])]
 v=lift(v,p,k,lambda x:peval(f,x,m),lambda x:peval(df,x,p))
 w=lift(w,p,k,lambda x:x*x+x+1,lambda x:2*x+1)
 rad=((v+2)**2+4)*(3*w-1)
 z=lift(z,p,k,lambda x:x*x-rad,lambda x:2*x)
 require(peval(f,v,m)==0 and (w*w+w+1)%m==0 and (z*z-rad)%m==0,'tower relations')
 powers=[pow(v,i,m)*pow(w,j,m)*pow(z,l,m)*pow(d,-1,m)%m for l in range(2) for j in range(2) for i in range(14)]
 B=sp.Matrix([[int(x) for x in r] for r in cert['basisNumeratorRows']]);ev=[sum(a*int(b) for a,b in zip(powers,col))%m for col in zip(*[[int(x) for x in r] for r in B.tolist()])]
 unit=list(B.inv()*sp.Matrix([d]+[0]*55));require(all(x.q==1 for x in unit) and sum(int(a)*b for a,b in zip(unit,ev))%m==1,'evaluation surjective')
 return p,m,ev,[v,w,z]

def congruence_basis(ev,m,p):
 j=next(i for i,x in enumerate(ev) if x%p);E=sp.eye(N);u=pow(ev[j],-1,m)
 for i in range(N):
  if i==j:E[i,j]=m
  else:
   t=ev[i]*u%m
   if t>m//2:t-=m
   E[i,j]=-t
 require(abs(E.det())==m and all(sum(int(a)*b for a,b in zip(row,ev))%m==0 for row in E.tolist()),'ideal lattice index')
 return E

def lll(M):
 old=sympy_lll.mfloor
 try:
  sympy_lll.mfloor=lambda q:q.numerator//q.denominator
  R,U=M.lll_transform(delta=sp.Rational(3,4))
 finally:sympy_lll.mfloor=old
 require(U*M==R and abs(U.det())==1,'LLL transform');return R,U

def run(cert,previous,targets=2,limit=100,bound=100000):
 model=cert['name'];f=POLYS[model];d=cert['basisDenominator'];B=sp.Matrix([[int(x) for x in r] for r in cert['basisNumeratorRows']]);em,F=embeddings(f)
 labels=[];ps=set()
 for label in sorted(previous['goodPrimeLabels'],key=lambda t:(json.loads(t)[0],t)):
  p,w,g,s=json.loads(label)
  if w is not None and len(g)==2 and len(s)==1 and p not in ps:labels.append(label);ps.add(p)
  if len(labels)==targets:break
 require(len(labels)==targets,'target prime count')
 C=[[sum(mp.polyval(col[14*k:14*(k+1)][::-1],v)*w**(k%2)*s**(k//2) for k in range(4))/d for v,w,s in em] for col in zip(*[[int(x) for x in r] for r in B.tolist()])]
 M=sp.Matrix([[int(mp.nint(c*10**26)) for a in row for c in (a.real,a.imag)] for row in C]);R,U=lll(M)
 print(model,'initial LLL complete',flush=True)
 primeproduct=math.prod(map(int,sp.primerange(2,bound+1)));out=[];seen=set();ideals=[]
 for label in labels:
  for k in (1,3):
   p,m,ev,roots=ideal_eval(cert,label,k)
   rev=[sum(int(a)*b for a,b in zip(row,ev))%m for row in U.tolist()]
   E=congruence_basis(rev,m,p);RR,T=lll(E*R);V=T*E*U
   require(V*M==RR and abs(V.det())==m,'reduced ideal basis index')
   require(all(sum(int(a)*b for a,b in zip(row,ev))%m==0 for row in V.tolist()),'reduced ideal membership')
   VV=[list(map(int,r)) for r in (V*B.T).tolist()]
   W=np.array([[complex(sum(int(V[i,j])*C[j][l] for j in range(N))) for l in range(28)] for i in range(N)])
   def score(a):return float(2*np.log(np.maximum(np.abs(a),1e-300)).sum())
   scored=[(score(W[i]),i,-1,1) for i in range(N)]
   scored.extend((score(W[i]+sg*W[j]),i,j,sg) for i,j in itertools.combinations(range(N),2) for sg in (-1,1));scored.sort()
   ns=[];smooth=0;dup=0
   for _,i,j,sg in scored:
    a=VV[i][:] if j<0 else [x+sg*y for x,y in zip(VV[i],VV[j])]
    if not any(a[:28]) or not any(a[28:]):continue
    q=math.gcd(d,*a);a=[x//q for x in a];dd=d//q
    if next(x for x in a if x)<0:a=[-x for x in a]
    key=tuple(a)+(dd,)
    if key in seen:dup+=1;continue
    seen.add(key)
    n=norm_exact(a,dd,f,F);require(n%m==0,'ideal norm divisibility');ns.append(n//m)
    left=n//m
    while left!=1:
     g=math.gcd(left,primeproduct)
     if g==1:break
     left//=g
    if left==1:
     factors=sp.factorint(n);require(all(sp.isprime(p0) and p0<=bound for p0 in factors) and math.prod(int(p0)**int(e) for p0,e in factors.items())==n,'factorization')
     out.append({'numerator':list(map(str,a)),'denominator':dd,'norm':str(n),'factors':[[int(p0),int(e)] for p0,e in sorted(factors.items())],'target':label,'power':k,'indices':[i,j,sg]});smooth+=1
    if len(ns)>=limit:break
   rec={'label':label,'power':k,'index':m,'roots':roots,'evaluation':ev,'idealBasisRows':[[str(x) for x in r] for r in V.tolist()],'tested':len(ns),'duplicatesSkipped':dup,'smooth':smooth,'minQuotientNorm':str(min(ns)) if ns else None}
   ideals.append(rec);print(model,'prime',p,'power',k,'tested',len(ns),'smooth',smooth,flush=True)
 return {'name':model,'ideals':ideals,'smoothCandidates':out,'tested':sum(x['tested'] for x in ideals),'primeBound':bound}

if __name__=='__main__':
 p=argparse.ArgumentParser(description=__doc__);p.add_argument('certificate',type=Path);p.add_argument('previous',type=Path);p.add_argument('--targets',type=int,default=2);p.add_argument('--limit',type=int,default=100);p.add_argument('--out',type=Path,required=True);a=p.parse_args();a.out.write_text(json.dumps(run(json.loads(a.certificate.read_text()),json.loads(a.previous.read_text()),a.targets,a.limit),indent=2)+'\n')
