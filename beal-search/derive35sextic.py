import json
F=[1,12,78,312,819,1248,494,-2340,-4719,-2392,4212,4992,-208,-3456,960]
def construct(bits=38):
 m=3**bits
 def val(a):
  if a==0:return bits
  n=0
  while a%3==0:a//=3;n+=1
  return n
 p=[0]
 for c in F:
  q=[0]*(len(p)+1)
  for i,a in enumerate(p):q[i]=(q[i]-a)%m;q[i+1]=(q[i+1]+a)%m
  q[0]=(q[0]+c)%m;p=q
 while p[-1]==0:p.pop()
 def divide(g):
  a=p[:];n=len(g);q=[0]*(len(a)-n)
  for i in range(len(a)-1,n-1,-1):
   c=a[i];q[i-n]=c
   for j in range(n):a[i-n+j]=(a[i-n+j]-c*g[j])%m
  return q,a[:n]
 g=[0]*6;h,r=divide(g);assert all(a%3==0 for a in r) and h[0]%3
 hi=[pow(h[0],-1,3)]
 for i in range(1,6):hi.append(-hi[0]*sum(h[j]*hi[i-j] for j in range(1,i+1))%3)
 for k in range(1,bits):
  h,r=divide(g);s=3**k;assert all(a%s==0 for a in r)
  a=[x//s%3 for x in r];d=[sum(a[j]*hi[i-j] for j in range(i+1))%3 for i in range(6)]
  g=[(a+s*b)%m for a,b in zip(g,d)]
 assert divide(g)[1]==[0]*6
 vals=[val(x) for x in g];assert vals[0]==1 and all(a>=1 for a in vals)
 return dict(bits=bits,precision=bits,factor=g,factorValuations=vals,uniformizerPolynomial=g)
if __name__=='__main__':print(json.dumps(construct(),indent=2))
