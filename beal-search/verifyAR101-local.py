"""AR101: exact threefold length-three local second descent. Requires SymPy."""
import sympy as sp
p=98473; xs=[47697,69744,79505]; z3=2993; z11=43855
assert sp.isprime(p) and all(pow(x,3,p)==5 for x in xs)
assert (z3*z3+z3+1)%p==0 and pow(z11,11,p)==1 and z11!=1
theta=(2*z3+1)*pow(3,-1,p)%p
q=(p-1)//11
logs={pow(z11,i,p):i for i in range(11)}
ls=[0]+[logs[pow(t,q,p)] for t in range(1,p)]
eta=[0]+[-1]*(p-1)
for t in range(1,p):eta[t*t%p]=1
eps=[(1-4*X+2*X*X)%p for X in xs]
assert eps==[68812,24427,5237] and all(pow(e,q,p)==1 for e in eps)
xx=sp.symbols('x')
samples=[(638,[14749,2587,67162],-46),(1177,[10394,369,21150],222),(1774,[9381,8432,82455],-46),(3231,[2375,8565,53329],42)]
def trace(a,b):return -sum(eta[(x**3+a*x+b)%p] for x in range(p))
assert trace(-30,65)==178
for t,us,tr in samples:
    assert us[0]*us[1]*us[2]%p==1
    assert (t**3+5)%p and all(pow(u,11,p)==e*(t**3+5)*pow(pow(t+X,3,p),-1,p)%p for X,e,u in zip(xs,eps,us))
    a=-t%p
    assert trace(-15*a,5*(5+a**3))==tr and tr%11 in (2,9)
out=[]
for i,(X,e) in enumerate(zip(xs,eps)):
    a=12*pow(e,-1,p)%p;c=3*pow(a,10,p)%p
    cs=[0]*11
    for t in range(1,p):cs[ls[t]]+=eta[(t-c)%p]
    assert cs==[-44,20,84,36,132,-28,-20,-112,-46,139,-162]
    N=int(sp.resultant(sp.cyclotomic_poly(11,xx),1+sum(v*xx**j for j,v in enumerate(cs)),xx))
    assert N==9214226505370399939558913
    co=N//11**3
    assert co%11 and N==11**3*co
    P=lambda v:sp.Poly(v,xx,modulus=p)
    f=P(xx**11-c);zero=(P(1),P(0))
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
    def phi(A):
        u,v=A
        sig=(P(u.as_expr().subs(xx,xx*pow(z11,-1,p))).monic(),P(v.as_expr().subs(xx,xx*pow(z11,-1,p))))
        return add(A,neg(sig))
    def point(U,Y):
        x0=a*U%p;y0=3*pow(a,5,p)*Y%p
        assert (y0*y0-pow(x0,11,p)+c)%p==0
        return P(xx-x0),P(y0)
    def ev(Y):
        aa=3*e*pow(4,-1,p)%p
        return logs[pow((Y-theta)*pow(pow(aa,5,p),-1,p)%p,q,p)]
    Yp=-(X+2)*pow(X-2,-1,p)%p
    assert ev(Yp)==0
    PP=point(1,Yp)
    assert phi(phi(mul(co,PP)))==zero
    u,y,l=[(11,45119,4),(3,29648,9),(4,35448,4)][i]
    assert ev(y)==l
    RR=point(u,y);K=phi(phi(mul(co,RR)))
    assert K!=zero and phi(K)==zero
    Ks=[mul(k,K) for k in range(11)]
    assert len({str(x) for x in Ks})==11
    row=[]
    for t,us,tr in samples:
        Y=(t-X)*pow(t+X,-1,p)%p
        assert ev(Y)==0
        D=add(point(us[i],Y),neg(PP))
        proj=mul(co,D)
        assert phi(phi(proj))==zero
        row.append(Ks.index(phi(proj))*l%11)
    assert row==[10,4,8,7]
    out.append(row)
u=1
for j in range(1,11):
    u=u*pow((1-z3*pow(z11,j,p))*pow(1-z3*z3*pow(z11,j,p),-1,p)%p,j,p)%p
assert u==90980 and logs[pow(u,q,p)]==7
print('PASS',{'p':p,'order':N,'v11':[3,3,3],'second_vectors':list(zip(*out)),'abelian_log':7})
