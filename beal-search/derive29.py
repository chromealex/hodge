import json
F=[1,12,78,312,819,1248,494,-2340,-4719,-2392,4212,4992,-208,11904,-14400]
def construct(bits=32):
 m=3**bits
 z=(0,0); one=(1,0); w=(0,1)
 def add(a,b):return tuple((a[i]+b[i])%m for i in range(2))
 def neg(a):return tuple(-x%m for x in a)
 def sub(a,b):return add(a,neg(b))
 def mul(a,b):return ((a[0]*b[0]-2*a[1]*b[1])%m,(a[0]*b[1]+a[1]*b[0]-a[1]*b[1])%m)
 def scale(a,s):return tuple(x*s%m for x in a)
 def inv(a):
  n=(a[0]**2-a[0]*a[1]+2*a[1]**2)%m
  return scale((a[0]-a[1],-a[1]),pow(n,-1,m))
 def val(a):
  def v(x):
   if not x:return bits
   n=0
   while x%3==0:x//=3;n+=1
   return n
  return min(map(v,a))
 p=[z]
 for c in F:
  q=[z]*(len(p)+1)
  for i,a in enumerate(p):q[i]=add(q[i],mul(a,(3,1)));q[i+1]=add(q[i+1],a)
  q[0]=add(q[0],(c,0));p=q
 while p[-1]==z:p.pop()
 def divide(p,g):
  a=p[:];n=len(g);q=[z]*(len(a)-n)
  for i in range(len(a)-1,n-1,-1):
   c=a[i];q[i-n]=c
   for j in range(n):a[i-n+j]=sub(a[i-n+j],mul(c,g[j]))
  return q,a[:n]
 g=[z]*3;h,r=divide(p,g);assert all(val(a)>=1 for a in r) and val(h[0])==0
 # inverse of quotient mod t^3 and mod 3
 hi=[inv(h[0])]
 for i in [1,2]:
  a=z
  for j in range(1,i+1):a=add(a,mul(h[j],hi[i-j]))
  hi.append(neg(mul(hi[0],a)))
 for k in range(1,bits):
  h,r=divide(p,g);s=3**k; assert all(val(a)>=k for a in r)
  a=[tuple(x//s%3 for x in b) for b in r]
  d=[]
  for i in range(3):
   b=z
   for j in range(i+1):b=add(b,mul(a[j],hi[i-j]))
   d.append(tuple(x%3 for x in b))
  g=[add(a,scale(b,s)) for a,b in zip(g,d)]
 assert all(a==z for a in divide(p,g)[1]);vv=[val(a) for a in g];assert vv[0]==5 and vv[1]>=4 and vv[2]>=2
 # pi=9/t; reciprocal polynomial scaled by a0
 a0=tuple(x//3**5 for x in g[0]);a0i=inv(a0)
 G=[scale(a0i,3),mul(a0i,tuple(x//3 for x in g[2])),mul(a0i,tuple(x//27 for x in g[1]))]
 # g(t) = t^3 + g2 t² + g1 t + g0; transformed pi³+9*g1/g0*pi²+81*g2/g0*pi+729/g0
 # yes 81/243=1/3; 9/243=1/27
 assert val(G[0])==1 and all(val(a)>=1 for a in G)
 return dict(bits=bits,precision=bits-5,cubic=g,cubicValuations=vv,uniformizerPolynomial=[tuple(x%3**(bits-5) for x in a) for a in G])
if __name__=='__main__':print(json.dumps(construct(),indent=2))
