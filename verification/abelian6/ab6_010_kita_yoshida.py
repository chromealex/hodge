"""AB6-010 independent check: det_K H via Kita-Yoshida twisted intersection numbers (no topological model). Run: python3 ab6_010_kita_yoshida.py 0 1 (variant alpha=+1; "1 1" gives alpha=-1, same result).
import sys, itertools
from math import gcd
import mpmath as mp
import sympy as sp
from fractions import Fraction
mp.mp.dps=60
KSUB={7:[1,2,4],14:[1,9,11],9:[1,4,7],18:[1,7,13]}
def units(n): return [u for u in range(1,n) if gcd(u,n)==1]
def gram(d0,d1,d2,variant):
    G11=-(1-d0*d1)/((1-d0)*(1-d1)); G22=-(1-d1*d2)/((1-d1)*(1-d2))
    al=1 if variant==0 else -1
    G12=al*d1/(d1-1); G21=al/(d1-1)
    return [[G11,G12],[G21,G22]]
def run(n,a,variant,sgn):
    U=units(n); z=lambda k: mp.e**(2j*mp.pi*k/n)
    # basis vectors: (a_pow, i) for a_pow in 0..5, i in {1,2}; component in V_j: coefficient vector over Delta_1,Delta_2
    def comp(apow,i,j):
        d=[z(sgn*j*x) for x in a]
        c=z(j*apow)*(1-d[i-1])*(1-d[i])
        v=[0,0]; v[i-1]=c; return v
    B=[(ap,i) for ap in range(6) for i in (1,2)]
    E=mp.matrix(12,12)
    for p,(ap,i) in enumerate(B):
        for q,(bp,k) in enumerate(B):
            s=0
            for j in U:
                dj=[z(sgn*j*x) for x in a]
                G=gram(dj[0],dj[1],dj[2],variant)
                x=comp(ap,i,j); y=comp(bp,k,(n-j))
                s+=sum(x[r]*G[r][c]*y[c] for r in range(2) for c in range(2))
            E[p,q]=s
    # rationality / antisymmetry
    imax=max(abs(mp.im(E[p,q])) for p in range(12) for q in range(12))
    Er=[[Fraction(str(mp.nstr(mp.re(E[p,q]),40))).limit_denominator(10**6) for q in range(12)] for p in range(12)]
    anti=all(Er[p][q]==-Er[q][p] for p in range(12) for q in range(12))
    sym=all(Er[p][q]==Er[q][p] for p in range(12) for q in range(12))
    Em=sp.Matrix(12,12,lambda p,q: sp.Rational(Er[p][q].numerator,Er[p][q].denominator))
    if not anti:
        return dict(imax=float(imax),anti=False,sym=sym)
    # sigma action on basis: sigma*(sigma^ap Z_i) = sigma^(ap+1) Z_i ; sigma^6 via min poly of zeta_n (degree 6)
    x=sp.symbols('x'); Phi=sp.Poly(sp.cyclotomic_poly(n,x),x).all_coeffs()  # leading first, degree 6
    T=sp.zeros(12)
    for col,(ap,i) in enumerate(B):
        if ap<5: T[B.index((ap+1,i)),col]=1
        else:
            # sigma^6 = -sum_{k<6} c_k sigma^k
            cs=Phi[::-1]  # c_0..c_6
            for k in range(6): T[B.index((k,i)),col]=-cs[k]
    # E here is pairing on homology basis; use it as alternating form, T acts
    assert (T.T*Em*T-Em)==sp.zeros(12), 'not invariant'
    if n in (9,18): k=n//3; io=T**k-T.inv()**k
    else:
        z7=T**(n//7); io=sum((z7**e for e in (1,2,4)),sp.zeros(12))-sum((z7**e for e in (3,5,6)),sp.zeros(12))
    d=(io*io)[0,0]
    basis=[];cols=[]
    for i in range(12):
        e=sp.eye(12)[:,i]
        if sp.Matrix.hstack(*(cols+[e,io*e])).rank()==len(cols)+2: basis.append(e);cols+=[e,io*e]
        if len(basis)==6: break
    r=sp.sqrt(d)
    H=sp.Matrix(6,6,lambda i,j:((io*basis[i]).T*Em*basis[j])[0,0]+r*(basis[i].T*Em*basis[j])[0,0])
    det=sp.Rational(sp.nsimplify(sp.N(sp.radsimp(sp.expand(H.det())),80),rational=True))
    import numpy as np
    w=np.linalg.eigvalsh(np.array(H.evalf(30).tolist(),dtype=complex))
    # per-j signature of i*G check vs hodge numbers
    return dict(imax=float(imax),anti=True,det=det,fac=sp.factorint(det),sig=(int(sum(w>0)),int(sum(w<0))))
fams=[(9,(1,1,1,6)),(9,(1,1,2,5)),(14,(1,1,1,11)),(14,(1,1,2,10)),(14,(1,1,3,9)),(14,(1,1,5,7)),(14,(1,2,5,6)),(18,(1,1,1,15)),(18,(1,1,4,12)),(18,(1,1,5,11)),(18,(1,2,4,11)),(18,(1,4,4,9)),(18,(1,4,5,8))]
variant=int(sys.argv[1]); sgn=int(sys.argv[2])
for n,a in fams:
    print(n,a,run(n,a,variant,sgn),flush=True)
