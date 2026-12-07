"""Finite certificates for the Hesse/K3 coniveau reduction.

The geometric proof uses mixed Hodge structures and relative divisor classes;
this executable checks the torus quotient identities and character coverage,
not the geometric theorems themselves.
"""
from collections import Counter, defaultdict
from itertools import combinations, product
import json
import sympy as sp
from frobenius import census


def phase(a,e):
    if len(a)!=6 or len(e)!=6 or sum(e)%6:
        raise ValueError('invalid product-one character data')
    return sum(i*j for i,j in zip(a,e))%6


def triple_kernel():
    return tuple((i,j,(-i-j)%6,0,0,0) for i,j in product(range(6),repeat=2))


def projective_pair_kernel():
    return tuple(sorted({tuple((v-e[-1])%6 for v in e)
                         for i,j,k in product(range(6),repeat=3)
                         for e in [(i,-i,j,-j,k,-k)]}))


def two_pair_kernel():
    return tuple((i,(-i)%6,j,(-j)%6,0,0) for i,j in product(range(6),repeat=2))


def witness(a):
    """Return a coordinate permutation and a nontrivial fiberwise phase."""
    for inds in combinations(range(6),3):
        if len({a[i] for i in inds})!=1:continue
        rest=tuple(i for i in range(6) if i not in inds)
        for i,j in combinations(rest,2):
            if (a[i]-a[j])%6:
                order=inds+rest
                e=tuple(1 if k==i else -1 if k==j else 0 for k in order)
                b=tuple(a[k] for k in order)
                if any(phase(b,h) for h in triple_kernel()) or not phase(b,e):
                    raise ArithmeticError('triple witness failed')
                return {'route':'K3-triple','order':order,'phase':e,'character_phase':phase(b,e)}
    if all(n%2==0 for n in Counter(a).values()):
        pairs=[tuple(i for i,v in enumerate(a) if v==c)[j:j+2]
               for c in sorted(set(a)) for j in range(0,a.count(c),2)]
        for i,j in combinations(range(3),2):
            if (a[pairs[i][0]]-a[pairs[j][0]])%3:
                order=pairs[i]+pairs[j]+pairs[3-i-j]
                b=tuple(a[k] for k in order);e=(1,1,-1,-1,0,0)
                if any(phase(b,h) for h in projective_pair_kernel()) or not phase(b,e):
                    raise ArithmeticError('pair witness failed')
                return {'route':'Hesse','order':order,'phase':e,'character_phase':phase(b,e)}
    for i,j in combinations(range(6),2):
        if a[i]!=a[j]:continue
        rest=tuple(k for k in range(6) if k not in (i,j))
        for k,l in combinations(rest,2):
            if a[k]!=a[l] or (a[i]-a[k])%3==0:continue
            order=(i,j,k,l)+tuple(m for m in rest if m not in (k,l))
            b=tuple(a[m] for m in order);e=(1,1,-1,-1,0,0)
            if any(phase(b,h) for h in two_pair_kernel()) or not phase(b,e):
                raise ArithmeticError('two-pair witness failed')
            return {'route':'K3-two-pair','order':order,'phase':e,'character_phase':phase(b,e)}
    return None


def quotient_maps():
    x,y,z,a,b,c=sp.symbols('x y z a b c', nonzero=True)
    t=sp.Symbol('t')
    F=sum(v**6 for v in (x,y,z,a,b,c))-6*t*x*y*z*a*b*c
    U,V,W=x*y,z*a,b*c
    r,s,h=(x/y)**3,(z/a)**3,(b/c)**3
    hesse=(r+1/r)*U**3+(s+1/s)*V**3+(h+1/h)*W**3-6*t*U*V*W
    u=x*y*z;r1=x**6/u**2;r2=y**6/u**2
    A=r1+r2+1/(r1*r2)
    k3=A*u**2+a**6+b**6+c**6-6*t*u*a*b*c
    k3pair=(r+1/r)*U**3+(s+1/s)*V**3+b**6+c**6-6*t*U*V*b*c
    if any(sp.cancel(F-f)!=0 for f in (hesse,k3,k3pair)):
        raise ArithmeticError('quotient equation failed')
    aa,uu,v,w,l=sp.symbols('A u v w l')
    P=v*w*l;S=v**6+w**6+l**6
    if sp.expand(aa*(aa*uu**2+S-6*t*uu*P)-((aa*uu-3*t*P)**2-(9*t**2*P**2-aa*S)))!=0:
        raise ArithmeticError('double sextic identity failed')
    # Exponent matrices of the torus maps in the chart x5=1.
    M=sp.Matrix([[3,-3,0,0,0],[0,0,3,-3,0],[0,0,0,0,3],
                 [1,1,0,0,-1],[0,0,1,1,-1]])
    N=sp.Matrix([[4,-2,-2,0,0],[-2,4,-2,0,0],[1,1,1,0,0],
                 [0,0,0,1,0],[0,0,0,0,1]])
    L=sp.Matrix([[3,-3,0,0,0],[0,0,3,-3,0],[1,1,0,0,0],
                 [0,0,1,1,0],[0,0,0,0,1]])
    # Verify the full kernels among sixth-root phases in this chart.
    phases=list(product(range(6),repeat=5))
    def kernel(matrix):
        rows=matrix.tolist()
        return {(*e,0) for e in phases if all(sum(a*b for a,b in zip(row,e))%6==0 for row in rows)}
    if abs(M.det())!=108 or kernel(M)!=set(projective_pair_kernel()):
        raise ArithmeticError('Hesse isogeny kernel failed')
    if abs(N.det())!=36 or kernel(N)!=set(triple_kernel()):
        raise ArithmeticError('K3 isogeny kernel failed')
    if abs(L.det())!=36 or kernel(L)!=set(two_pair_kernel()):
        raise ArithmeticError('two-pair K3 isogeny kernel failed')
    # Projective torus maps are finite etale in characteristic zero;
    # determinant equals degree. Kernel enumeration also checks phase conventions.
    return {'Hesse':{'degree':108,'matrix':[list(map(int,row)) for row in M.tolist()],'weights':[1,1,1]},
            'K3-triple':{'degree':36,'matrix':[list(map(int,row)) for row in N.tolist()],'weights':[3,1,1,1]},
            'K3-two-pair':{'degree':36,'matrix':[list(map(int,row)) for row in L.tolist()],'weights':[2,2,1,1]}}


def coverage():
    blocks=defaultdict(list)
    for a in product(range(1,6),repeat=6):
        if sum(a)%6==0:blocks[tuple((v-a[-1])%6 for v in a)].append(a)
    result=Counter();dimensions=Counter();caps=Counter();missing=[]
    for k,aa in blocks.items():
        cap=sum(sum(a)==18 for a in aa);d=len(aa)
        if cap==d:continue
        route=witness(aa[0])
        if not route:
            missing.append((k,d,cap));continue
        result[route['route']]+=1;dimensions[route['route']]+=d;caps[route['route']]+=cap
    if missing!=[((0,)*6,5,1)] or result!={'K3-triple':435,'K3-two-pair':20,'Hesse':90} or sum(caps.values())!=580:
        raise ArithmeticError(('mixed character coverage failed',missing,result,caps))
    rows=[]
    for a,(n,d,cap) in sorted(census().items()):
        if d>cap:rows.append({'representative':a,'blocks':n,'dimension':d,'h22':cap,'witness':witness(a)})
    return {'orbits':rows,'covered_blocks':dict(result),'covered_dimensions':dict(dimensions),
            'covered_h22_capacity':dict(caps),'uncovered_mixed_blocks':1,
            'uncovered_h22_capacity':1}


def bounds():
    # The coniveau proof makes the earlier arithmetic exclusions Hodge exclusions.
    # These are conditional on that proof, earlier constructed cycles, and CM arguments.
    rows=census();invariant=(1,)*6
    A=(1,1,1,1,3,5); C=(1,2,2,2,2,3); D=(1,1,2,2,3,3)
    arithmetic={(1,1,1,1,4,4),(1,1,1,2,2,5),(1,1,1,2,3,4),(1,1,1,3,3,3)}
    pure={a for a,(n,d,cap) in rows.items() if d==cap}
    capacity=lambda keys:sum(rows[a][0]*rows[a][2] for a in keys)
    out=[]
    for z,cm in (('1331/8',False),('125/27',True)):
        known=pure|{A}|({D} if cm else set())
        excluded=arithmetic|{C}|(set() if cm else {D})
        if known&excluded or known|excluded|{invariant}!=set(rows):
            raise ArithmeticError('incomplete rank partition')
        n=capacity(known);e=capacity(excluded);cap=capacity({invariant})
        out.append({'z':z,'hodge_bounds':[n,n+cap],'algebraic_bounds':[n,n+cap],
                    'noninvariant_rank':n,'excluded_h22_capacity':e,
                    'independent_arithmetic_exclusions':capacity(arithmetic),
                    'conditional':True})
    return out


def certificate():
    return {'quotients':quotient_maps(),'coverage':coverage(),'conditional_bounds':bounds(),
            'explicit_new_surface_equations':False,'general_hodge_conjecture_proved':False}

if __name__=='__main__':print(json.dumps(certificate(),indent=2))
