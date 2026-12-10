"""Supercongruence-lattice test for z0 in a real quadratic field K=Q(sqrt d).
Unknown (a,b,c) in K^3 -> x in Z^6 (a=x0+x1*w, ...), w = sqrt(d).
For split p and each root s of s^2=d mod p^2: sum_k (x_{2k}+x_{2k+1}s) S_k(z0_s) == 0 mod p^2."""
from math import gcd, log10, isqrt
from fpylll import IntegerMatrix, LLL
def sqrt_mod_p2(d, p):
    d%=p
    s=next((t for t in range(1,p) if (t*t-d)%p==0), None)
    if s is None: return None
    M=p*p; dd=d
    # Hensel lift with original d mod p^2
    return s
def hensel(d, p, s):
    M=p*p
    t=((d - s*s)//1)%M
    s2=(s + t*pow(2*s,-1,M))%M
    assert (s2*s2-d)%M==0
    return s2
def trunc(bmod, z, M, p):
    S0=S1=S2=0
    zn=1
    for n in range(p):
        t=bmod[n]*zn%M
        S0=(S0+t)%M; S1=(S1+t*n)%M; S2=(S2+t*n*n)%M
        zn=zn*z%M
    return S0,S1,S2
def qtest(b, d, A, B, C, primes, W=10**70):
    """z0=(A+B sqrt d)/C. returns (vector x in Z^6, score) or None"""
    conds=[]
    for p in primes:
        if (d%p)==0 or C%p==0: continue
        s=sqrt_mod_p2(d,p)
        if s is None: continue
        M=p*p
        bm=[x%M for x in b[:p]]
        for ss in (hensel(d,p,s), (-hensel(d,p,s))%M):
            num=(A+B*ss)%M
            if num%p==0: continue
            z=num*pow(C,-1,M)%M
            S=trunc(bm,z,M,p)
            if all(x%p==0 for x in S): continue
            row=[]
            for k in range(3): row += [S[k]%M, S[k]*ss%M]
            conds.append((row,M))
    m=len(conds)
    if m<8: return None
    D=6
    Am=IntegerMatrix(D+m,D+m)
    for i in range(D):
        Am[i,i]=1
        for j,(row,M) in enumerate(conds): Am[i,D+j]=row[i]*W
    for j,(row,M) in enumerate(conds): Am[D+j,D+j]=M*W
    LLL.reduction(Am)
    best=None
    for i in range(D+m):
        if all(Am[i,D+j]==0 for j in range(m)):
            v=[Am[i,t] for t in range(D)]
            if any(v):
                nv=max(abs(x) for x in v)
                if best is None or nv<best[1]: best=(v,nv)
    if best is None: return None
    Nd=sum(log10(M) for _,M in conds)
    return best[0], log10(max(best[1],1))/(Nd/D), m
