# Reviewer check of AR144 sec.2 (weights 6-9 localization at the quadratic 11-adic place) and AR98/AR104 units.
# Own implementation: arithmetic in O_H/11 = F121[lam]/lam^10 (zeta11 = 1+lam), Galois projection
# prod_a g_a(v)^(a^-k mod 11), normalized by the constant term; the class of a pure weight-k element
# mod 11th powers is its depth-k coefficient (11th powers of units are constant mod lam^10).
from fractions import Fraction
import json, subprocess, sys
p=11; N=10
def fm(a,b): return ((a[0]*b[0]-a[1]*b[1])%p,(a[0]*b[1]+a[1]*b[0]-a[1]*b[1])%p)
def fa(a,b): return ((a[0]+b[0])%p,(a[1]+b[1])%p)
def fpow(a,n):
    r=(1,0)
    while n:
        if n&1: r=fm(r,a)
        a=fm(a,a); n>>=1
    return r
def finv(a): return fpow(a,119)
Z=(0,0); O=(1,0); om=(0,1); om2=(10,10)
def S(c): return [c]+[Z]*(N-1)
def sadd(a,b): return [fa(x,y) for x,y in zip(a,b)]
def smul(a,b):
    r=[Z]*N
    for i in range(N):
        if a[i]==Z: continue
        for j in range(N-i): r[i+j]=fa(r[i+j],fm(a[i],b[j]))
    return r
def sscal(a,c): return [fm(x,c) for x in a]
def spow(a,n):
    r=S(O)
    while n:
        if n&1: r=smul(r,a)
        a=smul(a,a); n>>=1
    return r
def sinv(a):
    # Newton-free: a = c(1+t), inverse = c^-1 * sum (-t)^i
    c=a[0]; ci=finv(c); t=sscal(a,ci); t[0]=Z
    r=S(O); q=S(O); mt=sscal(t,(p-1,0))
    for i in range(1,N): q=smul(q,mt); r=sadd(r,q)
    return sscal(r,ci)
from math import comb
def zeta_pow(a):  # (1+lam)^a
    return [((comb(a,i)%p),0) for i in range(N)]
def fr(x):
    x=Fraction(x); return (x.numerator*pow(x.denominator,p-2,p))%p
def poly_eval(coeffs, W):
    r=S(Z); Wp=S(O)
    for c in coeffs:
        r=sadd(r,sscal(Wp,(fr(c),0))); Wp=smul(Wp,W)
    return r
def project(vfun,k):
    # vfun(a) = g_a(v) as series; product over a of g_a(v)^(a^-k mod 11)
    r=S(O)
    for a in range(1,11):
        m=pow(a,(-k)%10,p) if False else pow(pow(a,p-2,p),k,p)
        r=smul(r,spow(vfun(a),m))
    r=sscal(r,finv(r[0]))
    return r
# AR104 witness unit u(W), W = X*zeta11
wit=json.load(open(sys.argv[1]))["coefficients"]
X=(0,3)   # quadratic place: X = 3*omega mod 11
Xs=(fm(X,om), fm(X,om2))   # cube roots X*omega, X*omega^2 (orientation as AR144)
def std(a):
    z=zeta_pow(a)
    return smul(poly_eval(wit, sscal(z,Xs[0])), sinv(poly_eval(wit, sscal(z,Xs[1]))))
def ab(a):
    z=zeta_pow(a)
    num=sadd(S(O), sscal(z,(p-1,0) if False else fm((p-1,0),om)))
    den=sadd(S(O), sscal(z,fm((p-1,0),om2)))
    return smul(num,sinv(den))
# AR98 mixed unit A/B with t = zeta+zeta^-1
Acoef=[[2,10,0,-6,-2],[-1,0,2,2,0],[1,0,-3,0,1]]   # a,b,c as polys in t
Bcoef=[[11,25,-31,-6,8],[-6,-13,19,3,-5]]
def tser(a):
    z=zeta_pow(a); zi=sinv(z); return sadd(z,zi)
def polyt(cs,t):
    r=S(Z); tp=S(O)
    for c in cs: r=sadd(r,sscal(tp,(c%p,0))); tp=smul(tp,t)
    return r
def AB(a,Xv):
    t=tser(a)
    A=sadd(sadd(polyt(Acoef[0],t), sscal(polyt(Acoef[1],t),Xv)), sscal(polyt(Acoef[2],t),fm(Xv,Xv)))
    B=sadd(polyt(Bcoef[0],t), sscal(polyt(Bcoef[1],t),Xv))
    return smul(A,sinv(B))
def mixed(a): return smul(AB(a,Xs[0]), sinv(AB(a,Xs[1])))
for k in [6,7,8,9]:
    out={}
    for name,f in ([("std",std),("ab",ab)] if k%2 else [("mixedAB",mixed),("ab",ab)]):
        P=project(f,k)
        low=[i for i in range(1,k) if P[i]!=Z]
        out[name]=P[k]; 
        print(f"k={k} {name}: depth-k coeff {P[k]}  lower nonzero depths {low}")
    if k%2:
        a,b=out["std"],out["ab"]; det=(a[0]*b[1]-a[1]*b[0])%p
        print(f"   minor (std,ab) over F11 = {det}  -> independent: {det!=0}")
# ---- AR98: at the quadratic place, mixed unit v=A/B and cyclotomic u_j=prod (1+zeta^a)^(a^-j) independent in weights 2,4,6,8
print("AR98 even weights (quadratic place X=3*omega):")
def vAB(a): return AB(a,X)
def ucyc(a):
    z=zeta_pow(a); return sadd(S(O),z)
for j in [2,4,6,8]:
    P1=project(vAB,j); P2=project(ucyc,j)
    a,b=P1[j],P2[j]; det=(a[0]*b[1]-a[1]*b[0])%p
    print(f" j={j}: A/B coeff {a} (lower {[i for i in range(1,j) if P1[i]!=Z]}), u_j coeff {b} (lower {[i for i in range(1,j) if P2[i]!=Z]}), minor {det}")
# AR98 resultants and common prime 89
import sympy as sp
t,x=sp.symbols('t x'); f5=t**5+t**4-4*t**3-3*t**2+3*t+1
a_=2+10*t-6*t**3-2*t**4; b_=-1+2*t**2+2*t**3; c_=1-3*t**2+t**4; d_=11+25*t-31*t**2-6*t**3+8*t**4; g_=-6-13*t+19*t**2+3*t**3-5*t**4
nA=sp.rem(sp.expand(a_**3+5*b_**3+25*c_**3-15*a_*b_*c_),f5,t); nB=sp.rem(sp.expand(d_**3+5*g_**3),f5,t)
print("Res(N(A)),Res(N(B)):", sp.resultant(nA,f5,t), sp.resultant(nB,f5,t))
print("mod 89 at X=21,t=55:", [int(e.subs({t:55,x:21}))%89 for e in [f5, x**3-5, a_+b_*x+c_*x**2, d_+g_*x]])
