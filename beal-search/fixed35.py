import json,sys
from pathlib import Path
from local35 import Local,req
from dyadic35 import rr

def evaluate(rec,bits):
 L=Local(rec,bits);v=L.v;delta=L.add(L.sq(L.add(v,L.c(2))),L.c(4));oo=[L.omega,L.sq(L.omega)];ss=[]
 for w in oo:
  s,c=L.sqrt(L.mul(delta,L.sub(L.scale(w,3),L.one)),prec=L.cut);req(s is not None,'split');ss.append((s,c))
 rows=[];basis=[]
 for i,w in enumerate(oo):
  N,D,delta,rhs=L.curve(w);u0=L.scale(w,3);c=L.sub(u0,v)
  req(N==L.mul(u0,D),'fixed x relation')
  s,sc=ss[i]
  for sign in [1,-1]:
   z=L.scale(s,sign);y=L.mul(z,D)
   row=[];details=[]
   for j,(other,(sj,sjc)) in enumerate(zip(oo,ss)):
    if i==j:
     # leading coefficient of F for y=z*D, after removing (x-w)^3.
     a=L.sub(L.scale(L.mul(L.mul(c,delta),L.add(u0,L.c(2))),-1),L.mul(L.sub(delta,z),z));b=L.scale(L.mul(L.sq(z),D),2)
     invert=sign==-1;kind='leading'
    else:
     cj=L.sub(L.scale(other,3),v);H=L.sub(N,L.mul(v,D));Z=L.sub(y,L.mul(delta,D));a=L.add(L.mul(cj,Z),L.mul(L.sub(delta,sj),H));b=L.add(L.mul(cj,Z),L.mul(L.add(delta,sj),H));invert=False;kind='regular'
    va,vb=L.val(a),L.val(b);bound=min(sc['error'],sjc['error'],L.cut)
    req(max(va,vb)<bound,'evaluation precision')
    ca,cb=L.char(a),L.char(b);cv=[(x-y)*(-1 if invert else 1)%3 for x,y in zip(ca,cb)];row.extend(cv);details.append(dict(kind=kind,valuation=[va,vb],chars=[ca,cb],invert=invert,bound=bound))
   rows.append(row);basis.append(dict(omegaIndex=i,sign=sign,row=row,details=details))
 return dict(bits=bits,rows=rows,basis=basis,rref=rr(rows,3)[0],rank=len(rr(rows,3)[1]),radicands=[{'root':s,'certificate':c} for s,c in ss])
if __name__=='__main__':
 rec=next(r for r in json.loads(Path(sys.argv[1]).read_text()) if r['e']==4);print(json.dumps(evaluate(rec,int(sys.argv[2])),indent=2))
