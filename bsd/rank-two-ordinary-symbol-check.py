#!/usr/bin/env python3
"""Exact level-32 modular-symbol replay; requires Python 3 and sympy."""
import math
import sympy as s
from fractions import Fraction as Q
from functools import lru_cache

N=32
def canon(c,d):
    return min(((c*u)%N,(d*u)%N) for u in range(1,N,2))
P=sorted({canon(c,d) for c in range(N) for d in range(N)
          if math.gcd(math.gcd(c,d),N)==1})
ix={v:i for i,v in enumerate(P)}
def idx(c,d):
    return ix[canon(c,d)]
def row(terms):
    v=[0]*len(P)
    for i,k in terms: v[i]+=k
    return v
@lru_cache(maxsize=500000)
def path(r):
    if r is None: return []
    a,b=r.numerator,r.denominator
    h0,h1,k0,k1=0,1,1,0
    out=[]
    while b:
        q,a,b=a//b,b,a%b
        h,k=q*h1+h0,q*k1+k0
        det=h*k1-h1*k
        assert abs(det)==1
        out.append(idx(det*k,k1))
        h0,h1,k0,k1=h1,h,k1,k
    return out

# SL2(Z) representatives of the 48 cosets.
reps={}
for c in range(-N,N+1):
    for d in range(-N,N+1):
        if math.gcd(c,d)!=1: continue
        k=idx(c,d)
        if k not in reps:
            if d==0: a,b=0,-c
            else:
                a=pow(c,-1,abs(d)) if abs(d)>1 else 0
                b=-a
                a=(1+b*c)//d
            assert a*d-b*c==1
            reps[k]=(a,b,c,d)
rows=[]
for i,(c,d) in enumerate(P):
    rows += [row([(i,1),(idx(d,-c),1)]),
             row([(i,1),(idx(d,-c-d),1),(idx(-c-d,c),1)]),
             row([(i,1),(idx(-c,d),-1)])]
    a,b,c,d=reps[i]
    terms=[]
    # T_3 = sum of the three upper triangular representatives and diag(3,1).
    for u,v,w in [(1,j,3) for j in range(3)]+[(3,0,1)]:
        for x,y,sgn in [(a,c,1),(b,d,-1)]:
            r=Q(u*x+v*y,w*y) if y else None
            terms += [(k,sgn) for k in path(r)]
    rows.append(row(terms))
mat=s.Matrix(rows)
ns=mat.nullspace()
assert len(P)==48 and len(ns)==1
den=s.ilcm(*[z.q for z in ns[0]])
vec=[int(z*den) for z in ns[0]]
def symbol(r):
    return sum(vec[k] for k in path(r))
assert abs(symbol(Q(0)))==1
if symbol(Q(0))==-1: vec=[-z for z in vec]
assert mat*s.Matrix(vec)==s.zeros(mat.rows,1)
@lru_cache(None)
def character(D):
    disc=D if D%4==1 else 4*D
    return disc,[(u,int(s.kronecker_symbol(disc,u))) for u in range(disc)
                 if math.gcd(u,disc)==1]
def twist(D,r):
    disc,chi=character(D)
    return sum(v*symbol(r+Q(u,disc)) for u,v in chi)
def run(D,p,n):
    assert s.isprime(p) and p>2 and D%p!=0
    ap=-sum(int(s.legendre_symbol((x**3-D*D*x)%p,p)) for x in range(p))
    assert ap%p
    M=p**n
    pp=M*p
    alpha=next(a for a in range(M) if a%p==ap%p and (a*a-ap*a+p)%M==0)
    inv=pow(alpha,-1,M)
    logmap={pow(1+p,j,pp):j for j in range(M)}
    assert len(logmap)==M
    classes=[0]*M
    for a in range(1,pp):
        if a%p==0: continue
        j=logmap[pow(a,p-1,pp)]*pow(p-1,-1,M)%M
        val=(pow(inv,n+1,M)*twist(D,Q(a,pp))
             -pow(inv,n+2,M)*twist(D,Q(a,M)))%M
        classes[j]=(classes[j]+val)%M
    moments=[sum(a*[1,j,j*(j-1)//2][i] for j,a in enumerate(classes))%M
             for i in range(3)]
    return ap,alpha,classes,moments

def main():
    print("Manin cosets",len(P),"nullity",len(ns),"symbol at zero",symbol(Q(0)))
    for D,p,expected in [(34,5,[3,8]),(210,13,[8,60])]:
        assert twist(D,Q(0))==0
        levels=[run(D,p,n) for n in (1,2)]
        for n,(ap,alpha,classes,moments) in enumerate(levels,1):
            assert moments==[0,0,expected[n-1]]
            print("D",D,"p",p,"level",n,"a_p",ap,"alpha",alpha,"moments",moments)
            if n==1: print("measure bins",classes)
        folded=[sum(levels[1][2][i::p])%p for i in range(p)]
        assert folded==levels[0][2]
        print("compatible bins",p)
    print("PASS: actual ordinary modular-symbol moments in fixed integral normalization")
if __name__=="__main__":
    main()
