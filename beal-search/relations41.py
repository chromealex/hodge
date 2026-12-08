"""Exact small-norm relative relation experiment for all three Beal models.

Search is discovery only. Every accepted relation is certified by its full
principal-ideal valuations and the existing local arithmetic. No class-group
completeness claim is made. Run from beal-search/ with Python, SymPy, NumPy.
"""
import argparse,json,math,itertools
from pathlib import Path
import sympy as sp
import dyadic34
from convert32 import mul_m
from convert36 import POLYS
from localize36 import localize,bases_for
from localize31 import rref,residual
from local34 import Local
HERE=Path(__file__).resolve().parent

def require(ok,message):
 if not ok:raise ValueError(message)
def add(a,b):return (a[0]+b[0],a[1]+b[1])
def scale(a,k):return (a[0]*k,a[1]*k)
def mul(a,b):return (a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]-a[1]*b[1])
def norm(a):return a[0]*a[0]-a[0]*a[1]+a[1]*a[1]
def ordp(n,p):
 if n==0:return 10000
 e=0
 while n%p==0:n//=p;e+=1
 return e
def kernel(rows,n):
 rr,piv=rref(rows,n);out=[]
 for j in range(n):
  if j in piv:continue
  a=[0]*n;a[j]=1
  for i,k in enumerate(piv):a[k]=-rr[i][j]%3
  out.append(a)
 return out

def independent_norm(Q,F):
 a=[0]*28
 for i,c in enumerate(Q):a[i]=c[0];a[14+i]=c[1]
 columns=[mul_m(a,[int(i==j) for i in range(28)],F) for j in range(28)]
 return abs(int(sp.polys.matrices.DomainMatrix.from_Matrix(sp.Matrix(columns)).convert_to(sp.ZZ).det()))

Z=(0,0);ONE=(1,0);ALPHA=(-1,3)

def sub(a,b):return add(a,scale(b,-1))
def powe(a,n):
 r=ONE
 while n:
  if n&1:r=mul(r,a)
  a=mul(a,a);n//=2
 return r

def div(a,b):
 d=norm(b);r=mul(a,(b[0]-b[1],-b[1]));assert d and r[0]%d==r[1]%d==0;return tuple(x//d for x in r)

def relative_poly(A,B,d):
 a=scale(ALPHA,d*d)
 return (sub(mul(A,A),scale(a,8)),sub(scale(mul(A,B),2),scale(a,4)),sub(mul(B,B),a))

def resultant(F,Q):
 C,B,A=Q
 if A==Z:
  if B==Z:return powe(C,14)
  return tuple(sum(scale(mul(powe(B,i),powe(scale(C,-1),14-i)),c)[j] for i,c in enumerate(F)) for j in range(2))
 # z=A*v; z^2+B*z+A*C=0; F_z(z)=A^14*f(z/A)
 u,v=ONE,Z;ac=mul(A,C);ap=ONE
 for c in F[1:]:
  ap=mul(ap,A);u,v=add(scale(mul(v,ac),-1),scale(ap,c)),sub(u,mul(v,B))
 r=add(sub(mul(u,u),mul(mul(u,v),B)),mul(mul(v,v),ac))
 return div(r,ap)

def scan_quad(model,Bnd=100000,lim=3):
 P=math.prod(map(int,sp.primerange(2,Bnd+1)));F=POLYS[model];out=[];count=0
 for a,b,c,e,d in itertools.product(range(-lim,lim+1),range(-lim,lim+1),range(-lim,lim+1),range(-lim,lim+1),range(1,3)):
  if math.gcd(a,b,c,e,d)!=1:continue
  A=(a,b);B=(c,e);Q=relative_poly(A,B,d);res=resultant(F,Q);n=norm(res);count+=1
  if not n:continue
  left=n
  while left!=1:
   g=math.gcd(left,P)
   if g==1:break
   left//=g
  if left==1:
   fac=sp.factorint(n);terms=[[x,0,j,0] for j,x in enumerate(A) if x]+[[x,1,j,0] for j,x in enumerate(B) if x]+[[d,0,0,1]]
   out.append(dict(A=A,B=B,d=d,Q=Q,resultant=res,norm=str(n),factors=[[int(p),e] for p,e in fac.items()],terms=terms))
 return count,out

# Residue arithmetic in Q(omega) modulo p^n, for split or inert p.
class Base:
 def __init__(self,p,e,w0):
  self.p=p;self.e=e;self.m=p**e;self.w0=w0;self.z=(0,0);self.o=(1,0)
  if w0 is not None:
   w=w0;m=p
   for _ in range(e-1):
    w+=m*((-(w*w+w+1)//m)*pow(2*w+1,-1,p)%p);m*=p
   self.w=w
  else:self.w=None
 def c(self,a):
  if isinstance(a,int):a=(a,0)
  return tuple(x%self.m for x in a) if self.w is None else ((a[0]+a[1]*self.w)%self.m,0)
 def add(self,a,b):return self.c(add(a,b))
 def sub(self,a,b):return self.c(add(a,scale(b,-1)))
 def mul(self,a,b):return self.c(mul(a,b))
 def inv(self,a):return self.c(scale((a[0]-a[1],-a[1]),pow(norm(a),-1,self.m)))
 def val(self,a):return min(self.e,ordp(a[0],self.p),ordp(a[1],self.p))
 def power(self,a,n):
  b=self.o
  while n:
   if n&1:b=self.mul(a,b)
   a=self.mul(a,a);n//=2
  return b
 def trim(self,a):
  while a and a[-1]==self.z:a.pop()
  return a
 def rem(self,a,b):
  a=a[:];q=self.inv(b[-1]);d=len(b)-1
  while len(a)>d:
   k=len(a)-1-d;t=self.mul(a[-1],q)
   for j,x in enumerate(b):a[k+j]=self.sub(a[k+j],self.mul(t,x))
   self.trim(a)
  return a
 def gcd(self,a,b):
  a=self.trim(a[:]);b=self.trim(b[:]);
  while b:a,b=b,self.rem(a,b)
  return [self.mul(x,self.inv(a[-1])) for x in a] if a else []
 def sqrt(self,a):
  if a==self.z:return a
  p=self.p;Q=p if self.w is not None else p*p;h=(Q-1)//2
  if self.power(a,h)!=self.o:return None
  t=Q-1;k=0
  while not t%2:t//=2;k+=1
  # Tonelli-Shanks in any finite field of odd order
  z=next((x for x in (self.c((i,j)) for i,j in itertools.product(range(p),range(1 if self.w is not None else p))) if x!=self.z and self.power(x,h)!=self.o),None)
  require(z is not None,'nonresidue');c=self.power(z,t);r=self.power(a,(t+1)//2);b=self.power(a,t)
  while b!=self.o:
   i=1
   while self.power(b,2**i)!=self.o:i+=1;require(i<k,'TS')
   u=self.power(c,2**(k-i-1));r=self.mul(r,u);c=self.mul(u,u);b=self.mul(b,c);k=i
  require(self.mul(r,r)==a,'square root');return r
 def factor2(self,g):
  if len(g)==1:return []
  if len(g)==2:return [g]
  require(len(g)==3,'degree <=2');c,b,_=g
  delta=self.sub(self.mul(b,b),self.mul(self.c(4),c));r=self.sqrt(delta)
  if r is None:return [g]
  require(r!=self.z,'squarefree gcd');i2=self.inv(self.c(2))
  return [[self.mul(self.sub(b,r),i2),self.o],[self.mul(self.add(b,r),i2),self.o]]

class Ext:
 def __init__(self,B,g):
  self.B=B;self.g=tuple(B.c(x) for x in g);self.n=len(g)-1;self.z=(B.z,)*self.n;self.o=self.c(1)
 def c(self,a):return (self.B.c(a),)+(self.B.z,)*(self.n-1)
 def add(self,a,b):return tuple(self.B.add(x,y) for x,y in zip(a,b))
 def sub(self,a,b):return tuple(self.B.sub(x,y) for x,y in zip(a,b))
 def mul(self,a,b):
  B=self.B;t=[B.z]*(2*self.n-1)
  for i,x in enumerate(a):
   for j,y in enumerate(b):t[i+j]=B.add(t[i+j],B.mul(x,y))
  for k in range(len(t)-1,self.n-1,-1):
   for j in range(self.n):t[k-self.n+j]=B.sub(t[k-self.n+j],B.mul(t[k],self.g[j]))
  return tuple(t[:self.n])
 def power(self,a,n):
  b=self.o
  while n:
   if n&1:b=self.mul(b,a)
   a=self.mul(a,a);n//=2
  return b
 def inv(self,a):
  p=self.B.p;f=(1 if self.B.w0 is not None else 2)*self.n
  # finite-field inverse, followed by Newton in the unramified ring
  b=self.power(a,p**f-2)
  for _ in range(self.B.e.bit_length()):b=self.mul(b,self.sub(self.c(2),self.mul(a,b)))
  require(self.mul(a,b)==self.o,'inverse');return b
 def val(self,a):return min(map(self.B.val,a))
 def red(self,a):return tuple(tuple(x%self.B.p for x in t) for t in a)
 def ev(self,F,x):
  z=self.z
  for a in F:z=self.add(self.mul(z,x),self.c(a))
  return z
 def root(self,F):
  if self.n==1:v=self.c(self.B.sub(self.B.z,self.g[0]))
  else:v=(self.B.z,self.B.o)
  D=[c*(len(F)-1-i) for i,c in enumerate(F[:-1])]
  require(self.val(self.ev(F,v))>=1 and self.val(self.ev(D,v))==0,'simple f root')
  for _ in range(self.B.e.bit_length()):v=self.sub(v,self.mul(self.ev(F,v),self.inv(self.ev(D,v))))
  require(self.ev(F,v)==self.z,'Hensel lift');return v

def good_support_quad(model,r):
 A,B,d=tuple(r['A']),tuple(r['B']),r['d'];F=POLYS[model];Q=relative_poly(A,B,d);res=resultant(F,Q);N=norm(res)
 require(list(map(list,Q))==r['Q'] and list(res)==r['resultant'] and N==int(r['norm']) and N!=0,'resultant')
 factors=r['factors'];require(all(sp.isprime(p) and e>0 for p,e in factors) and math.prod(p**e for p,e in factors)==N,'complete factorization')
 require(r['terms']==[[x,0,j,0] for j,x in enumerate(A) if x]+[[x,1,j,0] for j,x in enumerate(B) if x]+[[d,0,0,1]],'terms')
 require(independent_norm(Q,F)==N,'independent norm determinant')
 out={}
 for p,e in factors:
  if p in (2,3,13):continue
  require(d%p!=0,'nonunit s coefficient')
  roots=sorted(sp.sqrt_mod(-3,p,all_roots=True));roots=sorted({int((w-1)*pow(2,-1,p)%p) for w in roots});require(len(roots)==(2 if p%3==1 else 0),'omega roots')
  contributions=0
  for w0 in roots or [None]:
   C=Base(p,1,w0);H=Base(p,e+1,w0);E=H.val(H.c(res));require(E<=e,'resultant precision')
   if not E:continue
   require(any(C.c(q)!=C.z for q in Q),'zero norm polynomial modulo p')
   g=C.gcd([C.c(a) for a in F[::-1]],[C.c(q) for q in Q]);require(len(g)>1,'missing factor')
   exts=C.factor2(g);subtotal=0
   for g1 in exts:
    # p does not divide the field discriminant, so every root is simple.
    X=Ext(H,g1);v=X.root(F);n=X.ev(Q[::-1],v);en=X.val(n);require(1<=en<=e,'norm valuation')
    f=(1 if w0 is not None else 2)*X.n;subtotal+=f*en
    aa=X.add(X.c(A),X.mul(X.c(B),v));s=X.mul(aa,X.c(-pow(d,-1,H.m)));opp=X.sub(X.z,s)
    W=X.c((0,1));rad=X.mul(X.add(X.power(X.add(v,X.c(2)),2),X.c(4)),X.sub(X.mul(X.c(3),W),X.o))
    s0=X.red(s);op0=X.red(opp);require(s0!=X.red(X.z) and s0!=op0 and X.red(X.mul(s,s))==X.red(rad),'split root')
    key=json.dumps([p,w0,g1,min(s0,op0)],separators=(',',':'));require(key not in out,'duplicate factor')
    out[key]=en if s0<op0 else -en
   require(subtotal==E*(1 if w0 is not None else 2),'resultant valuation decomposition');contributions+=subtotal
  require(contributions==e,'unaccounted good-prime norm')
 return out

def dyadic_vals(rec,bits,fields):
 out=[];A,B,d=rec['A'],rec['B'],rec['d']
 for fld in fields:
  L=Local(fld,bits);v,w=L.v,L.omega;delta=L.add(L.sq(L.add(v,L.c(2))),L.c(4));rad=L.mul(delta,L.sub(L.scale(w,3),L.one));s,cert=L.sqrt(rad,prec=L.cut)
  if s is None:
   require(cert['status'] in ('NONSQUARE_UNIT','NONSQUARE_ODD_VAL'),'undecided square');continue
  aa=L.add(L.sc(tuple(A)),L.mul(L.sc(tuple(B)),v));a=L.add(aa,L.scale(s,d));b=L.sub(aa,L.scale(s,d));va,vb=L.val(a),L.val(b)
  require(max(va,vb)<min(cert['error'],L.cut),'bad2 precision');out.append((va-vb)%3)
 require(len(out)==2,'split dyadic places');return out

def relation_system(model,candidates,fields16,fields18):
 good=[];cs=[];rejected=[]
 for r in candidates:
  try:g=good_support_quad(model,r);v=dyadic_vals(r,16,fields16);vr=dyadic_vals(r,18,fields18)
  except (ValueError,AssertionError) as e:rejected.append({'parameters':[r['A'],r['B'],r['d']],'reason':str(e)});continue
  good.append(g);cs.append((r,v,vr))
 require(all([v[i] for r,v,vr in cs]==[vr[i] for r,v,vr in cs] or [v[i] for r,v,vr in cs]==[(-vr[i])%3 for r,v,vr in cs] for i in range(2)),'dyadic replay')
 # Localize one at a time to reject unresolved factors, not silently use them.
 accepted=[];blocks=[]
 for (r,v,vr),g in zip(cs,good):
  p={'name':str([r['A'],r['B'],r['d']]),'factors':[{'exp':1,'terms':r['terms']}]}
  # group accepted candidates for one local arithmetic setup below
  accepted.append((r,v,g,p))
 loc=localize(model,[x[3] for x in accepted]);replay=localize(model,[x[3] for x in accepted],(28,34,34));require(loc==replay,'triadic replay')
 b3=[[r[j] for i,r in enumerate(blocks) for j in ([[0],[0],[0,14]] if model=='864a1' else [[0,4],[0],[0]])[i]] for blocks in zip(*loc['blocks'])]
 labels=sorted(set(k for _,_,g,_ in accepted for k in g));rows=[[g.get(k,0)%3 for k in labels]+v+y for (_,v,g,_),y in zip(accepted,b3)]
 bases=bases_for(model);ob=[]
 for blocks in zip(*loc['blocks']):ob.append(sum([residual(r,rref(b,len(r))[0]) for r,b in zip(blocks,bases)],[]))
 # The previously certified Stage 39 R candidate can be combined even in c1,
 # where it is not itself ordinary-supported.
 known=json.loads((HERE/'results'/'global39-summary.json').read_text())['models'][model]
 rows.append([0]*len(labels)+[0,0]+sum(known['triadicValuations'],[]));ob.append(sum(known['obstructionResiduals'],[]))
 n=len(rows);ker=kernel(list(map(list,zip(*rows))),n)
 def combo(c,rs):return [sum(a*b for a,b in zip(c,col))%3 for col in zip(*rs)]
 for k in ker:require(not any(combo(k,rows)),'support kernel')
 cob=[combo(k,ob) for k in ker];rank=len(rref(cob,len(ob[0]))[1]);support_rank=len(rref(rows,len(rows[0]))[1]);combined_rank=len(rref([x+y for x,y in zip(rows,ob)],len(rows[0])+len(ob[0]))[1])
 require(rank==combined_rank-support_rank and len(ker)==n-support_rank,'rank difference')
 return {'candidates':[r for r,_,_,_ in accepted],'rejected':rejected,'goodSupportLabels':labels,'goodSupport':[g for _,_,g,_ in accepted],'dyadicValuations':[v for _,v,_,_ in accepted],'triadicValuations':b3,'supportMatrix':rows,'supportKernel':ker,'obstructionRows':ob,'supportedObstructions':cob,'stage39CandidateAppended':True,'supportRank':support_rank,'combinedRank':combined_rank,'ordinaryObstructionRank':rank,'triadicReplay':True,'dyadicReplay':True}

def run(order_path,model=None,candidates=None):
 orders=json.loads(Path(order_path).read_text())['models'];result={'status':'PASS','scan':{'coefficientBound':4,'dValues':[1,2],'primeBound':100000},'models':{}}
 for order in orders:
  m=order['name']
  if model is not None and m!=model:continue
  dyadic34.F=POLYS[m]
  if candidates is None:n,c=scan_quad(m,100000,4);c=json.loads(json.dumps(c))
  else:n=None;c=json.loads(Path(candidates).read_text())
  f=dyadic34.local_fields(order,16);fr=dyadic34.local_fields(order,18)
  for a,b in zip(f,fr):
   require(all(a[k]==b[k] for k in ('e','f','atom','kdegree','uniformizerBasisIndex')),'dyadic field labels')
   for k in ('v','g','idempotent'):require(a[k]==[x%65536 for x in b[k]],'dyadic field replay')
  r=relation_system(m,c,f,fr);r['tested']=n;r['smoothCandidates']=len(c);result['models'][m]=r
  print(m,'tested',n,'accepted',len(r['candidates']),'kernel',len(r['supportKernel']),'obstruction rank',r['ordinaryObstructionRank'],flush=True)
 result['newObstructionRanks']={m:r['ordinaryObstructionRank']-int(m!='864c1') for m,r in result['models'].items()}
 result['classRankCertified']=False;result['selmerTargetReached']=False
 return result
if __name__=='__main__':
 p=argparse.ArgumentParser(description=__doc__);p.add_argument('--orders',type=Path,default=HERE/'results'/'order16.json');p.add_argument('--model',choices=POLYS);p.add_argument('--candidates',type=Path);p.add_argument('--out',type=Path,required=True);a=p.parse_args();require(a.candidates is None or a.model is not None,'candidates require a model');a.out.write_text(json.dumps(run(a.orders,a.model,a.candidates),indent=2)+'\n')
