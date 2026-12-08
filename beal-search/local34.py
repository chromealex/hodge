import json,itertools,sys
from pathlib import Path
from dyadic34 import req

class Local:
 def __init__(self,rec,bits):
  self.e=rec['e'];self.bits=bits;self.m=2**bits;self.cut=self.e*bits
  self.z=(0,0);self.o=(1,0);self.w=(0,1);self.digits=[self.z,self.o,self.w,(1,1)]
  self.zero=(self.z,)*self.e;self.one=self.sc(self.o);self.omega=self.sc(self.w);self.pi=(self.z,self.o)+self.zero[2:];self.v=self.unpack(rec['v']);self.g=self.unpack(rec['g'])
  self.pp=[self.one]
  for i in range(self.cut):self.pp.append(self.mul(self.pp[-1],self.pi))
  gu=self.baseinv(tuple(x//2 for x in self.g[0]));self.invpi2=self.bscale(tuple(self.g[i+1] if i<self.e-1 else self.o for i in range(self.e)),self.bscale0(gu,-1))
  req(self.mul(self.pi,self.invpi2)==self.c(2),'uniformizer inverse')
 def unpack(self,a):return tuple(tuple(a[i:i+2]) for i in range(0,len(a),2))
 def badd(self,a,b):return tuple((x+y)%self.m for x,y in zip(a,b))
 def bscale0(self,a,n):return tuple(x*n%self.m for x in a)
 def bm(self,a,b):return ((a[0]*b[0]-a[1]*b[1])%self.m,(a[0]*b[1]+a[1]*b[0]-a[1]*b[1])%self.m)
 def baseinv(self,a):
  n=(a[0]**2-a[0]*a[1]+a[1]**2)%self.m;return self.bscale0((a[0]-a[1],-a[1]),pow(n,-1,self.m))
 def sc(self,a):return (a,)+self.zero[1:]
 def c(self,n):return self.sc((n%self.m,0))
 def add(self,a,b):return tuple(self.badd(x,y) for x,y in zip(a,b))
 def scale(self,a,n):return tuple(self.bscale0(x,n) for x in a)
 def sub(self,a,b):return self.add(a,self.scale(b,-1))
 def bscale(self,a,b):return tuple(self.bm(x,b) for x in a)
 def mul(self,a,b):
  t=[self.z]*(2*self.e-1)
  for i,x in enumerate(a):
   for j,y in enumerate(b):t[i+j]=self.badd(t[i+j],self.bm(x,y))
  for k in range(len(t)-1,self.e-1,-1):
   for j,g in enumerate(self.g):t[k-self.e+j]=self.badd(t[k-self.e+j],self.bm(t[k],self.bscale0(g,-1)))
  return tuple(t[:self.e])
 def sq(self,a):return self.mul(a,a)
 def val(self,a):
  def v(x):return (x&-x).bit_length()-1 if x else self.bits
  return min(self.cut,*(self.e*min(map(v,x))+i for i,x in enumerate(a)))
 def divpi(self,a):
  b=self.mul(a,self.invpi2);req(all(x%2==0 for t in b for x in t),'division by pi');return tuple(tuple(x//2 for x in t) for t in b)
 def char(self,a):
  n=self.val(a);req(n<self.cut-4,'valuation precision');q,r=divmod(n,self.e)
  log={(1,0):0,(0,1):1,(1,1):2}
  b=tuple((x>>q)%2 for x in a[r]);g0=tuple((x//2)%2 for x in self.g[0]);return (n%3,(log[b]-q*log[g0])%3)
 def sqrt(self,a,prec=None,base=None):
  # Return exact square/nonsquare certificate based on finite residue lifting.
  n=self.val(a);e=self.e
  if n>=self.cut//2:return None,{'status':'PRECISION'}
  if n%2:return None,{'status':'NONSQUARE_ODD_VAL','valuation':n}
  b=a
  for _ in range(n):b=self.divpi(b)
  available=self.cut-e*n
  req(available>=2*e+1,'insufficient square-class precision')
  ds=self.digits if base is None else base
  cand=[self.zero];counts=[]
  for j in range(2*e+1):
   cand=[y for x in cand for d in ds if self.val(self.sub(self.sq(y:=self.add(x,self.bscale(self.pp[j],d))),b))>=j+1]
   counts.append(len(cand))
   if not cand:return None,{'status':'NONSQUARE_UNIT','valuation':n,'counts':counts}
  y=cand[0];j=e+1
  # seed modulo pi^(2e+1), keep a root representative and extend one digit at a time.
  # Starting y contains higher digits; use same digit adjustments starting at e+1.
  target=min(available-e-1,prec or (self.cut//2))
  for j in range(e+1,target-e):
   good=[z for d in ds if self.val(self.sub(self.sq(z:=self.add(y,self.bscale(self.pp[j],d))),b))>=j+e+1]
   req(len(good)==1,'Hensel lift');y=good[0]
  y=self.mul(y,self.pp[n//2]);r=min(self.val(self.sub(self.sq(y),a)),self.cut);dv=e+self.val(y)
  req(r>2*dv,'strict Hensel')
  return y,{'status':'SQUARE','valuation':n,'counts':counts,'residual':r,'derivative':dv,'error':r-dv}
 def curve(self,x):
  x2=self.sq(x);x3=self.mul(x,x2);xx=self.add(x2,x);v=self.v
  N=self.sub(self.mul(v,self.sub(self.sub(x3,self.scale(x,3)),self.one)),self.scale(xx,9));D=self.add(self.sub(self.add(x3,self.scale(x2,3)),self.one),self.mul(v,xx));delta=self.add(self.sq(self.add(v,self.c(2))),self.c(4));return N,D,delta,self.mul(delta,self.add(self.sq(self.add(N,self.scale(D,2))),self.scale(self.sq(D),4)))

if __name__=='__main__':
 bits=int(sys.argv[2]) if len(sys.argv)>2 else 16
 recs=json.loads(Path(sys.argv[1]).read_text());out=[]
 for rec in recs:
  L=Local(rec,bits);delta=L.add(L.sq(L.add(L.v,L.c(2))),L.c(4));rad=L.mul(delta,L.sub(L.scale(L.omega,3),L.one));s,cert=L.sqrt(rad)
  out.append({'atom':rec['atom'],'e':rec['e'],'kdegree':rec['kdegree'],'deltaVal':L.val(delta),'radicand':rad,'squareRoot':s,'certificate':cert})
 print(json.dumps(out,indent=2))
