import itertools, math, sys
from tpoly import TP, jacdet, roots
def Pi_mono(d,ms):
    A=[a for a in itertools.product(range(1,d),repeat=6) if sum(a)%d==0]
    M={tuple([0]*6)}
    while True:
        new={tuple((x+y)%d for x,y in zip(m,g)) for m in M for g in ms}|M
        if new==M: break
        M=new
    def pure(a):
        return all(sum(c)==3*d for c in (tuple((x+y)%d for x,y in zip(a,m)) for m in M) if 0 not in c)
    units=[u for u in range(1,d) if math.gcd(u,d)==1]
    return {a for a in A if all(pure(tuple(u*x%d for x in a)) for u in units)}
for k in (3,5):
    d=3*k; p=TP.p=1021; TP.E=d-2
    Pi=Pi_mono(d,[(k-1,)*3+(1,)*3])
    X=[TP.var(i) for i in range(6)]
    def Q(u,v,w): return u*u+v*v+w*w-u*v-v*w-w*u
    sup=set()
    for lam in roots(lambda z:pow(z,k,p)+1,p):
        TP.trunc=False
        a,b,c,e,f,g=[x**k for x in X]; U=X[0]*X[1]*X[2]; V=X[3]*X[4]*X[5]
        As=[a+b+c,e+f+g,U-lam*V]
        Bs=[Q(a,b,c),Q(e,f,g),3*sum((U**(k-1-j)*(lam**j%p)*V**j for j in range(k)),TP())]
        F=sum((x**d for x in X),TP())
        assert (F-sum((x*y for x,y in zip(As,Bs)),TP())).d=={}
        TP.trunc=True
        D=jacdet([As[0],Bs[0],As[1],Bs[1],As[2],Bs[2]])
        sup|={tuple(x+1 for x in key) for key in D.d}
    G=[s for s in itertools.permutations(range(6)) if set(s[:3])=={0,1,2}]
    orb={tuple(a[s[i]] for i in range(6)) for a in sup for s in G}
    print("d",d,"|Pi|",len(Pi),"orbit",len(orb),"subset",orb<=Pi,"equal",orb==Pi)
