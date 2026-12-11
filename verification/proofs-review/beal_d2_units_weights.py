# Reviewer: D=2 weight 5..9 global unit localizations at both 11-adic places (R=7), weight-5 condition matrices for y0=(3,2) [j=8] and (0,1) [j=10]; usage: python3 beal_d2_units_weights.py units-D2.json
XX=(0,7)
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

# ---- D=3 port (D3-3 sec.1): units of F0=Q(3^(1/3),zeta11) given as vectors in Q[W]/P(W), W = X*zeta11
import cypari2
pari=cypari2.Pari()
U=json.load(open(sys.argv[1]))["units"]
pari('P3=sum(k=0,10,2^k*W^(30-3*k))')
assert pari('P3*(W^3-2)==W^33-2^11') and pari('polisirreducible(P3)')
for i,c in enumerate(U):
    u=pari('Mod('+'+'.join('('+x+')*W^%d'%k for k,x in enumerate(c))+',P3)')
    cp=pari.charpoly(u)
    ok=all(x.type()=='t_INT' for x in pari.Vec(cp)) and abs(int(pari.polcoeff(cp,0)))==1
    print(f"unit #{i}: integral charpoly, const +-1: {ok}")
X=XX   # quadratic place: X = 9*omega (9^3 = 3 mod 11... R=9 mod 121)
Xs=(fm(X,om), fm(X,om2))
def stdf(c):
    def f(a):
        z=zeta_pow(a)
        return smul(poly_eval(c, sscal(z,Xs[0])), sinv(poly_eval(c, sscal(z,Xs[1]))))
    return f
def ab(a):
    z=zeta_pow(a)
    return smul(sadd(S(O), sscal(z,fm((p-1,0),om))), sinv(sadd(S(O), sscal(z,fm((p-1,0),om2)))))
def ucyc(a): return sadd(S(O),zeta_pow(a))
def direct(c):
    return lambda a: poly_eval(c, sscal(zeta_pow(a), X))
XX=(0,7)

def wt(fun,k): 
    P1=project(fun,k); assert all(P1[i]==Z for i in range(1,k)); return P1[k]
def r2(rows):
    import itertools
    M=[list(r) for r in rows]; rk=0
    for c in range(len(M[0])):
        piv=next((i for i in range(rk,len(M)) if M[i][c]%p),None)
        if piv is None: continue
        M[rk],M[piv]=M[piv],M[rk]; iv=pow(M[rk][c],-1,p); M[rk]=[x*iv%p for x in M[rk]]
        for i in range(len(M)):
            if i!=rk and M[i][c]: M[i]=[(x-M[i][c]*y)%p for x,y in zip(M[i],M[rk])]
        rk+=1
    return rk
theta=fm((1,2),(pow(3,-1,p),0)); ith=finv(theta)
for k in range(5,10):
    rows=[]
    for c in U:
        X=(0,7); Xs=(fm(X,om),fm(X,om2)); q=wt(stdf(c),k)
        X=(7,0); Xs=(fm(X,om),fm(X,om2)); l=wt(stdf(c),k)
        rows.append((q,l))
    if k%2: a=wt(ab,k); rows.append((a,a))
    quad=[list(q) for q,l in rows]; tl=[list(fm(theta,l)) for q,l in rows]
    print(k,'ambient rank (quad,theta*lin):',r2([a+b for a,b in zip(quad,tl)]),' quad-only',r2(quad),' lin-only',r2(tl),' theta*lin rational:',all(x[1]==0 for x in tl))
    if k==5:
        for y0 in ((3,2),(0,1)):
            line=fm(y0,ith)   # local quad weight-5 image F11*line (j=8,10 claim)
            # condition: lin part = 0 and quad part in F11*line: functional on quad orthogonal to line: det(q,line)
            cond=[[ (q[0]*line[1]-q[1]*line[0])%p, fm(theta,l)[0] ] for q,l in rows]
            print('  weight 5: condition matrix rank (det(q,y0/theta), theta*lin):', r2(cond), ' ambient', r2([a+b for a,b in zip(quad,tl)]))
            print('  sample rows', rows[:3], rows[-1])
X=(0,7); Xs=(fm(X,om),fm(X,om2))
print('Q9 own:', [wt(stdf(c),9) for c in U][6:9])
