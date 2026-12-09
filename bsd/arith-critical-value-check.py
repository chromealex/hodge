#!/usr/bin/env python3
"""Exact R_j and weighted V_j modulo p^4 for E34, p=271.
Source: Jaswal (6.1), (6.4), Lemma 6.2 and Prop 6.4 (2026-12-09).
Arbitrary torsion generator changes all values by a common fourth root of unity.
"""
import json, math, sys
from collections import defaultdict
from fractions import Fraction
p=271; precision=4; mod=p**precision; N=136; D=1156
z=(0,0); one=(1,0); I=(0,1)
def add(a,b): return ((a[0]+b[0])%mod,(a[1]+b[1])%mod)
def neg(a): return (-a[0]%mod,-a[1]%mod)
def sub(a,b): return add(a,neg(b))
def mul(a,b): return ((a[0]*b[0]-a[1]*b[1])%mod,(a[0]*b[1]+a[1]*b[0])%mod)
def scale(a,n): return (a[0]*n%mod,a[1]*n%mod)
def sq(a): return mul(a,a)
def inv(a):
    n=pow((a[0]**2+a[1]**2)%mod,-1,mod)
    return (a[0]*n%mod,-a[1]*n%mod)
def div(a,b): return mul(a,inv(b))
def red(a): return (a[0]%p,a[1]%p)
def cube(a): return mul(a,sq(a))
def jacobi(a,n):
    a%=n; t=1
    while a:
        while a%2==0:
            a//=2
            if n%8 in (3,5):t=-t
        a,n=n,a
        if a%4==n%4==3:t=-t
        a%=n
    return t if n==1 else 0
def slope(P,Q):
    x,y=P; X,Y=Q
    if x==X:
        assert y==Y and red(y)!=z
        return div(sub(scale(sq(x),3),(D,0)),scale(y,2))
    assert red(sub(X,x))!=z
    return div(sub(Y,y),sub(X,x))
def plus(P,Q):
    if P is None:return Q
    if Q is None:return P
    x,y=P; X,Y=Q
    if x==X and add(y,Y)==z:return None
    t=slope(P,Q); u=sub(sub(sq(t),x),X)
    return u,sub(mul(t,sub(x,u)),y)
# [68]P via regular affine doubling and addition charts on this residue class.
def half_point(P):
    Q4=plus(P,P);Q4=plus(Q4,Q4); Q64=Q4
    for _ in range(4):Q64=plus(Q64,Q64)
    return plus(Q64,Q4)
# Hensel lift to actual 136-torsion using y([68]P)=0.
# dy([68]P)/dx(P)=68(3x([68]P)^2-D)/(2y(P)) is a unit.
def lift(Q0):
    x,y=Q0
    def lift_y(x,y):
        rhs=sub(cube(x),scale(x,D))
        for _ in range(3):y=sub(y,div(sub(sq(y),rhs),scale(y,2)))
        assert sq(y)==rhs
        return y
    y=lift_y(x,y)
    for _ in range(3):
        U,V=half_point((x,y))
        deriv=div(scale(sub(scale(sq(U),3),(D,0)),68),scale(y,2))
        x=sub(x,div(V,deriv)); y=lift_y(x,y)
    assert half_point((x,y))[1]==z
    return x,y
def mults(P):
    out=[None]
    for _ in range(1,N):out.append(plus(out[-1],P))
    assert plus(out[-1],P) is None
    return out
def cm(P):return (neg(P[0]),mul(I,P[1])) if P else None
Q0=((220,92),(109,81))
assert red(sub(sq(Q0[1]),sub(cube(Q0[0]),scale(Q0[0],D))))==z
Q=lift(Q0)
assert tuple(map(red,Q))==Q0
U=mults(Q); V=mults(cm(Q)); grid=[[plus(u,v) for v in V] for u in U]
assert len({None if P is None else tuple(map(red,P)) for row in grid for P in row})==N*N
print('LIFT_AND_GRID_OK',Q,flush=True,file=sys.stderr)
def primary(a,b):return (a-1+b)%4==0 and (b-a+1)%4==0
def weight(a,b):
    vals=[(a,b),(-b,a),(-a,-b),(b,-a)]
    es=[j for j,(A,B) in enumerate(vals) if primary(A,B)]
    assert len(es)==1
    ch=jacobi(34,a*a+b*b); assert abs(ch)==1
    return scale([one,neg(I),neg(one),I][es[0]],ch)
# E1*(Q) via zeta addition law and E1*((N-1)Q)=-E1*(Q).
def e1(a,b,P):
    S=z
    for k in range(1,N-1):
        T=grid[k*a%N][k*b%N]
        S=add(S,slope(T,P))
    return scale(neg(S),pow(N,-1,mod))
# Formal derivation: dx=2y, dy=3x²-D, de=-x.
def deriv(A):
    C=defaultdict(int)
    for (a,b,c),v in A.items():
        if b:
            C[a+2,0,c]+=(2*a+3)*v
            C[a,0,c]-=(2*a+1)*D*v
        elif a:C[a-1,1,c]+=2*a*v
        if c:C[a+1,b,c-1]-=c*v
    return {k:v%mod for k,v in C.items() if v%mod}
# Numerators of [z2^(j+1)] z2*K, divided by (j+1)!.
# For j=3 an extra constant from z2/sigma(z2) dies under z1 differentiation.
polys={1:{(0,0,2):1,(1,0,0):-1},2:{(0,0,3):1,(1,0,1):-3,(0,1,0):-2},3:{(0,0,4):1,(1,0,2):-6,(0,1,1):-8,(2,0,0):-3,(0,0,0):2*D}}
u=Fraction(-D**((p+1)//4)*(-1)**((p+1)//4)*math.comb((p+1)//2,(p+1)//4),2*(p+1))
u_mod=u.numerator*pow(u.denominator,-1,mod)%mod
ops={}
for j,P in polys.items():
    for _ in range(p*j):P=deriv(P)
    fact=math.factorial(p*j)//p**j; assert fact%p
    pref=math.factorial(j)*pow(pow(u_mod,j,mod)*fact*math.factorial(j+1)%mod,-1,mod)%mod
    groups={}
    for (a,b,c),v in P.items():groups.setdefault((b,c),{})[a]=v*pref%mod
    ops[j]=groups
    print('OP_READY',j,len(P),max(a for a,b,c in P),flush=True,file=sys.stderr)
def ev(groups,x,y,e):
    ans=z; powers=[one,e,sq(e),cube(e)]
    for (b,c),G in groups.items():
        v=z
        for k in range(max(G),-1,-1):v=add(mul(v,x),(G.get(k,0),0))
        if b:v=mul(v,y)
        if c:v=mul(v,powers[c])
        ans=add(ans,v)
    return ans
sums=[z]*3; sum0=z; seen=set(); moment=z; echecks=0
for a in range(N):
    for b in range(N):
        if math.gcd(a*a+b*b,N)!=1 or (a,b) in seen:continue
        orb=[(a,b),(-b%N,a),(-a%N,-b%N),(b,-a%N)]
        seen.update(orb)
        P=grid[a][b]; x,y=P; wt=weight(a,b); e=e1(a,b,P)
        if echecks<16:
            assert e1(-b%N,a,cm(P))==mul(neg(I),e)
            echecks+=1
        sum0=add(sum0,scale(mul(wt,e),4))
        moment=add(moment,scale(mul(wt,mul(x,y)),4))
        for j,G in ops.items():sums[j-1]=add(sums[j-1],scale(mul(wt,ev(G,x,y,e)),4))
        if len(seen)%1024==0:print('PRIMITIVE',len(seen),flush=True,file=sys.stderr)
assert len(seen)==8192
vals=[scale(S,pow(4*N,-1,mod)) for S in sums]
def vp(v):
    if v==z:return precision
    k=0
    while all(a%p**(k+1)==0 for a in v):k+=1
    return k
assert sum0==z, ('central sum failed',sum0)
assert all(vp(v)>=2 for v in vals),vals
assert all(v[0]==0 for v in vals) or all(v[1]==0 for v in vals),vals
print(json.dumps(dict(status='PASS_ACTUAL_CRITICAL_RESIDUES',p=p,modulus=mod,generator=Q,primitive_points=len(seen),orbits=len(seen)//4,central_sum=sum0,moment1_mod_p=red(moment),weighted_Rj=sums,Vj_up_to_common_unit=vals,valuations=[vp(v) for v in vals],normalization='common fourth root of unity',new_prime_beyond_preprint=False)))
