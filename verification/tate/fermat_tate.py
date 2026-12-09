"""Tate classes of the Fermat sextic fourfold X: sum_{i=0}^5 x_i^6 = 0 over F_p.

Checks, by exact Gauss sums (complex floating with tolerance 1e-6, q <= 169),
that for p = 1 mod 6 the Frobenius eigenvalue j(a) = q^{-1} prod g(chi^{a_i})
on the character a in {1..5}^6, sum a = 0 mod 6, satisfies
    j(a)/q^2 is a root of unity  <=>  sum a_i = 18  (Hodge type (2,2)),
so Tate rank over F_pbar = Hodge rank = #{a : sum a = 18} (+1 for h^2).
For p = 5 mod 6 every j(a) over F_{p^2} equals q^2 (supersingular).
"""
import cmath, itertools, sys
from sympy import primitive_root

def chars():
    return [a for a in itertools.product(range(1,6),repeat=6) if sum(a)%6==0]

def gauss(p, f=1):
    # work over F_q, q=p^f with f in {1,2}; build F_q arithmetic
    q=p**f
    if f==1:
        g=primitive_root(p); el=list(range(p))
        mul=lambda x,y:x*y%p; add=lambda x,y:(x+y)%p; tr=lambda x:x
        gen=g
    else:
        # F_{p^2}=F_p[s]/(s^2-d), d nonsquare
        d=next(i for i in range(2,p) if pow(i,(p-1)//2,p)==p-1)
        el=[(x,y) for y in range(p) for x in range(p)]
        mul=lambda u,v:((u[0]*v[0]+d*u[1]*v[1])%p,(u[0]*v[1]+u[1]*v[0])%p)
        tr=lambda u:2*u[0]%p
        def order(u):
            k,w=1,u
            while w!=(1,0): w=mul(w,u);k+=1
            return k
        gen=next(u for u in el if u!=(0,0) and order(u)==q-1)
    one=1 if f==1 else (1,0)
    logs={};w=one
    for k in range(q-1): logs[w]=k; w=mul(w,gen)
    zp=cmath.exp(2j*cmath.pi/p)
    G={}
    for a in range(1,6):
        s=0
        for x,k in logs.items():
            s+=cmath.exp(2j*cmath.pi*a*k/6)*zp**tr(x)
        G[a]=s
    return q,G

def check(p):
    f=1 if p%6==1 else 2
    q,G=gauss(p,f)
    tate=0; bad=0
    for a in chars():
        j=1
        for ai in a: j*=G[ai]
        j/=q
        assert abs(abs(j)-q**2)<1e-6*q**2
        u=j/q**2
        isroot=any(abs(u**k-1)<1e-6 for k in (1,2,3,6))
        if isroot: tate+=1
        if f==1 and isroot!=(sum(a)==18): bad+=1
    return {'p':p,'q':q,'characters':len(chars()),'tate':tate,
            'hodge22':sum(1 for a in chars() if sum(a)==18),'mismatch':bad}

if __name__=='__main__':
    for p in map(int,sys.argv[1:] or [5,7,11,13]):
        print(check(p))
