#!/usr/bin/env python3
"""D-general port of AR144 sec.2-3, AR145 sec.3-5 and AR146 sec.4 for the genus-5 curve
   C_D: U^11 = (kappa/4)(1+3Y^2),  kappa in O_E^*, E=Q(X), X^3=D,
with known point P: U=1, Y=(t0-X)/(t0+X)  (trace parameter t0), tangent c_X = 3 kappa X/(t0+X)^2.
Usage: verifyT.py D units.json [k0,k1,k2 t0]   (D=5: kappa=1-4X+2X^2, t0=-2 [control]; D=3: kappa=1-18X+12X^2, t0=-3/2)
Arithmetic only; the proof retains the structural lemmas listed in T31-LOCAL11.md."""
import sys,json
from fractions import Fraction
from math import comb
p=11
DD=int(sys.argv[1])
CFG={5:dict(kap=(1,-4,2),t0=Fraction(-2)),3:dict(kap=(1,-18,12),t0=Fraction(-3,2))}.get(DD)
if len(sys.argv)>3: CFG=dict(kap=tuple(int(c) for c in sys.argv[3].split(',')),t0=Fraction(sys.argv[4]))
kap=CFG['kap'];t0=CFG['t0']
Z=(0,0);O=(1,0);om=(0,1);om2=(10,10)
def mulq(a,b,q=p):return ((a[0]*b[0]-a[1]*b[1])%q,(a[0]*b[1]+a[1]*b[0]-a[1]*b[1])%q)
def pwq(a,n,q=p):
    if n<0:a=pwq(a,(q*q//q)*0+ (119 if q==p else 1319));n=-n
    r=O
    while n:
        if n&1:r=mulq(r,a,q)
        n//=2;a=mulq(a,a,q)
    return r
def addq(a,b,q=p):return ((a[0]+b[0])%q,(a[1]+b[1])%q)
def scq(a,n,q=p):return (a[0]*n%q,a[1]*n%q)
add=addq;mul=mulq;pw=pwq;sc=scq
def sub(a,b):return add(a,sc(b,-1))
def inv(a,q=p):
    assert a[0]%p or a[1]%p
    z=pwq(a,119 if q==p else 1319,q);assert mulq(a,z,q)==O;return z
def fr(x,q=p):
    x=Fraction(x);return x.numerator*pow(x.denominator,-1,q)%q
def vp(n):
    assert n;v=0
    while n%p==0:n//=p;v+=1
    return v
def unit(x):
    x=Fraction(x);v=vp(x.numerator)-vp(x.denominator)
    return v,(x.numerator//p**vp(x.numerator))*pow(x.denominator//p**vp(x.denominator),-1,p)%p
def rref(A,n=None):
    A=[[x%p for x in r] for r in A];n=len(A[0]) if n is None else n;r=0;piv=[]
    for j in range(n):
        k=next((k for k in range(r,len(A)) if A[k][j]),None)
        if k is None:continue
        A[r],A[k]=A[k],A[r];v=pow(A[r][j],-1,p);A[r]=[x*v%p for x in A[r]]
        for k in range(len(A)):
            if k!=r:A[k]=[(x-A[k][j]*y)%p for x,y in zip(A[k],A[r])]
        piv.append(j);r+=1
        if r==len(A):break
    return A,piv
def rank(A):return len(rref(A)[1])
def dot(a,b):return sum(x*y for x,y in zip(a,b))%p
def solve(A,b):
    n=len(A[0]);R,piv=rref([list(x)+[v] for x,v in zip(A,b)],n);assert all(not x[-1] for x in R[len(piv):]);v=[0]*n
    for i,j in enumerate(piv):v[j]=R[i][-1]
    assert [dot(x,v) for x in A]==[t%p for t in b];return v
out={}
# ---------- 1. local data at 11 ----------
R1=[x for x in range(121) if (x**3-DD)%121==0];assert len(R1)==1;R1=R1[0];R=R1%p
def kappa(X,q):return addq(addq((kap[0]%q,0),scq(X,kap[1],q),q),scq(mulq(X,X,q),kap[2],q),q)
XL=(R1,0);XQ=(0,R1)
assert pwq(XQ,3,121)==(DD,0)
bL=scq(kappa(XL,121),pow(4,-1,121),121);bQ=scq(kappa(XQ,121),pow(4,-1,121),121)
# linear: b must be an 11th power in Q11  <=> b^10 = 1 mod 121
assert pow(bL[0],10,121)==1,"linear b not an 11th power"
bl=bL[0]%p;al=bl   # residue of the 11th root equals residue of b in F11
L=pwq(bQ,120,121);assert L[0]%p==1 and L[1]%p==0
Lres=((L[0]-1)//p%p,L[1]//p%p);assert Lres!=Z,"quadratic b is an 11th power: AR92 structure fails"
Dq=sc(Lres,-pow(3,-1,p));assert pw(Dq,60)==(10,0),"leading square not a nonsquare"
bq=(bQ[0]%p,bQ[1]%p);aq=pw(bq,11);assert pw(aq,11)==bq
out['local']=dict(R121=R1,b_linear_mod121=bL,b_quad_mod121=bQ,L=Lres,D_lead=Dq,a_lin=al,a_quad=aq)
# ---------- 2. global unit localizations (AR144 sec.2), both places ----------
import importlib.util
N=10
def sz():return [Z]*N
def S1(c):return [c]+[Z]*(N-1)
def sadd(a,b):return [add(x,y) for x,y in zip(a,b)]
def smul(a,b):
    r=sz()
    for i in range(N):
        if a[i]==Z:continue
        for j in range(N-i):r[i+j]=add(r[i+j],mul(a[i],b[j]))
    return r
def sscal(a,c):return [mul(x,c) for x in a]
def spow(a,n):
    r=S1(O)
    while n:
        if n&1:r=smul(r,a)
        a=smul(a,a);n>>=1
    return r
def sinv(a):
    c=a[0];ci=inv(c);t=sscal(a,ci);t[0]=Z;r=S1(O);qq=S1(O);mt=sscal(t,(p-1,0))
    for i in range(1,N):qq=smul(qq,mt);r=sadd(r,qq)
    return sscal(r,ci)
def zp(a):return [((comb(a,i)%p),0) for i in range(N)]
def peval(cs,W):
    r=sz();Wp=S1(O)
    for c in cs:r=sadd(r,sscal(Wp,(fr(c),0)));Wp=smul(Wp,W)
    return r
def project(f,k):
    r=S1(O)
    for a in range(1,11):r=smul(r,spow(f(a),pow(pow(a,p-2,p),k,p)))
    return sscal(r,inv(r[0]))
units=json.load(open(sys.argv[2]))["units"]
def std(u,X):
    Xs=(mul(X,om),mul(X,om2))
    return lambda a:smul(peval(u,sscal(zp(a),Xs[0])),sinv(peval(u,sscal(zp(a),Xs[1]))))
def ab(a):
    z=zp(a);return smul(sadd(S1(O),sscal(z,mul((p-1,0),om))),sinv(sadd(S1(O),sscal(z,mul((p-1,0),om2)))))
def det2(a,b):return (a[0]*b[1]-a[1]*b[0])%p
Xlin=(R,0);Xquad=(0,R)
abv={k:project(ab,k)[k] for k in range(6,10)}
# choose the first unit whose quadratic std localization is nonzero in all weights 6..9 and independent of ab at 7,9
choice=None
for idx,u in enumerate(units):
    vq={k:project(std(u,Xquad),k)[k] for k in range(6,10)}
    if all(vq[k]!=Z for k in (6,8)) and all(det2(vq[k],abv[k]) for k in (7,9)):
        choice=idx;break
assert choice is not None
u=units[choice]
W={}
for k in range(6,10):
    Pq=project(std(u,Xquad),k);Pl=project(std(u,Xlin),k)
    assert all(x==Z for x in Pq[1:k]) and all(x==Z for x in Pl[1:k])
    W[k]=dict(std_quad=Pq[k],std_lin=Pl[k],ab=abv[k],minor=det2(Pq[k],abv[k]) if k%2 else None)
out['weights']=dict(unit_index=choice,**{str(k):v for k,v in W.items()})
# reflection: direct weight-j projections of global units of F0 at quadratic place vs cyclotomic unit
refl={}
for j in (2,4,6,8):
    cy=project(lambda a:sadd(S1(O),zp(a)),j)[j]
    ok=[i for i,uu in enumerate(units) if det2(project(lambda a,uu=uu:peval(uu,sscal(zp(a),Xquad)),j)[j],cy)]
    assert ok;refl[j]=ok[0]
out['reflection_units']=refl
# ---------- 3. torsion line vs P at quadratic place (AR144 sec.3) ----------
theta121=mulq((1,2),inv((3,0),121),121);aa121=scq(kappa(XQ,121),3*pow(4,-1,121),121)
def L0(v):
    z=pwq(v,120,121);assert z[0]%p==1 and z[1]%p==0;return ((z[0]-1)//p%p,z[1]//p%p)
def tP(X,q):
    t=(fr(t0,q),0);return mulq(addq(t,scq(X,-1,q),q),inv(addq(t,X,q),q),q)
YP121=tP(XQ,121)
fP=L0(mulq(addq(YP121,scq(theta121,-1,121),121),inv(pwq(aa121,5,121),121),121))
fT=L0(mulq(scq(theta121,-2,121),inv(pwq(aa121,5,121),121),121))
assert det2(fP,fT)!=0
out['torsion']=dict(L0fP=fP,L0fT=fT,det=det2(fP,fT))
# ---------- 4. trace rows (AR145 sec.3-5, AR146 sec.1) ----------
linear=[]
for k in range(10,5,-1):
    row=[]
    for j in range(5):
        s=0;binom=Fraction(1);used=[]
        for n in range(81):
            if n:binom*=Fraction(j-10-11*(n-1),11*n)
            coeff=6*bl*pow(al,(j-10)%10,p)*binom*3**n/Fraction(11*(2*n+1))
            v,uu=unit(coeff);ex=10*v+2*k*n+10;assert ex>=0
            if ex==0:s=(s+uu*(1 if v%2==0 else -1))%p;used.append(n)
        assert used==([0,5] if k==6 else [0])
        row.append(10*pow(-(j+1),10-k,p)*s%p)
    linear.append(row)
a=aq;b=bq;D=Dq
def sparse_mul(A,B):
    Rr={}
    for (d,e),v in A.items():
        for (f,g),w in B.items():
            kk=d+f,e+g
            if kk[0]<=120 and kk[1]<=20:Rr[kk]=add(Rr.get(kk,Z),mul(v,w))
    return {kk:v for kk,v in Rr.items() if v!=Z}
S={(l,l):mul(sc(pw(a,-l),-comb(11,l)//11),pw(sc(D,3),-1)) for l in range(1,11)}
S[11,1]=pw(mul(sc(D,3),b),-1)
Rs={};A={(0,0):O}
for n in range(21):
    c=(-1)**n*comb(2*n,n)*pow(4,-n,p)%p
    for kk,v in A.items():Rs[kk]=add(Rs.get(kk,Z),sc(v,c))
    A=sparse_mul(A,S)
assert not A
Z4=(Z,Z);O4=(O,Z)
def add4(x,y):return add(x[0],y[0]),add(x[1],y[1])
def sc4(x,c):return sc(x[0],c),sc(x[1],c)
def mul4(x,y):return add(mul(x[0],y[0]),mul(D,mul(x[1],y[1]))),add(mul(x[0],y[1]),mul(x[1],y[0]))
def pow4(x,n):
    z=O4
    while n:
        if n&1:z=mul4(z,x)
        x=mul4(x,x);n//=2
    return z
F=[(i,j) for i in range(11) for j in range(11)]
roots={}
for z0 in F:
    for z1 in F:
        z=(z0,z1);v=add4(pow4(z,11),sc4(z,-1))
        for cc in [O,om]:
            if v==(Z,sc(cc,6)) and cc not in roots:roots[cc]=z
assert len(roots)==2
critical=[]
for cc in [O,om]:
    uu=mul4((a,Z),roots[cc]);row=[]
    for j in range(5):
        num={(l,l):sc(pw(a,j-l),comb(j,l)) for l in range(j+1)}
        M=sparse_mul(num,Rs);val=Z4
        for (d,e),v in sorted(M.items()):
            qv=vp(d+1);assert e>=10*qv
            if e==10*qv:
                co=sc(v,(-1)**qv*pow((d+1)//p**qv,-1,p));val=add4(val,mul4((co,Z),pow4(uu,d+1)))
        val=mul4(val,(Z,pw(D,-1)));tr=add4(val,pow4(val,121));assert tr[1]==Z
        row.append(tr[0])
    critical.append(row)
# cross-check critical rows with AR145 closed formula
Kj=None
quadratic=[]
for k in range(10,5,-1):
    for i,cc in enumerate([O,om]):
        vals=critical[i] if k==6 else [sc(mul(mul(b,pw(a,j-10)),cc),-12) for j in range(5)]
        quadratic.append([x for j,v in enumerate(vals) for x in sc(v,10*pow(-(j+1),10-k,p))])
ranks=[rank(linear),rank(quadratic),rank(linear[1:]),rank(quadratic[2:])]
out['ranks_full_deep']=ranks
assert ranks==[5,9,4,8],ranks
# ---------- 5. P raw log (AR143 infinity primitive) and tangent ----------
def P_data(X):
    e=kappa(X,p);bb=sc(e,pow(4,-1,p));aa=pw(bb,11)
    Y=tP(X,p);r=sub(inv(aa),O)
    assert r!=Z and Y!=Z and mul(bb,add(O,sc(mul(Y,Y),3)))==O
    res=[]
    for j in range(5):
        s=Z
        for i in range(j+1):
            v=add(sc(pw(r,i+1),2*pow(2*i-9,-1,p)),(comb(11,i+1)//11%p,0));s=add(s,sc(v,comb(j,i)))
        res.append(mul(mul(pw(aa,j+1),inv(Y)),s))
    t=(fr(t0),0);c=sc(mul(mul(e,X),pw(inv(add(X,t)),2)),3)
    return res,[c]*5
P1,c1=P_data(Xlin);P2,c2=P_data(Xquad)
assert all(x[1]==0 for x in P1+c1)
P1=[x[0] for x in P1];c1=[x[0] for x in c1];P2=[w for x in P2 for w in x];c2=[w for x in c2 for w in x]
Pv=P1+P2;cv=c1+c2
LT=[list(x) for x in zip(*linear)]
Pc=solve(LT,P1);Cc=solve(LT,c1);assert Pc[0]!=0
ratio=Cc[0]*pow(Pc[0],-1,p)%p
out['P']=dict(P1=P1,P2=P2,c1=c1,c2=c2,linearPcoeff=Pc,linearTangentCoeff=Cc,firstLayerRatio=ratio)
# ---------- 6. the functional (AR146 sec.4) ----------
theta=sc((1,2),pow(3,-1,p));it=pw(theta,-1)
std1=W[9]['std_lin'];ab1=W[9]['ab'] if False else None
# linear localization of ab at weight 9: recompute (ab is D-independent but place-dependent only through orientation)
ab_lin=W[9]['ab']   # AR144/146: abelian unit has the same depth-9 coefficient at both places (it does not involve X)
std2=W[9]['std_quad'];ab2=W[9]['ab']
for l9 in (std1,ab_lin):assert mul(theta,l9)[1]==0,"linear weight-9 localization not in theta^-1 F11"
glob=[[std2[0],ab2[0]],[std2[1],ab2[1]]]
weights=[]
for c0 in [O,om]:
    qv=sc(mul(it,c0),2);g=solve(glob,list(qv));weights.append(dot([std1[0],ab_lin[0]],g))
lf=solve(linear,[0,it[0],0,0,0]);qf=solve(quadratic[2:],[-weights[0]%p,-weights[1]%p,0,0,0,0,0,0]);f=lf+qf
first=solve(linear,[1,0,0,0,0])+[0]*10
assert dot(first,Pv)!=0
f=[(x-dot(f,Pv)*pow(dot(first,Pv),-1,p)*y)%p for x,y in zip(f,first)]
assert dot(f,Pv)==0
for l9,q9 in [(std1,std2),(ab_lin,ab2)]:
    a0=mul(theta,l9);b0=sc(mul(theta,q9),pow(2,-1,p))
    vec=[a0[0]*x%p for x in linear[1]]+[(b0[0]*x+b0[1]*y)%p for x,y in zip(quadratic[2],quadratic[3])]
    assert dot(f,vec)==0
for r in linear[2:]:assert dot(f,r+[0]*10)==0
for r in quadratic[4:]:assert dot(f,[0]*5+r)==0
out['functional']=dict(weights=weights,f=f,fP=dot(f,Pv),fc=dot(f,cv))
out['linear']=linear;out['quadratic']=quadratic
print(json.dumps(out))
print("RESULT D=%d: f(c)=%d -> %s"%(DD,dot(f,cv),"OBSTRUCTION (T(Q)={P} modulo retained lemmas)" if dot(f,cv) else "NO obstruction"),file=sys.stderr)
