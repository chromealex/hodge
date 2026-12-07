"""Independent quotient counts and a two-prime discriminant obstruction.

This excludes potentially Tate vectors in the invariant l-adic block, hence
algebraic cycle classes. It does NOT exclude arbitrary rational Hodge classes.
"""
from fractions import Fraction
from math import comb
import json
import numpy as np
import sympy as sp
from higher_frobenius import Field, FIBERS, TwistedCounter, candidate_polynomials, tate_root_count

X=sp.Symbol('x')
INVARIANT=(1,)*6
PRIMES=((31,43),(13,31))
ELL=193


def boundary_count(q):
    """Points of Z=0, sum Y_i=0, product Y_i=0 in projective space."""
    return sum(comb(6,k)*((q-1)**(k-1)+(-1)**k)//q for k in range(1,6))


def quotient_count(F,z):
    """Count the actual finite diagonal quotient, without a twisted Fourier sum."""
    q=F.q; p=F.p
    if z%p in (0,1):raise ValueError('bad reduction')
    target=pow(z,-1,p)
    nz=np.arange(1,q,dtype=np.int32)
    prod=F.mul[1:,1:]
    inv=np.array([0]+[F.pows[-F.logs[u]%(q-1)] for u in range(1,q)],dtype=np.int32)
    invprod=inv[prod]
    sums=F.add[1:,1:]
    # Triple variables now are quotient coordinates, not sixth powers.
    # H(c^3 u,c s)=H(u,s).
    rows=[]
    for r in range(3):
        u=F.pows[r]
        row=np.bincount(F.add[sums,F.mul[u,invprod]].ravel(),minlength=q)
        if int(row.sum())!=(q-1)**2:raise ArithmeticError('triple total')
        rows.append(row)
    rows=np.array(rows,dtype=np.int64)
    def histogram(u):
        log=F.logs[u];r=log%3
        c_inv=F.pows[(-(log-r)//3)%(q-1)]
        return rows[r,F.mul[c_inv,:]]
    S=F.add[6%p,F.neg]
    torus=0
    for u in nz:
        v=int(F.mul[target,inv[u]])
        torus+=int(histogram(int(u))@histogram(v)[S])
    return boundary_count(q)+torus


def quotient_trace(F,z):
    return quotient_count(F,z)-sum(F.q**i for i in range(5))


def real_weil_candidates(p,t1,t2):
    """Exact rank-five rational Weil filter. No guessed determinant sign."""
    n=p*p
    # The normalized invariant representation is orthogonal of odd rank.
    # Its determinant is +/-1, so that sign is a characteristic root.
    e2=Fraction(t1*t1-t2,2)
    if e2.denominator!=1:raise ArithmeticError('nonintegral Newton coefficient')
    out=[]
    for sign in (-1,1):
        a=sign*n-t1
        b=int(e2)+sign*n*a
        Q=sp.Poly(X**4+a*X**3+b*X**2+a*n*n*X+n**4,X)
        P=Q*sp.Poly(X-sign*n,X)
        # If x/n is on the unit circle, y=x/n+n/x is real in [-2,2].
        # Q(x)/x^2 = n^2*(y^2+(a/n)*y+b/n^2-2).
        # Scale the y-variable by n: roots of w^2+a*w+b-2*n^2
        # must lie in [-2*n,2*n]. Check vertex and endpoint signs exactly.
        c=b-2*n*n
        if a*a-4*c<0 or abs(a)>4*n:continue
        if 4*n*n-2*n*a+c<0 or 4*n*n+2*n*a+c<0:continue
        coeff=tuple((int(v),0) for v in P.all_coeffs())
        if coeff not in list(candidate_polynomials(p,5,(t1,0),(t2,0))):
            raise ArithmeticError('independent candidate enumeration mismatch')
        roots=tate_root_count(p,coeff)
        row={'sign':sign,'polynomial':[int(v) for v in P.all_coeffs()],
             'quartic':[int(v) for v in Q.all_coeffs()],'tate_roots':roots}
        if roots==1:
            disc=int(Q.eval(n)*Q.eval(-n))
            if disc<=0:raise ArithmeticError('nonpositive Weil complement product')
            row['complement_determinant_squareclass']=squarefree(disc)
        out.append(row)
    if not out:raise ArithmeticError('no Weil candidate')
    return out


def squarefree(n):
    if not n:raise ValueError('zero square class')
    out=-1 if n<0 else 1
    for p,e in sp.factorint(abs(n)).items():
        if e%2:out*=int(p)
    return out


def local_class(n,l):
    if n==0 or l==2 or not sp.isprime(l):raise ValueError('need nonzero value and odd prime')
    v=0
    while n%l==0:n//=l;v+=1
    return v%2,int(sp.legendre_symbol(n,l))


def witness(z,p,verify_twists=False):
    if z.denominator%p==0:raise ValueError('bad denominator')
    zz=z.numerator*pow(z.denominator,-1,p)%p
    F=Field(p);E=Field(p,2,root=F.root)
    traces=[quotient_trace(f,zz) for f in (F,E)]
    if verify_twists:
        b=TwistedCounter(F,zz);e=TwistedCounter(E,zz,b.base)
        if [(t,0) for t in traces]!=[b.trace(INVARIANT),e.trace(INVARIANT)]:
            raise ArithmeticError('twisted trace mismatch')
    return {'z':str(z),'p':p,'trace':traces[0],'trace2':traces[1],
            'candidates':real_weil_candidates(p,*traces)}


def obstruction(a,b,l=ELL):
    if a['z']!=b['z'] or a['p']==b['p'] or l in (a['p'],b['p']):
        raise ValueError('need distinct good primes and common auxiliary prime')
    if any(not r['candidates'] or any(c['tate_roots']!=1 for c in r['candidates']) for r in (a,b)):
        raise ValueError('all candidates must have exactly one potentially Tate eigenvalue')
    classes=[sorted({local_class(c['complement_determinant_squareclass'],l) for c in r['candidates']}) for r in (a,b)]
    return {'ell':l,'complement_local_squareclasses':classes,
            'disjoint':not set(classes[0]).intersection(classes[1])}


def certificate(verify_twists=False):
    out=[]
    for z,pp in zip(FIBERS,PRIMES):
        a,b=(witness(z,p,verify_twists) for p in pp)
        o=obstruction(a,b)
        if not o['disjoint']:raise ArithmeticError('no discriminant obstruction')
        out.append({'z':str(z),'witnesses':[a,b],'obstruction':o,
                    'invariant_algebraic_rank':0,'invariant_rational_hodge_rank':'unknown: 0 or 1'})
    return out


if __name__=='__main__':print(json.dumps(certificate(),indent=2))
