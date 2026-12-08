"""Unified 3-adic obstruction map, with faithful ambient spaces for all models."""
import argparse,json,runpy
from pathlib import Path
from localize31 import require,rref,residual,callback

HERE=Path(__file__).resolve().parent
MODELS={
 '864a1':(('local2degree33.py','local32degree33.py','local6split33.py'),(6,14,28),(6,14,16),(3,7,8),15),
 '864b1':(('proof-local28.py','proof-local29.py','proof-local30.py'),(8,14,14),(8,14,14),(4,7,7),16),
 '864c1':(('local2degree35.py','local32degree35.py','local6degree35.py'),(8,14,14),(8,14,14),(4,7,7),16),
}

def validate(products):
 require(isinstance(products,list) and bool(products),'no products')
 for p in products:
  require(isinstance(p['name'],str) and isinstance(p['factors'],list),'product shape')
  for f in p['factors']:
   require(type(f['exp']) is int,'integer exponent')
   require(isinstance(f['terms'],list) and bool(f['terms']),'empty polynomial')
   for a,i,j,k in f['terms']:
    require(type(a) is int or (isinstance(a,str) and a.lstrip('-').isdigit()),'integer coefficient')
    require(all(type(x) is int and x>=0 for x in (i,j,k)),'integer nonnegative powers')

def localize(model,products,bits=(24,30,30)):
 validate(products);files,widths,dims,ranks,base=MODELS[model]
 # Stage 31 uses a default width of four when e=2. For the a1 degree-two
 # block the actual m-field has six coordinates; run each factor separately
 # and use the explicit width, including for the empty product.
 def sized_cb(width):
  def evaluate(v,o,s,one,zero,c,mul,add,sub,char,val,bound,e,cutoff):
   out=[];details=[]
   def power(a,n):
    b=one
    while n:
     if n&1:b=mul(b,a)
     a=mul(a,a);n//=2
    return b
   def evaluate_poly(terms,sign):
    z=zero
    for a,i,j,k in terms:
     z=add(z,mul(c(int(a)*(-1 if sign<0 and k%2 else 1)),mul(mul(power(v,i),power(o,j)),power(s,k))))
    return z
   for p in products:
    row=[0]*width;cert=[]
    for f in p['factors']:
     a=evaluate_poly(f['terms'],1);b=evaluate_poly(f['terms'],-1)
     va,vb=val(a),val(b);margin=bound-e*(max(va,vb)+(cutoff-1 if e==6 else 0))
     require(margin>=cutoff,'insufficient precision or zero factor')
     ca,cb=char(a),char(b);require(len(ca)==len(cb)==width,'character width')
     exp=f['exp']%3;row=[(x+exp*(y-z))%3 for x,y,z in zip(row,ca,cb)]
     cert.append({'valuations':[va,vb],'margin':margin})
    out.append(row);details.append(cert)
   return {'rows':out,'details':details}
  return evaluate
 hooks=[sized_cb(6 if model=='864a1' else 4),sized_cb(14),sized_cb(14)]
 a,b,c=[runpy.run_path(str(HERE/f))['audit'](bits=t,localizer=h) for f,t,h in zip(files,bits,hooks)]
 def join(parts):return [sum(list(r),[]) for r in zip(*(p['rows'] for p in parts))]
 if model=='864a1':
  ambient=rref(c['baseFieldAmbient'],14)[0];require(len(ambient)==8,'base-field cube rank')
  true_last=[r+[0]*14 for r in ambient]+[[0]*14+r for r in ambient]
  blocks=[a['rows'],b['rows'],join(c['parts'])]
 else:
  true_last=None;blocks=[join(a),b['rows'],c['rows']]
 ambient=[[[int(i==j) for j in range(w)] for i in range(w)] for w in widths]
 if true_last is not None:ambient[-1]=true_last
 require([len(x) for x in ambient]==list(dims),'ambient dimensions')
 return {'blocks':blocks,'ambient':ambient}

def bases_for(model,results=HERE/'results'):
 def read(n):return json.loads((results/n).read_text())
 if model=='864a1':return [p['rows'] for p in read('local33-summary.json')['places']]
 if model=='864c1':return [p['rows'] for p in read('local35-summary.json')['triadic']]
 return [read('local28-independent.json')['rref'],read('local29-summary.json')['rows'],read('local30-summary.json')['rows']]

def intersect(model,loc,bases):
 _,widths,dims,ranks,base=MODELS[model];W=[];A=[]
 require(len(loc['blocks'])==len(loc['ambient'])==len(bases)==3,'block count')
 n=len(loc['blocks'][0]);require(all(len(b)==n for b in loc['blocks']),'product count')
 for w,d,r,b,a in zip(widths,dims,ranks,bases,loc['ambient']):
  rb=rref(b,w)[0];ra=rref(a,w)[0];require(len(rb)==r and len(ra)==d,'basis rank')
  require(all(not any(residual(row,ra)) for row in rb),'image outside physical ambient')
  W.append(rb);A.append(ra)
 rows=[]
 for block_rows in zip(*loc['blocks']):
  require(all(len(row)==w and not any(residual(row,a)) for row,w,a in zip(block_rows,widths,A)),'local class outside physical ambient')
  rows.append(sum([residual(row,b) for row,b in zip(block_rows,W)],[]))
 rank=len(rref(rows,sum(widths))[1]);require(rank<=sum(dims)-sum(ranks),'obstruction rank exceeds codomain')
 reduced,piv=rref([list(r) for r in zip(*rows)] if rows else [],n);ker=[]
 for f in range(n):
  if f in piv:continue
  u=[0]*n;u[f]=1
  for i,j in enumerate(piv):u[j]=-reduced[i][f]%3
  require(all(sum(u[i]*rows[i][j] for i in range(n))%3==0 for j in range(sum(widths))),'kernel certificate');ker.append(u)
 return dict(constraintRank=rank,coefficientKernelDimension=n-rank,coefficientKernelBasis=ker,physicalAmbientDimension=sum(dims),imageDimension=sum(ranks),quotientDimension=sum(dims)-sum(ranks),globalConstant=base,requiredRankConstant=base-6,note='Global support, generation and class-group rank are separate obligations.')

def main():
 p=argparse.ArgumentParser(description=__doc__);p.add_argument('model',choices=MODELS);p.add_argument('input',type=Path);p.add_argument('--out',type=Path);a=p.parse_args();d=json.loads(a.input.read_text());require(d.get('model',a.model)==a.model,'model mismatch');products=d['products']
 loc=localize(a.model,products);replay=localize(a.model,products,(28,34,34));require(loc==replay,'precision replay mismatch')
 out=dict(model=a.model,products=[p['name'] for p in products],local=loc,intersection=intersect(a.model,loc,bases_for(a.model)),higherPrecisionReplay=True)
 s=json.dumps(out,indent=2)+'\n'
 if a.out:a.out.write_text(s)
 else:print(s,end='')
if __name__=='__main__':main()
