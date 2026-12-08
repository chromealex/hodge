#!/usr/bin/env python3
"""Independent certificate verifier; standard library only."""
import json
import sys
from fractions import Fraction
from pathlib import Path


def mul(a,b):
    z=[0]*(len(a)+len(b)-1)
    for i,x in enumerate(a):
        for j,y in enumerate(b): z[i+j]+=x*y
    return z


def ev(a,x):
    s=0
    for c in reversed(a): s=s*x+c
    return s


def trim(a):
    while a and not a[-1]: a.pop()
    return a


def rem(a,b,p):
    a=trim([x%p for x in a]); b=trim([x%p for x in b])
    if not b: raise ValueError('zero divisor')
    while len(a)>=len(b):
        c=a[-1]*pow(b[-1],-1,p)%p; k=len(a)-len(b)
        for i,x in enumerate(b): a[k+i]=(a[k+i]-c*x)%p
        trim(a)
    return a


def gcd(a,b,p):
    while b: a,b=b,rem(a,b,p)
    return a


def ppow(a,e,f,p):
    z=[1]
    while e:
        if e&1: z=rem(mul(z,a),f,p)
        a=rem(mul(a,a),f,p); e//=2
    return z


def determinant(a):
    a=[r[:] for r in a]; n=len(a); prev=1; sign=1
    for k in range(n-1):
        i=next((i for i in range(k,n) if a[i][k]),None)
        if i is None:return 0
        if i!=k:a[i],a[k]=a[k],a[i];sign=-sign
        pivot=a[k][k]
        for i in range(k+1,n):
            for j in range(k+1,n):
                q,r=divmod(a[i][j]*pivot-a[i][k]*a[k][j],prev)
                assert r==0
                a[i][j]=q
            a[i][k]=0
        prev=pivot
    return sign*a[-1][-1]


def resultant(a,b):
    a=a[::-1]; b=b[::-1]; m=len(a)-1;n=len(b)-1
    return determinant([[0]*i+a+[0]*(n-1-i) for i in range(n)]+[[0]*i+b+[0]*(m-1-i) for i in range(m)])


def number(f):
    z=1
    for p,e in f.items():
        assert p in ('2','3','13') and isinstance(e,int) and e>0
        z*=int(p)**e
    return z


def verify(data):
    assert len(data['models'])==3
    base=mul([9,3,1],mul(mul([-4,-4,5,3,1],[-4,-4,5,3,1]),[-4,-4,5,3,1]))
    tests=0
    for model,(name,j) in zip(data['models'],[('864a1',-216),('864b1',-13824),('864c1',1536)]):
        assert (model['name'],model['j'])==(name,j)
        f=base[:];f[0]+=j;f[1]-=j
        assert f==model['field_polynomial_descending'][::-1]
        p=model['irreducibility_prime']; assert p in (5,7,31)
        # Rabin criterion: prime divisors of 14 are 2 and 7.
        z=[0,1]
        for k in range(1,15):
            z=ppow(z,p,f,p)
            if k in (2,7):
                w=z+[0]*max(0,2-len(z));w[1]=(w[1]-1)%p
                assert len(gcd([x%p for x in f],trim(w),p))==1
        assert z==[0,1]
        t=[Fraction(x) for x in model['real_interval']]
        vals=[ev(f,x) for x in t]
        assert vals[0]*vals[1]<0 and vals==[Fraction(x) for x in model['real_endpoint_values']]
        w=model['cubic_witness'];p,r,i=w['p'],w['v'],w['i'];assert p in (5,17)
        df=[k*f[k] for k in range(1,15)]
        assert ev(f,r)%p==0 and ev(df,r)%p!=0 and (i*i+1)%p==0
        c=[(-r-(2+2*i))%p,(-3*r-9+(2+2*i)*r)%p,(-9+(2+2*i)*(3+r))%p,(r+2+2*i)%p]
        assert c==[x%p for x in w['coefficients_descending'][::-1]]
        assert c[-1] and all(ev(c,a)%p!=0 for a in range(p))
        assert abs(resultant(f,df))==number(model['polynomial_discriminant_factors'])
        assert abs(resultant(f,[8,4,1]))==number(model['norm_d_factors'])
        assert abs(resultant(f,[9,3,1]))==number(model['norm_P_factors'])
        assert model['field_degrees']==[14,28,84] and model['bad_prime_support']==['2','3','13']
        tests+=1
    return dict(status='PASS',models=tests,rabin_certificates=tests,relative_cubic_certificates=tests,real_embeddings=tests,exact_resultants=3*tests)


if __name__=='__main__':
    path=Path(sys.argv[1]) if len(sys.argv)>1 else Path(__file__).parent.parent/'results/descent13-12.json'
    print(json.dumps(verify(json.loads(path.read_text())),indent=2))
