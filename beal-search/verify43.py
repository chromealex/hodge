"""Independent exact norm and matrix audit of the targeted ideal sample."""
import argparse,hashlib,itertools,json
from pathlib import Path
from convert32 import mul_m,RAD
from convert36 import POLYS
from relations41 import independent_norm
from localize31 import rref
from combine43 import verify_ideals,require,ORDER_SHA,OLD_SHA

def sha(p):return hashlib.sha256(p.read_bytes()).hexdigest()
def rank(rows,w):return len(rref(rows,w)[1])

def verify(order,discovery,combined,previous):
 c=json.loads(order.read_text());d=json.loads(discovery.read_text());r=json.loads(combined.read_text());old=json.loads(previous.read_text());name=c['name'];f=POLYS[name]
 require(sha(order)==ORDER_SHA[name] and sha(previous)==OLD_SHA[name],'previous input hashes')
 require(r['name']==d['name']==name,'model')
 checks=verify_ideals(c,d);require(checks==r['idealBasisCongruences'],'congruence count')
 for x in d['smoothCandidates']:
  a=list(map(int,x['numerator']));A,B=a[:28],a[28:];Q=[u-v for u,v in zip(mul_m(A,A,f),mul_m(mul_m(B,B,f),RAD,f))]
  n=independent_norm([(Q[i],Q[i+14]) for i in range(14)],f)
  require(n==int(x['norm'])*x['denominator']**56,'independent degree-28 determinant')
 # Replay good-prime forced-zero projection without the kernel routine:
 # a row is forced zero iff deleting it lowers the rank of the map.
 labels=r['goodPrimeLabels'];ol=old['goodPrimeLabels'];og=[[a[ol.index(k)] if k in ol else 0 for k in labels] for a in old['supportMatrix']]
 records=r['goodRecords'];G=og+[[x['support'].get(k,0)%3 for k in labels] for x in records];rg=rank(G,len(labels));forced=[]
 for i,x in enumerate(records,len(og)):
  if rank(G[:i]+G[i+1:],len(labels))<rg:forced.append(x['index'])
 require(forced==r['forcedZero'],'forced-zero rank certificate')
 # Verify matrix data, independent of stored coefficient kernel.
 V=r['supportMatrix'];O=r['obstructionRows'];rv=rank(V,len(V[0]));rvo=rank([a+b for a,b in zip(V,O)],len(V[0])+len(O[0]));require(rv==r['supportRank'] and rvo==r['combinedRank'] and rvo-rv==r['ordinaryObstructionRank'],'rank difference')
 require(r['ordinaryObstructionRank']>=old['ordinaryObstructionRank'],'prior lower bound')
 return {'name':name,'orderCertificateSha256':sha(order),'discoverySha256':sha(discovery),'combinedSha256':sha(combined),'previousSha256':sha(previous),'idealLattices':len(d['ideals']),'idealBasisCongruences':checks,'tested':d['tested'],'independentNormDeterminants':len(d['smoothCandidates']),'goodPrimeCertified':r['goodPrimeCertified'],'forcedZero':forced,'localized':r['localized'],'rejected':r['rejected'],'supportRank':rv,'combinedRank':rvo,'coefficientKernelDimension':len(V)-rv,'ordinaryObstructionRank':rvo-rv,'newObstructionRank':rvo-rv-old['ordinaryObstructionRank'],'targets':[{'label':x['label'],'power':x['power'],'index':x['index'],'tested':x['tested'],'smooth':x['smooth'],'minQuotientNorm':x['minQuotientNorm']} for x in d['ideals']]}

if __name__=='__main__':
 p=argparse.ArgumentParser(description=__doc__);p.add_argument('--orders',type=Path,required=True);p.add_argument('--folder',type=Path,required=True);p.add_argument('--out',type=Path,required=True);a=p.parse_args();rows=[]
 for s in ('a1','b1','c1'):
  rows.append(verify(a.orders/f'order-{s}.json',a.folder/f'ideals-{s}.json',a.folder/f'combined-{s}.json',a.orders/f'relations-{s}.json'));print(rows[-1]['name'],rows[-1]['independentNormDeterminants'],rows[-1]['ordinaryObstructionRank'],flush=True)
 out={'status':'PASS','models':rows,'totalIdealLattices':sum(r['idealLattices'] for r in rows),'totalIdealBasisCongruences':sum(r['idealBasisCongruences'] for r in rows),'totalTested':sum(r['tested'] for r in rows),'totalIndependentNormDeterminants':sum(r['independentNormDeterminants'] for r in rows),'totalLocalized':sum(r['localized'] for r in rows),'classGroupComputed':False,'selmerTargetReached':False}
 a.out.write_text(json.dumps(out,indent=2)+'\n')
