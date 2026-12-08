import json,itertools,hashlib,sys
from pathlib import Path

def verify(folder):
 def load(name):return json.loads((folder/name).read_text())
 def digest(name):return hashlib.sha256((folder/name).read_bytes()).hexdigest()
 a,b=load('fields.json'),load('fields-replay.json')
 s,t=load('squares.json'),load('squares-replay.json')
 r,u=load('image.json'),load('image-replay.json')
 assert len(a)==len(b)==len(s)==len(t)==5
 for x,y in zip(a,b):
  assert all(x[k]==y[k] for k in ('e','kdegree','uniformizerBasisIndex','atom'))
  for k in ('v','g','idempotent'):assert x[k]==[z%65536 for z in y[k]]
  assert len(x['g'])==2*x['e'] and all(z%2==0 for z in x['g']) and any(z%4==2 for z in x['g'][:2])
 statuses=[z['certificate']['status'] for z in s]
 assert statuses==[z['certificate']['status'] for z in t]==['SQUARE','NONSQUARE_UNIT','NONSQUARE_UNIT','SQUARE','NONSQUARE_UNIT']
 for z in s+t:
  c=z['certificate']
  if c['status']=='SQUARE':assert c['residual']>2*c['derivative'] and c['error']==c['residual']-c['derivative']
  else:assert c['valuation']==2 and c['counts']==[1,4,4,0]
 rows=[q['row'] for q in r['basis']];assert rows==[q['row'] for q in u['basis']]
 for out in (r,u):
  assert out['rank']==out['target']==2
  for q in out['basis']:
   assert q['yHensel']['residual']>2*q['yHensel']['derivative']
   assert len(q['details'])==2
   row=[]
   for d in q['details']:
    assert d['errorLowerBound']>max(d['valuation'])
    row.extend((x-y)%3 for x,y in zip(*d['chars']))
   assert row==q['row']
 span={tuple((i*x+j*y)%3 for x,y in zip(*rows)) for i,j in itertools.product(range(3),repeat=2)}
 assert span=={(0,a,0,b) for a,b in itertools.product(range(3),repeat=2)}
 return {'status':'PASS','model':'864a1','precisionBits':[16,18],'components':5,'componentDegrees':[2*x['e'] for x in a],'squareStatuses':statuses,'splitPlaces':2,'ambientDimension':4,'imageDimension':2,'rows':rows,'rref':r['rref'],'valuationProjectionRank':0,'linearCombinations':len(span),'trials':r['trials'],'roots':r['roots'],'usable':r['usable'],'fullOutputHashes':{p:digest(p) for p in ['fields.json','squares.json','image.json','fields-replay.json','squares-replay.json','image-replay.json']},'supportAbove3':{'M':1,'L':2},'globalAmbientFormula':'15 + relative S-class 3-rank','globalSelmer':'NOT_COMPUTED'}
if __name__=='__main__':print(json.dumps(verify(Path(sys.argv[1])),indent=2))
