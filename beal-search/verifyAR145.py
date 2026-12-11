#!/usr/bin/env python3
"""AR145: exact residue-field checks of the local trace-generator obstruction.
The local analytic identities and global descent dependencies are in PROOF-AR145.
No sampling of global points, no assumption that the ambient Selmer image is attained.
"""
from fractions import Fraction
from math import comb
import json
p=11
Z=(0,0); O=(1,0); w=(0,1)
def add(a,b): return tuple((x+y)%p for x,y in zip(a,b))
def sc(a,n): return tuple(x*n%p for x in a)
def sub(a,b): return add(a,sc(b,-1))
def mul(a,b): return ((a[0]*b[0]-a[1]*b[1])%p,(a[0]*b[1]+a[1]*b[0]-a[1]*b[1])%p)
def pw(a,n):
    if n<0: a=pw(a,119);n=-n
    r=O
    while n:
        if n&1:r=mul(r,a)
        n//=2;a=mul(a,a)
    return r
def inv(a):
    assert a!=Z
    b=pw(a,119);assert mul(a,b)==O
    return b
def pm(A,B,N=11):
    r=[Z]*N
    for i,a in enumerate(A):
        for j,b in enumerate(B[:N-i]):r[i+j]=add(r[i+j],mul(a,b))
    return r
def padd(A,B,N=11):return [add(A[i] if i<len(A) else Z,B[i] if i<len(B) else Z) for i in range(N)]
def pp(A,n,N=11):
    r=[O]+[Z]*(N-1)
    for _ in range(n):r=pm(r,A,N)
    return r
def binom_r(a,n):
    b=Fraction(1)
    for j in range(1,n+1):b=b*(a-j+1)/j
    return b
def fracmod(x):
    x=Fraction(x);assert x.denominator%p
    return x.numerator*pow(x.denominator,-1,p)%p
def vp(n):
    v=0
    while n%p==0:n//=p;v+=1
    return v
def rref(A,n=None):
    A=[[x%p for x in a] for a in A]; n=len(A[0]) if n is None else n
    r=0;piv=[]
    for j in range(n):
        k=next((k for k in range(r,len(A)) if A[k][j]),None)
        if k is None:continue
        A[r],A[k]=A[k],A[r];v=pow(A[r][j],-1,p);A[r]=[x*v%p for x in A[r]]
        for k in range(len(A)):
            if k!=r:
                c=A[k][j];A[k]=[(x-c*y)%p for x,y in zip(A[k],A[r])]
        piv.append(j);r+=1
        if r==len(A):break
    return A,piv
def rank(A):return len(rref(A)[1])
def solve(cols,b):
    n=len(cols);A=[list(a)+[t] for a,t in zip(zip(*cols),b)];R,piv=rref(A,n)
    assert len(piv)==n and all(row[-1]==0 for row in R[n:])
    x=[row[-1] for row in R[:n]]
    assert [sum(a*b for a,b in zip(row,x))%p for row in zip(*cols)]==b
    return x
assert all((x*x+x+1)%p for x in range(p))
# AR92: leading coefficient of Y0^2/lambda^10 from the exact unramified lift.
def mulq(a,b,q):return ((a[0]*b[0]-a[1]*b[1])%q,(a[0]*b[1]+a[1]*b[0]-a[1]*b[1])%q)
def pwq(a,n,q):
    r=O
    while n:
        if n&1:r=mulq(r,a,q)
        n//=2;a=mulq(a,a,q)
    return r
q=121;X=(0,47);xx=mulq(X,X,q);assert pwq(X,3,q)==(5,0)
e=((1-4*X[0]+2*xx[0])%q,(-4*X[1]+2*xx[1])%q);b121=tuple(x*pow(4,-1,q)%q for x in e)
assert b121==(15,119)
L=pwq(b121,120,q);assert L==(100,44)
D=sc(((L[0]-1)//11,L[1]//11),-pow(3,-1,p));assert D==(8,6) and pw(D,60)==(10,0)
b=tuple(x%p for x in b121);a=pw(b,11);assert a==(6,2) and pw(a,11)==b
# Weight-six correction: compute both by binomial convolution and by the square-root equation.
C=[O]+[sc(inv(sc(D,3)),-comb(11,l)//11) for l in range(1,11)]
S=pp(C,5)
Scheck=[O]
for n in range(1,11):
    # C*S^2=1; coefficient of the unknown s_n is 2.
    term=pm(C,pm(Scheck,Scheck))[n];Scheck.append(sc(term,-pow(2,-1,p)))
assert Scheck==S and pm(C,pm(S,S))==[O]+[Z]*10
Kj=[pm([(comb(j,i)%p,0) for i in range(j+1)],S)[10] for j in range(5)]
assert Kj==[(0,8),(4,5),(3,6),(10,2),(7,7)]
assert fracmod(binom_r(Fraction(-1,2),10))==0
# Exact leading terms at the critical radius: independently check the valuation inequality
# on a finite range; the proof uses d >= 11^v-1 and works for all d.
exc=[]
for d in range(1,1501):
    for q11 in range(d//11+1):
        r=d-11*q11;cost=r+q11;v=10*vp(d+1)
        assert cost>=v
        if cost==v:exc.append((d,q11,r))
assert exc==[(10,0,10),(120,10,10)]
facv=0;lin_exc=[]
for n in range(1,1501):
    facv+=vp(n);v=2*n-10*(facv+vp(2*n+1));assert v>=0
    if not v:lin_exc.append(n)
assert lin_exc==[5]
# Direct Artin-Schreier root check in the unramified quadratic residue extension k'=k[y]/(y^2-D).
def eadd(A,B):return (add(A[0],B[0]),add(A[1],B[1]))
def esub(A,B):return (sub(A[0],B[0]),sub(A[1],B[1]))
def emul(A,B):return (add(mul(A[0],B[0]),mul(D,mul(A[1],B[1]))),add(mul(A[0],B[1]),mul(A[1],B[0])))
def epw(A,n):
    R=(O,Z)
    while n:
        if n&1:R=emul(R,A)
        A=emul(A,A);n//=2
    return R
y0=(Z,O);yi=(Z,inv(D));assert emul(y0,yi)==(O,Z) and epw(y0,121)==(Z,(10,0))
field=[(i,j) for i in range(11) for j in range(11)]
roots={}
for z0 in field:
    for z1 in field:
        z=(z0,z1);v=esub(epw(z,11),z)
        if v in [(Z,sc(O,6)),(Z,sc(w,6))]:roots.setdefault(v,z)
assert len(roots)==2
def etrace(A):return eadd(A,epw(A,121))[0]
def norm6(c):
    z=roots[(Z,sc(c,6))];u=emul((a,Z),z)
    assert esub(epw(u,11),emul((pw(a,10),Z),u))==(Z,sc(mul(b,c),6))
    T=etrace(emul(u,yi));T11=etrace(emul(epw(u,11),yi))
    assert T==sc(mul(a,add(c,mul(pw(D,5),pw(c,11)))),-6)
    assert T11==add(mul(pw(a,10),T),sc(mul(b,c),12))
    return [sub(mul(pw(a,j),T),mul(mul(pw(a,j-10),Kj[j]),T11)) for j in range(5)]
# Logs of trace(phi^(10-k) D_k) in the two unramified completions.
linear=[];quadratic=[]
for k in range(10,5,-1):
    i=10-k
    linear.append([10*pow(-(j+1),i,p)*(-6)*10*pow(10,j-10,p)*(1-pow(j+1,5,p) if k==6 else 1)%p for j in range(5)])
    for c in (O,w):
        v=norm6(c) if k==6 else [sc(mul(mul(b,pw(a,j-10)),c),-12) for j in range(5)]
        quadratic.append([u for j,t in enumerate(v) for u in sc(t,10*pow(-(j+1),i,p))])
assert rank(linear)==5 and rank(quadratic)==9 and rank(linear[1:])==4 and rank(quadratic[2:])==8
# Recalculate P's raw log and tangent by the AR143 infinity-primitive residue formula.
def P_data(X):
    e=add(sub(O,sc(X,4)),sc(pw(X,2),2));bb=sc(e,pow(4,-1,p));aa=pw(bb,11)
    Y=sc(mul(add(X,(2,0)),inv(sub(X,(2,0)))),-1);r=sub(inv(aa),O)
    assert r!=Z and Y!=Z and mul(bb,add(O,sc(mul(Y,Y),3)))==O
    out=[]
    for j in range(5):
        s=Z
        for i in range(j+1):
            v=add(sc(pw(r,i+1),2*pow(2*i-9,-1,p)),(comb(11,i+1)//11%p,0));s=add(s,sc(v,comb(j,i)))
        out.append(mul(mul(pw(aa,j+1),inv(Y)),s))
    c=sc(mul(mul(e,X),pw(inv(sub(X,(2,0))),2)),3)
    return out,[c]*5
P1,c1=P_data((3,0));P2,c2=P_data((0,3))
P1=[x[0] for x in P1];c1=[x[0] for x in c1];P2=[u for x in P2 for u in x];c2=[u for x in c2 for u in x]
assert P1==[2,1,8,6,7] and P2==[0,3,0,7,0,1,0,9,0,5]
# The first coefficient in the linear local basis is the first phi layer.
Pc=solve(linear,P1);Cc=solve(linear,c1);assert Pc[0] and Cc[0]*pow(Pc[0],-1,p)%p==7
D1=[(a-7*b)%p for a,b in zip(c1,P1)];D2=[(a-7*b)%p for a,b in zip(c2,P2)]
x=solve(linear[1:],D1);y=solve(quadratic[2:],D2)
assert x==[2,8,5,8] and y==[2,5,5,0,8,10,9,1]
# Leading evaluation of trace(phi D9) preimage: 1/theta and 2*c/theta.
theta=sc((1,2),pow(3,-1,p));assert mul(theta,theta)==sc(O,-pow(3,-1,p))
loc1=sc(inv(theta),x[0]);loc2=sc(mul(inv(theta),tuple(y[:2])),2)
# The weight-nine basis localization in AR144; compare actual pair against the full ambient global space.
std1=(6,1);ab1=(9,7);std2=(2,5);ab2=(9,7)
coef=solve([std2,ab2],list(loc2));pred=add(sc(std1,coef[0]),sc(ab1,coef[1]))
assert loc1==(9,7) and loc2==(5,2) and coef==[3,6] and pred==(6,1)
assert sub(loc1,pred)==(3,6)!=Z
# Every nonzero scalar of the tangent direction has the same obstruction.
for u in range(1,11):
    z=solve([std2,ab2],list(sc(loc2,u)))
    assert add(sc(std1,z[0]),sc(ab1,z[1]))!=sc(loc1,u)
# Full rational parameter coverage at 11, independent of the Beal coefficient chart.
Q=121
qadd=lambda a,b:tuple((x+y)%Q for x,y in zip(a,b))
qsc=lambda a,n:tuple(n*x%Q for x in a)
def qinv(a):
    z=pwq(a,1319,Q);assert mulq(a,z,Q)==O;return z
Xs=[(47,0),(0,47)];Es=[qadd(qadd(O,qsc(X,-4)),qsc(mulq(X,X,Q),2)) for X in Xs]
assert all(pwq(X,3,Q)==(5,0) for X in Xs)
regular=[]
for t in range(121):
    if t%11==8:continue
    vals=[mulq(qsc(e,t**3+5),pwq(qinv(qadd(X,(t,0))),3,Q),Q) for X,e in zip(Xs,Es)]
    if all(pwq(v,120,Q)==O for v in vals):regular.append(t)
nonintegral=[]
for s in range(0,121,11):
    vals=[mulq(qsc(e,1+5*s**3),pwq(qinv(qadd(O,qsc(X,s))),3,Q),Q) for X,e in zip(Xs,Es)]
    if all(pwq(v,120,Q)==O for v in vals):nonintegral.append(s)
singular=mulq(Es[1],pwq(qinv(qadd(Xs[1],(74,0))),3,Q),Q)
singularPower=pwq(singular,120,Q)
assert regular==[91,119] and nonintegral==[] and singularPower==(12,44)
# The excluded 91 residue has U=-1 at the linear 11-adic place.
U91=Es[0][0]*(91**3+5)*pow((91+Xs[0][0])%11,-3,11)%11
assert U91==10
print(json.dumps(dict(status='PASS',regularParameterResidues=regular,nonintegralReciprocalResidues=nonintegral,singularUnitPower=singularPower,excluded91U=U91,quadraticY0LeadingSquare=D,criticalKj=Kj,exceptionalQuadratic=exc,exceptionalLinear=lin_exc,artinSchreierRoots=[[list(v),list(z)] for v,z in roots.items()],linearTraceRows=linear,quadraticTraceRows=quadratic,linearRank=rank(linear),quadraticRank=rank(quadratic),linearDeepRank=rank(linear[1:]),quadraticDeepRank=rank(quadratic[2:]),P1=P1,P2=P2,linearPcoeff=Pc,linearTangentCoeff=Cc,firstLayerRatio=7,targetLinear=D1,targetQuadratic=D2,linearDeepCoefficients=x,quadraticDeepCoefficients=y,actualWeight9Linear=loc1,actualWeight9Quadratic=loc2,globalCoefficientsForced=coef,predictedLinear=pred,nonzeroMismatch=sub(loc1,pred),allNonzeroScalarsExcluded=True),indent=2))
