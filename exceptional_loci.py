"""Exact symmetry constraints and algebraic rank jumps on the sextic pencil."""
from collections import Counter, defaultdict
from functools import lru_cache
from itertools import combinations, permutations, product
import json
import sympy as sp
from type_c_family import X, character, compositions, determinant, sextic, fermat_support

P = tuple(permutations(range(6)))
TARGET = (1,1,1,1,3,5)


@lru_cache(None)
def census():
    blocks = defaultdict(list)
    for a in product(range(1,6),repeat=6):
        if sum(a)%6 == 0:
            blocks[character(a)].append(a)
    seen, out = set(), []
    for k in sorted(blocks):
        if k in seen:
            continue
        a = blocks[k][0]
        orb = frozenset(character(tuple(sign*a[i] for i in p))
                        for p in P for sign in (-1,1))
        seen.update(orb)
        hs = Counter(tuple(sum(sum(v)==6*q for v in blocks[b])
                           for q in range(1,6)) for b in orb)
        rep = min(tuple(sorted(v)) for b in orb for v in blocks[b])
        out.append((rep,orb,hs))
    return sorted(out,key=lambda a:a[0])


def rank_constraints():
    rows = []
    for rep,orb,hs in census():
        h22 = {h[2] for h in hs}
        if len(h22)!=1:
            raise ValueError('inconsistent orbit Hodge number')
        cap = h22.pop()
        pure = all(sum(h)==h[2] for h in hs)
        rows.append({'representative':list(rep),'blocks':len(orb),
                     'hodge_numbers':[{'h':list(h),'blocks':n}
                                      for h,n in sorted(hs.items())],
                     'primitive_dimension':sum(sum(h)*n for h,n in hs.items()),
                     'h22_per_block':cap,'persistent':pure})
    pure = sum(r['blocks']*r['h22_per_block'] for r in rows if r['persistent'])
    mixed = [r for r in rows if not r['persistent']]
    possible = {0}
    for r in mixed:
        possible = {j+r['blocks']*k for j in possible for k in range(r['h22_per_block']+1)}
    return {'character_blocks':sum(r['blocks'] for r in rows),
            'primitive_dimension':sum(r['primitive_dimension'] for r in rows),
            'persistent_rank':pure,'mixed_blocks':sum(r['blocks'] for r in mixed),
            'additional_h22_capacity':sum(r['blocks']*r['h22_per_block'] for r in mixed),
            'possible_primitive_ranks_by_symmetry_only':sorted(pure+k for k in possible),
            'orbits':rows}


@lru_cache(None)
def graph12():
    """Independent Laurent-weighted monomial reduction in degree 12."""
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
    return graph


def special_forms(which):
    x,y,w,*zs=X
    P0=sp.prod(zs); U=sum(z*z for z in zs)
    V=sum(z**4 for z in zs)-sum(a*a*b*b for a,b in combinations(zs,2))
    if which==1:
        t,d=sp.sqrt(sp.Rational(11,2)),sp.sqrt(-6)
        L,C,scale=-x-y,(x-y)*(x+2*y)*(2*x+y),sp.Rational(1,2)
        field=sp.QQ.algebraic_field(t,d)
    elif which==2:
        a,t,d=sp.sqrt(sp.Rational(1,2)),sp.sqrt(sp.Rational(5,3)),sp.sqrt(-3)
        L=a*(x+y); C,scale=a**3*(x-y)*(3*x*x+4*x*y+3*y*y),1
        field=sp.QQ.algebraic_field(a,t,d)
    else:raise ValueError('unknown special fiber')
    A=x*y*L
    fs=(w-L,sum(w**(5-j)*L**j for j in range(6))-6*t*x*y*P0,
        U,V,C+d*(P0-t*A),scale*(C-d*(P0-t*A)))
    return t,fs,field


@lru_cache(None)
def special_rank(which):
    t,fs,K=special_forms(which)
    if not sp.Poly(sextic(t)-sum(fs[i]*fs[i+1] for i in (0,2,4)),*X,domain=K).is_zero:
        raise ValueError('containment failed')
    graph=graph12(); tt=K.from_sympy(t); pw={k:tt**k for _,k in graph.values()}
    roots=sorted({r for r,k in graph.values()})
    if len(roots)!=1751:raise ValueError('unexpected Jacobian dimension')
    bykey=defaultdict(list)
    for r in roots:bykey[character(r)].append(r)
    vec=defaultdict(lambda:K.zero)
    for a,c in determinant(fs,K).rep.to_dict().items():
        if a in graph:
            r,k=graph[a]; vec[r]+=c*pw[k]
    vec={a:c for a,c in vec.items() if c!=K.zero}
    pivots=defaultdict(dict)
    for perm in P:
        rows={}
        for m,c in vec.items():
            a=tuple(m[i] for i in perm)
            if a not in graph:continue
            r,k=graph[a]; ch=character(r)
            if ch not in rows:rows[ch]=[K.zero]*len(bykey[ch])
            rows[ch][bykey[ch].index(r)]+=c*pw[k]
        for ch,v in rows.items():
            basis=pivots[ch]
            for j in sorted(basis):
                f=v[j]
                if f!=K.zero:v=[a-f*b for a,b in zip(v,basis[j])]
            i=next((i for i,x in enumerate(v) if x!=K.zero),None)
            if i is not None:
                c=v[i];basis[i]=[x/c for x in v]
    data=[]; extra=0
    for rep,orb,hs in census():
        ranks={len(pivots.get(ch,{})) for ch in orb}
        if len(ranks)!=1:raise ValueError('orbit rank not uniform')
        rank=ranks.pop(); cap=next(iter(hs))[2]
        if rank>cap:raise ValueError('rank exceeds Hodge dimension')
        pure=all(sum(h)==h[2] for h in hs)
        if not pure:extra+=rank*len(orb)
        if rank:data.append({'representative':list(rep),'blocks':len(orb),
                             'rank_per_block':rank,'rank':rank*len(orb),
                             'persistent':pure})
    orb=next(o for r,o,h in census() if r==TARGET)
    witnesses=[(m,c) for m,c in sorted(vec.items()) if character(m) in orb]
    m,c=witnesses[0]
    return {'t6':str(t**6),'reduced_support':len(vec),
            'permutations':len(P),'surface_orbit_rank':sum(len(v) for v in pivots.values()),
            'nonpersistent_rank':extra,'constructed_primitive_lower_bound':1170+extra,
            'target_witness':{'exponents':list(m),'coefficient':str(K.to_sympy(c)),
                              'nonzero_blocks_in_seed':len(witnesses)},'orbits':data}


def persistent_audit():
    x,y,z,a,b,c=X; i=sp.I; K=sp.QQ.algebraic_field(i)
    q=lambda u,v,w:u*u+v*v+w*w-u*v-u*w-v*w
    U,V=x*y*z,a*b*c
    first=(x*x+y*y+z*z,q(x*x,y*y,z*z),a*a+b*b+c*c,q(a*a,b*b,c*c),U-i*V,3*(U+i*V))
    p,q0=z**3+a**3,b**3+c**3; u,v=z*a,b*c
    second=(x-i*y,sum(x**(5-j)*(i*y)**j for j in range(6)),p+i*q0,p-i*q0,u+v,-2*q(u,v,0))
    orbit=set(); counts=[]
    for fs in (first,second):
        if not sp.Poly(sextic(0)-sum(fs[j]*fs[j+1] for j in (0,2,4)),*X,domain=K).is_zero:
            raise ValueError('earlier family identity failed')
        D0=determinant(fs,K)
        support=[tuple(k+1 for k in m) for m,c in D0.rep.to_dict().items() if max(m)<5 and c!=K.zero]
        counts.append(len(support));orbit.update(tuple(sorted(a)) for a in support)
    rank=sum(len(set(permutations(a))) for a in orbit)
    new=fermat_support()['full_diagonal_and_permutation_orbit_rank']
    return {'earlier_support_sizes':counts,'earlier_rank':rank,'new_rank':new,
            'combined_rank':rank+new,'earlier_multisets':[list(a) for a in sorted(orbit)]}


def certificate():
    return {'persistent_audit':persistent_audit(),'census':rank_constraints(),
            'special_fibers':[special_rank(w) for w in (1,2)],
            'general_hodge_conjecture_proved':False}


if __name__=='__main__':print(json.dumps(certificate(),indent=2))
