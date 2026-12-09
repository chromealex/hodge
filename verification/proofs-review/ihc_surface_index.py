# Independent recomputation of IHC-2: index of <lines, Aoki-Shioda (2,3)-curves, h> in NS of the Fermat sextic surface.
# Model: H_2(S)/Zh = Hom(Lambda,Z), Lambda = image of Pham module R (basis t^e delta, e in {0..4}^3).
# phi_Z(e) = C * sum_gamma J_Z[gamma] zeta^{e.a'} prod_i Gamma(a_i/6)(zeta^{a_i}-1), a = gamma+1 (Villaflor periods).
import itertools, numpy as np, sympy as sp, cypari2
from mpmath import mp, gamma as Gm, exp, pi, mpc, mpf
mp.dps=30
pari=cypari2.Pari(); pari.allocatemem(2*10**9)
X=sp.symbols('x0:4'); z=(sp.sqrt(3)+sp.I)/2; zeta=exp(2j*pi/6)
def jac(forms):
    M=sp.Matrix([[sp.diff(f,x) for x in X] for f in forms]); det=sp.expand(M.det(method='berkowitz'))
    return {m:complex(sp.N(c,30)) for m,c in sp.Poly(det,*X).terms() if max(m)<5}
E=list(itertools.product(range(5),repeat=3))
def phi(J):
    out=[]
    for e in E:
        s=mpc(0)
        for g,c in J.items():
            a=[gi+1 for gi in g]; pr=mpc(1)
            for ai in a: pr*=Gm(mpf(ai)/6)*(zeta**ai-1)
            s+=mpc(c)*pr*zeta**sum(ei*ai for ei,ai in zip(e,a[1:]))
        out.append(s)
    return out
def lineforms(i,j,k,l):
    f=[X[i]-z*X[j], sum(X[i]**(5-r)*(z*X[j])**r for r in range(6)), X[k]-z*X[l], sum(X[k]**(5-r)*(z*X[l])**r for r in range(6))]
    assert sp.expand(f[0]*f[1]+f[2]*f[3]-sum(x**6 for x in X))==0
    return f
rho=sp.root(2,3); I=sp.I; x0,x1,x2,x3=X
AS=[x0**2-rho*x1*x2, x0**4+rho*x0**2*x1*x2+rho**2*x1**2*x2**2, x1**3+x2**3+I*x3**3, x1**3+x2**3-I*x3**3]
assert sp.expand(AS[0]*AS[1]+AS[2]*AS[3]-sum(x**6 for x in X))==0
base=phi(jac(lineforms(0,1,2,3))); C=max(base,key=abs)
def toint(v):
    w=[x/C for x in v]; r=[int(round(float(x.real))) for x in w]
    assert max(abs(complex(x)-ri) for x,ri in zip(w,r))<1e-8; return r
def perm_sign(p):
    p=list(p); s=1
    for i in range(len(p)):
        while p[i]!=i: j=p[i]; p[i],p[j]=p[j],p[i]; s=-s
    return s
def permJ(J,pi_):
    s=perm_sign(pi_); out={}
    for g,c in J.items():
        h=[0]*4
        for i in range(4): h[pi_[i]]=g[i]
        out[tuple(h)]=s*c
    return out
def full(v):
    T=np.array(v,dtype=object).reshape(5,5,5); F=np.zeros((6,6,6),dtype=object)
    F[:5,:5,:5]=T
    for ax in range(3):
        idx=[slice(None)]*3; idx[ax]=5
        sl=[slice(None)]*3; sl[ax]=slice(0,5)
        F[tuple(idx)]=-F[tuple(sl)].sum(axis=ax)
    return F
gens={'line':[],'AS':[]}
Jl=jac(lineforms(0,1,2,3))
for pi_ in itertools.permutations(range(4)):
    gens['line'].append(toint(phi(permJ(Jl,pi_))))
JA=jac(AS)
for pi_ in itertools.permutations(range(4)):
    gens['AS'].append(toint(phi(permJ(JA,pi_))))
pts=list(itertools.product(range(6),repeat=3))
def rows(sel):
    R=[]
    for s in sel:
        for v in gens[s]:
            F=full(v)
            for g in pts: R.append([int(x) for x in np.roll(F,g,axis=(0,1,2)).ravel()])
    return R
for sel in (['line'],['line','AS']):
    R=rows(sel)
    Mt=pari.matrix(216,len(R),[R[j][i] for i in range(216) for j in range(len(R))])
    H=pari.mathnf(Mt)          # 216 x r basis of the lattice (columns)
    d=[int(x) for x in pari.matsnf(H) if int(x)!=0]
    from collections import Counter
    print(sel,'rank',len(d),'invariants',sorted(Counter(d).items()))
