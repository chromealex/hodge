"""Exact Picard-Fuchs and elliptic exclusion certificates for mixed blocks."""
from collections import Counter
from fractions import Fraction as Q
from math import factorial, prod
import json
import sympy as sp
from exceptional_loci import census, rank_constraints

Z, H, K, X = sp.symbols('z h k x')
A = (1,1,1,1,3,5)
B = (1,1,1,2,3,4)
C = (1,2,2,2,2,3)
D = (1,1,2,2,3,3)


def parameters(a):
    counts = Counter(a)
    shifts = [n for n in range(6) if (-n)%6 not in counts]
    num = sorted(v for v,m in counts.items() for _ in range(m-1))
    den = [j for j in range(1,7) if j not in counts]
    return shifts, num, den


def coefficient(a,n):
    b = tuple((v+n)%6 for v in a)
    if 0 in b:
        return Q(0)
    q, qn = sum(a)//6, sum(b)//6
    factors = prod(v+n-6*j for v,w in zip(a,b) for j in range(1,(v+n-w)//6+1))
    return Q(6)**(qn-q)*Q(factorial(qn-1)*factors,factorial(q-1)*factorial(n))


def operators(orders=72):
    rows=[]
    for a,orbit,hs in census():
        if all(sum(h)==h[2] for h in hs):
            continue
        shifts,num,den=parameters(a)
        for n in range(orders+1):
            lhs=prod(n-6+j for j in den)*coefficient(a,n)
            rhs=prod(n-6+j for j in num)*coefficient(a,n-6) if n>=6 else 0
            if lhs!=rhs:
                raise ValueError('Taylor recurrence failed')
        rows.append({'representative':list(a),'blocks':len(orbit),'order':len(num),
                     'exponents_at_zero_t':shifts,'theta_left_offsets':[j-6 for j in den],
                     'theta_right_offsets':num,'alpha':[str(Q(j,6)) for j in num],
                     'beta':[str(Q(j,6)) for j in den if j!=6]})
    return rows


def gauss(a,b,c,z=Z):
    a,b,c=map(sp.Rational,(a,b,c))
    return (c-(a+b+1)*z)/(z*(1-z)), -a*b/(z*(1-z))


def normal(p,q,x):
    return sp.factor(q-sp.diff(p,x)/2-p*p/4)


def pull_normal(R,x,f,y):
    d=sp.diff(f,y)
    return sp.factor(R.subs(x,f)*d*d+(sp.diff(f,y,3)/d-sp.Rational(3,2)*(sp.diff(f,y,2)/d)**2)/2)


def elliptic_pf():
    p=(2*K+1)/(K*(K+1))
    q=(27*K-4)/(144*K**2*(K+1))
    P=X**3+3*K*X+2*K
    d=sp.diff(P,K)
    R=(-1/(6*(K+1))-(9*K-8)*X/(18*K*(K+1))
       -(9*K-20)*X**2/(24*K*(K+1))-(27*K-4)*X**4/(72*K**2*(K+1)))
    residual=3*d*d/4-p*d*P/2+q*P*P-sp.diff(R,X)*P+sp.Rational(3,2)*R*sp.diff(P,X)
    if sp.cancel(residual)!=0:
        raise ValueError('elliptic Picard-Fuchs exact differential failed')
    return p,q


def elliptic_j(h=H):
    return (h+27)*(h+243)**3/h**3


def elliptic_z(h=H):
    return (h+27)**2/(108*h)


def theta_operator(rep):
    """Ordinary-derivative coefficients for L in z=t^6."""
    _,num,den=parameters(rep)
    def expand(offsets):
        c=[sp.S.One]
        for a in offsets:
            out=[sp.S.Zero]*(len(c)+1)
            for i,v in enumerate(c):
                out[i]+=Z*sp.diff(v,Z)+a*v
                out[i+1]+=Z*v
            c=out
        return c
    l=expand([sp.Rational(j-6,6) for j in den])
    r=expand([sp.Rational(j,6) for j in num])
    raw=[a-Z*b for a,b in zip(l,r)]
    return [sp.cancel(a/raw[-1]) for a in raw]


def symmetric_square_check(rep,a,b):
    p,q=gauss(a,b,a+b+Q(1,2))
    expected=[2*sp.diff(q,Z)+4*p*q,sp.diff(p,Z)+4*q+2*p*p,3*p,1]
    if any(sp.cancel(u-v)!=0 for u,v in zip(theta_operator(rep),expected)):
        raise ValueError('full symmetric-square operator identity failed')
    return True


def elliptic_comparison():
    p,q=elliptic_pf()
    R=normal(p,q,K)
    first=normal(*gauss('1/12','1/12','2/3'),Z)
    second=normal(*gauss('1/6','1/6','5/6'),Z)
    j=elliptic_j()
    if sp.cancel(first-pull_normal(R,K,Z/(1-Z),Z))!=0:
        raise ValueError('first elliptic projective comparison failed')
    if sp.cancel(pull_normal(second,Z,elliptic_z(),H)-pull_normal(R,K,j/(1728-j),H))!=0:
        raise ValueError('second elliptic projective comparison failed')
    squares={A:(Q(1,12),Q(1,12)),D:(Q(1,12),Q(1,4)),C:(Q(1,6),Q(1,6))}
    for rep,(a,b) in squares.items():
        _,num,den=parameters(rep)
        if sorted(Q(j,6) for j in num)!=sorted((2*a,2*b,a+b)) or sorted(Q(j,6) for j in den if j!=6)!=sorted((2*a+2*b,a+b+Q(1,2))):
            raise ValueError('Clausen parameters failed')
        symmetric_square_check(rep,a,b)
    if parameters(B)[1:]!=([1,1],[5,6]):
        raise ValueError('rank-two comparison failed')
    p2,q2=gauss('1/6','1/6','5/6')
    if any(sp.cancel(u-v)!=0 for u,v in zip(theta_operator(B),(q2,p2,1))):
        raise ValueError('full Gauss operator identity failed')
    return {'symmetric_squares':[list(a) for a in squares],
            'first_j':'1728*z','second_j':str(j),'second_z':str(elliptic_z()),
            'projective_comparisons_exact':True}


def reduction(z,p,h):
    if not sp.isprime(p) or p<=3 or z.denominator%p==0 or h%p==0:
        raise ValueError('bad reduction witness')
    zz=z.numerator*pow(z.denominator,-1,p)%p
    if (h*h+(54-108*zz)*h+729)%p or (2*h+54-108*zz)%p==0:
        raise ValueError('not a simple root')
    j=(h+27)*(h+243)**3*pow(h**3,-1,p)%p
    if j in (0,1728%p):
        raise ValueError('degenerate elliptic model')
    k=j*pow(1728-j,-1,p)%p
    values=[(x**3+3*k*x+2*k)%p for x in range(p)]
    trace=-sum(0 if v==0 else (1 if pow(v,(p-1)//2,p)==1 else -1) for v in values)
    if trace%p==0:
        raise ValueError('not ordinary')
    disc=trace*trace-4*p
    field=-prod(q for q,e in sp.factorint(-disc).items() if e%2)
    return {'p':p,'h':h,'j':j,'points':p+1-trace,'trace':trace,'discriminant':disc,'field_squarefree':int(field)}


def non_cm_witnesses():
    rows=[]
    for z,choices in ((Q(1331,8),((17,9),(29,17))),(Q(125,27),((13,6),(31,18)))):
        f=H**2+(54-108*sp.Rational(z))*H+729
        if not sp.Poly(f,H,domain=sp.QQ).is_irreducible:
            raise ValueError('branches must be conjugate for this argument')
        reductions=[reduction(z,p,h) for p,h in choices]
        if len({r['field_squarefree'] for r in reductions})!=2:
            raise ValueError('ordinary reduction fields coincide')
        rows.append({'z':str(z),'quadratic':str(f),'reductions':reductions})
    return rows


def bounds():
    possible={0}; known=0; excluded=0
    for rep,orb,hs in census():
        cap=next(iter(hs))[2]
        if all(sum(h)==h[2] for h in hs) or rep==A:
            known+=len(orb)*cap
        elif rep in (B,C):
            excluded+=len(orb)*cap
        else:
            possible={i+k*len(orb) for i in possible for k in range(cap+1)}
    if (known,excluded)!=(1200,270):
        raise ValueError('unexpected orbit capacities')
    ranks=sorted(known+i for i in possible)
    return {'lower_bound':known,'upper_bound':max(ranks),'excluded_mixed_capacity':excluded,
            'remaining_mixed_capacity':max(ranks)-known,'possible_ranks_by_remaining_symmetry':ranks,
            'scope':'conditional on the local-system descent and Schneider argument in the notes'}


def certificate():
    return {'operators':operators(),'elliptic_comparison':elliptic_comparison(),
            'non_cm':non_cm_witnesses(),'special_rank_bounds':bounds()}


if __name__=='__main__':
    print(json.dumps(certificate(),indent=2))
