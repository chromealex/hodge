"""AR142 finite-field arithmetic; not a computation of global Selmer or log images."""
import json
from fractions import Fraction
from math import factorial
P=11

def mul(a,b):
    return ((a[0]*b[0]-a[1]*b[1])%P,(a[0]*b[1]+a[1]*b[0]-a[1]*b[1])%P)
def add(a,b): return tuple((x+y)%P for x,y in zip(a,b))
def scale(a,n): return tuple(x*n%P for x in a)
def pw(a,n):
    r=(1,0)
    while n:
        if n&1:r=mul(r,a)
        a=mul(a,a);n//=2
    return r
def inv(a):
    assert a!=(0,0)
    return pw(a,119)
def rank_and_minor(A):
    A=[list(map(lambda x:x%P,row)) for row in A]
    if not A:return 0,[],1
    r=0;cols=[];d=1
    for j in range(len(A[0])):
        k=next((k for k in range(r,len(A)) if A[k][j]),None)
        if k is None:continue
        if k!=r:A[r],A[k]=A[k],A[r];d=-d
        v=A[r][j];d=d*v%P
        for k in range(r+1,len(A)):
            w=A[k][j]*pow(v,-1,P)%P
            A[k]=[(x-w*y)%P for x,y in zip(A[k],A[r])]
        cols.append(j);r+=1
        if r==len(A):break
    return r,cols,d%P

def intersection_dimension(A,B):
    return rank_and_minor(A)[0]+rank_and_minor(B)[0]-rank_and_minor(A+B)[0]

assert all((x*x+x+1)%P for x in range(P))
roots=[(3,0),(0,3),(8,8)]
constants=[]
for X in roots:
    assert pw(X,3)==(5,0)
    e=add(add((1,0),scale(X,-4)),scale(pw(X,2),2))
    v=add(X,(-2,0));c=scale(mul(mul(e,X),pw(inv(v),2)),3)
    ell=add((-4,0),scale(inv(v),-3))
    assert e!=(4,0) and c!=(0,0) and ell!=(0,0) and add(X,(2,0))!=(0,0)
    constants.append(dict(X=X,epsilon=e,c=c,ell=ell,r=[scale(ell,j) for j in range(1,6)]))
assert len({r for b in constants for r in b['r']})==15
rows=[]
for n in range(9):
    blocks=[]
    for b in constants:
        block=[]
        for r in b['r']:
            a=scale(mul(b['c'],pw(r,n)),pow(factorial(n+1),-1,P))
            # Independently use the reduced differential-equation recurrence.
            v=b['c']
            for i in range(1,n+1):v=scale(mul(r,v),pow(i,-1,P))
            assert a==scale(v,pow(n+1,-1,P))
            block.append(a)
        blocks.append(block)
    rows.append([x[0] for x in blocks[0]]+[u for x in blocks[1] for u in x])
minors=[]
for k in range(1,10):
    rank,pivots,unit=rank_and_minor(rows[:k]);assert rank==k and pivots==list(range(k))
    minors.append(unit)
assert minors==[8,7,9,8,1,3,7,8,3]
flags=[r[:5]+[0]*10 for r in rows[:5]]
assert rank_and_minor(flags)[0]==5
# Synthetic linear algebra tests of the rank-sensitive criterion; these are not global images.
assert intersection_dimension(flags[:3],flags[2:])==1
assert intersection_dimension(flags,[[0]*5+[1]+[0]*9])==0
sq={mul((x,y),(x,y)) for x in range(P) for y in range(P)}
count=1
for x in [(a,b) for a in range(P) for b in range(P)]:
    z=add(pw(x,11),scale(x,-1));count+=1 if z==(0,0) else 2 if z in sq else 0
assert count==232==121+1+10*11
bounds=[]
for ramification,k0 in [(20,1),(220,2)]:
    vals=[Fraction(P**k,ramification)-k for k in range(5)]
    assert vals[k0]==min(vals) and Fraction((P-1)*P**k0,ramification)>1
    raw=vals[k0]-Fraction(9,20)
    ceil=-((-raw.numerator)//raw.denominator)
    bounds.append(dict(maxRamification=ramification,goodLogLower=str(vals[k0]),rawLower=str(raw),unramifiedIntegerLower=ceil))
assert [r['unramifiedIntegerLower'] for r in bounds]==[0,-1]
# Synthetic checks of the elementary tail estimates; general inequalities are proved in the note.
def vp(n):
    v=0
    while n%P==0:n//=P;v+=1
    return v
vfac=0
for n in range(1,1001):
    vfac+=vp(n)
    assert vfac<=(n-1)//10
    if n>=2:assert n-1-vfac>=1 and n-2-vfac>=0
    if n>=11:assert n-1-8-vfac>=1
print(json.dumps(dict(status='PASS',constants=constants,scaledIntegratedJetRows=rows,minorUnits=minors,mixedLatticeFlagRows=flags,specialCurveCountF121=count,localLogBounds=bounds,tailFixtures=1000,globalLogImageComputed=False,globalKernelComputed=False,classParityCertified=False),indent=2))
