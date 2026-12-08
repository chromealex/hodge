"""Verify the generated Stage 33 matrices, replays and independent span sizes."""
import hashlib,itertools,json,sys
from pathlib import Path

def require(ok,message):
 if not ok:raise ValueError(message)

def verify(summary,files):
 require(summary['model']=='864a1' and summary['prime']==3 and len(files)==6,'input')
 nchecks=0;dims=[]
 for place,first,second in zip(summary['places'],files[::2],files[1::2]):
  a,b=(json.loads(p.read_text()) for p in (first,second))
  for p,key in [(first,'primarySha256'),(second,'replaySha256')]:require(hashlib.sha256(p.read_bytes()).hexdigest()==place[key],'full certificate hash')
  rows=[r['row'] for r in a['basis']];n=place['rank'];w=place['coordinateWidth']
  require(a['rank']==b['rank']==len(rows)==n and rows==[r['row'] for r in b['basis']]==place['rows'],'replay mismatch')
  require([a['bits'],b['bits']]==place['precision'],'precision')
  require(all(len(r)==w and all(x in (0,1,2) for x in r) for r in rows),'coordinate shape')
  span={tuple(sum(c[i]*rows[i][j] for i in range(n))%3 for j in range(w)) for c in itertools.product(range(3),repeat=n)}
  require(len(span)==3**n==place['linearCombinations'],'rank certificate')
  vcoords=[0,14] if w==28 else [0]
  vals={tuple(x[i] for i in vcoords) for x in span}
  require(len(vals)==3**place['valuationProjectionRank'],'valuation projection')
  rr=place['rref'];piv=[]
  for row in rr:
   j=next(i for i,x in enumerate(row) if x);piv.append(j);require(row[j]==1,'pivot')
  require(piv==sorted(set(piv)) and all(row[j]==int(i==k) for i,row in enumerate(rr) for k,j in enumerate(piv)),'reduced row basis')
  require(len(rr)==n and all(tuple(r) in span for r in rr),'RREF span')
  nchecks+=len(span);dims.append(n)
 require(dims==[3,7,8] and sum(dims)==summary['imageDimension']==18,'dimensions')
 return {'status':'PASS','model':'864a1','imageDimensions':dims,'totalDimension':sum(dims),'independentSpanEnumeration':nchecks,'replayChecks':3,'fullOutputHashes':6,'valuationProjectionDimensions':[p['valuationProjectionRank'] for p in summary['places']]}
if __name__=='__main__':
 if len(sys.argv)!=8:raise SystemExit('usage: verify33.py summary.json primary21.json replay21.json primary32.json replay32.json primary61.json replay61.json')
 print(json.dumps(verify(json.loads(Path(sys.argv[1]).read_text()),[Path(p) for p in sys.argv[2:]]),indent=2))
