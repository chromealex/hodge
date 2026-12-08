"""Certify and combine maximal-order lattice candidates with Stage 41.
For good primes the tower order is maximal, so simple residue factors
and Hensel lifts identify every prime pair exactly. No smooth-norm
candidate is accepted on rational norm information alone.
"""
import argparse,json,math,hashlib
from pathlib import Path
import sympy as sp
import dyadic34
from local34 import Local
from convert32 import mul_m,RAD
from convert36 import POLYS
from localize36 import localize,bases_for
from localize31 import rref,residual
from relations41 import Base,Ext,kernel
from lattice42 import norm_exact
from order42 import require

STAGE41_SHA={'864a1':'7c8bf3b7aa0090ef296006c38282c178fb49fb70381ae5e627f3d86d5970f268','864b1':'4e3e9eb60845ec161684bd004840206331b5b6d7a21a8189a89248306079359a','864c1':'6bf4c03405ceb0a99945165951d3183d50bb46023c0a13a786ba20e50afff132'}
VALS={'864a1':[[0],[0],[0,14]],'864b1':[[0,4],[0],[0]],'864c1':[[0,4],[0],[0]]}

def coeff(a):return [(a[i],a[i+14]) for i in range(14)]

def general_root(X,F):
 if X.n==1:v=X.c(X.B.sub(X.B.z,X.g[0]))
 else:v=(X.B.z,X.B.o)+(X.B.z,)*(X.n-2)
 D=[c*(len(F)-1-i) for i,c in enumerate(F[:-1])]
 require(X.val(X.ev(F,v))>=1 and X.val(X.ev(D,v))==0,'simple f root')
 for _ in range(X.B.e.bit_length()):v=X.sub(v,X.mul(X.ev(F,v),X.inv(X.ev(D,v))))
 require(X.ev(F,v)==X.z,'Hensel lift');return v

def residue_factors(C,g):
 if C.w0 is None:
  require(len(g)<=3,'unsupported inert gcd degree');return C.factor2(g)
 x=sp.symbols('x');P=sp.Poly.from_list([a[0] for a in g[::-1]],x,modulus=C.p)
 factors=sp.factor_list(P)[1];require(all(e==1 and q.is_irreducible for q,e in factors),'squarefree irreducible factors')
 return [[(int(a)%C.p,0) for a in q.monic().all_coeffs()[::-1]] for q,e in factors]

def exact_good_support(model,rec,certificate):
 f=POLYS[model];a=list(map(int,rec['numerator']));d=rec['denominator'];n=int(rec['norm']);pfs=rec['factors']
 require(len(a)==56 and d>0,'candidate shape');D=certificate['basisDenominator'];B=sp.Matrix([[int(x) for x in r] for r in certificate['basisNumeratorRows']]);z=(D*B.inv()*sp.Matrix(a))/d;require(all(x.q==1 for x in z),'maximal order membership')
 x=sp.symbols('x');F=sp.Poly.from_list(f,x)
 require(norm_exact(a,d,f,F)==n and all(sp.isprime(p) and e>0 for p,e in pfs) and math.prod(p**e for p,e in pfs)==n,'norm factorization')
 A,B=a[:28],a[28:];Q=[x-y for x,y in zip(mul_m(A,A,f),mul_m(mul_m(B,B,f),RAD,f))];out={};checks=[]
 for p,E in pfs:
  if p in (2,3,13):continue
  require(d%p!=0,'good denominator')
  roots=sorted({int((w-1)*pow(2,-1,p)%p) for w in sp.sqrt_mod(-3,p,all_roots=True)})
  require(len(roots)==(2 if p%3==1 else 0),'omega roots');contrib=0
  for w0 in roots or [None]:
   C=Base(p,1,w0);H=Base(p,E+1,w0)
   qp=[C.c(t) for t in coeff(Q)];require(any(t!=C.z for t in qp),'zero norm polynomial modulo p')
   g=C.gcd([C.c(t) for t in f[::-1]],qp)
   for fac in residue_factors(C,g):
    X=Ext(H,fac);v=general_root(X,f);q=X.ev(coeff(Q)[::-1],v);en=X.val(q);require(1<=en<=E,'norm valuation');fd=(1 if w0 is not None else 2)*X.n;contrib+=fd*en
    aa=X.ev(coeff(A)[::-1],v);bb=X.ev(coeff(B)[::-1],v);common=min(X.val(aa),X.val(bb));require(2*common<=en,'common valuation')
    if en==2*common:
     # After removing the common p power the norm is a unit. The
     # removed rational p power has equal valuations at both signs.
     continue
    def divide_p(z):return tuple(tuple(x//p**common for x in pair) for pair in z)
    aa=divide_p(aa);bb=divide_p(bb);require(X.val(bb)==0 and X.val(aa)==0,'normalized split factors')
    s=X.mul(X.sub(X.z,aa),X.inv(bb));opp=X.sub(X.z,s);W=X.c((0,1));rad=X.mul(X.add(X.power(X.add(v,X.c(2)),2),X.c(4)),X.sub(X.mul(X.c(3),W),X.o))
    s0=X.red(s);op0=X.red(opp);require(s0!=X.red(X.z) and s0!=op0 and X.red(X.mul(s,s))==X.red(rad),'split root')
    key=json.dumps([p,w0,fac,min(s0,op0)],separators=(',',':'));require(key not in out,'duplicate factor');out[key]=(en-2*common)*(1 if s0<op0 else -1)
  require(contrib==E,'unaccounted norm valuation');checks.append([p,contrib])
 return out,checks

def dyadic_vals(rec,bits,fields):
 a=list(map(int,rec['numerator']));out=[]
 for fld in fields:
  L=Local(fld,bits);v,w=L.v,L.omega;delta=L.add(L.sq(L.add(v,L.c(2))),L.c(4));rad=L.mul(delta,L.sub(L.scale(w,3),L.one));s,cert=L.sqrt(rad,prec=L.cut)
  if s is None:
   require(cert['status'] in ('NONSQUARE_UNIT','NONSQUARE_ODD_VAL'),'undecided square');continue
  def ev(a):
   z=L.zero
   for c in reversed(coeff(a)):z=L.add(L.mul(z,v),L.sc(tuple(c)))
   return z
  aa,bb=ev(a[:28]),ev(a[28:]);h=L.add(aa,L.mul(bb,s));ah=L.sub(aa,L.mul(bb,s));va,vb=L.val(h),L.val(ah);require(max(va,vb)<min(cert['error'],L.cut),'dyadic precision');out.append((va-vb)%3)
 require(len(out)==2,'dyadic split count');return out

def run(model,certificate,lattice,old_path,order):
 require(hashlib.sha256(old_path.read_bytes()).hexdigest()==STAGE41_SHA[model],'Stage 41 certificate hash')
 old=json.loads(old_path.read_text())['models'][model];allcs=lattice['smoothCandidates'];allgood=[];allchecks=[]
 for r in allcs:
  g,ch=exact_good_support(model,r,certificate);allgood.append(g);allchecks.append(ch)
 excluded=[];keep=list(range(len(allcs)))
 if model=='864b1':
  # A nonzero column supported on just one new row forces that row's
  # coefficient to be zero. No 3-adic evaluation of that row is needed.
  for i,g in enumerate(allgood):
   witnesses=[k for k,e in g.items() if e%3 and k not in old['goodSupportLabels'] and all(j==i or not h.get(k,0)%3 for j,h in enumerate(allgood))]
   if witnesses:
    excluded.append({'index':i,'witnessPrimePair':witnesses[0],'signedValuation':g[witnesses[0]],'goodSupport':g,'normValuationChecks':allchecks[i]});keep.remove(i)
 cs=[allcs[i] for i in keep];good=[allgood[i] for i in keep];normchecks=[allchecks[i] for i in keep];v16=[];v18=[];products=[]
 dyadic34.F=POLYS[model];fields=dyadic34.local_fields(order,16);replay=dyadic34.local_fields(order,18)
 for i,r in zip(keep,cs):
  v16.append(dyadic_vals(r,16,fields));v18.append(dyadic_vals(r,18,replay))
  a=list(map(int,r['numerator']));products.append({'name':'lattice-'+str(i),'factors':[{'exp':1,'terms':[[str(x),j%14,(j//14)%2,j//28] for j,x in enumerate(a) if x]}]})
 require(all([v[j] for v in v16]==[v[j] for v in v18] for j in range(2)),'dyadic replay with same sign convention')
 primary=(24,30,30);higher=(28,34,34)
 loc=localize(model,products,primary);rep=localize(model,products,higher);require(loc==rep,'triadic replay')
 b3=[[r[j] for i,r in enumerate(b) for j in VALS[model][i]] for b in zip(*loc['blocks'])]
 bases=bases_for(model);obs=[sum([residual(r,rref(b,len(r))[0]) for r,b in zip(blocks,bases)],[]) for blocks in zip(*loc['blocks'])]
 labs=sorted(set(old['goodSupportLabels'])|{k for g in good for k in g});oldlabs=old['goodSupportLabels'];rows=[[r[oldlabs.index(k)] if k in oldlabs else 0 for k in labs]+r[len(oldlabs):] for r in old['supportMatrix']]
 rows.extend([g.get(k,0)%3 for k in labs]+v+w for g,v,w in zip(good,v16,b3));O=old['obstructionRows']+obs;n=len(rows)
 K=kernel(list(map(list,zip(*rows))),n)
 def combo(c,rs):return [sum(a*b for a,b in zip(c,col))%3 for col in zip(*rs)]
 require(all(not any(combo(k,rows)) for k in K),'support kernel');CO=[combo(k,O) for k in K]
 sr=len(rref(rows,len(rows[0]))[1]);cr=len(rref([a+b for a,b in zip(rows,O)],len(rows[0])+len(O[0]))[1]);r=len(rref(CO,len(O[0]))[1]);require(r==cr-sr,'rank identity')
 # Retain exact coefficient witnesses for any genuinely new obstructions.
 known=[x for x in old['supportedObstructions']];witnesses=[];rank=old['ordinaryObstructionRank']
 for k,o in zip(K,CO):
  rr=len(rref(known+[o],len(o))[1]);
  if rr>rank:known.append(o);rank=rr;witnesses.append({'coefficients':k,'obstruction':o})
 require(rank==r,'new witness rank')
 return {'name':model,'newCandidates':len(allcs),'localizedCandidates':len(cs),'includedIndices':keep,'forcedZeroExclusions':excluded,'goodPrimeLabels':labs,'goodSupport':good,'normValuationChecks':normchecks,'dyadicValuations':v16,'triadicValuations':b3,'newObstructionRows':obs,'supportMatrix':rows,'obstructionRows':O,'coefficientKernel':K,'supportRank':sr,'combinedRank':cr,'ordinaryObstructionRank':r,'newObstructionRank':r-old['ordinaryObstructionRank'],'witnesses':witnesses,'higherPrecisionReplay':True,'triadicPrecision':list(primary),'triadicReplayPrecision':list(higher)}

if __name__=='__main__':
 p=argparse.ArgumentParser(description=__doc__);p.add_argument('--model',choices=POLYS,required=True);p.add_argument('--order',type=Path,required=True);p.add_argument('--lattice',type=Path,required=True);p.add_argument('--stage41',type=Path,required=True);p.add_argument('--orders16',type=Path,required=True);p.add_argument('--out',type=Path,required=True);a=p.parse_args();b=next(x for x in json.loads(a.orders16.read_text())['models'] if x['name']==a.model);r=run(a.model,json.loads(a.order.read_text()),json.loads(a.lattice.read_text()),a.stage41,b);a.out.write_text(json.dumps(r,indent=2)+'\n');print({k:r[k] for k in ('name','newCandidates','supportRank','combinedRank','ordinaryObstructionRank','newObstructionRank')})
