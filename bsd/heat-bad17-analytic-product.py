#!/usr/bin/env python3
"""Independent interval calculation of the analytic class-number product h(L)*Reg(L)."""
from math import isqrt
from mpmath import iv
import json
from functools import lru_cache
iv.dps=115
Z=iv.mpf(0); O=iv.mpf(1); ERR=iv.mpf([-1,1])
logs={pow(3,e,17):e for e in range(16)}
assert len(logs)==16
r=iv.sqrt(2); c=iv.sqrt(2+r)/2; s=iv.sqrt(2-r)/2
zeta=[(O,Z),(c,s),(r/2,r/2),(s,c),(Z,O),(-s,c),(-r/2,r/2),(-c,s),(-O,Z),(-c,-s),(-r/2,-r/2),(-s,-c),(Z,-O),(s,-c),(r/2,-r/2),(c,-s)]
def char_exp(a,b,k):
 n=a*a+b*b;t,u=(a-4*b)%17,(a+4*b)%17
 if not t or (k%2 and not u):return None
 if k%4 and n%2==0:return None
 e=9*k*logs[t]
 if k%2:e+=8*k*logs[u]
 if k%4:
  v=(1 if (a+b)%4==1 else -1) if a%2 else (-4 if (a-b)%4==1 else 4)
  two=1 if n%8 in (1,7) else -1
  e+=k*logs[(v*two)%17]
 return e%16
def mul(z,w):return (z[0]*w[0]-z[1]*w[1],z[0]*w[1]+z[1]*w[0])
def add(z,w):return (z[0]+w[0],z[1]+w[1])
def scale(z,x):return (z[0]*x,z[1]*x)
def conj(z):return (z[0],-z[1])
def norm2(z):return z[0]**2+z[1]**2
def e1(x):
 term=O; total=Z
 for j in range(1,451):
  term=-term*x/j;total+=term/j
 assert x<81
 return -iv.euler-iv.log(x)-total+ERR*(abs(term*x/451)/451).b
@lru_cache(None)
def weights(C,n):
 x=2*iv.pi*n/iv.sqrt(C)
 return iv.exp(-x),e1(x)
def get_L(k):
 f=16*17**2 if k%2 else 4*17 if k%4 else 17
 C=4*f;c=2*iv.pi/iv.sqrt(C)
 L={18496:1731,272:209,68:104}[C]
 assert c*L>79 and c*L<81
 coeff={}
 for a in range(1,isqrt(L)+1):
  for b in range(isqrt(L-a*a)+1):
   e=char_exp(a,b,k)
   if e is None:continue
   n=a*a+b*b;counts=coeff.setdefault(n,[0]*16);counts[e]+=1
 theta=(Z,Z); S=(Z,Z);T=(Z,Z)
 for n,counts in sorted(coeff.items()):
  assert sum(counts)<=n
  z=(Z,Z)
  for j,count in enumerate(counts):
   if count:z=add(z,scale(zeta[j],count))
  t,E1=weights(C,n)
  theta=add(theta,scale(z,t));S=add(S,scale(z,t/n));T=add(T,scale(conj(z),c*E1))
 t=iv.exp(-c);geo=t**(L+1)/(1-t);th_tail=geo*(L+1+t/(1-t))
 theta=add(theta,(ERR*th_tail.b,ERR*th_tail.b))
 S=add(S,(ERR*geo.b,ERR*geo.b));T=add(T,(ERR*geo.b,ERR*geo.b))
 d=norm2(theta);assert d>0,(k,theta)
 eps=scale(mul(theta,theta),O/d)
 result=add(S,mul(eps,T))
 return result,C,L,len(coeff)
def main():
 product=O
 for k in range(1,9):
  val,C,L,n=get_L(k)
  if k<8:product*=norm2(val)
  else:
   assert 0 in val[1] and val[0]>0
   product*=val[0]
  print(json.dumps({'k':k,'conductor':C,'cutoff':L,'norms':n,'real':str(val[0]),'imag':str(val[1])}),flush=True)
 hR=product*iv.pi*iv.sqrt(iv.mpf(2)**72*iv.mpf(17)**23)/(2*iv.pi)**16
 print(json.dumps({'status':'INTERVAL','hR':str(hR),'product':str(product)}),flush=True)
if __name__=='__main__':main()
