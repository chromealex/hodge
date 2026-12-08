"""Verify the generated 864c1 local bases, precision replays and fixed-point identities."""
import hashlib,itertools,json,sys
from pathlib import Path
import sympy as sp

def require(ok,msg):
 if not ok:raise ValueError(msg)

def rref(rows):
 a=[r[:] for r in rows];k=0
 for j in range(len(a[0])):
  i=next((i for i in range(k,len(a)) if a[i][j]),None)
  if i is None:continue
  a[i],a[k]=a[k],a[i];a[k]=[x*pow(a[k][j],-1,3)%3 for x in a[k]]
  for i in range(len(a)):
   if i!=k:a[i]=[(x-a[i][j]*y)%3 for x,y in zip(a[i],a[k])]
  k+=1
 return a[:k]

def span(rows):
 return {tuple(sum(c[i]*rows[i][j] for i in range(len(rows)))%3 for j in range(len(rows[0]))) for c in itertools.product(range(3),repeat=len(rows))}

def verify(folder):
 def load(n):return json.loads((folder/n).read_text())
 hashes={}
 def digest(n):hashes[n]=hashlib.sha256((folder/n).read_bytes()).hexdigest()
 places=[];counts=0
 for name,ef,rank,width,vcoords in [('quad',(2,1),4,8,[0,4]),('cubic',(3,2),7,14,[0]),('sextic',(6,1),7,14,[0])]:
  a,b=load(name+'.json'),load(name+'-replay.json')
  for n in [name+'.json',name+'-replay.json']:digest(n)
  rows=[r['row'] for r in a['basis']];require(rows==[r['row'] for r in b['basis']],'replay rows')
  require(a['rank']==b['rank']==len(rows)==rank and all(len(r)==width for r in rows),'rank shape')
  S=span(rows);require(len(S)==3**rank,'span dimension');counts+=len(S)
  vp={tuple(r[i] for i in vcoords) for r in S};require(len(vp)==(3 if name=='quad' else 1),'valuation rank')
  if name=='quad':require(vp=={(i,i) for i in range(3)},'valuation equality')
  for d in [a,b]:
   if name=='quad':
    require(d['vrootDerivative']==0 and d['vErrorLowerBound']>=2*d['bits']-1,'simple root precision')
    for q in d['basis']:
     require(min(q['rootResidual'],d['vErrorLowerBound'])>2*q['yVal'],'Hensel')
     for det in q['details']:require(det['error']-2*max(det['valuations'])>=4,'precision')
   else:
    for q in d['basis']:
     require(min(q['yResidual'],6*d['bits']-12)>2*q['yVal'],'Hensel')
     require(q['bound']-6*(max(q['valuations'])+9)>=10,'precision')
  places.append({'K_ef':list(ef),'rank':rank,'ambient':width,'precision':[a['bits'],b['bits']],'rows':rows,'rref':rref(rows),'valuationProjectionRank':1 if name=='quad' else 0,'trials':a['trials'],'squareRoots':a['roots'],'usable':a['usable'],'linearCombinations':len(S)})
 a,b=load('fields.json'),load('fields-replay.json');s,t=load('squares.json'),load('squares-replay.json');r,u=load('fixed.json'),load('fixed-replay.json')
 for n in ['fields.json','fields-replay.json','squares.json','squares-replay.json','fixed.json','fixed-replay.json']:digest(n)
 require(len(a)==len(b)==len(s)==len(t)==5,'five components')
 for x,y in zip(a,b):
  require(all(x[k]==y[k] for k in ('e','f','kdegree','uniformizerBasisIndex','atom')),'field components')
  for k in ('v','g','idempotent'):require(x[k]==[z%65536 for z in y[k]],'field replay')
  require(all(z%2==0 for z in x['g']) and any(z%4==2 for z in x['g'][:2]),'Eisenstein')
 statuses=[q['certificate']['status'] for q in s];require(statuses==[q['certificate']['status'] for q in t],'square replay')
 require(statuses==['SQUARE','NONSQUARE_UNIT','SQUARE','NONSQUARE_UNIT','NONSQUARE_UNIT'],'square pattern')
 for q in s+t:
  c=q['certificate']
  if c['status']=='SQUARE':require(q['e']==4 and c['residual']>2*c['derivative'],'square certificate')
  else:require(q['e']==2 and c['valuation']==4 and c['counts']==[1,4,4,0],'nonsquare certificate')
 require(r['rows']==u['rows'] and r['rank']==u['rank']==2,'fixed-point replay')
 for out in (r,u):
  for q in out['basis']:
   row=[]
   for d in q['details']:
    require(d['bound']>max(d['valuation']),'fixed evaluation precision')
    row.extend((x-y)*(-1 if d['invert'] else 1)%3 for x,y in zip(*d['chars']))
   require(row==q['row'],'fixed-point coordinates')
 W=span(rref(r['rows']));require(W=={(0,a,0,b) for a,b in itertools.product(range(3),repeat=2)},'dyadic unit subspace')
 # Independent symbolic check of the cubic factor and rationalized formula.
 x,v,w=sp.symbols('x v w');N=v*(x**3-3*x-1)-9*x*(x+1);D=x**3+3*x*x-1+v*x*(x+1);delta=(v+2)**2+4;u0=3*w;c=u0-v
 require(sp.rem(sp.expand(N-u0*D+c*(x-w)**3),w*w+w+1,w)==0,'triple fiber identity')
 require(sp.rem(sp.expand(delta*((N+2*D)**2+4*D**2)-delta*(3*w-1)*D**2+c*delta*(x-w)**3*(N+(u0+4)*D)),w*w+w+1,w)==0,'rationalization identity')
 return {'status':'PASS','model':'864c1','triadic':places,'dyadic':{'componentDegrees':[2*q['e'] for q in a],'squareStatuses':statuses,'rank':2,'ambient':4,'rows':r['rows'],'rref':rref(r['rows']),'valuationProjectionRank':0,'linearCombinations':len(W),'precision':[16,18]},'triadicImageDimension':18,'totalImageDimension':20,'independentSpanEnumeration':counts+len(W),'symbolicFixedPointChecks':2,'fullOutputHashes':hashes,'support':{'M':2,'L':4},'globalAmbientFormula':'16 + relative S-class 3-rank','globalSelmer':'NOT_COMPUTED'}
if __name__=='__main__':print(json.dumps(verify(Path(sys.argv[1])),indent=2))
