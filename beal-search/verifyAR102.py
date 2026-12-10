"""AR102: exact weight-eight unit and third-layer branch partition (SymPy)."""
import sympy as sp
p=98473; xs=[47697,69744,79505]; z3=2993; z11=43855
assert sp.isprime(p) and all(pow(x,3,p)==5 for x in xs)
assert [X*z3%p for X in xs]==xs[1:]+xs[:1]
assert (z3*z3+z3+1)%p==0 and pow(z11,11,p)==1 and z11!=1
theta=(2*z3+1)*pow(3,-1,p)%p;q=(p-1)//11
logs={pow(z11,i,p):i for i in range(11)}
xx=sp.symbols('x');N=9214226505370399939558913; co=N//11**3
assert N==11**3*co and co%11
A=[2,10,0,-6,-2,-1,0,2,2,0,1,0,-3,0,1]
B=[11,25,-31,-6,8,-6,-13,19,3,-5,0,0,0,0,0]
f5=xx**5+xx**4-4*xx**3-3*xx**2+3*xx+1
assert sp.isprime(89) and (21**3-5)%89==0 and int(f5.subs(xx,55))%89==0
for row in [A,B]:
 a,b,c=[sum(row[5*i+j]*xx**j for j in range(5)) for i in range(3)]
 assert sp.resultant(f5,sp.rem(a**3+5*b**3+25*c**3-15*a*b*c,f5,xx),xx)==-89
 assert int((a+21*b+21**2*c).subs(xx,55))%89==0
def unit_value(row,X,t):return sum(row[5*i+j]*pow(X,i,p)*pow(t,j,p) for i in range(3) for j in range(5))%p
L=[]
for X in xs:
 l=0
 for j in range(1,11):
  t=(pow(z11,j,p)+pow(z11,-j,p))%p
  v=unit_value(A,X,t)*pow(unit_value(B,X,t),-1,p)%p
  l+=pow(j,-8,11)*logs[pow(v,q,p)]
 L.append(l%11)
assert L==[1,9,5]
line=[(L[(i+1)%3]-L[(i+2)%3])%11 for i in range(3)]
assert line==[4,4,3]
refs=[(11,45119,4),(3,29648,9),(4,35448,4)]
samples=[(-2,[1,1,1],9),(638,[14749,2587,67162],8),(1177,[10394,369,21150],2),(1774,[9381,8432,82455],6),(3231,[2375,8565,53329],5)]
ls=[0]+[logs[pow(t,q,p)] for t in range(1,p)]
eta=[0]+[-1]*(p-1)
for t in range(1,p):eta[t*t%p]=1
for i,X in enumerate(xs):
 e=(1-4*X+2*X*X)%p;a=12*pow(e,-1,p)%p;c=3*pow(a,10,p)%p
 cs=[0]*11
 for t in range(1,p):cs[ls[t]]+=eta[(t-c)%p]
 assert sp.resultant(sp.cyclotomic_poly(11,xx),1+sum(v*xx**j for j,v in enumerate(cs)),xx)==N
 P=lambda v:sp.Poly(v,xx,modulus=p);f=P(xx**11-c);zero=(P(1),P(0))
 def add(A,B):
  u1,v1=A;u2,v2=B;e1,e2,d1=sp.gcdex(u1,u2);c1,c2,d=(P(1),P(0),d1) if (v1+v2).is_zero else sp.gcdex(d1,v1+v2)
  u=(u1*u2).exquo(d*d).monic();v=(c1*e1*u1*v2+c1*e2*u2*v1+c2*(v1*v2+f)).exquo(d).rem(u)
  while u.degree()>5:u=(f-v*v).exquo(u).monic();v=(-v).rem(u)
  assert (f-v*v).rem(u).is_zero;return u,v
 def neg(A):return A[0],-A[1]
 def mul(n,A):
  R=zero
  while n:
   if n&1:R=add(R,A)
   n//=2
   if n:A=add(A,A)
  return R
 def sigma(A,k=1):
  u,v=A;scale=pow(z11,-k,p)
  return P(u.as_expr().subs(xx,xx*scale)).monic(),P(v.as_expr().subs(xx,xx*scale))
 def phi(A):return add(A,neg(sigma(A)))
 def point(U,Y):
  x0=a*U%p;y0=3*pow(a,5,p)*Y%p;assert (y0*y0-pow(x0,11,p)+c)%p==0;return P(xx-x0),P(y0)
 def ev(Y):
  aa=3*e*pow(4,-1,p)%p;return logs[pow((Y-theta)*pow(pow(aa,5,p),-1,p)%p,q,p)]
 u,y,l=refs[i];assert ev(y)==l;K=phi(phi(mul(co,point(u,y))));assert K!=zero and phi(K)==zero and mul(11,K)==zero
 Ks=[mul(k,K) for k in range(11)];assert len({str(x) for x in Ks})==11
 for t,us,second in samples:
  assert us[0]*us[1]*us[2]%p==1
  Y=(t-X)*pow(t+X,-1,p)%p;assert ev(Y)==0
  R=mul(co,point(us[i],Y));assert phi(phi(R))==zero
  assert Ks.index(phi(R))*l%11==second
  for k in range(11):
   diff=add(sigma(R,k),neg(R))
   assert diff==Ks[(-k*second*pow(l,-1,11))%11]
 print('embedding',i,X,'second',[s[2] for s in samples])
for _,_,s in samples:
 groups={}
 for a in range(11):
  for b in range(11):
   v=((-s*a)%11,(-s*b)%11,(s*(a+b))%11)
   groups.setdefault((v[0]-v[1])%11,[]).append((a,b))
 assert len(groups)==11 and all(len(g)==11 for g in groups.values())
 assert set(groups[0])=={(a,a) for a in range(11)}
print('PASS',{'line':line,'families':5,'branches_each':121,'cosets_each':11,'cantor_shifts':165})
