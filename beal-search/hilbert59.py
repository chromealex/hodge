"""Stage 59: reconstruct Hilbert symbols in the existing local cube bases.

Run from beal-search: python3 hilbert59.py --model 864b1
A full-rank system and precision replay are mandatory; partial systems fail.
"""
import argparse,itertools,json,random,runpy
from pathlib import Path
from localize36 import bases_for,MODELS

HERE=Path(__file__).resolve().parent
PAIRS=list(itertools.combinations(range(14),2))

class System:
 def __init__(self,n):self.n=n;self.rows={};self.witnesses=[]
 def insert(self,row,rhs,label):
  if len(row)!=self.n:raise ValueError("width")
  r=[x%3 for x in row]+[rhs%3]
  for j,b in sorted(self.rows.items()):
   if r[j]:r=[(x-r[j]*y)%3 for x,y in zip(r,b)]
  j=next((i for i in range(self.n) if r[i]),None)
  if j is None:
   if r[-1]:raise ValueError("inconsistent Hilbert equations")
   return False
  r=[x*r[j]%3 for x in r]
  for k,b in list(self.rows.items()):
   if b[j]:self.rows[k]=[(x-b[j]*y)%3 for x,y in zip(b,r)]
  self.rows[j]=r;self.witnesses.append(label);return True
 def solution(self):
  if len(self.rows)!=self.n:raise ValueError(f"underdetermined: {len(self.rows)}/{self.n}")
  return [self.rows[i][-1] for i in range(self.n)]

def wedge(x,y):return [(x[i]*y[j]-x[j]*y[i])%3 for i,j in PAIRS]
def basis(i,n=14):return [int(i==j) for j in range(n)]
def pair(x,y,H):return sum(a*H[i][j]*b for i,a in enumerate(x) for j,b in enumerate(y))%3

def rank(rows,n):
 s=System(n)
 for r in rows:s.insert(r,0,None)
 return len(s.rows)

def hook(*,one,zero,rho,omega,add,sub,mul,powe,base_scale,char,val,lead,unitcols,bound,limit=3000):
 assert len(unitcols)==13 and unitcols[-1][0]==9
 rp=[powe(rho,i) for i in range(10)]
 # The top generator is 1+b*rho^9. Compute hbar=b/(q/rho^3)^3
 # in F9=F3[w]/(w^2+w+2), then Tr(hbar).
 def fm(a,b):return ((a[0]*b[0]-2*a[1]*b[1])%3,(a[0]*b[1]+a[1]*b[0]-a[1]*b[1])%3)
 q=sub(omega,one)
 if val(q)!=3:raise ValueError("wrong root of unity or uniformizer")
 t=lead(q,3);t3=fm(fm(t,t),t)
 b=unitcols[-1][1]
 h=next(x for x in itertools.product(range(3),repeat=2) if fm(x,t3)==tuple(b))
 trace=(2*h[0]-h[1])%3
 if not trace:raise ValueError("top generator has zero Frobenius trace")
 # Check basis calibration rather than assuming coordinate convention.
 assert char(rho)==basis(0)
 for j,(k,bj) in enumerate(unitcols,1):
  assert char(add(one,base_scale(rp[k],bj)))==basis(j)
 s=System(91)
 s.insert(wedge(basis(0),basis(13)),trace,{"kind":"Frobenius","trace":trace,"residue":h})
 for j in range(1,13):s.insert(wedge(basis(j),basis(13)),0,{"kind":"unit-unramified","index":j})
 checks=0
 # Cache exact coordinate witnesses for a separate final replay.
 seen=[]
 def test(x,label):
  nonlocal checks
  y=sub(one,x);v=max(val(x),val(y))
  # char normalizes and performs up to 9 further divisions,
  # each conservatively costing at most 6 valuation digits.
  if bound-6*(v+9)<10:return
  X,Y=char(x),char(y)
  s.insert(wedge(X,Y),0,dict(kind="Steinberg",label=label,X=X,Y=Y))
  seen.append((X,Y));checks+=1
 def digits(ds):
  x=zero
  for i,b in enumerate(ds):x=add(x,base_scale(rp[i],b))
  return x
 # Systematic sparse witnesses, then deterministic seeded dense ones.
 F9=list(itertools.product(range(3),repeat=2));units=F9[1:]
 for k in range(1,10):
  for b in units:
   z=base_scale(rp[k],b)
   test(z,["monomial",k,b]);test(add(one,z),["near-one",k,b])
 for j in range(1,10):
  for k in range(j+1,10):
   for b in [(1,0),(0,1)]:
    for c in [(1,0),(0,1)]:
     z=add(base_scale(rp[j],b),base_scale(rp[k],c))
     test(z,["two-term",j,k,b,c])
 rng=random.Random(5901)
 for i in range(limit):
  # Mix residues near 0 and 1 with all possible leading depths.
  k=1+i%9;ds=[(0,0)]*k+[rng.choice(units)]+[rng.choice(F9) for _ in range(9-k)]
  z=digits(ds);test(z,["dense",ds]);test(add(one,z),["dense-near-one",ds])
  if len(s.rows)==91:break
 h=s.solution();H=[[0]*14 for _ in range(14)]
 for (i,j),v in zip(PAIRS,h):H[i][j]=v;H[j][i]=-v%3
 assert rank(H,14)==14
 assert all(pair(x,y,H)==0 for x,y in seen)
 # Additional deterministic samples after solving, not used to fit H.
 replay=0
 for i in range(128):
  k=1+i%9;ds=[(0,0)]*k+[rng.choice(units)]+[rng.choice(F9) for _ in range(9-k)]
  x=digits(ds);y=sub(one,x)
  if bound-6*(max(val(x),val(y))+9)<10:continue
  if pair(char(x),char(y),H):raise ValueError("independent Steinberg replay")
  replay+=1
 if not replay:raise ValueError("no replay")
 # The physical Q3-degree-six subspace is used only in split a1.
 physical=[char(rho)]+[char(add(one,rp[j])) for j in range(1,10)]
 return dict(matrix=H,equationRank=len(s.rows),equations=s.witnesses,
             frobeniusTrace=trace,discoveryChecks=checks,replayChecks=replay,
             unitColumns=unitcols,physicalCandidateBasis=physical,
             physicalCandidateRank=rank(physical,14))

def run(model,bits):
 names=MODELS[model][0][1:]
 out=[]
 for k,name in enumerate(names,1):
  engine=runpy.run_path(str(HERE/name))["audit"]
  a=engine(bits=bits,hilbert_hook=hook)
  b=engine(bits=bits+4,hilbert_hook=hook)
  for key in ["matrix","frobeniusTrace","unitColumns","physicalCandidateBasis","equations"]:
   if a[key]!=b[key]:raise ValueError("precision replay mismatch: "+name+" "+key)
  H=a["matrix"];W=bases_for(model)[k]
  if model=="864a1" and k==2:
   # Restriction to the auxiliary unramified quadratic field multiplies
   # the symbol by 2. Multiply by 2 again to recover the base symbol.
   P=a["physicalCandidateBasis"]
   if rank(P,14)!=8 or rank([[pair(x,y,H) for y in P] for x in P],len(P))!=8:
    raise ValueError("physical ambient rank")
   for row in W:
    for u in [row[:14],row[14:]]:
     if rank(P+[u],14)!=8:raise ValueError("auxiliary-only class")
   def gram(x,y):return 2*(pair(x[:14],y[:14],H)-pair(x[14:],y[14:],H))%3
  else:
   def gram(x,y):return pair(x,y,H)
  if any(gram(x,y) for x in W for y in W):raise ValueError("local Kummer nonisotropic: "+name)
  a.update(engine=name,block=k,precisionReplay=[bits,bits+4],gramChecks=len(W)**2)
  out.append(a)
 return dict(status="PASS",model=model,blocks=out)

def main():
 p=argparse.ArgumentParser(description=__doc__);p.add_argument("--model",choices=MODELS,required=True);p.add_argument("--bits",type=int,default=30);p.add_argument("--out",type=Path)
 a=p.parse_args()
 if a.bits<30:raise ValueError("minimum precision 30")
 result=run(a.model,a.bits);data=json.dumps(result,indent=2)+"\n"
 if a.out:a.out.write_text(data)
 else:print(data,end="")
if __name__=="__main__":main()
