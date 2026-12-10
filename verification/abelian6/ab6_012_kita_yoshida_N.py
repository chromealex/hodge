"""Hermitian discriminant of the new part of J(y^n = prod (x-b_i)^{a_i}) (N points incl. infinity, b on real line),
via Kita-Yoshida twisted intersection numbers. K = imaginary quadratic subfield given by subgroup KSUB of (Z/n)*."""
import sys, itertools
from math import gcd
import mpmath as mp, sympy as sp
from fractions import Fraction
mp.mp.dps=60
def units(n): return [u for u in range(1,n) if gcd(u,n)==1]
def gram(d,al=1):
    m=len(d)-2  # arcs Delta_1..Delta_m between d[i-1],d[i], i=1..m
    G=[[0]*m for _ in range(m)]
    for i in range(1,m+1):
        G[i-1][i-1]=-(1-d[i-1]*d[i])/((1-d[i-1])*(1-d[i]))
        if i<m:
            G[i-1][i]=al*d[i]/(d[i]-1); G[i][i-1]=al/(d[i]-1)
    return G
def run(n,a,KSUB,al=1):
    U=units(n); phi=len(U); N=len(a); m=N-2
    z=lambda k: mp.e**(2j*mp.pi*k/n)
    B=[(ap,i) for ap in range(phi) for i in range(1,m+1)]
    dim=len(B)
    D={j:[z(j*x) for x in a] for j in U}
    Gj={j:gram(D[j],al) for j in U}
    def comp(ap,i,j):
        d=D[j]; v=[0]*m; v[i-1]=z(j*ap)*(1-d[i-1])*(1-d[i]); return v
    E=[[None]*dim for _ in range(dim)]
    for p,(ap,i) in enumerate(B):
        for q,(bp,k) in enumerate(B):
            s=0
            for j in U:
                x=comp(ap,i,j); y=comp(bp,k,n-j); G=Gj[j]
                s+=x[i-1]*G[i-1][k-1]*y[k-1]
            assert abs(mp.im(s))<1e-40
            E[p][q]=Fraction(mp.nstr(mp.re(s),45)).limit_denominator(10**8)
    Em=sp.Matrix(dim,dim,lambda p,q: sp.Rational(E[p][q].numerator,E[p][q].denominator))
    assert Em.T==-Em
    x=sp.symbols('x'); cs=sp.Poly(sp.cyclotomic_poly(n,x),x).all_coeffs()[::-1]
    T=sp.zeros(dim)
    for col,(ap,i) in enumerate(B):
        if ap<phi-1: T[B.index((ap+1,i)),col]=1
        else:
            for k in range(phi): T[B.index((k,i)),col]=-cs[k]
    assert T.T*Em*T==Em
    # iota = sqrt(D) for K
    if n%3==0 and KSUB=='3':
        k=n//3; io=T**k-T.inv()**k
    elif n%4==0 and KSUB=='4':
        io=T**(n//4)            # i
    elif KSUB=='7':
        z7=T**(n//7); io=sum((z7**e for e in (1,2,4)),sp.zeros(dim))-sum((z7**e for e in (3,5,6)),sp.zeros(dim))
    d=(io*io)[0,0]; assert io*io==d*sp.eye(dim)
    basis=[];cols=[]
    for i in range(dim):
        e=sp.eye(dim)[:,i]
        if sp.Matrix.hstack(*(cols+[e,io*e])).rank()==len(cols)+2: basis.append(e);cols+=[e,io*e]
        if len(basis)==dim//2: break
    r=sp.sqrt(d); k=len(basis)
    H=sp.Matrix(k,k,lambda i,j:((io*basis[i]).T*Em*basis[j])[0,0]+r*(basis[i].T*Em*basis[j])[0,0])
    det=sp.Rational(sp.nsimplify(sp.N(sp.radsimp(sp.expand(H.det())),100),rational=True))
    import numpy as np
    w=np.linalg.eigvalsh(np.array(H.evalf(30).tolist(),dtype=complex))
    return int(d),det,(int(sum(w>0)),int(sum(w<0)))
def hilbert(a,b,p):
    a=sp.Rational(a); b=sp.Rational(b)
    def spl(x):
        v=sp.multiplicity(p,abs(x.p))-sp.multiplicity(p,x.q); u=x/sp.Integer(p)**v
        return v,(int(u.p)*pow(int(u.q),-1,p**3))%(p**3)
    al,u=spl(a); be,w=spl(b)
    if p!=2:
        eps=(-1)**(al*be*((p-1)//2)); ls=lambda t: sp.legendre_symbol(t%p,p)
        return eps*(ls(u)**be)*(ls(w)**al)
    e=lambda t:((t-1)//2)%2; om=lambda t:((t*t-1)//8)%2
    u%=8;w%=8
    return -1 if (e(u)*e(w)+al*om(w)+be*om(u))%2 else 1
def is_norm(q,D):
    q=sp.Rational(q)
    if q<=0: return False
    ps=set(sp.factorint(abs(q.p)))|set(sp.factorint(q.q))|{2,abs(D)}-{1}
    return all(hilbert(q,D,p)==1 for p in ps)
if __name__=='__main__':
    n=int(sys.argv[1]); K=sys.argv[2]; a=tuple(map(int,sys.argv[3].split(',')))
    D,det,sig=run(n,a,K)
    print(n,a,'K=Q(sqrt',D,') det',det,sp.factorint(det),'sig',sig,'SPLIT' if is_norm(-det if sig[0]%2 else det, D) else 'NON-SPLIT')
