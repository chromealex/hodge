# independent 17-saturation check of the orbit of u at several split primes q
import random, sys
from sympy import isprime, discrete_log, Matrix, primitive_root
def inv(a,q): return pow(a,q-2,q)
def add(P,Q,q):
    if P is None: return Q
    if Q is None: return P
    x1,y1=P;x2,y2=Q
    if x1==x2:
        if (y1+y2)%q==0: return None
        l=(3*x1*x1-1)*inv(2*y1,q)%q
    else: l=(y2-y1)*inv(x2-x1,q)%q
    x3=(l*l-x1-x2)%q; return (x3,(l*(x1-x3)-y1)%q)
def mul(k,P,q):
    R=None
    while k:
        if k&1: R=add(R,P,q)
        P=add(P,P,q); k>>=1
    return R
def sqrt_mod(a,q):
    from sympy import sqrt_mod as s; return s(a,q)
def run(q):
    i=sqrt_mod(q-1,q); s2=sqrt_mod(2,q)
    if i is None or s2 is None: return None
    # find full 17-torsion: random points times cofactor
    N=None
    # count points via brute? use group order from Frobenius: q=a^2+b^2 ; try candidates
    from sympy.ntheory import factorint
    cands=[]
    for a in range(1,int(q**0.5)+2):
        b2=q-a*a
        if b2<0: break
        b=int(b2**0.5)
        if b*b==b2: cands += [q+1-2*a, q+1+2*a, q+1-2*b, q+1+2*b]
    def rndpt():
        while True:
            x=random.randrange(q); r=(x**3-x)%q
            y=sqrt_mod(r,q)
            if y is not None: return (x,y)
    pt=rndpt()
    Ns=[n for n in set(cands) if mul(n,pt,q) is None]
    pt2=rndpt(); Ns=[n for n in Ns if mul(n,pt2,q) is None]
    if len(Ns)!=1: return None
    N=Ns[0]
    if N%289: return None
    def eig(lam):
        for _ in range(50):
            R=mul(N//17**(N.bit_length()) if False else N, rndpt(), q)
            R=rndpt()
            m=N
            while m%17==0: m//=17
            R=mul(m,R,q)
            if R is None: continue
            # reduce to order 17
            while mul(17,R,q) is not None: R=mul(17,R,q)
            # project to eigenspace: [i]R = (-x, i y)
            iR=lambda S: None if S is None else ((-S[0])%q, i*S[1]%q)
            # eigenprojector onto lambda: S = [i]R - mu R where mu other eigenvalue
            mu = 4 if lam==13 else 13
            S=add(iR(R), mul(17-mu,R,q) if mu%17 else None, q)
            if S is None: continue
            if iR(S)==mul(lam,S,q): return S
        return None
    P=eig(13); Qp=eig(4)
    if P is None or Qp is None: return None
    T=(i,(1-i)%q); Tp=((1+s2)%q, s2*(1+s2)%q); Tm=((1-s2)%q, (-s2*(1-s2))%q)
    f=lambda R: (R[1]-(1-i)+2*(R[0]-i)*inv((1-i)%q,q))%q
    v=[1]*17
    mP=[None]+[mul(a,P,q) for a in range(1,17)]; mQ=[None]+[mul(b,Qp,q) for b in range(1,17)]
    for a in range(1,17):
        for b in range(1,17):
            for e,Te in ((1,Tp),(-1,Tm)):
                c=pow(a,9,17)*pow(b,8,17)*e%17
                R=add(add(mP[a],mQ[b],q),Te,q)
                val=f(R); assert val!=0
                v[c]=v[c]*val%q
    if (q-1)%289: return None
    g=primitive_root(q)
    gg=pow(g,(q-1)//289,q)
    logs=[]
    for j in range(8):
        c=pow(3,j,17); x=v[c]*inv(v[(-c)%17],q)%q
        y=pow(x,(q-1)//289,q)
        logs.append(discrete_log(q,y,gg)%289)
    U=logs+[(-l)%289 for l in logs]
    M=Matrix(8,8,lambda j,k:U[(j+k)%16])
    d=int(M.det())%289
    return N,logs,d
random.seed(1)
found=0
q=1
while found<6:
    q+=1156
    if not isprime(q): continue
    r=run(q)
    if r: 
        N,logs,d=r; found+=1
        print(q,"#E=",N,"logs",logs,"det mod 289 =",d,"v17:", 0 if d%17 else (1 if d else ">=2"))
