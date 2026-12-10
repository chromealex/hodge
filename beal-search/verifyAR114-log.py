"""Exact first-order logarithm of known divisor P using translated Cantor ladder."""
import json, sys
from sympy import sqrt_mod, isprime
p=980893; N=910127612729241570710471880389; xs=[62776,108563,809554]; M=p*p
assert isprime(p) and N%p
class Bad(Exception):pass
def inv(a):
    if a%p==0: raise Bad('nonunit pivot')
    return pow(a,-1,M)
def trim(a):
    while a and not a[-1]: a.pop()
    return a
def add(a,b):return trim([((a[i] if i<len(a) else 0)+(b[i] if i<len(b) else 0))%M for i in range(max(len(a),len(b)))])
def sc(a,c):return trim([v*c%M for v in a])
def sub(a,b):return add(a,sc(b,-1))
def mul(a,b):
    if not a or not b:return []
    c=[0]*(len(a)+len(b)-1)
    for i,x in enumerate(a):
        for j,y in enumerate(b):c[i+j]=(c[i+j]+x*y)%M
    return trim(c)
def div(a,b):
    if not b:raise Bad('zero divisor')
    a=a[:];q=[0]*max(0,len(a)-len(b)+1);bi=inv(b[-1])
    while len(a)>=len(b):
        j=len(a)-len(b);v=a[-1]*bi%M;q[j]=v
        for i,x in enumerate(b):a[i+j]=(a[i+j]-v*x)%M
        trim(a)
    return trim(q),a
def rem(a,b):return div(a,b)[1]
def ex(a,b):
    q,r=div(a,b)
    assert not r
    return q
def monic(a):return sc(a,inv(a[-1]))
def invpoly(a,b):
    r,s=b,rem(a,b);u,v=[],[1]
    while s:
        q,t=div(r,s);r,s=s,t;u,v=v,sub(u,mul(q,v))
    if len(r)!=1:raise Bad('not coprime')
    return rem(sc(u,inv(r[0])),b)
def ev(a,x):
    v=0
    for c in reversed(a):v=(v*x+c)%M
    return v
def deriv(a):return [i*a[i]%M for i in range(1,len(a))]
def lift_root(f,x):
    v=ev(f,x);assert v%p==0
    return (x-p*((v//p)*pow(ev(deriv(f),x)%p,-1,p)%p))%M
def neg(D):return D[0],sc(D[1],-1)
def reduce(u,v,f):
    assert not rem(sub(f,mul(v,v)),u)
    while len(u)>6:
        u=monic(ex(sub(f,mul(v,v)),u));v=rem(sc(v,-1),u)
    assert len(u)==6 and not rem(sub(f,mul(v,v)),u)
    return u,v
def compose(A,B,f):
    u,v=A;w,z=B
    # CRT for distinct coprime reduced supports. For doubling, use Hensel
    # lift of v mod u^2, which requires v to be invertible modulo u.
    if A==B:
        h=rem(mul(ex(sub(f,mul(v,v)),u),invpoly(sc(v,2),u)),u)
        return reduce(mul(u,u),add(v,mul(u,h)),f)
    h=rem(mul(sub(z,v),invpoly(u,w)),w)
    return reduce(mul(u,w),add(v,mul(u,h)),f)
def interp(points):
    u=[1];v=[]
    for x,y in points:
        h=(y-ev(v,x))*inv(ev(u,x))%M
        v=add(v,sc(u,h));u=mul(u,[-x%M,1])
    return u,v
def run(X0,start,scalar=N,t=-2):
    X=lift_root([-5%M,0,0,1],X0);e=(1-4*X+2*X*X)%M;a=12*inv(e)%M
    Y=(t-X)*inv(t+X)%M;u11=e*(1+3*Y*Y)*inv(4)%M
    U=lift_root([-u11%M]+[0]*10+[1],1);xP=a*U%M;y=3*pow(a,5,M)*Y%M
    f=[-3*pow(a,10,M)%M]+[0]*10+[1];P=([-xP%M,1],[y]);assert ev(f,xP)==y*y%M
    points=[]
    for x in range(start,p):
        if x==xP%p:continue
        rr=int(ev(f,x)%p)
        if not rr or pow(rr,(p-1)//2,p)!=1:continue
        y0=int(sqrt_mod(rr,p));yl=lift_root([-ev(f,x)%M,0,1],y0)
        points.append((x,yl));
        if len(points)==5:break
    R=interp(points);assert not rem(sub(f,mul(R[1],R[1])),R[0]);D=R
    # Invariant D=R+[prefix]P. All steps stay in the degree-five chart;
    # nonunit pivots abort and are never silently divided by p.
    for bit in bin(scalar)[2:]:
        D=compose(D,D,f);D=compose(D,neg(R),f)
        if bit=='1':D=compose(D,P,f)
    assert all((u-v)%p==0 for u,v in zip(D[0],R[0]))
    assert all(((D[1][i] if i<len(D[1]) else 0)-(R[1][i] if i<len(R[1]) else 0))%p==0 for i in range(5))
    diffs=[]
    for x,y in points:
        xx=lift_root(D[0],x);yy=ev(D[1],xx);assert yy%p==y%p and yy*yy%M==ev(f,xx)
        diffs.append(((xx-x)%M)//p)
    # First-order Abel-Jacobi integral of dx*x^j/y is displacement times
    # differential at the common reduced point. Convert to U^j dU/Y.
    out=[(3*pow(a,4-j,p)*sum(h*pow(x,j,p)*pow(y,-1,p) for (x,y),h in zip(points,diffs)))%p for j in range(5)]
    return {'X':X0,'start':start,'t':t,'scalar':str(scalar),'support':[x for x,y in points],'displacements':diffs,'log':out}
if __name__=='__main__':
    result=[]
    for X in xs:
        valid=[]
        for start in range(1,1000,20):
            try:r=run(X,start)
            except Bad:continue
            valid.append(r)
            if len(valid)==2:break
        assert len(valid)==2 and valid[0]['log']==valid[1]['log']
        # The formal logarithm is additive, and a shift t -> t+p changes
        # the log divided by p by the differential at P times N.
        doubled=run(X,1,2*N)
        assert doubled['log']==[2*v%p for v in valid[0]['log']]
        moved=run(X,1,N,-2+p)
        e=(1-4*X+2*X*X)%p
        tangent=3*e*X*pow(11,-1,p)*pow((X-2)**2,-1,p)%p
        assert [(a-b)%p for a,b in zip(moved['log'],valid[0]['log'])]==[N*tangent%p]*5
        result.append({'translations':valid,'double':doubled,'shift':moved,'tangent':tangent})
    log=sum([r['translations'][0]['log'] for r in result],[]);assert any(log)
    print(json.dumps({'status':'PASS','p':p,'order':str(N),'logNPDivP':log,'checks':result},indent=2))
