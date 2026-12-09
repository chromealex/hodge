# Exact check of Psi_p(Y)^(N^2) == z([N]X)/Psi_N(X) = -phi_N(X)/omega_N(X) mod p-th powers in F_q^*.
import sys; sys.setrecursionlimit(100000)
A,B=-1156,0
def psitab(x,y,n,mod=None):
    memo={}
    red=(lambda v: v%mod) if mod else (lambda v:v)
    def inv2y(v):
        if mod: return v*pow(2*y,-1,mod)%mod
        q,r=divmod(v,2*y); assert r==0; return q
    def f(k):
        if k in memo: return memo[k]
        if k<0: r=-f(-k)
        elif k==0: r=0
        elif k==1: r=1
        elif k==2: r=2*y
        elif k==3: r=3*x**4+6*A*x**2+12*B*x-A**2
        elif k==4: r=4*y*(x**6+5*A*x**4+20*B*x**3-5*A**2*x**2-4*A*B*x-8*B**2-A**3)
        elif k%2:
            t=k//2; r=f(t+2)*f(t)**3-f(t-1)*f(t+1)**3
        else:
            t=k//2; r=inv2y((f(t+2)*f(t-1)**2-f(t-2)*f(t+1)**2)*f(t))
        r=red(r); memo[k]=r; return r
    return f
def ecadd(P,Q,q):
    if P is None: return Q
    if Q is None: return P
    (x,y),(u,v)=P,Q
    if x==u and (y+v)%q==0: return None
    s=((3*x*x+A)*pow(2*y,-1,q) if x==u else (v-y)*pow(u-x,-1,q))%q
    xx=(s*s-x-u)%q; return (xx,(s*(x-xx)-y)%q)
def ecmul(P,n,q):
    R=None
    while n:
        if n&1: R=ecadd(R,P,q)
        P=ecadd(P,P,q); n>>=1
    return R
def card(q):
    return 1+sum(1+pow((x**3+A*x)%q,(q-1)//2,q) if (x**3+A*x)%q else 1 for x in range(q)) if False else 1+sum((1 if (x**3+A*x)%q==0 else (2 if pow((x**3+A*x)%q,(q-1)//2,q)==1 else 0)) for x in range(q))
isprime=lambda n: n>1 and all(n%k for k in range(2,int(n**.5)+1))
tot=ok=0
for q in range(13,700):
    if not isprime(q) or q%4!=1 or q==17: continue
    N=card(q)
    for p in [5,7,11,13,19,23,29,31,37,41,43]:
        if (q-1)%(2*p) or N%p==0: continue
        for (x0,y0) in [(-16,120),(-2,48)]:
            R=(x0%q,y0%q)
            f=psitab(x0,y0,N)
            psN=f(N); om=(f(N+2)*f(N-1)**2-f(N-2)*f(N+1)**2)
            # omega_N = om/(4y); phi_N = x psi^2 - psi_{N+1}psi_{N-1}
            ph=x0*psN**2-f(N+1)*f(N-1)
            num=-ph*4*y0; den=om
            # strip common powers of q
            v=0
            while num%q==0 and den%q==0: num//=q; den//=q
            assert num%q and den%q, (p,q,'nonunit')
            rhs=num*pow(den,-1,q)%q
            Y=ecmul(R,pow(p,-1,N),q); assert ecmul(Y,p,q)==R
            lhs=psitab(Y[0],Y[1],p,q)(p)%q
            k=(q-1)//p
            good=pow(lhs,N*N*k,q)==pow(rhs,k,q)
            tot+=1; ok+=good
            if not good: print('FAIL',p,q,N,(x0,y0))
print('checked',tot,'ok',ok)
