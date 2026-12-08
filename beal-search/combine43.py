"""Combine targeted-ideal candidates with an exact previously verified relation pool.
Prune only rows forced zero by the good-prime valuation kernel. A rejected
arithmetic candidate is omitted, never credited as an obstruction.
"""
import argparse,hashlib,json
from pathlib import Path
import dyadic34
from relations42 import exact_good_support,dyadic_vals,VALS
from localize36 import localize,bases_for
from localize31 import rref,residual
from relations41 import kernel
from order42 import require
from convert36 import POLYS
from ideals43 import ideal_eval

OLD_SHA={'864a1':'ec214a891a5b98de0eb3686372247d76d4a5b2eb6021a0296b27ae026c2d45b6','864b1':'120cfafb978ae274e5642b87fc62a8224dfa518c1a3379838f1bfbff6204768e','864c1':'d20c79bdbc79c9584acd1946b562ebd867e77f607d9f13fd4413ea3adb1d9b72'}
ORDER_SHA={'864a1':'21d2fd04e2072cc83bafab813e87e26d963316a75b0f0d404f99598b105795da','864b1':'647a85deea00b0b1c78f2de9298ebea8c40fbbf4e188bb81f7313c3f91d10f68','864c1':'ebe5b990b47bf0fefba1dee81d38a997fc67d6f05780323514ab086360dd86a8'}

def sha(path):return hashlib.sha256(path.read_bytes()).hexdigest()
def rank(rows,n):return len(rref(rows,n)[1])
def combo(c,rs):return [sum(a*b for a,b in zip(c,col))%3 for col in zip(*rs)]

def verify_ideals(cert,disc):
 import sympy as sp
 from ideals43 import N
 checks=0
 for row in disc['ideals']:
  p,m,ev,roots=ideal_eval(cert,row['label'],row['power']);require([m,ev,roots]==[row['index'],row['evaluation'],row['roots']],'ideal certificate')
  V=sp.Matrix([[int(x) for x in a] for a in row['idealBasisRows']]);require(V.shape==(N,N) and abs(V.det())==m,'index certificate')
  require(all(sum(int(a)*b for a,b in zip(v,ev))%m==0 for v in V.tolist()),'ideal basis congruences');checks+=N
 for rec in disc['smoothCandidates']:
  p,m,_,roots=ideal_eval(cert,rec['target'],rec['power']);v,w,s=roots;d=rec['denominator'];a=list(map(int,rec['numerator']))
  value=sum(c*pow(v,i%14,m)*pow(w,(i//14)%2,m)*pow(s,i//28,m) for i,c in enumerate(a))*pow(d,-1,m)%m
  require(value==0 and int(rec['norm'])%m==0,'targeted ideal membership')
 return checks

def run(cert_path,disc_path,old_path,orders):
 cert=json.loads(cert_path.read_text());model=cert['name'];require(sha(cert_path)==ORDER_SHA[model] and sha(old_path)==OLD_SHA[model],'prior certificate hash');disc=json.loads(disc_path.read_text());old=json.loads(old_path.read_text());require(disc['name']==old['name']==model,'model')
 checked=verify_ideals(cert,disc);rejected=[];records=[]
 for i,c in enumerate(disc['smoothCandidates']):
  try:g,ch=exact_good_support(model,c,cert)
  except (ValueError,AssertionError) as e:rejected.append({'index':i,'reason':str(e)});continue
  records.append({'index':i,'candidate':c,'support':g,'normChecks':ch})
 labels=sorted(set(old['goodPrimeLabels'])|{k for r in records for k in r['support']});ol=old['goodPrimeLabels'];nold=len(old['supportMatrix'])
 oldgood=[[r[ol.index(k)] if k in ol else 0 for k in labels] for r in old['supportMatrix']]
 good=oldgood+[[r['support'].get(k,0)%3 for k in labels] for r in records]
 K=kernel(list(map(list,zip(*good))),len(good));require(all(not any(combo(k,good)) for k in K),'good-prime kernel')
 forced=[r['index'] for i,r in enumerate(records) if all(k[nold+i]==0 for k in K)]
 selected=[r for r in records if r['index'] not in forced]
 dyadic34.F=POLYS[model];order=next(x for x in orders['models'] if x['name']==model)
 accepted=[];blocks=[]
 if selected:
  fields=dyadic34.local_fields(order,16);repfields=dyadic34.local_fields(order,18)
  for a,b in zip(fields,repfields):
   require(all(a[k]==b[k] for k in ('e','f','atom','kdegree','uniformizerBasisIndex')),'dyadic labels')
   for k in ('v','g','idempotent'):require(a[k]==[x%65536 for x in b[k]],'dyadic field replay')
  for r in selected:
   c=r['candidate'];a=list(map(int,c['numerator']));prod={'name':'ideal43-'+str(r['index']),'factors':[{'exp':1,'terms':[[str(x),j%14,(j//14)%2,j//28] for j,x in enumerate(a) if x]}]}
   try:
    v=dyadic_vals(c,16,fields);vr=dyadic_vals(c,18,repfields);require(v==vr,'dyadic replay')
    loc=localize(model,[prod]);replay=localize(model,[prod],(28,34,34));require(loc==replay,'triadic replay')
   except (ValueError,AssertionError) as e:rejected.append({'index':r['index'],'reason':str(e)});continue
   rr=[b[0] for b in loc['blocks']];val=[rr[i][j] for i,js in enumerate(VALS[model]) for j in js];obs=sum([residual(x,rref(b,len(x))[0]) for x,b in zip(rr,bases_for(model))],[])
   accepted.append({'index':r['index'],'support':r['support'],'dyadic':v,'triadic':val,'obstruction':obs,'product':prod})
 rows=[g+r[len(ol):] for g,r in zip(oldgood,old['supportMatrix'])];O=old['obstructionRows'][:]
 for r in accepted:
  rows.append([r['support'].get(k,0)%3 for k in labels]+r['dyadic']+r['triadic']);O.append(r['obstruction'])
 nk=kernel(list(map(list,zip(*rows))),len(rows));require(all(not any(combo(k,rows)) for k in nk),'support kernel')
 obs=[combo(k,O) for k in nk];r=rank(obs,len(O[0]));sr=rank(rows,len(rows[0]));cr=rank([a+b for a,b in zip(rows,O)],len(rows[0])+len(O[0]));require(r==cr-sr,'rank identity')
 require(r>=old['ordinaryObstructionRank'],'lost prior obstruction')
 return {'name':model,'idealBasisCongruences':checked,'idealCount':len(disc['ideals']),'tested':disc['tested'],'smoothCandidates':len(disc['smoothCandidates']),'goodPrimeCertified':len(records),'forcedZero':forced,'rejected':rejected,'localized':len(accepted),'goodRecords':records,'accepted':accepted,'goodPrimeLabels':labels,'supportMatrix':rows,'obstructionRows':O,'supportKernel':nk,'supportRank':sr,'combinedRank':cr,'ordinaryObstructionRank':r,'newObstructionRank':r-old['ordinaryObstructionRank'],'classGroupComputed':False,'selmerTargetReached':False}

if __name__=='__main__':
 p=argparse.ArgumentParser(description=__doc__);p.add_argument('order',type=Path);p.add_argument('discovery',type=Path);p.add_argument('previous',type=Path);p.add_argument('orders16',type=Path);p.add_argument('--out',type=Path,required=True);a=p.parse_args();d=run(a.order,a.discovery,a.previous,json.loads(a.orders16.read_text()));a.out.write_text(json.dumps(d,indent=2)+'\n');print({k:d[k] for k in ('name','tested','smoothCandidates','goodPrimeCertified','forcedZero','rejected','localized','ordinaryObstructionRank','newObstructionRank')},flush=True)
