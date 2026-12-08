#!/usr/bin/env python3
"""Independent exact matrix verifier for the 864b1 dyadic basis."""
import json
import sys
from pathlib import Path


def require(ok, label):
    if not ok:
        raise ValueError(label)


def verify(base, cert):
    bits = int(cert['precisionBits']); m = 1 << bits
    require(cert['model'] == '864b1' and cert['prime'] == 2, 'model')
    f = next(z['field_polynomial_descending'] for z in base['models'] if z['name']=='864b1')
    g = [tuple(map(int, a)) for a in cert['factor']]
    require(len(g)==4 and all(c%2==0 for a in g for c in a) and any(c%4==2 for c in g[0]), 'Eisenstein')
    # Explicit multiplication matrices for the basis (1,w,pi,w*pi,...).
    def matvec(A, v, modulus=m):
        return tuple(sum(a*b for a,b in zip(row,v))%modulus for row in A)
    def matmul(A,B,modulus=m):
        return tuple(zip(*(matvec(A,c,modulus) for c in zip(*B))))
    def add(a,b): return tuple((x+y)%m for x,y in zip(a,b))
    def scale(a,b): return tuple((x*b)%m for x in a)
    def sub(a,b): return add(a,scale(b,-1))
    def cst(a): return (a%m,)+(0,)*7
    e = [tuple(int(i==j) for i in range(8)) for j in range(8)]
    W = tuple(zip(*(e[i+1] if i%2==0 else add(scale(e[i-1],-1),scale(e[i],-1)) for i in range(8))))
    gp = tuple(-c%m for a in g for c in a)
    U = tuple(zip(*([e[i+2] for i in range(6)]+[gp,matvec(W,gp)])))
    require(matmul(W,U)==matmul(U,W),'commuting generators')
    I=tuple(zip(*e)); powers=[I,U,matmul(U,U),matmul(U,matmul(U,U))]
    matrices=[]
    for u in powers: matrices.extend([u,matmul(u,W)])
    def mul(a,b):
        out=(0,)*8
        for x,A in zip(a,matrices):
            if x: out=add(out,scale(matvec(A,b),x))
        return out
    def square(a): return mul(a,a)
    def valuation(a):
        def ord2(x): return (x & -x).bit_length()-1 if x else bits
        return min(4*bits,*(4*ord2(x)+i//2 for i,x in enumerate(a)))
    def residue_log(a):
        return {(1,0):0,(0,1):1,(1,1):2}[tuple(x%2 for x in a)]
    def character(a):
        n=valuation(a); require(n<4*bits-8,'precision')
        q,r=divmod(n,4)
        return (n%3,(residue_log([a[2*r]>>q,a[2*r+1]>>q])-q*residue_log([c//2 for c in g[0]]))%3)
    # Independent check of the scaled polynomial using exact integers in
    # Z[w][t] before the division; evaluate via the matrix action of pi.
    def p_mul(a,b): return (a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]-a[1]*b[1])
    def p_add(a,b): return tuple(x+y for x,y in zip(a,b))
    F=[(0,0)]
    for c in f:
        new=[(0,0)]*(len(F)+1)
        for i,a in enumerate(F):
            new[i]=p_add(new[i],p_mul(a,(0,3)))
            new[i+1]=p_add(new[i+1],p_mul(a,(4,0)))
        new[0]=p_add(new[0],(int(c),0)); F=new
    require(all(x%256==0 for a in F for x in a),'scaled coefficients')
    F=[tuple(x//256 for x in a) for a in F]
    require(all(tuple(x%2 for x in a)==((1,0) if i==4 else (0,0)) for i,a in enumerate(F)),'scaled reduction')
    ev=(0,)*8
    for a,b in reversed(F): ev=add(matvec(U,ev),add(cst(a),scale(e[1],b)))
    require(ev==(0,)*8,'factor evaluation')
    v=add(scale(e[1],3),scale(e[2],4)); delta=add(square(add(v,cst(2))),cst(4))
    omegas=[e[1],square(e[1])]
    def hensel(y,a):
        r=valuation(sub(square(y),a)); d=4+valuation(y)
        require(r>2*d,'strict Hensel')
        return {'rootVal':valuation(y),'residualVal':r,'derivativeVal':d,'rootErrorLowerBound':r-d}
    ss=[tuple(map(int,a)) for a in cert['squareRootsOfRadicands']]
    sh=[hensel(s,mul(delta,sub(scale(w,3),cst(1)))) for w,s in zip(omegas,ss)]
    require(sh==cert['radicandHensel'],'radicand certificates')
    rows=[]
    for point in cert['basis']:
        x=tuple(map(int,point['x'])); y=tuple(map(int,point['y']))
        x2=square(x); x3=mul(x2,x); xx=add(x2,x)
        N=sub(mul(v,sub(sub(x3,scale(x,3)),cst(1))),scale(xx,9))
        D=add(sub(add(x3,scale(x2,3)),cst(1)),mul(v,xx))
        rhs=mul(delta,add(square(add(N,scale(D,2))),scale(square(D),4)))
        yh=hensel(y,rhs); require(yh==point['yHensel'],'point Hensel certificate')
        H=sub(N,mul(v,D)); Z=sub(y,mul(delta,D)); row=[]
        for i,(w,s) in enumerate(zip(omegas,ss)):
            c=sub(scale(w,3),v)
            a=add(mul(c,Z),mul(sub(delta,s),H)); b=add(mul(c,Z),mul(add(delta,s),H))
            bound=min(yh['rootErrorLowerBound'],sh[i]['rootErrorLowerBound'])
            require(bound>max(valuation(a),valuation(b)),'stable class')
            ca=character(a); cb=character(b)
            got={'numeratorVal':valuation(a),'denominatorVal':valuation(b),'numeratorChar':list(ca),'denominatorChar':list(cb),'errorLowerBound':bound}
            require(got==point['cert'][i],'character certificate')
            row.extend((x-y)%3 for x,y in zip(ca,cb))
        require(row==point['vector'] and row[0]==row[2]==0,'unit vector')
        rows.append(row)
    require(len(rows)==2 and (rows[0][1]*rows[1][3]-rows[0][3]*rows[1][1])%3!=0,'rank two')
    return {'status':'PASS','method':'independent 8x8 multiplication matrices','precisionBits':bits,'vectors':rows,'rank':2}


if __name__=='__main__':
    base,cert=(json.loads(Path(p).read_text()) for p in sys.argv[1:3])
    print(json.dumps(verify(base,cert),indent=2))
