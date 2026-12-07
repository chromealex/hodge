"""A relative complete-intersection family realizing type C in the sextic Dwork pencil.

All computations are exact. The characteristic-zero identity and Fermat
support, together with the geometric argument in the notes, certify the
relative orbit. Modular tests at nonzero smooth parameters are additional
cross-checks, not the proof of generic algebraicity.
"""
from collections import Counter, defaultdict
from functools import lru_cache
from itertools import permutations
import json
import sympy as sp

X = sp.symbols('x0:6')
R, T, D = sp.symbols('r t d')
A = (1, 1, 3, 4, 4, 5)
B = (1, 2, 2, 3, 5, 5)
TARGET = tuple((v-A[-1]) % 6 for v in A[:-1])


def forms(r, t, d):
    x, y, z, a, b, c = X
    u, v = x*y*z, a*b*c
    p = y**3 + z**3
    q = a**4 + b**4 + c**4 - a*a*b*b - a*a*c*c - b*b*c*c
    return (x*x-r*y*z,
            x**4+r*x*x*y*z+(r*r-3*t*t)*y*y*z*z,
            a*a+b*b+c*c, q,
            p+d*(v-t*u), p-d*(v-t*u))


def sextic(t):
    return sum(x**6 for x in X)-6*t*sp.prod(X)


def identity():
    fs = forms(R,T,D)
    discrepancy = sp.expand(sextic(T)-sum(fs[i]*fs[i+1] for i in (0,2,4)))
    x,y,z,a,b,c = X
    expected = ((R**3-3*T*T*R-2)*(y*z)**3
                +(D*D+3)*(a*b*c-T*x*y*z)**2)
    if sp.expand(discrepancy-expected) != 0:
        raise ValueError('decomposition failed')
    cover = R**3-3*T*T*R-2
    disc = sp.discriminant(cover,R)
    if sp.expand(disc-108*(T**6-1)) != 0:
        raise ValueError('cover discriminant failed')
    # The low-degree factors vanish on the two quadrics at this point
    # except the cubic, which evaluates to 1. This witnesses that it
    # is not identically zero on their integral product.
    point = dict(zip(X,(0,1,0,0,0,0)))
    if [sp.expand(fs[i].subs(point)) for i in (0,2,4)] != [0,0,1]:
        raise ValueError('regular-sequence witness failed')
    if [sp.Poly(f,*X).total_degree() for f in fs] != [2,4,2,4,3,3]:
        raise ValueError('unexpected factor degrees')
    return {'cover_discriminant':str(sp.factor(disc)), 'surface_degree':12,
            'identity':True,'regular_sequence_point':[0,1,0,0,0,0]}


def determinant(fs, domain):
    rows = [[sp.Poly(sp.diff(f,x),*X,domain=domain) for x in X] for f in fs]
    result = sp.Poly(0,*X,domain=domain)
    for perm in permutations(range(6)):
        if any(rows[i][j].is_zero for i,j in enumerate(perm)):
            continue
        term = sp.Poly(1,*X,domain=domain)
        for i,j in enumerate(perm):
            term *= rows[i][j]
        parity = sum(perm[i]>perm[j] for i in range(6) for j in range(i+1,6))
        result += (-1)**parity*term
    return result


def character(a):
    return tuple((v-a[-1])%6 for v in a[:-1])


@lru_cache(None)
def fermat_support():
    r,d = sp.real_root(2,3), sp.sqrt(-3)
    field = sp.QQ.algebraic_field(r,d)
    det = determinant(forms(r,0,d),field)
    coeff = {tuple(v+1 for v in m):c for m,c in det.rep.to_dict().items()
             if max(m)<5 and c!=field.zero}
    # Independent factorization of the reduced determinant.
    x,y,z,a,b,c = X
    expected = 432*d*(r*x**3*(z**3-y**3)+r*r*x*(y*z**4-y**4*z)) * (
        a**4*b**2-a**4*c**2-a**2*b**4+a**2*c**4+b**4*c**2-b**2*c**4)
    # Compare every coefficient (signs matter for a fixed convention).
    E = sp.Poly(expected,*X,domain=field).rep.to_dict()
    if coeff != {tuple(v+1 for v in m):c for m,c in E.items()}:
        raise ValueError('independent determinant factorization failed')
    census = Counter(tuple(sorted(a)) for a in coeff)
    if census != {A:12,B:12}:
        raise ValueError('unexpected Fermat support')
    orbit = {tuple(a[j] for j in perm) for a in coeff
             for perm in permutations(range(6))}
    blocks = Counter(character(a) for a in orbit)
    if len(orbit)!=360 or len(blocks)!=180 or set(blocks.values())!={2}:
        raise ValueError('unexpected orbit rank')
    return {'nonzero_terms':len(coeff),'multisets':[
        {'character':list(a),'terms':census[a]} for a in (A,B)],
        'witnesses':[{ 'character':list(a),'coefficient':str(field.to_sympy(coeff[a]))}
            for a in (min(a for a in coeff if tuple(sorted(a))==A),
                      min(a for a in coeff if tuple(sorted(a))==B))],
        'full_diagonal_and_permutation_orbit_rank':len(orbit),
        'restricted_blocks':len(blocks),'rank_per_block':2}


@lru_cache(None)
def compositions(n,k):
    if k==1:
        return ((n,),)
    return tuple((i,)+a for i in range(n+1) for a in compositions(n-i,k-1))


@lru_cache(None)
def quotient(p,t):
    """Degree-12 Jacobian quotient via weighted monomial components."""
    if not sp.isprime(p) or p<=3 or t%p==0 or pow(t,6,p)==1:
        raise ValueError('nonzero smooth parameter over F_p required')
    edges={a:[] for a in compositions(12,6)}
    inv=pow(t,-1,p)
    for e in compositions(7,6):
        for i in range(6):
            a=tuple(v+5*(j==i) for j,v in enumerate(e))
            b=tuple(v+(j!=i) for j,v in enumerate(e))
            edges[a].append((b,inv)); edges[b].append((a,t))
    seen=set(); result={}
    for root in edges:
        if root in seen: continue
        weights={root:1}; stack=[root]; good=True
        while stack:
            a=stack.pop()
            for b,c in edges[a]:
                v=weights[a]*c%p
                if b not in weights: weights[b]=v; stack.append(b)
                elif weights[b]!=v: good=False
        seen.update(weights)
        if good: result.update({a:(root,v) for a,v in weights.items()})
    return result


@lru_cache(None)
def modular_orbit(p,t):
    graph=quotient(p,t)
    keys={character(a) for a in permutations(A)}
    roots={r for r,w in graph.values()}
    target=sorted(r for r in roots if character(r)==TARGET)
    if len(roots)!=1751 or sum(character(r) in keys for r in roots)!=360 or len(target)!=2:
        raise ValueError('unexpected Jacobian rank')
    rr=[r for r in range(p) if (r**3-3*t*t*r-2)%p==0]
    dd=[d for d in range(p) if (d*d+3)%p==0]
    if len(rr)!=3 or len(dd)!=2:
        raise ValueError('cover must split in this check')
    first=None; witness=None; minor=None
    for r in rr:
        fs=forms(r,t,dd[0]); field=sp.GF(p)
        if not sp.Poly(sextic(t)-sum(fs[i]*fs[i+1] for i in (0,2,4)),*X,domain=field).is_zero:
            raise ValueError('modular containment failed')
        det=determinant(fs,field)
        reduced=defaultdict(int)
        for m,c in det.terms():
            if m not in graph:continue
            root,w=graph[m]; reduced[root]=(reduced[root]+int(c)*w)%p
        if any(c and character(m) not in keys for m,c in reduced.items()):
            raise ValueError('non-type-C class coordinate')
        if not any(reduced.values()):raise ValueError('zero primitive class')
        for perm in permutations(range(6)):
            v=[0,0]
            for m,c in reduced.items():
                if not c:continue
                a=tuple(m[i] for i in perm)
                if character(a)!=TARGET or a not in graph:continue
                root,w=graph[a]; j=target.index(root)
                v[j]=(v[j]+c*w)%p
            if v==[0,0]:continue
            if first is None:first={'r':r,'permutation':list(perm),'vector':v}
            elif witness is None:
                u=first['vector']; delta=(u[0]*v[1]-u[1]*v[0])%p
                if delta:witness={'r':r,'permutation':list(perm),'vector':v};minor=delta
    if witness is None:raise ValueError('rank-two minor not found')
    return {'prime':p,'t':t,'cover_roots':rr,'d':dd[0],
            'target_basis':[list(r) for r in target], 'witnesses':[first,witness],
            'minor_mod_p':minor,'orbit_rank_lower_bound':360}


@lru_cache(None)
def symbolic_block():
    """Two coordinates of a fixed permuted class, over Q(r,t,d)."""
    edges={a:[] for a in compositions(12,6)}
    for e in compositions(7,6):
        for i in range(6):
            a=tuple(v+5*(j==i) for j,v in enumerate(e))
            b=tuple(v+(j!=i) for j,v in enumerate(e))
            edges[a].append((b,-1)); edges[b].append((a,1))
    graph={}; seen=set()
    for root in edges:
        if root in seen:continue
        weights={root:0}; stack=[root]; good=True
        while stack:
            a=stack.pop()
            for b,k in edges[a]:
                v=weights[a]+k
                if b not in weights:weights[b]=v; stack.append(b)
                elif weights[b]!=v:good=False
        seen.update(weights)
        if good:graph.update({a:(root,k) for a,k in weights.items()})
    roots={r for r,k in graph.values()}
    target=sorted(r for r in roots if character(r)==TARGET)
    if len(roots)!=1751 or target!=[(0,0,2,3,3,4),(3,3,5,0,0,1)]:
        raise ValueError('unexpected symbolic basis')
    det=determinant(forms(R,T,D),sp.QQ.poly_ring(R,T,D))
    perm=(1,3,4,0,2,5); v=[0,0]
    for m,c in det.terms():
        a=tuple(m[i] for i in perm)
        if a not in graph or character(a)!=TARGET:continue
        root,k=graph[a]; v[target.index(root)]+=c*T**k
    expected=(-432*D*R,432*D*(R*R-2*T*T)/T)
    if any(sp.cancel(a-b)!=0 for a,b in zip(v,expected)):
        raise ValueError('symbolic block formula failed')
    S=sp.Symbol('s')
    minor=sp.factor(v[0]*v[1].subs(R,S)-v[1]*v[0].subs(R,S))
    if sp.cancel(minor-186624*D*D*(R-S)*(R*S+2*T*T)/T)!=0:
        raise ValueError('symbolic minor failed')
    return {'basis':[list(a) for a in target], 'permutation':list(perm),
            'coordinates':[str(sp.factor(a)) for a in v], 'minor':str(minor)}


def certificate():
    return {'family':identity(),'fermat':fermat_support(),
            'symbolic_block':symbolic_block(),
            'nonzero_smooth_modular_checks':[modular_orbit(p,t) for p,t in ((37,3),(43,10),(103,6))],
            'previous_constructed_rank':810,'new_relative_orbit_rank':360,
            'persistent_constructed_rank':1170,'general_hodge_conjecture_proved':False}


if __name__=='__main__':
    print(json.dumps(certificate(),indent=2))
