#!/usr/bin/env python3
"""Intersect certified unit-class bases with the Stage 17–18 local character sets."""
import argparse, itertools as it, json
from pathlib import Path


def require(ok,msg):
 if not ok:raise ValueError(msg)


def scale(v,s):return tuple(x*s%7 for x in v)
def add(a,b):return tuple((x+y)%7 for x,y in zip(a,b))
def sub(a,b):return tuple((x-y)%7 for x,y in zip(a,b))


def coordinates(vectors):
 rows=[];n=len(vectors)
 for i,v in enumerate(vectors):
  u=tuple(v);c=tuple(int(i==j) for j in range(n))
  for k,w,e in rows:
   t=u[k];u=sub(u,scale(w,t));c=sub(c,scale(e,t))
  k=next((k for k,t in enumerate(u) if t),None);require(k is not None,'dependent unit vector')
  inv=pow(u[k],-1,7);rows.append((k,scale(u,inv),scale(c,inv)))
 def solve(v):
  u=tuple(v);c=(0,)*n
  for k,w,e in rows:
   t=u[k];u=sub(u,scale(w,t));c=add(c,scale(e,t))
  return None if any(u) else c
 return solve


def combinations(vectors):
 out={(0,)*len(vectors[0]):()}
 for v in vectors:
  old=out;out={add(a,scale(v,t)):c+(t,) for a,c in old.items() for t in range(7)}
  require(len(out)==7*len(old),'dependent vectors in direct enumeration')
 return out


def quartic_eval(poly,r):
 f=(-4,-4,5,3,1)
 def mul(a,b):
  c=[0]*7
  for i,t in enumerate(a):
   for j,u in enumerate(b):c[i+j]+=t*u
  for k in range(6,3,-1):
   for j in range(4):c[k-4+j]-=c[k]*f[j]
  return tuple(x%7 for x in c[:4])
 out=(0,0,0,0)
 for c in reversed(poly):out=add(mul(out,r),(c%7,0,0,0))
 return out


def project18(v,ref):
 return tuple(sum(c*pow(r[0],i,7) for i,c in enumerate(v))%7 for r in ref['reference_linear_roots'])+tuple(x for r in ref['reference_quartic_reps'] for x in quartic_eval(v,tuple(r)))


def cases17(row):
 cases={}
 for o in row['orbit']:
  for t in range(7):
   for s in range(7):
    v=scale(add(add(o['base'],scale(o['direction'],t)),(-s,)+(0,)*13),4)
    cases.setdefault(v,[]).append([o['index'],t,s])
 require(len(cases)==686,'stage 17 cardinality')
 return {'regular':cases}


def cases18(ref):
 diagonal=tuple(int(i in (0,1,2,6,10)) for i in range(14))
 bases=ref['reference_characters'];cases={}
 def put(branch,tag,ls,qs):
  bucket=cases.setdefault(branch,{})
  for perm in it.permutations(range(3)):
   for indices in it.product(range(4),repeat=3):
    vs=ls+[qs[i][j] for i,j in zip(perm,indices)]
    v=tuple(x*4%7 for a,b in zip(vs,bases) for x in sub(a,b))
    for t in range(7):
     w=add(v,scale(diagonal,t));bucket.setdefault(w,set()).add(tag)
 for row in ref['regular']:put('regular',str(row['j_mod49']),row['linear'],row['quartic'])
 for row in ref['singular']:
  if row['cube_roots']:
   for k in ('k1','k2plus'):put('singular',str(row['c'])+':'+k,row['linear'],row['quartic_'+k])
 require(len(cases['regular'])==7*2688 and len(cases['singular'])==7*832 and not (cases['regular'].keys()&cases['singular'].keys()),'stage 18 cardinality')
 return cases


def sieve(test,local17,local18):
 results=[]
 for row in test['models']:
  name=row['name']; vectors=[tuple(v) for v in row['characters']]
  if name=='864c1':
   vectors=[project18(v,local18) for v in vectors];cases=cases18(local18)
  else:cases=cases17(next(m for m in local17['models'] if m['name']==name))
  solve=coordinates(vectors)
  # independent meet in the middle: enumerate 7^3 and 7^4 sums, not 7^7.
  A=combinations(vectors[:3]);B=combinations(vectors[3:]);accepted=[];counts={}
  for branch,cs in cases.items():
   hits=[]
   for v,tags in sorted(cs.items()):
    c=solve(v)
    if c is not None:
     # Reconstruct the coefficients independently, and audit all accepted points.
     matches=[a+B[sub(v,w)] for w,a in A.items() if sub(v,w) in B]
     require(matches==[c],'independent coordinate recovery')
     require(c in accepted or all(0<=x<7 for x in c),'coefficients')
     hits.append({'coefficients':list(c),'character':list(v),'branches':sorted(tags)});accepted.append(c)
   counts[branch]={'local_candidates':len(cs),'unit_candidates':len(hits),'hits':hits}
  # Independent full membership audit by direct enumeration of all unit classes,
  # using only the two half sums and the local sets, not Gaussian elimination.
  keys=set().union(*(c.keys() for c in cases.values()));expected={tuple(v) for c in counts.values() for v in (r['character'] for r in c['hits'])};found=set()
  for a in A:
   for b in B:
    w=add(a,b)
    if w in keys:found.add(w)
  require(found==expected,'direct enumeration disagrees')
  results.append({'name':name,'unit_dimension':7,'unit_classes':7**7,'accepted_unit_classes':len(set(accepted)),'branches':counts,'full_membership_checks':7**7})
 return {'status':'PASS','models':results,'class_groups':'NOT_COMPUTED','scope':'Full ordinary unit classes; exhaustive for V7 only if Cl(K)[7] is trivial, otherwise covers principal ideal-class branch'}

if __name__=='__main__':
 p=argparse.ArgumentParser(description=__doc__);p.add_argument('unit_test',type=Path);p.add_argument('local17',type=Path);p.add_argument('local18',type=Path);p.add_argument('--out',type=Path);a=p.parse_args();d=sieve(*(json.loads(t.read_text()) for t in (a.unit_test,a.local17,a.local18)));print(json.dumps({**d,'models':[{**m,'branches':{k:{kk:vv for kk,vv in r.items() if kk!='hits'} for k,r in m['branches'].items()}} for m in d['models']]},indent=2));
 if a.out:a.out.write_text(json.dumps(d,indent=2)+'\n')
