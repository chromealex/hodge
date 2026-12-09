from math import comb
p=11
N=6
# F_121 = F_11[z]/(z^2+z+1).
Z=(0,1); ONE=(1,0); ZERO=(0,0)
def add(a,b):return ((a[0]+b[0])%p,(a[1]+b[1])%p)
def neg(a):return (-a[0]%p,-a[1]%p)
def mul(a,b):return ((a[0]*b[0]-a[1]*b[1])%p,(a[0]*b[1]+a[1]*b[0]-a[1]*b[1])%p)
def power(a,n):
 r=ONE
 while n:
  if n&1:r=mul(r,a)
  a=mul(a,a);n//=2
 return r
def inv(a):
 assert a!=ZERO
 return power(a,119)
def smul(a,n):return (a[0]*n%p,a[1]*n%p)
def pmul(a,b):
 c=[ZERO]*N
 for i in range(N):
  for j in range(N-i):c[i+j]=add(c[i+j],mul(a[i],b[j]))
 return c
def pinv(a):
 b=[inv(a[0])]+[ZERO]*(N-1)
 for i in range(1,N):
  v=ZERO
  for j in range(1,i+1):v=add(v,mul(a[j],b[i-j]))
  b[i]=neg(mul(b[0],v))
 return b
def ppow(a,n):
 r=[ONE]+[ZERO]*(N-1)
 while n:
  if n&1:r=pmul(r,a)
  a=pmul(a,a);n//=2
 return r
def factor(j):
 a=[neg(smul(Z,comb(j,i) if i<=j else 0)) for i in range(N)]
 b=[neg(smul(power(Z,2),comb(j,i) if i<=j else 0)) for i in range(N)]
 a[0]=add(a[0],ONE); b[0]=add(b[0],ONE)
 c=pmul(a,pinv(b)); return [mul(v,inv(c[0])) for v in c]
assert [x for x in range(121) if (x**3-5)%121==0]==[47]
assert (1-4*47+2*47**2)*pow(4,-1,121)%121==120
assert power((8,0),5)==(10,0) # -3 nonsquare
for k in (1,3,5):
 r=[ONE]+[ZERO]*(N-1)
 for j in range(1,11):r=pmul(r,ppow(factor(j),pow(j,-k,11)))
 assert r[0]==ONE and all(v==ZERO for v in r[1:k]) and r[k]!=ZERO
 assert add(r[k],(r[k][0]-r[k][1],-r[k][1]%11))==ZERO
 print(k,r)
print('PASS')
