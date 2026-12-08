"""Degree-four parity quotient and rational projector census for sextic fourfolds.

The executable verifies finite group, monomial and polynomial identities.
The geometric and Chow arguments are in docs/parity-hesse.md.
"""
from collections import Counter, defaultdict
from fractions import Fraction
from functools import lru_cache
from itertools import product, permutations
import json
import sympy as sp

H=((3,3,0,0,0,0),(0,0,3,3,0,0))
G=(1,1,-1,-1,0,0)
M=((1,-1,0,0,0),(0,0,1,-1,0),(0,0,0,0,1),
   (0,2,0,0,0),(0,0,0,2,0))
ZERO=(0,)*5
TRIPLE=((1,-1,0,0,0,0),(1,0,-1,0,0,0))
SINGLE=(0,0,0,1,-1,0)


def key(a):return tuple((v-a[-1])%6 for v in a[:-1])

def phase(a,e):return sum(x*y for x,y in zip(a,e))%6

def eligible(a,gens=H,g=G):
    return all(phase(a,e)==0 for e in gens) and phase(a,g)!=0

def group(gens):
    return {key(tuple(sum(c*e[i] for c,e in zip(cs,gens)) for i in range(6)))
            for cs in product(range(6),repeat=len(gens))}

@lru_cache(None)
def compositions(n,k):
    if n<0:return ()
    if k==1:return ((n,),)
    return tuple((i,)+a for i in range(n+1) for a in compositions(n-i,k-1))

@lru_cache(None)
def blocks():
    d=defaultdict(list)
    for a in product(range(1,6),repeat=6):
        if sum(a)%6==0:d[key(a)].append(a)
    return dict(d)


def isogeny_certificate():
    A=sp.Matrix(M)
    ker={e for e in product(range(6),repeat=5) if all(x%6==0 for x in A*sp.Matrix(e))}
    h=group(H);k=group((*H,G))
    action=tuple(int(x)%6 for x in A*sp.Matrix(key(G)))
    if abs(A.det())!=4 or ker!=h or len(h)!=4 or len(k)!=12 or action!=(0,0,0,2,4):
        raise ArithmeticError('isogeny or phase mismatch')
    return {'matrix':M,'degree':4,'kernel':sorted(h),'larger_group_order':len(k),
            'quotient_fiber_phases':action[3:]}


def projector():
    h=group(H);k=group((*H,G))
    return {e:Fraction(int(e in h),len(h))-Fraction(1,len(k)) for e in k}


def convolve(a,b):
    c=defaultdict(Fraction)
    for x,u in a.items():
        for y,v in b.items():
            c[tuple((i+j)%6 for i,j in zip(x,y))]+=u*v
    return {e:w for e,w in c.items() if w}


def projector_certificate():
    p=projector()
    if convolve(p,p)!=p or any(p.get(tuple(-x%6 for x in e))!=c for e,c in p.items()):
        raise ArithmeticError('not a self-transpose idempotent')
    h=Counter(sum(a)//6-1 for aa in blocks().values() for a in aa if eligible(a))
    if sum(p.values()) or h[0] or h[4]:raise ArithmeticError('bad projector')
    return {'terms':len(p),'coefficients':{str(k):v for k,v in Counter(p.values()).items()},
            'hodge_vector':[h[i] for i in range(5)],
            'fixed_coordinate_block_count':sum(eligible(aa[0]) for aa in blocks().values())}


def family_monomials():
    return tuple(m for m in compositions(6,6) if all(phase(m,e)==0 for e in (*H,G)))


def quotient_exponents(m):
    if len(m)!=6 or min(m)<0 or sum(m)!=6 or not all(phase(m,e)==0 for e in (*H,G)):
        raise ValueError('not a degree-six invariant monomial')
    base=(m[0],m[2],m[4]);fiber=tuple((m[i]+m[i+1])//2 for i in (0,2,4))
    expected=(*base,*fiber[:-1]);e=sp.Matrix(M).T*sp.Matrix(expected)
    if tuple(e)!=m[:-1] or sum(fiber)!=3 or fiber not in ((3,0,0),(0,3,0),(0,0,3),(1,1,1)):
        raise ArithmeticError('monomial descent mismatch')
    return base,fiber


def family_certificate():
    mons=family_monomials();images={m:quotient_exponents(m) for m in mons}
    counts=Counter(v[1] for v in images.values())
    if len(set(images.values()))!=len(mons):raise ArithmeticError('collision')
    return {'coefficients':len(mons),'fermat_tangent_dimension':sum(max(m)<=4 for m in mons),
            'fiber_support':[{'exponents':k,'coefficient_count':n} for k,n in sorted(counts.items())],
            'monomials':mons}


def dwork_boundary():
    r,s,h,t,u,v,w=sp.symbols('r s h t u v w')
    A,B,C=r**6+1,s**6+1,h**6+1;D=-6*t*r*s*h
    F=A*u**3+B*v**3+C*w**3+D*u*v*w
    a,b,c=sp.symbols('a b c',nonzero=True)
    # Direct substitution from the original sextic (not just a lattice count).
    orig=(r*a)**6+a**6+(s*b)**6+b**6+(h*c)**6+c**6-6*t*r*s*h*a**2*b**2*c**2
    if sp.expand(F.subs({u:a*a,v:b*b,w:c*c})-orig)!=0:raise ArithmeticError('bad quotient')
    disc=sp.expand((D**3+27*A*B*C)/27)
    P=sp.Poly(disc,r,s,h)
    # Constant term 1 rules out identically bad base for every t.
    if P.coeff_monomial(1)!=1:raise ArithmeticError('bad discriminant constant')
    return {'fiber_equation':str(F),'base_discriminant_divided_by_27':str(disc),
            'discriminant_constant':1,'original_discriminant_degree':18}



def flex_certificate():
    """Tangent-line substitution at [1:gamma:0], with gamma^3=-A/B."""
    A,B,C,D,g,u,v,w=sp.symbols('A B C D gamma u v w', nonzero=True)
    f=A*u**3+B*v**3+C*w**3+D*u*v*w
    tangent=3*A*u+3*B*g**2*v+D*g*w
    relation=A+B*g**3
    # Eliminate A using the root condition, and substitute the tangent line.
    vline=g*u-D*w/(3*B*g)
    actual=sp.cancel(f.subs({A:-B*g**3,v:vline}))
    expected=sp.cancel((C+D**3/(27*A*B))*w**3).subs(A,-B*g**3)
    if sp.cancel(actual-expected)!=0 or sp.cancel(tangent.subs({A:-B*g**3,v:vline}))!=0:
        raise ArithmeticError('flex identity failed')
    return {'section_relation':str(relation),'tangent_line':str(tangent),
            'restriction':'(C + D^3/(27*A*B))*w^3',
            'etale_section_cover_degree':3,'relative_graph_torsion_annihilator':9}

def orbits():
    bs=blocks();seen=set();rows=[]
    for k,aa in sorted(bs.items()):
        if k in seen:continue
        ps=set(permutations(aa[0]));orb={key(p) for p in ps}
        orb|={tuple(-v%6 for v in x) for x in orb};seen|=orb
        if not orb<=bs.keys():raise ArithmeticError('invalid orbit')
        rep=min(tuple(sorted(a)) for b in orb for a in bs[b]);d=len(aa);cap=sum(sum(a)==18 for a in aa)
        if any(len(bs[b])!=d or sum(sum(a)==18 for a in bs[b])!=cap for b in orb):
            raise ArithmeticError('nonuniform orbit')
        p=min((p for p in ps if eligible(p)),default=None)
        t=min((p for p in ps if eligible(p,TRIPLE,SINGLE)),default=None)
        rows.append({'representative':rep,'blocks':len(orb),'dimension':d,'h22':cap,
                     'parity_hesse_witness':p,'triple_k3_witness':t})
    return sorted(rows,key=lambda a:a['representative'])


def coverage():
    rows=orbits()
    def totals(rs):return {'blocks':sum(r['blocks'] for r in rs),
        'cohomological_dimension':sum(r['blocks']*r['dimension'] for r in rs),
        'h22_capacity':sum(r['blocks']*r['h22'] for r in rs)}
    covered=[r for r in rows if r['parity_hesse_witness']]
    extra=[r for r in rows if not r['parity_hesse_witness'] and r['triple_k3_witness']]
    missing=[r for r in rows if not r['parity_hesse_witness'] and not r['triple_k3_witness']]
    pure=[r for r in covered if r['dimension']==r['h22']]
    return {'all':totals(rows),'parity_hesse':totals(covered),'pure_by_parity_hesse':totals(pure),
            'additional_triple_k3':totals(extra),'union':totals(covered+extra),
            'uncovered':missing,'orbits':rows}


def certificate():
    return {'isogeny':isogeny_certificate(),'projector':projector_certificate(),
            'family':family_certificate(),'boundary':dwork_boundary(),'flex':flex_certificate(),'coverage':coverage(),
            'invariant_rational_hodge_rank':'unknown: 0 or 1',
            'scope':'finite checks; geometric and Chow arguments require review'}

if __name__=='__main__':print(json.dumps(certificate(),indent=2))
