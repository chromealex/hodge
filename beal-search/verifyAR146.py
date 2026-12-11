"""Independent sparse-series check of AR145's critical integrals and one linear obstruction.
No global point search, and no proof of the prior global inputs is implied.
"""
from fractions import Fraction
from math import comb
import json
Z=(0,0); O=(1,0); om=(0,1)
def add(a,b): return tuple((x+y)%11 for x,y in zip(a,b))
def scale(a,c): return tuple(x*c%11 for x in a)
def mul(a,b):return ((a[0]*b[0]-a[1]*b[1])%11,(a[0]*b[1]+a[1]*b[0]-a[1]*b[1])%11)
def power(a,n):
    if n<0: a=power(a,119);n=-n
    z=O
    while n:
        if n&1:z=mul(z,a)
        a=mul(a,a);n//=2
    return z
def vp(n):
    assert n;v=0
    while n%11==0:n//=11;v+=1
    return v
def unit(x):
    x=Fraction(x);v=vp(x.numerator)-vp(x.denominator)
    return v,(x.numerator//11**vp(x.numerator))*pow(x.denominator//11**vp(x.denominator),-1,11)%11
# Independent exact finite rational coefficients in the linear Y-series.
linear=[]
for k in range(10,5,-1):
    row=[]
    for j in range(5):
        s=0;binom=Fraction(1);used=[]
        for n in range(81):
            if n:binom*=Fraction(j-10-11*(n-1),11*n)
            coeff=6*(-1)*(-1)**((j-10)%2)*binom*3**n/Fraction(11*(2*n+1))
            v,u=unit(coeff);exponent=10*v+2*k*n+10
            assert exponent>=0
            if exponent==0:s=(s+u*(1 if v%2==0 else -1))%11;used.append(n)
        assert used==([0,5] if k==6 else [0])
        row.append(10*pow(-(j+1),10-k,11)*s%11)
    linear.append(row)
# Quadratic critical integral: expand the actual leading coefficients in TWO variables.
# Pair (d,e) represents degree d in v and valuation e in lambda. Retain d<=120,e<=20.
D=(8,6);a=(6,2);b=power(a,11)
assert power(D,60)==(10,0) and b==(4,9)
def sparse_mul(A,B):
    R={}
    for (d,e),v in A.items():
        for (f,g),w in B.items():
            k=d+f,e+g
            if k[0]<=120 and k[1]<=20:R[k]=add(R.get(k,Z),mul(v,w))
    return {k:v for k,v in R.items() if v!=Z}
S={(l,l):mul(scale(power(a,-l),-comb(11,l)//11),power(scale(D,3),-1)) for l in range(1,11)}
S[11,1]=power(mul(scale(D,3),b),-1)
R={};A={(0,0):O}
for n in range(21):
    c=(-1)**n*comb(2*n,n)*pow(4,-n,11)%11
    for k,v in A.items():R[k]=add(R.get(k,Z),scale(v,c))
    A=sparse_mul(A,S)
assert not A
# Explicit field arithmetic in F_(11^4), no use of AR145's norm formula.
Z4=(Z,Z);O4=(O,Z)
def add4(a,b):return add(a[0],b[0]),add(a[1],b[1])
def sc4(a,c):return scale(a[0],c),scale(a[1],c)
def mul4(a,b):return add(mul(a[0],b[0]),mul(D,mul(a[1],b[1]))),add(mul(a[0],b[1]),mul(a[1],b[0]))
def pow4(a,n):
    z=O4
    while n:
        if n&1:z=mul4(z,a)
        a=mul4(a,a);n//=2
    return z
F=[(i,j) for i in range(11) for j in range(11)]
roots={}
for z0 in F:
    for z1 in F:
        z=(z0,z1);v=add4(pow4(z,11),sc4(z,-1))
        for c in [O,om]:
            if v==(Z,scale(c,6)) and c not in roots:roots[c]=z
assert len(roots)==2
critical=[];crit_terms=[]
for c in [O,om]:
    u=mul4((a,Z),roots[c]);norm=[]
    for j in range(5):
        numerator={(l,l):scale(power(a,j-l),comb(j,l)) for l in range(j+1)}
        M=sparse_mul(numerator,R);val=Z4;terms=[]
        for (d,e),v in sorted(M.items()):
            q=vp(d+1)
            assert e>=10*q
            if e==10*q:
                coeff=scale(v,(-1)**q*pow((d+1)//11**q,-1,11));terms.append([d,e,list(coeff)])
                val=add4(val,mul4((coeff,Z),pow4(u,d+1)))
        val=mul4(val,(Z,power(D,-1)))
        tr=add4(val,pow4(val,121));assert tr[1]==Z
        norm.append(tr[0]);crit_terms.append({'c':c,'j':j,'terms':terms})
    critical.append(norm)
quadratic=[]
for k in range(10,5,-1):
    for i,c in enumerate([O,om]):
        vals=critical[i] if k==6 else [scale(mul(mul(b,power(a,j-10)),c),-12) for j in range(5)]
        quadratic.append([x for j,v in enumerate(vals) for x in scale(v,10*pow(-(j+1),10-k,11))])
def rref(A,n=None):
    A=[[x%11 for x in row] for row in A];n=len(A[0]) if n is None else n;r=0;piv=[]
    for j in range(n):
        k=next((k for k in range(r,len(A)) if A[k][j]),None)
        if k is None:continue
        A[r],A[k]=A[k],A[r];v=pow(A[r][j],-1,11);A[r]=[x*v%11 for x in A[r]]
        for k in range(len(A)):
            if k!=r:A[k]=[(x-A[k][j]*y)%11 for x,y in zip(A[k],A[r])]
        piv.append(j);r+=1
        if r==len(A):break
    return A,piv
def dot(a,b):return sum(x*y for x,y in zip(a,b))%11
def rank(A):return len(rref(A)[1])
def solve(A,b):
    R,piv=rref([list(x)+[v] for x,v in zip(A,b)],len(A[0]));n=len(A[0]);assert all(not x[-1] for x in R[len(piv):]);v=[0]*n
    for i,j in enumerate(piv):v[j]=R[i][-1]
    assert [dot(x,v) for x in A]==list(b);return v
assert rank(linear)==5 and rank(quadratic)==9 and rank(linear[1:])==4 and rank(quadratic[2:])==8
P1=[2,1,8,6,7];P2=[0,3,0,7,0,1,0,9,0,5];P=P1+P2;c=[8]*5+[9,4]*5
# Undo the local weight-nine evaluations and force the common global coefficients.
theta=scale((1,2),pow(3,-1,11));it=power(theta,-1);assert it==(10,9)
glob=[[2,9],[5,7]]
weights=[]
for c0 in [O,om]:
    qv=scale(mul(it,c0),2);g=solve(glob,qv);weights.append(dot([6,9],g))
assert weights==[9,2]
l=solve(linear,[0,10,0,0,0]);q=solve(quadratic[2:],[-weights[0]%11,-weights[1]%11,0,0,0,0,0,0]);f=l+q
first=solve(linear,[1,0,0,0,0])+[0]*10
assert dot(first,P)!=0
f=[(x-dot(f,P)*pow(dot(first,P),-1,11)*y)%11 for x,y in zip(f,first)]
assert dot(f,P)==0 and dot(f,c)==3
for l9,q9 in [((6,1),(2,5)),((9,7),(9,7))]:
    a0=mul(theta,l9);assert a0[1]==0
    b0=scale(mul(theta,q9),pow(2,-1,11));vec=[a0[0]*x%11 for x in linear[1]]+[(b0[0]*x+b0[1]*y)%11 for x,y in zip(quadratic[2],quadratic[3])];assert dot(f,vec)==0
for r in linear[2:]:assert dot(f,r+[0]*10)==0
for r in quadratic[4:]:assert dot(f,[0]*5+r)==0
R,piv=rref(quadratic);j=next(i for i in range(10) if i not in piv);ell=[0]*10;ell[j]=1
for i,k in enumerate(piv):ell[k]=-R[i][j]%11
assert all(dot(ell,row)==0 for row in quadratic)
assert dot(ell,c[5:])==0 and dot(ell,P2)==0
print(json.dumps(dict(status='PASS',linear=linear,quadratic=quadratic,critical=critical,criticalTerms=crit_terms,weight9PredictionWeights=weights,globalFunctional=f,valueOnP=dot(f,P),valueOnTangent=dot(f,c),quadraticLatticeNormal=ell,rankLocal=[rank(linear),rank(quadratic)],rankDeeper=[rank(linear[1:]),rank(quadratic[2:])],scope='arithmetic only; proof retains earlier dependencies'),indent=2))
