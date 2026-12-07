"""Certified finite-height period exclusion in a rational Fermat-cycle basis.

All enclosures are integer fixed-point intervals; no floating-point inputs
or evaluations are used. See docs/invariant-periods.md for the rational
structure, analytic continuation and scope of the certificate.
"""
from fractions import Fraction as Q
from functools import lru_cache
from itertools import permutations
from math import comb, factorial, isqrt
import json

SCALE = 10**80
ORDER = 220
GRID = 64
FIBERS = (Q(1331, 8), Q(125, 27))
SQUARES = (Q(11, 2), Q(5, 3))
COEFF = (1, 31, 90, 65, 15)


def ceildiv(a, b):
    return -((-a)//b)


class I:
    """Closed interval [lo,hi]/SCALE, with outward integer rounding."""
    __slots__ = ('lo', 'hi')
    def __init__(self, lo, hi=None):
        if hi is None:
            x=Q(lo)*SCALE
            lo,hi=x.numerator//x.denominator,ceildiv(x.numerator,x.denominator)
        if lo>hi: raise ValueError('reversed interval')
        self.lo,self.hi=lo,hi
    def __add__(a,b): return I(a.lo+b.lo,a.hi+b.hi)
    def __neg__(a): return I(-a.hi,-a.lo)
    def __sub__(a,b): return a+-b
    def __mul__(a,b):
        v=(a.lo*b.lo,a.lo*b.hi,a.hi*b.lo,a.hi*b.hi)
        return I(min(v)//SCALE,ceildiv(max(v),SCALE))
    def scale(a,n):
        if n<0:return (-a).scale(-n)
        return I(a.lo*n,a.hi*n)
    def divint(a,n):
        if n<=0:raise ValueError('positive divisor required')
        return I(a.lo//n,ceildiv(a.hi,n))
    def __truediv__(a,b):
        if b.lo<=0<=b.hi: raise ZeroDivisionError('interval contains zero')
        if b.hi<0:return (-a)/(-b)
        vals=(Q(a.lo*SCALE,b.lo),Q(a.lo*SCALE,b.hi),Q(a.hi*SCALE,b.lo),Q(a.hi*SCALE,b.hi))
        m,M=min(vals),max(vals)
        return I(m.numerator//m.denominator,ceildiv(M.numerator,M.denominator))
    def square(a):
        if a.lo<=0<=a.hi: return I(0,ceildiv(max(a.lo*a.lo,a.hi*a.hi),SCALE))
        v=(a.lo*a.lo,a.hi*a.hi)
        return I(min(v)//SCALE,ceildiv(max(v),SCALE))
    def sqrt(a):
        if a.lo<0:raise ValueError('negative square root')
        return I(isqrt(a.lo*SCALE),isqrt(a.hi*SCALE)+1)
    def absmax(a):return max(abs(a.lo),abs(a.hi))
    def absmin(a):return max(0,a.lo,-a.hi)
    def power(a,n):
        b=I(1)
        for _ in range(n):b=b*a
        return b
    def fractions(a):return Q(a.lo,SCALE),Q(a.hi,SCALE)


class C:
    """Rectangular complex interval; the L1 norm is submultiplicative."""
    __slots__=('r','i')
    def __init__(self,r=0,i=0):
        self.r=r if isinstance(r,I) else I(r)
        self.i=i if isinstance(i,I) else I(i)
    def __add__(a,b):return C(a.r+b.r,a.i+b.i)
    def __neg__(a):return C(-a.r,-a.i)
    def __sub__(a,b):return a+-b
    def __mul__(a,b):return C(a.r*b.r-a.i*b.i,a.r*b.i+a.i*b.r)
    def scale(a,n):return C(a.r.scale(n),a.i.scale(n))
    def divint(a,n):return C(a.r.divint(n),a.i.divint(n))
    def reciprocal(a):
        den=a.r.square()+a.i.square()
        return C(a.r/den,-a.i/den)
    def power(a,n):
        b=C(1)
        for _ in range(n):b=b*a
        return b
    def upper(a):return a.r.absmax()+a.i.absmax()
    def lower(a):return max(a.r.absmin(),a.i.absmin())
    def expand(a,e):return C(I(a.r.lo-e,a.r.hi+e),I(a.i.lo-e,a.i.hi+e))


@lru_cache(None)
def gamma_sixth(j):
    """Gamma(j/6) = 6 integral u^(j-1) exp(-u^6) du, exact bounds."""
    if j not in range(1,6):raise ValueError('require j=1..5')
    R=Q(5,2); x=R**6
    n=1000; term=6*R**j; total=Q(0)
    for k in range(n+1):
        total+=term/(j+6*k)
        term*=-x/(k+1)
    # Even Taylor truncation is an upper bound; the next term gives lower.
    low=total+term/(j+6*(n+1))
    high=total+Q(1,2**int(x)) # tail <= exp(-R^6) < 2^-floor(R^6)
    return I(I(low).lo,I(high).hi)


def initial(square):
    """Five period jets in the rotated rational Pham-cycle basis."""
    alpha=I(square).sqrt()
    zeta=C(I(Q(1,2)),I(3).sqrt().divint(2))
    weights=(1,-27,64,-27,1)
    rows=[]
    for n in range(5):
        c=gamma_sixth(n+1).power(6)*alpha.power(n)
        c=c.scale(weights[n]*6**n).divint(factorial(n)*GRID**n)
        rows.append([C(c)*zeta.power((j*(n+1))%6) for j in range(5)])
    return rows


def coeffs(c,h,z):
    cp=[c.power(k) for k in range(7)];hp=[h.power(k) for k in range(7)]
    Z=C(z)
    def binomial(k,j):return (cp[k-j]*hp[j]).scale(comb(k,j))
    q=[-(Z*binomial(6,j)) for j in range(7)];q[0]=q[0]+C(1)
    r=[[(Z*hp[5-k]*binomial(k+1,j)).scale(COEFF[k]) for j in range(k+2)] for k in range(5)]
    return q,r


def local_majorant(q,r):
    # On |w|<=2 use complex L1 upper bound; |q(0)|>=max(|Re|,|Im|).
    # Ordinary complex modulus is used in the analytic estimate, not the L1 norm.
    den=q[0].lower()-sum(q[j].upper()*2**j for j in range(1,7))
    if den<=0:raise ArithmeticError('Taylor disk not certified singularity-free')
    last=sum(sum(v.upper()*2**j for j,v in enumerate(row))*factorial(k) for k,row in enumerate(r))
    # y=(g,g',g''/2!,g'''/3!,g''''/4!); max row-sum norm bound.
    M=max(4,ceildiv(last,24*den))
    return M


def step(jet,c,h,z,order=ORDER):
    if order<12:raise ValueError('Taylor order too small')
    q,r=coeffs(c,h,z);M=local_majorant(q,r)
    qinv=q[0].reciprocal()
    a=[list(row) for row in jet]
    # Pre-normalize coefficients once; q0 is the only division by complex interval.
    qs=[-v*qinv for v in q];rs=[[v*qinv for v in row] for row in r]
    for n in range(order-4):
        terms=[]
        for j in range(1,min(6,n)+1):
            m=n-j+5
            terms.append((m,qs[j].scale(factorial(5)*comb(m,5))))
        for k,row in enumerate(rs):
            for j in range(min(k+1,n)+1):
                m=n-j+k
                terms.append((m,row[j].scale(factorial(k)*comb(m,k))))
        denom=factorial(5)*comb(n+5,5)
        a.append([sum_c([v*a[m][i] for m,v in terms]).divint(denom) for i in range(5)])
    # Cauchy bound for g on |w|=2: max initial jet * exp(2M) < *2^(4M).
    # For n>order, n^k/2^n is dominated by a geometric series ratio <=3/4.
    out=[]
    for k in range(5):
        row=[]
        for i in range(5):
            v=sum_c([a[m][i].scale(comb(m,k)) for m in range(k,order+1)])
            init=max(jet[j][i].upper() for j in range(5))
            err=ceildiv(4*init*2**(4*M)*(order+1)**k,2**(order+1))
            row.append(v.expand(err))
        out.append(row)
    return out,M


def sum_c(xs):
    r=C()
    for v in xs:r=r+v
    return r


def evaluate(z,square,order=ORDER):
    if square**3!=z:raise ValueError('parameter mismatch')
    # Rational path in s=t/sqrt(square): 0 -> i/8 -> 1+i/8 -> 1.
    path=[(0,1)]*(GRID//8)+[(1,0)]*GRID+[(0,-1)]*(GRID//8)
    jet=initial(square);c=C();old=(1,0);max_M=0
    for direction in path:
        # Re-express normalized jets for new complex step; direction ratios are units.
        ratio=C(direction[0]*old[0]+direction[1]*old[1],direction[1]*old[0]-direction[0]*old[1])
        jet=[[v*ratio.power(k) for v in row] for k,row in enumerate(jet)]
        h=C(Q(direction[0],GRID),Q(direction[1],GRID))
        jet,M=step(jet,c,h,z,order);max_M=max(max_M,M)
        c=c+h;old=direction
    if c.r.lo!=SCALE or c.r.hi!=SCALE or c.i.lo or c.i.hi:raise ArithmeticError('bad endpoint')
    # f' in s coordinate, not scaled by the final imaginary step.
    jet[1]=[v*C(0,GRID) for v in jet[1]]
    return [jet[0],jet[1]],max_M


def determinant(A):
    n=len(A);out=I(0)
    for p in permutations(range(n)):
        t=I(1)
        for i,j in enumerate(p):t=t*A[i][j]
        if sum(p[i]>p[j] for i in range(n) for j in range(i+1,n))%2:t=-t
        out=out+t
    return out


def line_ratios(periods):
    A=[[v.r for v in periods[0]],[v.i for v in periods[0]],
       [v.r for v in periods[1]],[v.i for v in periods[1]]]
    cof=[determinant([[row[j] for j in range(5) if j!=i] for row in A]).scale((-1)**i) for i in range(5)]
    pivot=max(range(5),key=lambda j:cof[j].absmin())
    if not cof[pivot].absmin():raise ArithmeticError('cannot certify rank four')
    return pivot,[v/cof[pivot] for v in cof]


def simplest_positive(lo,hi):
    """Minimum-denominator fraction in a closed nonnegative rational interval."""
    if not 0<=lo<=hi:raise ValueError('invalid interval')
    a=ceildiv(lo.numerator,lo.denominator)
    if a<=hi:return Q(a)
    k=lo.numerator//lo.denominator
    return k+1/simplest_positive(1/(hi-k),1/(lo-k))


def simplest(lo,hi):
    if lo<=0<=hi:return Q(0)
    if hi<0:return -simplest_positive(-hi,-lo)
    return simplest_positive(lo,hi)


def gram_schmidt(basis):
    n=len(basis);stars=[];norms=[];mu=[[Q(0)]*n for _ in range(n)]
    for i,b in enumerate(basis):
        u=list(map(Q,b))
        for j in range(i):
            mu[i][j]=sum(Q(x)*y for x,y in zip(b,stars[j]))/norms[j]
            u=[x-mu[i][j]*y for x,y in zip(u,stars[j])]
        v=sum(x*x for x in u)
        if not v:raise ValueError('dependent lattice basis')
        stars.append(u);norms.append(v)
    return mu,norms


def lll(basis):
    """Exact rational LLL; all row operations are unimodular."""
    b=[list(row) for row in basis];n=len(b)
    transform=[[int(i==j) for j in range(n)] for i in range(n)]
    k=1
    while k<n:
        mu,norms=gram_schmidt(b)
        for j in range(k-1,-1,-1):
            a=mu[k][j]+Q(1,2);r=a.numerator//a.denominator
            if r:
                b[k]=[x-r*y for x,y in zip(b[k],b[j])]
                transform[k]=[x-r*y for x,y in zip(transform[k],transform[j])]
                mu,norms=gram_schmidt(b)
        if norms[k]>=(Q(3,4)-mu[k][k-1]**2)*norms[k-1]:k+=1
        else:
            b[k],b[k-1]=b[k-1],b[k]
            transform[k],transform[k-1]=transform[k-1],transform[k]
            k=max(1,k-1)
    return b,transform


def lattice_bound(ratios,indices,T):
    """Certify no integer vector of height H by two simultaneous ratios."""
    if len(indices)!=2 or T<=0:raise ValueError('invalid lattice data')
    A=[];errors=[]
    for j in indices:
        lo,hi=ratios[j].fractions();mid=(lo+hi)*T/2+Q(1,2)
        a=mid.numerator//mid.denominator;A.append(a)
        errors.append(max(abs(a-T*lo),abs(a-T*hi)))
    basis=[[1,*A],[0,T,0],[0,0,T]]
    reduced,U=lll(basis)
    # Verify a unimodular change of basis, independently of LLL conditions.
    det=sum((-1)**sum(p[i]>p[j] for i in range(3) for j in range(i+1,3))*U[0][p[0]]*U[1][p[1]]*U[2][p[2]] for p in permutations(range(3)))
    if abs(det)!=1 or reduced!=[[sum(U[i][k]*basis[k][j] for k in range(3)) for j in range(3)] for i in range(3)]:
        raise ArithmeticError('not a unimodular lattice basis')
    _,norms=gram_schmidt(reduced)
    threshold=min(norms)/(1+sum(e*e for e in errors))
    H=isqrt((threshold.numerator-1)//threshold.denominator)
    if not H*H<threshold:raise ArithmeticError('non-strict height bound')
    return {'indices':list(indices),'T':T,'rounded':A,'errors':list(map(str,errors)),
            'reduced_basis':reduced,'unimodular_transform':U,
            'gram_schmidt_norms_squared':list(map(str,norms)),
            'excluded_integer_height':H}


def best_lattice_bound(ratios,pivot):
    from itertools import combinations
    best=None
    for i,j in combinations([k for k in range(len(ratios)) if k!=pivot],2):
        width=max(ratios[k].hi-ratios[k].lo for k in (i,j))
        k=0
        while width*10**(k+1)<=SCALE:k+=1
        for m in range(max(0,k-2),k+3):
            w=lattice_bound(ratios,(i,j),10**m)
            if best is None or w['excluded_integer_height']>best['excluded_integer_height']:best=w
    return best


def certificate(order=ORDER):
    out=[]
    for z,square in zip(FIBERS,SQUARES):
        periods,M=evaluate(z,square,order)
        pivot,ratios=line_ratios(periods)
        rows=[]
        for j,r in enumerate(ratios):
            lo,hi=r.fractions();s=simplest(lo,hi)
            if not lo<=s<=hi:raise ArithmeticError('fraction outside enclosure')
            rows.append({'index':j,'interval_scaled':[r.lo,r.hi],
                         'minimum_denominator':s.denominator,'simplest_fraction':str(s)})
        D=max(r['minimum_denominator'] for r in rows)
        out.append({'z':str(z),'scale':SCALE,'taylor_order':order,'path_steps':GRID*5//4,
                    'max_majorant':M,'pivot':pivot,'ratios':rows,
                    'single_ratio_excluded_integer_height':D-1,
                    'simultaneous_lattice_bound':best_lattice_bound(ratios,pivot),
                    'unrestricted_rational_hodge_rank':'unknown'})
    return out


if __name__=='__main__':print(json.dumps(certificate(),indent=2))
