"""AR90 exact finite checks; requires SymPy. No class-group calculation."""
import sympy as sp
from itertools import permutations, product

# Standard S3 module: transposition fixes a line; s-s^2 maps it onto minus.
V=[(a,b,(-a-b)%11) for a,b in product(range(11),repeat=2)]
def act(v,s): return tuple(v[i] for i in s)
s=(1,2,0); ss=(2,0,1); tau=(0,2,1)
plus=[v for v in V if act(v,tau)==v]
minus={v for v in V if act(v,tau)==tuple(-a%11 for a in v)}
assert len(plus)==len(minus)==11
assert {tuple((a-b)%11 for a,b in zip(act(v,s),act(v,ss))) for v in plus}==minus
assert len([v for v in V if act(v,s)==v])==1

# Primitive element for the degree-30 field; exact irreducibility check.
x,t=sp.symbols('x t')
f30=sp.Poly(sp.resultant(t**3-5,sp.cyclotomic_poly(11,x-t),t),x)
assert f30.degree()==30 and f30.is_irreducible
assert sp.cyclotomic_poly(33,x).subs(x,1)==1

def prime_data(p):
    g=int(sp.primitive_root(p)); z=next(i for i in range(2,p) if (i*i+i+1)%p==0)
    z11=pow(g,(p-1)//11,p); logs={pow(g,j,p):j%11 for j in range(p-1)}
    logu=sum(j*(logs[(1-z*pow(z11,j,p))%p]-logs[(1-pow(z,-1,p)*pow(z11,j,p))%p]) for j in range(1,11))%11
    return z,z11,logs,logu
assert prime_data(67)[3]==10
p=11551; X=3643
z,z11,logs,logu=prime_data(p)
assert (z,z11,logu)==(3979,7235,7)
delta=(2*z+1)%p; eps=(1-4*X+2*X*X)%p
scale=12*pow(eps,-1,p)%p;c=3*pow(scale,10,p)%p
assert X**3%p==5 and delta*delta%p==p-3

def eta(v): return 0 if v%p==0 else 1 if pow(v%p,(p-1)//2,p)==1 else -1
cs=[0]*11
for v in range(1,p):cs[logs[v]]+=eta(v-c)
N=int(sp.resultant(sp.cyclotomic_poly(11,x),1+sum(v*x**i for i,v in enumerate(cs)),x))
co=155088870038305787
assert N==11**3*co and co%11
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
    u,v=A;ui=P(u.as_expr().subs(x,x*pow(z11,-1,p))).monic()
    return ui,P(v.as_expr().subs(x,x*pow(z11,-1,p))).rem(ui)
def phi(A):return add(A,neg(sigma(A)))
def point(U,Y):
    xx=scale*U%p;yy=3*pow(scale,5,p)*Y%p
    assert (yy*yy-xx**11+c)%p==0
    return P(x-xx),P(yy)
Yp=-(X+2)*pow(X-2,-1,p)%p
PP=point(1,Yp); Q=point(8346,5950)
# Verify the AR89 trace-curve point directly.
epss=[(1-4*i+2*i*i)%p for i in (X,X*z%p,X*z*z%p)]
W=[pow(e,4,p)*pow(v,11,p)%p for e,v in zip(epss,(1,629,10810))]
assert sum(W)%p==0 and all(W)
assert 629*10810*pow(eps,-1,p)%p==8346
assert (W[1]-W[2])*pow(delta*W[0],-1,p)%p==5950
assert mul(N,PP)==mul(N,Q)==zero
R=mul(co,add(Q,neg(PP))); target=phi(R)
basis=phi(phi(mul(co,PP)))
assert basis==(P(x**5),P(3166)) and target==(P(x**2),P(3166))
assert phi(target)==zero and mul(11,basis)==zero
k=next(k for k in range(11) if mul(k,basis)==target)
a=3*eps*pow(4,-1,p)%p; theta=delta*pow(3,-1,p)%p
logP=logs[(Yp-theta)*pow(a,-5,p)%p]
assert (k,logP)==(7,8)
assert k*logP%11==1 and 8*logu%11==1
print('PASS',{'degree':f30.degree(),'unit_logs':{67:10,11551:logu},'second_log':k*logP%11,'local_unit_exponent':8,'class_group_computed':False})
