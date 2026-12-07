"""Exact twisted point counts and Eisenstein-valued Frobenius traces."""
from collections import Counter
from functools import lru_cache
from itertools import product
import json
from fractions import Fraction
import sympy as sp
from math import isqrt

# Z[zeta], zeta^2-zeta+1=0.
ROOTS=((1,0),(0,1),(-1,1),(-1,0),(0,-1),(1,-1))

def group():
    for e in product(range(6),repeat=4):
        yield (*e,0,-sum(e)%6)

def canon(e):
    return min(tuple(sorted((v+j)%6 for v in e)) for j in range(6))

def primitive_root(p):
    for g in range(2,p):
        if len({pow(g,i,p) for i in range(p-1)})==p-1:return g
    raise ValueError('no primitive root')

class CounterEngine:
    def __init__(self,p,t):
        if p<7 or p%6!=1 or any(p%d==0 for d in range(2,isqrt(p)+1)) or pow(t,6,p) in (0,1):
            raise ValueError('need smooth nonzero fiber at prime p=1 mod 6')
        self.p=p;self.t=t%p;self.g=primitive_root(p)
        self.powers=[pow(x,6,p) for x in range(p)]

    @lru_cache(None)
    def triple(self,es):
        p=self.p; g=self.g
        a,b,c=(pow(g,e,p) for e in es)
        powers=self.powers
        # Zero products are counted by sum only; nonzero products by sum and product.
        zero=[0]*p; nz=[Counter() for _ in range(p)]
        for x,y,z in product(range(p),repeat=3):
            s=(a*powers[x]+b*powers[y]+c*powers[z])%p
            u=x*y*z%p
            if u: nz[u][s]+=1
            else: zero[s]+=1
        return zero,nz

    @lru_cache(None)
    def count_canonical(self,es):
        p=self.p; g=self.g
        # Use sum(es) modulo 6=0. Taking actual integer exponents means
        # the product of sixth roots is g^(sum(es)/6), not necessarily 1.
        k=6*self.t*pow(g,sum(es)//6,p)%p
        za,na=self.triple(es[:3]);zb,nb=self.triple(es[3:])
        btot=[zb[s]+sum(nb[v][s] for v in range(1,p)) for s in range(p)]
        atot=[sum(na[v][s] for v in range(1,p)) for s in range(p)]
        total=sum(za[s]*btot[-s%p]+atot[s]*zb[-s%p] for s in range(p))
        for u in range(1,p):
            for v in range(1,p):
                target=k*u*v%p
                total+=sum(n*nb[v].get((target-s)%p,0) for s,n in na[u].items())
        if (total-1)%(p-1):raise ArithmeticError('nonintegral projective count')
        return (total-1)//(p-1)

    def count(self,e):
        if len(e)!=6 or sum(e)%6:raise ValueError('invalid group element')
        return self.count_canonical(canon(e))

    def trace(self,a):
        p=self.p;ambient=sum(p**i for i in range(5)); x=y=0
        for e in group():
            n=self.count(e)-ambient
            u,v=ROOTS[-sum(i*j for i,j in zip(a,e))%6]
            x+=n*u;y+=n*v
        if x%1296 or y%1296:raise ArithmeticError('nonintegral trace')
        return x//1296,y//1296

# Independent census, same canonical representatives as exceptional_loci.
def census():
    blocks={}
    for a in product(range(1,6),repeat=6):
        if sum(a)%6:continue
        k=tuple((v-a[-1])%6 for v in a)
        blocks.setdefault(k,[]).append(a)
    rows={}
    for k,aa in blocks.items():
        rep=min(tuple(sorted((sgn*v+j)%6 for v in k)) for sgn in (1,-1) for j in range(6) if all((sgn*v+j)%6 for v in k))
        h=tuple(sum(sum(a)==6*q for a in aa) for q in range(1,6))
        row=rows.setdefault(rep,[0,len(aa),h[2]])
        if row[1:]!=[len(aa),h[2]]:raise ArithmeticError('inconsistent census')
        row[0]+=1
    return rows

def certificate(p,t):
    eng=CounterEngine(p,t);rows=[]
    for a,(n,d,cap) in sorted(census().items()):
        u,v=eng.trace(a)
        # Permutations preserve trace; complex conjugates exchange conjugate characters.
        # A non-real trace is allowed, so aggregate over individual blocks below.
        if u*u+u*v+v*v>(d*p*p)**2:raise ArithmeticError('Weil trace bound')
        rows.append(dict(representative=a,blocks=n,dimension=d,h22=cap,trace=[u,v]))
    if sum(r['blocks']*(2*r['trace'][0]+r['trace'][1]) for r in rows)!=2*(eng.count((0,)*6)-sum(p**i for i in range(5))):
        raise ArithmeticError('trace inversion at identity failed')
    return dict(p=p,t=t,twists=len({canon(e) for e in group()}),points=eng.count((0,)*6),orbits=rows)

def mul(x,y):
    a,b=x;c,d=y
    return a*c-b*d,a*d+b*c+b*d


def conj(x):
    a,b=x
    return a+b,-b


def power(x,n):
    r=(1,0)
    for _ in range(n):r=mul(r,x)
    return r


def norm(x):
    a,b=x
    return a*a+a*b+b*b


def determinants(p,d):
    # Eisenstein integers are a UFD; p splits into conjugate norm-p primes.
    m=2*isqrt(p)+2
    a,b=next((a,b) for a in range(-m,m+1) for b in range(-m,m+1) if norm((a,b))==p)
    for i in range(4*d+1):
        q=mul(power((a,b),i),power(conj((a,b)),4*d-i))
        for unit in ROOTS:yield mul(q,unit)


def tate_candidates(p,d,t):
    """Exhaustive superset of Weil polynomials given trace, for rank 2 or 3."""
    if d not in (2,3):raise ValueError('only ranks 2 and 3')
    X=sp.Symbol('x');hist=Counter()
    neg=lambda v:tuple(-i for i in v)
    for det in determinants(p,d):
        w=mul(det,conj(t))
        if any(k%p**4 for k in w):continue
        e=tuple(k//p**4 for k in w)
        if d==2 and e!=t:continue
        coeff=[(1,0),neg(t),det] if d==2 else [(1,0),neg(t),e,neg(det)]
        A=sum(a*(p*p*X)**(d-i) for i,(a,b) in enumerate(coeff))
        B=sum(b*(p*p*X)**(d-i) for i,(a,b) in enumerate(coeff))
        poly=sp.Poly(A*A+A*B+B*B,X,domain=sp.QQ)
        cycl=0
        for n in (1,2,3,4,5,6,7,8,9,10,12,14,18):
            f=sp.Poly(sp.cyclotomic_poly(n,X),X,domain=sp.QQ)
            while poly.rem(f).is_zero:
                poly=poly.exquo(f);cycl+=f.degree()
        if cycl%2:raise ArithmeticError('conjugate root counts must agree')
        hist[cycl//2]+=1
    if not hist:raise ArithmeticError('no Weil candidate')
    return dict(sorted(hist.items()))


def research_certificate():
    rows=[]
    for z,choices in ((Fraction(1331,8),((13,2),(67,6))),
                      (Fraction(125,27),((43,4),(61,12)))):
        reductions=[]
        for p,t in choices:
            if z.denominator%p==0 or (pow(t,6,p)*z.denominator-z.numerator)%p:
                raise ArithmeticError('wrong fiber')
            cert=certificate(p,t)
            for r in cert['orbits']:
                if r['dimension'] in (2,3) and r['h22']<r['dimension']:
                    r['tate_candidate_histogram']=tate_candidates(p,r['dimension'],tuple(r['trace']))
            reductions.append(cert)
        excluded=[]
        for a,(n,d,cap) in sorted(census().items()):
            if any(r.get('tate_candidate_histogram')=={0:sum(r['tate_candidate_histogram'].values())}
                   for c in reductions for r in c['orbits'] if r['representative']==a and 'tate_candidate_histogram' in r):
                excluded.append({'representative':a,'blocks':n,'capacity':n*cap})
        rows.append({'z':str(z),'reductions':reductions,'excluded_algebraic_orbits':excluded,
                     'algebraic_upper_bound_from_reductions':1751-sum(r['capacity'] for r in excluded)})
    return rows

if __name__=='__main__':
    print(json.dumps(research_certificate(),indent=2))
