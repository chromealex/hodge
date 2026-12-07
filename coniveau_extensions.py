"""Independent character and quotient certificates for four sextic families.

Checks finite identities only. The geometric support argument is in the notes.
"""
from collections import Counter, defaultdict
from functools import lru_cache
from itertools import product, permutations
import json
import sympy as sp

H1=(1,-1,0,0,0,0)
H2=(1,0,-1,0,0,0)
H3=(0,0,1,-1,0,0)
H4=(0,0,0,0,1,-1)
GPAIR=(1,1,-1,-1,0,0)
GSINGLE=(0,0,0,1,-1,0)
M=((3,-3,0,0,0),(0,0,3,-3,0),(0,0,0,0,3),(1,1,0,0,-1),(0,0,1,1,-1))
N=((4,-2,-2,0,0),(-2,4,-2,0,0),(1,1,1,0,0),(0,0,0,1,0),(0,0,0,0,1))
L=((3,-3,0,0,0),(0,0,3,-3,0),(1,1,0,0,0),(0,0,1,1,0),(0,0,0,0,1))
ROUTES={
    'K3-triple':((H1,H2),GSINGLE,N,2,(3,1,1,1),36),
    'K3-two-pair-pair':((H1,H3),GPAIR,L,2,(2,2,1,1),36),
    'K3-two-pair-singles':((H1,H3),H4,L,2,(2,2,1,1),36),
    'Hesse':((H1,H3,H4),GPAIR,M,3,(1,1,1),108),
}

FIBER_PHASES={'K3-triple':(0,1,-1,0),'K3-two-pair-pair':(2,-2,0,0),
              'K3-two-pair-singles':(0,0,1,-1),'Hesse':(2,-2,0)}

@lru_cache(None)
def compositions(n,k):
    if n<0:return ()
    if k==1:return ((n,),)
    return tuple((i,)+a for i in range(n+1) for a in compositions(n-i,k-1))

def phase(a,e):return sum(x*y for x,y in zip(a,e))%6

def key(a):return tuple((v-a[-1])%6 for v in a[:-1])

def eligible(a,H,g):return not any(phase(a,e) for e in H) and phase(a,g)!=0

def group(gens):
    """Effective projective sixth-root group in chart x5=1."""
    return {key(tuple(sum(c*e[i] for c,e in zip(cs,gens)) for i in range(6)))
            for cs in product(range(6),repeat=len(gens))}

@lru_cache(None)
def blocks():
    out=defaultdict(list)
    for a in product(range(1,6),repeat=6):
        if sum(a)%6==0:out[key(a)].append(a)
    return dict(out)

@lru_cache(None)
def orbit_census():
    seen=set();rows=[];bs=blocks()
    for k,aa in sorted(bs.items()):
        if k in seen:continue
        ps=set(permutations(aa[0]));orb={key(p) for p in ps}
        orb|={tuple(-v%6 for v in b) for b in orb}
        if not orb<=bs.keys():raise ArithmeticError('not an orbit')
        seen|=orb
        rep=min(tuple(sorted(a)) for b in orb for a in bs[b])
        hs={len(bs[b]) for b in orb};cs={sum(sum(a)==18 for a in bs[b]) for b in orb}
        if len(hs)!=1 or len(cs)!=1:raise ArithmeticError('nonuniform dimension')
        d=hs.pop();cap=cs.pop()
        covers=[name for name,(H,g,*_) in ROUTES.items() if any(eligible(p,H,g) for p in ps)]
        rows.append({'representative':rep,'blocks':len(orb),'dimension':d,'h22':cap,'routes':covers})
    return sorted(rows,key=lambda a:a['representative'])


def invariant_monomials(H,g):
    return tuple(m for m in compositions(6,6) if not any(phase(m,e) for e in (*H,g)))


def quotient_exponents(m,route):
    """Express F or F/W^3 on the projective torus and homogenize fibers."""
    H,g,mat,b,weights,degree=ROUTES[route]
    v=list(m[:-1])
    if route=='Hesse':v[4]-=3 # F/(x4*x5)^3
    e=sp.Matrix(mat).T.inv()*sp.Matrix(v)
    if any(x.q!=1 for x in e):raise ArithmeticError('not in quotient lattice')
    e=tuple(int(x) for x in e)
    fiber=e[b:];d=6 if route!='Hesse' else 3
    last=d-sum(i*w for i,w in zip(fiber,weights[:-1]))
    if last%weights[-1]:raise ArithmeticError('nonintegral last exponent')
    fiber=(*fiber,last//weights[-1])
    if min(fiber)<0:raise ArithmeticError('fiber is not polynomial')
    # Independent back-substitution into original torus variables.
    if tuple(sp.Matrix(mat).T*sp.Matrix(e))!=tuple(v):raise ArithmeticError('pullback failed')
    return e[:b],fiber


def expected_support(route):
    if route=='Hesse':return {(3,0,0),(0,3,0),(0,0,3),(1,1,1)}
    if route=='K3-triple':
        return {(2,0,0,0),(1,0,0,3),(1,1,1,1),(0,6,0,0),(0,0,6,0)} | {(0,i,i,6-2*i) for i in range(4)}
    if route=='K3-two-pair-pair':
        return {(3,0,0,0),(0,3,0,0)}|{(0,0,i,6-i) for i in range(7)}|{(1,1,i,2-i) for i in range(3)}
    if route=='K3-two-pair-singles':
        return {(a,b,c,c) for a,b,c in compositions(3,3)}|{(0,0,6,0),(0,0,0,6)}
    raise ValueError('unknown route')


def route_certificate(name):
    H,g,mat,b,weights,degree=ROUTES[name];A=sp.Matrix(mat)
    ker={e for e in product(range(6),repeat=5) if all(x%6==0 for x in A*sp.Matrix(e))}
    if abs(A.det())!=degree or ker!=group(H):raise ArithmeticError('torus kernel mismatch')
    if any(sum(e)%6 for e in (*H,g)):raise ArithmeticError('not volume preserving')
    # Use projective normalization when the last original coordinate is rotated.
    action=tuple(int(x)%6 for x in A*sp.Matrix(key(g)))
    if any(action[:b]):raise ArithmeticError('action on base is nontrivial')
    phases=FIBER_PHASES[name]
    if action[b:]!=tuple((v-w*phases[-1])%6 for v,w in zip(phases[:-1],weights[:-1])):
        raise ArithmeticError('wrong fiber action')
    if sum(phases)%6 or any(phase(m,phases) for m in expected_support(name)):
        raise ArithmeticError('fiber equation or residue not preserved')
    mons=invariant_monomials(H,g)
    images={m:quotient_exponents(m,name) for m in mons}
    if len(set(images.values()))!=len(mons):raise ArithmeticError('lost monomial')
    if {v[1] for v in images.values()}!=expected_support(name):raise ArithmeticError('wrong quotient support')
    h=Counter(sum(a)//6-1 for aa in blocks().values() for a in aa if eligible(a,H,g))
    if h[0] or h[4]:raise ArithmeticError('nonzero extremal Hodge type')
    return {'route':name,'degree':degree,'coefficient_count':len(mons),
            'independent_fermat_tangent_directions':sum(max(m)<=4 for m in mons),
            'fiber_support':sorted(expected_support(name)),'fiber_phases':phases,
            'hodge_vector':[h[i] for i in range(5)],'monomials':mons}


def coverage():
    rows=orbit_census();covered=[r for r in rows if r['routes']]
    def totals(rows):
        return {'blocks':sum(r['blocks'] for r in rows),
                'cohomological_dimension':sum(r['blocks']*r['dimension'] for r in rows),
                'h22_capacity':sum(r['blocks']*r['h22'] for r in rows)}
    mixed=[r for r in covered if r['dimension']!=r['h22']]
    pure=[r for r in covered if r['dimension']==r['h22']]
    return {'all':totals(rows),'covered':totals(covered),'mixed':totals(mixed),
            'additional_pure':totals(pure),'uncovered':[r for r in rows if not r['routes']],
            'orbits':rows}


def certificate():
    return {'routes':[route_certificate(name) for name in ROUTES], 'coverage':coverage(),
            'invariant_rational_hodge_rank':'unknown: 0 or 1',
            'scope':'joint rational projectors, subject to geometric proof and open smoothness hypotheses'}

if __name__=='__main__':print(json.dumps(certificate(),indent=2))
