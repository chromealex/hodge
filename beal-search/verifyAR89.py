"""AR89: exact Jacobi-sum norms and a local second-descent witness.
Requires SymPy. All curve and divisor arithmetic is over finite fields.
"""
import sympy as sp

x=sp.symbols('x')
def data(p,X):
    assert sp.isprime(p) and X**3%p==5 and p%33==1
    eps=(1-4*X+2*X*X)%p
    a=12*pow(eps,-1,p)%p
    c=3*pow(a,10,p)%p
    g=int(sp.primitive_root(p))
    logs={pow(g,j,p):j%11 for j in range(p-1)}
    def eta(v): return 0 if v%p==0 else 1 if pow(v%p,(p-1)//2,p)==1 else -1
    cs=[0]*11
    for t in range(1,p): cs[logs[t]]+=eta(t-c)
    N=int(sp.resultant(sp.cyclotomic_poly(11,x),1+sum(v*x**i for i,v in enumerate(cs)),x))
    return a,c,cs,N
for X,N in [(32,1842223801),(45,2696810743),(57,1959295657)]:
    assert data(67,X)[3]==N and N%121!=0 and N%11==0
p=11551; X=3643
a,c,cs,N=data(p,X)
assert (a,c)==(4845,2712)
assert cs==[4,-24,26,32,-23,-46,-20,-18,42,-24,50]
assert N==206423286020985002497
co=155088870038305787
assert N==11**3*co and co%11
zeta=next(t for t in range(2,p) if (t*t+t+1)%p==0)
z11=pow(int(sp.primitive_root(p)),(p-1)//11,p)
delta=(2*zeta+1)%p
roots=[X,X*zeta%p,X*zeta*zeta%p]
eps=[(1-4*t+2*t*t)%p for t in roots]
assert (zeta,z11)==(3979,7235)
assert delta*delta%p==p-3
assert roots==[3643,10543,8916] and eps==[7231,3185,1138]
def eta(v):return 0 if v%p==0 else 1 if pow(v%p,(p-1)//2,p)==1 else -1
P=lambda v:sp.Poly(v,x,modulus=p)
f=P(x**11-c); zero=(P(1),P(0))
def add(A,B):
    u1,v1=A;u2,v2=B
    e1,e2,d1=sp.gcdex(u1,u2)
    c1,c2,d=(P(1),P(0),d1) if (v1+v2).is_zero else sp.gcdex(d1,v1+v2)
    u=(u1*u2).exquo(d*d).monic()
    v=(c1*e1*u1*v2+c1*e2*u2*v1+c2*(v1*v2+f)).exquo(d).rem(u)
    while u.degree()>5:
        u=(f-v*v).exquo(u).monic();v=(-v).rem(u)
    assert (f-v*v).rem(u).is_zero
    return u,v
def neg(A):return A[0],-A[1]
def mul(n,A):
    R=zero
    while n:
        if n&1:R=add(R,A)
        n//=2
        if n:A=add(A,A)
    return R
def sigma(A):
    u,v=A
    return P(u.as_expr().subs(x,x*pow(z11,-1,p))).monic(),P(v.as_expr().subs(x,x*pow(z11,-1,p)))
def phi(A):return add(A,neg(sigma(A)))
def point(U,Y):
    xx=a*U%p;yy=3*pow(a,5,p)*Y%p
    assert (yy*yy-xx**11+c)%p==0
    return P(x-xx),P(yy)
Yp=-(X+2)*pow(X-2,-1,p)%p
assert Yp==5002
PP=point(1,Yp)
assert mul(N,PP)==zero
r,s=629,10810
w1=pow(eps[0],4,p);w2=pow(eps[1],4,p)*pow(r,11,p)%p
w3=pow(eps[2],4,p)*pow(s,11,p)%p
assert (w1+w2+w3)%p==0 and w1*w2*w3%p
U=r*s*pow(eps[0],-1,p)%p;Y=(w2-w3)*pow(delta*w1,-1,p)%p
assert (U,Y)==(8346,5950)
Q=point(U,Y)
t=X*(Y+1)*pow(Y-1,-1,p)%p
assert t==7613 and (5-t**3)%p
assert -sum(eta(v**3-30*v+65) for v in range(p))==0
assert -sum(eta(v**3-15*t*v+5*(5+t**3)) for v in range(p))==-176
theta=delta*pow(3,-1,p)%p
assert pow((Y-theta)*pow(Yp-theta,-1,p)%p,(p-1)//11,p)==1
R=mul(co,add(Q,neg(PP)))
assert R==(P(x**5+3063*x**4+3839*x**3+1404*x**2+5681*x+5094),P(-2746*x**4-2380*x**3+943*x**2-4622*x-1496))
assert phi(R)==(P(x**2),P(3166))
assert phi(phi(R))==zero
print('PASS',{'p':p,'order':N,'v11':3,'Q':(U,Y),'ratio':t,'trace':-176,'phi_R':'(x^2,3166)','phi2_R':0})
