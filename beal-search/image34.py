import json,itertools,sys
from pathlib import Path
from local34 import Local,req
from dyadic34 import rr

def image(rec,bits,depth=4):
 L=Local(rec,bits);v=L.v;delta=L.add(L.sq(L.add(v,L.c(2))),L.c(4));omegas=[L.omega,L.sq(L.omega)];ss=[]
 for w in omegas:
  s,c=L.sqrt(L.mul(delta,L.sub(L.scale(w,3),L.one)));req(s is not None,'split omega factor');ss.append((s,c))
 rows=[];basis=[];trials=roots=usable=0
 # digits are representatives in residue field of k itself.
 for ds in itertools.product(L.digits,repeat=depth):
  x=L.zero
  for j,d in enumerate(ds):x=L.add(x,L.bscale(L.pp[j],d))
  trials+=1;N,D,delta,rhs=L.curve(x)
  n=L.val(rhs)
  if n>=L.cut//2 or L.cut-L.e*n<2*L.e+1:continue
  y,yc=L.sqrt(rhs)
  if y is None:continue
  roots+=1
  for yy in (y,L.scale(y,-1)):
   H=L.sub(N,L.mul(v,D));Z=L.sub(yy,L.mul(delta,D));row=[];details=[]
   for w,(s,sc) in zip(omegas,ss):
    c=L.sub(L.scale(w,3),v);a=L.add(L.mul(c,Z),L.mul(L.sub(delta,s),H));b=L.add(L.mul(c,Z),L.mul(L.add(delta,s),H));va,vb=L.val(a),L.val(b)
    bound=min(yc['error'],sc['error'],L.cut)
    if max(va,vb)>=bound or max(va,vb)>=L.cut-4:break
    ca,cb=L.char(a),L.char(b);row.extend((i-j)%3 for i,j in zip(ca,cb));details.append({'valuation':[va,vb],'chars':[ca,cb],'errorLowerBound':bound})
   if len(row)!=4:continue
   usable+=1
   if len(rr(rows+[row],3)[1])>len(rows):
    rows.append(row);basis.append({'x':x,'y':yy,'row':row,'details':details,'yHensel':yc})
   if len(rows)==2:break
  if len(rows)==2:break
 return {'atom':rec['atom'],'bits':bits,'rank':len(rows),'target':2,'trials':trials,'roots':roots,'usable':usable,'radicands':[{'root':s,'certificate':c} for s,c in ss],'basis':basis,'rref':rr(rows,3)[0] if rows else []}
if __name__=='__main__':
 recs=json.loads(Path(sys.argv[1]).read_text());bits=int(sys.argv[2]);depth=int(sys.argv[3]) if len(sys.argv)>3 else 4
 rec=next(r for r in recs if r['e']==4);print(json.dumps(image(rec,bits,depth),indent=2))
