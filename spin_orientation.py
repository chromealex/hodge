"""Determinant character on the rational double cover, using an independent anchor.

The finite census checks the determinant signs and squareclasses; the
arithmetic fundamental-group and compatibility argument is in the notes.
"""
from fractions import Fraction
import json
import numpy as np
import sympy as sp
from spin_arithmetic import Field, quotient_trace


def cubic_field_7():
    # F_7[w]/(w^3-2): 2 is not a cube, so the polynomial is irreducible.
    p=7;q=343;d=2
    if any(v**3%p==d for v in range(p)):raise ArithmeticError('reducible cubic')
    F=object.__new__(Field);F.p=p;F.q=q;F.degree=3;F.d=d
    x=np.arange(q,dtype=np.int32);a=x%p;b=x//p%p;c=x//(p*p);F.x=x
    F.add=(a[:,None]+a[None,:])%p+p*((b[:,None]+b[None,:])%p)+p*p*((c[:,None]+c[None,:])%p)
    F.neg=(-a)%p+p*((-b)%p)+p*p*((-c)%p)
    F.mul=(a[:,None]*a[None,:]+d*(b[:,None]*c[None,:]+c[:,None]*b[None,:]))%p+p*((a[:,None]*b[None,:]+b[:,None]*a[None,:]+d*c[:,None]*c[None,:])%p)+p*p*((a[:,None]*c[None,:]+b[:,None]*b[None,:]+c[:,None]*a[None,:])%p)
    F.inv=np.zeros(q,dtype=np.int32);F.inv[1:]=np.argmax(F.mul[1:]==1,axis=1)
    if not np.all(F.mul[x[1:],F.inv[1:]]==1):raise ArithmeticError('invalid field')
    F.chi=np.full(q,-1,dtype=np.int32);F.chi[F.mul[x,x]]=1;F.chi[0]=0
    return F


def purity_signs(p,t1,t2):
    n=p*p;out=[]
    if (t1*t1-t2)%2:raise ArithmeticError('invalid traces')
    for eps in (-1,1):
        a=eps*n-t1;b=(t1*t1-t2)//2+eps*n*a
        c=b-2*n*n;delta=a*a-4*c
        if delta>=0 and abs(a)<=4*n and 4*n*n+2*n*a+c>=0 and 4*n*n-2*n*a+c>=0:out.append(eps)
    return out


def third_trace_sign(p,t1,t2,t3):
    e2=Fraction(t1*t1-t2,2);e3=(t3-t1*t2+e2*t1)/3
    if not e2:raise ValueError('zero e2 does not determine sign')
    eps=e3/(p*p*e2)
    if eps not in (-1,1):raise ArithmeticError('not an orthogonal weight-four polynomial')
    return int(eps),str(e2),str(e3)


def squareclass_candidates(witnesses):
    return [d for d in (-6,-3,-2,-1,1,2,3,6) if all(int(sp.legendre_symbol(d,p))==v for p,v in witnesses)]


def certificate():
    z=Fraction(-1,8);rows=[]
    for p in (7,13,17):
        t1=quotient_trace(Field(p),z);t2=quotient_trace(Field(p,2),z)
        signs=purity_signs(p,t1,t2)
        row=dict(p=p,traces=[t1,t2],purity_signs=signs)
        if p==7:
            t3=quotient_trace(cubic_field_7(),z);eps,e2,e3=third_trace_sign(p,t1,t2,t3)
            row.update(traces=[t1,t2,t3],e2=e2,e3=e3,determinant=eps)
            if eps not in signs:raise ArithmeticError('purity and Newton mismatch')
        else:
            if len(signs)!=1:raise ArithmeticError('ambiguous determinant')
            row['determinant']=signs[0]
        rows.append(row)
    cs=squareclass_candidates([(r['p'],r['determinant']) for r in rows])
    if cs!=[1]:raise ArithmeticError('nontrivial character not excluded')
    return dict(anchor_r=2,anchor_z=str(z),witnesses=rows,unramified_squareclasses=cs,
                ordinary_hodge_rank='unknown: 0 or 1')

if __name__=='__main__':print(json.dumps(certificate(),indent=2))
