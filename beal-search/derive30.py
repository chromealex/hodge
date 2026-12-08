import json
F=[1,12,78,312,819,1248,494,-2340,-4719,-2392,4212,4992,-208,11904,-14400]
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
 # G(pi)=pi^6+3*a1/a0*pi^5+...+3^6/a0; pi=3/(v+1)
 vals=[val(x) for x in g];assert vals[0]==5
 prec=bits-5; mm=3**prec; inv=pow(g[0]//3**5,-1,mm)
 h=[]
 for j in range(6):
  a=1 if j==0 else g[6-j];e=6-j-5
  if e<0:assert a%3**(-e)==0;a//=3**(-e)
  else:a*=3**e
  h.append(a*inv%mm)
 assert val(h[0])==1 and all(a%3==0 for a in h)
 return dict(bits=bits,precision=prec,factor=g,factorValuations=vals,uniformizerPolynomial=h)
if __name__=='__main__':print(json.dumps(construct(),indent=2))
