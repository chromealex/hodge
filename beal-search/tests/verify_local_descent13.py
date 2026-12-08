#!/usr/bin/env python3
"""Independent prime-field verifier and exact quadratic-residue-field audit."""
import argparse
import json
from pathlib import Path
from math import isqrt
from fractions import Fraction


def prime(p):
    return p>=2 and all(p%d for d in range(2,isqrt(p)+1))


def ev(c,x,p):
    n=0
    for a in c:n=(n*x+a)%p
    return n


def mul(a,b,p):
    z=[0]*(len(a)+len(b)-1)
    for i,x in enumerate(a):
        for j,y in enumerate(b):z[i+j]=(z[i+j]+x*y)%p
    return z


def trim(a):
    while a and a[-1]==0:a.pop()
    return a


def rem(a,b,p):
    a=trim(a[:]);b=trim(b[:]);u=pow(b[-1],-1,p)
    while len(a)>=len(b):
        k=len(a)-len(b);c=a[-1]*u%p
        for i,x in enumerate(b):a[k+i]=(a[k+i]-c*x)%p
        trim(a)
    return a


def gcd(a,b,p):
    while b:a,b=b,rem(a,b,p)
    return a


def irreducible(c,p):
    f=c[::-1];d=len(f)-1
    if d==1:return True
    z=[0,1]
    for k in range(1,d+1):
        a=z;b=[1];n=p
        while n:
            if n&1:b=rem(mul(b,a,p),f,p)
            n//=2
            if n:a=rem(mul(a,a,p),f,p)
        z=b
        if k<=d//2:
            w=z+[0]*max(0,2-len(z));w[1]=(w[1]-1)%p
            if len(gcd(f,trim(w),p))!=1:return False
    return z==[0,1]


def real_roots(c):
    a=[Fraction(x) for x in c[::-1]];b=[i*a[i] for i in range(1,len(a))]
    chain=[a,b]
    while b:
        r=a[:]
        while len(r)>=len(b):
            v=r[-1]/b[-1];k=len(r)-len(b)
            for i,x in enumerate(b):r[k+i]-=v*x
            trim(r)
        if not r:break
        a,b=b,[-x for x in r];chain.append(b)
    def variations(negative):
        signs=[(1 if r[-1]>0 else -1)*(-1 if negative and (len(r)-1)%2 else 1) for r in chain]
        return sum(a!=b for a,b in zip(signs,signs[1:]))
    return variations(True)-variations(False)


def small_factor_counts(f,p,bound):
    # degree of gcd(f,X^(p^d)-X) = sum_{e|d} e*n_e.
    f=[x%p for x in f[::-1]];z=[0,1];d=0;counts={}
    while p**(d+1)<=bound:
        d+=1;a=z;b=[1];n=p
        while n:
            if n&1:b=rem(mul(b,a,p),f,p)
            n//=2
            if n:a=rem(mul(a,a,p),f,p)
        z=b;w=z+[0]*max(0,2-len(z));w[1]=(w[1]-1)%p
        degree=len(gcd(f,trim(w),p))-1
        degree-=sum(e*c for e,c in counts.items() if d%e==0)
        assert degree>=0 and degree%d==0
        counts[d]=degree//d
    return counts


def masks(degrees, values, n):
    diag=sum((d%2)<<i for i,d in enumerate(degrees))
    ambient={min(m,m^diag) for m in range(1<<len(degrees)) if m.bit_count()%2==0}
    image={0};points=2;branch=0
    for vals,ispoint in values:
        if not ispoint:continue
        vals=list(vals);zero=[i for i,v in enumerate(vals) if v==0]
        if zero:
            assert len(zero)==1 and degrees[zero[0]]==1
            # derivative of monic h at simple root: character is product of others.
            mask=sum((v==-1)<<i for i,v in enumerate(vals))
            if mask.bit_count()%2:mask|=1<<zero[0]
            points+=1;branch+=1
        else:
            mask=sum((v==-1)<<i for i,v in enumerate(vals));points+=2
        assert mask.bit_count()%2==0
        image.add(min(mask,mask^diag))
    assert image<=ambient and (points-n-1)**2<=16*n
    return dict(diagonal=diag,ambient=sorted(ambient),image=sorted(image),point_count=points,branch_points=branch)


def verify_one(row):
    p,v=row['p'],row['v'];fs=row['factors'];degrees=[len(f)-1 for f in fs]
    assert degrees==row['degrees'] and sum(degrees)==6 and len({tuple(f) for f in fs})==len(fs)
    assert all(f[0]==1 and irreducible(f,p) for f in fs)
    h=[1]
    for f in fs:h=mul(h,f[::-1],p)
    delta=((v+2)**2+4)%p;inv=pow(delta,-1,p)
    sq=[0]*p
    for y in range(p):sq[y*y%p]+=1
    values=[]
    for x in range(p):
        N=v*(x**3-3*x-1)-9*x*(x+1);D=x**3+3*x*x-1+v*x*(x+1)
        z=((N+2*D)**2+4*D*D)*inv%p
        assert ev(h[::-1],x,p)==z
        ch=[sq[ev(f,x,p)]-1 if ev(f,x,p) else 0 for f in fs]
        values.append((ch,sq[z]>0))
    result=masks(degrees,values,p)
    assert all(row[k]==v for k,v in result.items())
    return len(fs)


class Fq:
    """a+b*t encoded a+p*b; t^2+B*t+C=0."""
    def __init__(self,p,f):
        assert len(f)==3 and f[0]==1 and irreducible(f,p)
        self.p=p;self.B=f[1];self.C=f[2];self.q=p*p
    def add(self,x,y):
        p=self.p;return (x%p+y%p)%p+p*((x//p+y//p)%p)
    def neg(self,x):
        p=self.p;return (-x%p)%p+p*((- (x//p))%p)
    def mul(self,x,y):
        p=self.p;a,b=x%p,x//p;c,d=y%p,y//p
        return (a*c-b*d*self.C)%p+p*((a*d+b*c-b*d*self.B)%p)
    def pow(self,x,n):
        a=1
        while n:
            if n&1:a=self.mul(a,x)
            n//=2
            if n:x=self.mul(x,x)
        return a
    def ev(self,co,x):
        a=0
        for c in co:a=self.add(self.mul(a,x),c)
        return a
    def pmul(self,a,b):
        z=[0]*(len(a)+len(b)-1)
        for i,x in enumerate(a):
            for j,y in enumerate(b):z[i+j]=self.add(z[i+j],self.mul(x,y))
        return z


def quadratic_place(w):
    p=w['p'];k=Fq(p,w['factor']);q=k.q;v=p
    A=k.add(v,2);delta=k.add(k.mul(A,A),4);assert delta
    i=next(i for i in range(q) if k.mul(i,i)==p-1)
    N=[v,0,k.neg(k.add(k.mul(3,v),9)),k.neg(v)]
    N[1]=k.neg(9)
    D=[1,k.add(3,v),v,p-1]
    cubics=[];factors=[]
    for j in (i,k.neg(i)):
        c=k.add(2,k.mul(2,j));pol=[k.add(a,k.mul(c,b)) for a,b in zip(N,D)]
        lc=pol[0];assert lc;pol=[k.mul(a,k.pow(lc,q-2)) for a in pol]
        roots=[a for a in range(q) if k.ev(pol,a)==0]
        assert len(roots) in (0,3)
        cubics.append(pol)
        factors.extend([[1,k.neg(a)] for a in roots] if roots else [pol])
    factors.sort(key=lambda f:(len(f),f));assert len({tuple(f) for f in factors})==len(factors)
    degrees=[len(f)-1 for f in factors];h=[1]
    for f in factors:h=k.pmul(h,f)
    assert h==k.pmul(*cubics)
    squares=[0]*q
    for y in range(q):squares[k.mul(y,y)]+=1
    values=[]
    for a in range(q):
        n=k.ev(N,a);d=k.ev(D,a);t=k.add(n,k.mul(2,d))
        z=k.mul(k.add(k.mul(t,t),k.mul(4,k.mul(d,d))),k.pow(delta,q-2))
        assert k.ev(h,a)==z
        chars=[]
        for f in factors:
            b=k.ev(f,a);chars.append(squares[b]-1 if b else 0)
        values.append((chars,squares[z]>0))
    return {**w,'norm':q,'factors':factors,'degrees':degrees,**masks(degrees,values,q)}


def verify(base,data):
    checks=0;rows=[]
    for b,m in zip(base['models'],data['models'],strict=True):
        assert b['name']==m['name'];f=b['field_polynomial_descending'];factors=0
        real=real_roots(f);assert m['K_signature']==[real,(14-real)//2]
        assert m['M_signature']==[0,14] and m['L_signature']==[0,42]
        expected=[(p,v) for p in range(5,data['bound']+1) if p!=13 and prime(p) for v in range(p) if ev(f,v,p)==0]
        assert expected==[(r['p'],r['v']) for r in m['degree_one_places']]
        for r in m['degree_one_places']:factors+=verify_one(r);checks+=1
        higher=[]
        # Independent exhaustive enumeration of all monic irreducible quadratics
        # over p^2 <= bound. Higher degrees checked by original factorization.
        for p in range(5,isqrt(data['bound'])+1):
            if p==13 or not prime(p):continue
            for a in range(p):
                for c in range(p):
                    pol=[1,a,c]
                    if irreducible(pol,p) and not rem([x%p for x in f[::-1]],pol[::-1],p):higher.append((p,tuple(pol)))
        assert sorted(higher)==sorted((r['p'],tuple(r['factor'])) for r in m['higher_degree_places_pending'] if r['degree']==2)
        assert all(r['degree']==2 for r in m['higher_degree_places_pending'])
        for p in range(5,isqrt(data['bound'])+1):
            if p==13 or not prime(p):continue
            for d,c in small_factor_counts(f,p,data['bound']).items():
                if d>=2:assert c==sum(r['p']==p and r['degree']==d for r in m['higher_degree_places_pending'])
        ext=[quadratic_place(w) for w in m['higher_degree_places_pending']]
        rows.append({'name':m['name'],'degree_one_checks':len(expected),'factor_checks':factors,'quadratic_places':ext})
    return {'status':'PASS','degree_one_checks':checks,'quadratic_checks':sum(len(r['quadratic_places']) for r in rows),'models':rows}


if __name__=='__main__':
    p=argparse.ArgumentParser(description=__doc__);p.add_argument('base',type=Path);p.add_argument('certificate',type=Path);p.add_argument('--out',type=Path,required=True);a=p.parse_args()
    result=verify(json.loads(a.base.read_text()),json.loads(a.certificate.read_text()));a.out.write_text(json.dumps(result,indent=2)+'\n')
    print(json.dumps({k:v for k,v in result.items() if k!='models'}))
