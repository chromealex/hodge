import json, itertools, random
from pathlib import Path
from localize31 import localize, intersect, rref, require
H=Path(__file__).parent
p=json.loads((H/'reference31.json').read_text())['products'][0]
term=p['factors'][0]['terms']
products=[p,{'name':'square','factors':[{'exp':2,'terms':term}]},{'name':'inverse','factors':[{'exp':-1,'terms':term}]},{'name':'cube','factors':[{'exp':3,'terms':term}]},{'name':'fixed','factors':[{'exp':1,'terms':[[2,0,0,0],[1,1,0,0],[1,0,1,0]]}]},{'name':'cancellation','factors':[{'exp':1,'terms':term},{'exp':2,'terms':term}]}]
loc=localize(products); replay=localize(products,(28,34,34)); actual={}
for k in ['atDegree2','at32','at61']:
 a=loc[k];require(a==replay[k],'replay');require(a[0]!=[0]*len(a[0]),'reference nonzero');require(a[1]==a[2]==[2*x%3 for x in a[0]],'power');require(all(not any(r) for r in a[3:]),'trivial classes');actual[k]=a[0]
def load(n):return json.loads((H/'results'/n).read_text())
bases=[load('local28-independent.json')['rref'],load('local29-summary.json')['rows'],load('local30-summary.json')['rows']]
r=intersect(loc,bases);require(r['constraintRank']==0 and r['coefficientKernelDimension']==6,'reference belongs to images')
# Full local constraints have exact codimension 18.
widths=[8,14,14];keys=['atDegree2','at32','at61'];locs={k:[] for k in keys}
for i in range(36):
 offset=0
 for k,w in zip(keys,widths):
  locs[k].append([int(offset+j==i) for j in range(w)]);offset+=w
r=intersect(locs,bases);require(r['constraintRank']==18 and r['coefficientKernelDimension']==18,'full ambient')
# Exhaustive independent check of coefficient kernels on 30 small deterministic random matrices.
rng=random.Random(3101);count=0
for n in range(1,7):
 for _ in range(5):
  ls={k:[[rng.randrange(3) for _ in range(w)] for i in range(n)] for k,w in zip(keys,widths)};r=intersect(ls,bases);rows=r['constraintRows'];ker=r['coefficientKernelBasis'];observed=set()
  for v in itertools.product(range(3),repeat=n):
   if all(sum(v[i]*rows[i][j] for i in range(n))%3==0 for j in range(36)):observed.add(v)
  generated={tuple(sum(c[i]*ker[i][j] for i in range(len(ker)))%3 for j in range(n)) for c in itertools.product(range(3),repeat=len(ker))};require(observed==generated,'kernel mismatch');count+=3**n
print(json.dumps({'status':'PASS','reference':actual,'referenceNonzeroAt':3,'compactProductControls':15,'higherPrecisionReplay':True,'ambientDimension':36,'localImageDimension':18,'constraintRankOnAmbient':18,'randomMatrixCases':30,'exhaustiveCoefficientChecks':count},indent=2))
