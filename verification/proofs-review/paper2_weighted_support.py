# Independent check of paper2 Thm B: |Pi| for (d;w)=(9;2,2,2,1,1,1),(15;4,4,4,1,1,1) and support of the triple surface.
import mpmath as mp, sys
from sympy import symbols, Matrix, Poly, expand, I, Float, div
from itertools import product, permutations
from math import gcd
mp.mp.dps=60
x=symbols('x0:6')
def Q(u,v,w): return u**2+v**2+w**2-u*v-v*w-w*u
for k in (3,5):
    d=3*k; m=(k-1,)*3+(1,)*3
    A=[a for a in product(range(1,d),repeat=6) if sum(a)%d==0]
    M=[tuple(j*mm%d for mm in m) for j in range(d)]
    def pure(a):
        for mm in M:
            b=tuple((a[i]+mm[i])%d for i in range(6))
            if 0 in b: continue
            if sum(b)!=3*d: return False
        return True
    units=[u for u in range(1,d) if gcd(u,d)==1]
    Aset=set(A)
    Pi=set(a for a in A if all(pure(tuple(u*v%d for v in a)) for u in units))
    # triple surface at t=0: 3(U^k+V^k) = (U-lam V) B3 with lam^k=-1
    lam=Float(mp.re(mp.exp(1j*mp.pi/k)),60)+I*Float(mp.im(mp.exp(1j*mp.pi/k)),60)
    a,b,c=[x[i]**k for i in range(3)]; e,f,g=[x[i]**k for i in range(3,6)]
    U=x[0]*x[1]*x[2]; V=x[3]*x[4]*x[5]
    B3=3*sum(U**(k-1-j)*(lam*V)**j for j in range(k))   # (U^k-(lam V)^k)/(U-lam V), and (lam V)^k=-V^k
    L=[a+b+c,Q(a,b,c),e+f+g,Q(e,f,g),U-lam*V,B3]
    Fd=sum(v**d for v in x)
    res=Poly(expand(Fd-(L[0]*L[1]+L[2]*L[3]+L[4]*L[5])),*x)
    print('d',d,'identity residual',max(abs(complex(cf)) for cf in res.coeffs()) if not res.is_zero else 0)
    J=Matrix([[fn.diff(v) for v in x] for fn in L])
    # block structure: rows 0,1 depend on x0..2, rows 2,3 on x3..5 -> Laplace along first four rows is cheap for sympy berkowitz anyway
    D=expand(J.det(method='berkowitz'))
    S=set()
    for mono,cf in Poly(D,*x).terms():
        if max(mono)<=d-2 and abs(complex(cf))>1e-25: S.add(tuple(ee+1 for ee in mono))
    cov=set()
    for s1 in permutations(range(3)):
        for s2 in permutations(range(3,6)):
            s=list(s1)+list(s2)
            cov|=set(tuple(a_[s[i]] for i in range(6)) for a_ in S)
    print('d',d,'|Pi|',len(Pi),'support',len(S),'orbit under S3xS3',len(cov),'subset of Pi',cov<=Pi,'== Pi',cov==Pi)
    sys.stdout.flush()
