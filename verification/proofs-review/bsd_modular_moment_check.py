# Own checks for BSD 55b4db9 (modular moment): closed form (5) for W, Fourier decomposition (6),
# integrality of G coefficients and conjugation symmetry, anticyclotomic local types.
import cmath, itertools
from math import gcd
def W(m,x): h=(m-1)//2; return sum(j*j*x**j for j in range(-h,h+1))
bad=0
for m in range(3,80,2):
    h=(m-1)//2
    for k in range(1,m):
        x=cmath.exp(2j*cmath.pi*k/m)
        if abs(W(m,x)-(-m*x**(-h)*(1+x)/(1-x)**2))>1e-8: bad+=1
print('W closed form mismatches:',bad)
def jac(a,n):  # Jacobi symbol (a/n), n odd positive
    a%=n; r=1
    while a:
        while a%2==0:
            a//=2
            if n%8 in (3,5): r=-r
        a,n=n,a
        if a%4==3 and n%4==3: r=-r
        a%=n
    return r if n==1 else 0
def primary(a,b): return a%2==1 and b%2==0 and (a+b)%4==1
for q,m in [(29,7),(41,5),(61,15),(197,49)]:
    bq=next(b for b in range(q) if (b*b+1)%q==0)
    g=next(g for g in range(2,q) if all(pow(g,(q-1)//r,q)!=1 for r in range(2,q) if (q-1)%r==0 and all(r%s for s in range(2,r))))
    dlog={pow(g,e,q):e for e in range(q-1)}
    B=1600; F={}
    for a in range(-41,42):
        for b in range(-41,42):
            n=a*a+b*b
            if n==0 or n>B or not primary(a,b) or gcd(n,68*q)!=1: continue
            psi=jac(34,n)*complex(a,b)
            lam=(dlog[(a+bq*b)%q]-dlog[(a-bq*b)%q])%m
            F.setdefault(lam,{}); F[lam][n]=F[lam].get(n,0)+psi
    h=(m-1)//2; w=lambda j: (((j+h)%m)-h)**2
    G={}
    for j,Fj in F.items():
        for n,c in Fj.items(): G[n]=G.get(n,0)+w(j)*c
    nonint=sum(1 for c in G.values() if abs(c.imag)>1e-9 or abs(c.real-round(c.real))>1e-9)
    conj=all(abs(F.get((-j)%m,{}).get(n,0)-F[j][n].conjugate())<1e-9 for j in F for n in F[j])
    # rational integers a in Z: lambda(a)=0
    print(q,m,'G coeffs non-integer:',nonint,'conj symmetry:',conj,'nonzero G coeffs',sum(1 for c in G.values() if abs(c)>1e-9))
