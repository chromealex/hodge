#!/usr/bin/env python3
"""Independent exact audit of the compressed local seventh-power sieve."""
import argparse
import json
from pathlib import Path
import sympy as sp


def audit(base):
    p=7; n=14; q=p**n
    x=sp.symbols('x')
    result=[]
    for model in base['models'][:2]:
        f=model['field_polynomial_descending'][::-1]
        assert sp.Poly.from_list(f[::-1],x,modulus=p).is_irreducible
        j0=model['j']; z=(0,)*n; one=(1,)+(0,)*(n-1); v=(0,1)+(0,)*(n-2)
        def add(a,b,m):return tuple((a[i]+b[i])%m for i in range(n))
        def mul(a,b,m):
            c=[sum(a[i]*b[k-i] for i in range(max(0,k-n+1),min(n-1,k)+1))%m for k in range(2*n-1)]
            for k in range(2*n-2,n-1,-1):
                c[k-n:k]=[(a-c[k]*b)%m for a,b in zip(c[k-n:k],f)]
            return tuple(c[:n])
        def power(a,e,m):
            r=one
            for b in bin(e)[2:]:
                r=mul(r,r,m)
                if b=='1':r=mul(r,a,m)
            return r
        def ev(c,a,m):
            r=z
            for b in reversed(c):r=add(mul(r,a,m),(b,)+(0,)*(n-1),m)
            return r
        def minus1(a,m):return add(a,(-1,)+(0,)*(n-1),m)
        def sub(a,b,m):return tuple((u-v)%m for u,v in zip(a,b))
        def char(a):
            w=minus1(power(a,q-1,49),49)
            assert all(t%7==0 for t in w)
            return tuple(t//7 for t in w)
        v0=char(minus1(v,49)); orbit=[]; full=set(); proj=set(); roots=set(); checks=0
        r=v
        for i in range(n):
            assert r not in roots; roots.add(r)
            chars=[]
            for t in range(7):
                fj=f[:];fj[0]+=7*t;fj[1]-=7*t
                e=ev(fj,r,49); assert all(a%7==0 for a in e)
                der=ev([a*c for a,c in enumerate(fj)][1:],r,7)
                k=mul(tuple((-a//7)%7 for a in e),power(der,q-2,7),7)
                u=tuple(a+7*b for a,b in zip(r,k));assert ev(fj,u,49)==z
                b=sub(char(minus1(u,49)),v0,7);chars.append(b)
                for s in range(7):
                    c=tuple((4*a)%7 for a in add(b,(-s,)+(0,)*(n-1),7))
                    full.add(c);proj.add(c[1:]);checks+=1
            b=chars[0];d=sub(chars[1],b,7)
            assert chars==[tuple((a+t*c)%7 for a,c in zip(b,d)) for t in range(7)]
            orbit.append(dict(index=i,root=list(r),base=list(b),direction=list(d)))
            r=power(r,7,7)
        assert r==v
        rank=0; A=[list(a) for a in sorted(full)]
        for k in range(n):
            i=next((i for i in range(rank,len(A)) if A[i][k]),None)
            if i is None:continue
            A[rank],A[i]=A[i],A[rank]
            A[rank]=[(a*pow(A[rank][k],-1,7))%7 for a in A[rank]]
            for i in range(rank+1,len(A)):
                c=A[i][k]; A[i]=[(a-c*b)%7 for a,b in zip(A[i],A[rank])]
            rank+=1
        result.append(dict(name=model['name'],j=j0,prime=7,residue_degree=n,orbit=orbit,full_classes=len(full),mod_scalar_classes=len(proj),linear_span_rank=rank,ambient_norm_kernel=str(7**13),ambient_norm_kernel_mod_scalar=str(7**12),direct_checks=checks,trace_checks=checks))
    return result


def main():
    p=argparse.ArgumentParser(description=__doc__);p.add_argument('base',type=Path);p.add_argument('--certificate',type=Path);p.add_argument('--out',type=Path);a=p.parse_args()
    rows=audit(json.loads(a.base.read_text()))
    if a.certificate:assert rows==json.loads(a.certificate.read_text())['models']
    raw=json.dumps([[r['name'],r['orbit']] for r in rows],separators=(',',':'))
    h=0
    for c in raw:h=(h*257+ord(c))%((1<<127)-1)
    result=dict(status='PASS',models=[{k:v for k,v in r.items() if k!='orbit'} for r in rows],orbit_checksum=str(h),scope='Independent Hensel and character audit; trace check count refers to generator, not repeated here')
    if a.out:a.out.write_text(json.dumps(result,indent=2)+'\n')
    print(json.dumps(result,indent=2))
if __name__=='__main__':main()
