"""Exact first/second-order deformation and symmetry tests for the invariant line.

All geometric conclusions concern a hypothetical nonzero invariant Hodge
vector. The calculation does not establish that such a rational vector exists.
"""
from collections import Counter, defaultdict
from functools import lru_cache
from itertools import combinations, combinations_with_replacement, permutations
from math import comb
from random import Random
import json
import sympy as sp

T = sp.Symbol('t', nonzero=True)
E = sp.symbols('eta0:5')
P2 = (2,)*6
EXPECTED = {0:1, 6:426, 12:1751, 18:426, 24:1}

@lru_cache(None)
def compositions(n, k=6):
    if n < 0: return ()
    if k == 1: return ((n,),)
    return tuple((i,)+r for i in range(n+1) for r in compositions(n-i,k-1))


def add(a,b): return tuple(x+y for x,y in zip(a,b))
def character(a): return tuple((x-a[-1])%6 for x in a[:-1])

@lru_cache(None)
def quotient(degree):
    """Generic Laurent monomial quotient: x^a=t^k x^root, or zero."""
    edges={a:[] for a in compositions(degree)}
    for e in compositions(degree-5):
        for i in range(6):
            a=tuple(v+5*(j==i) for j,v in enumerate(e))
            b=tuple(v+(j!=i) for j,v in enumerate(e))
            edges[a].append((b,-1)); edges[b].append((a,1))
    seen=set();graph={};roots=[]
    for root in edges:
        if root in seen:continue
        weights={root:0};stack=[root];ok=True
        while stack:
            a=stack.pop()
            for b,k in edges[a]:
                v=weights[a]+k
                if b not in weights:weights[b]=v;stack.append(b)
                elif weights[b]!=v:ok=False
        seen.update(weights)
        if ok:
            roots.append(root)
            graph.update({a:(root,k) for a,k in weights.items()})
    # The regular sequence Hilbert series is (1+x+...+x^4)^6.
    hilbert=sum((-1)**i*comb(6,i)*comb(degree-5*i+5,5)
                for i in range(7) if degree>=5*i)
    if len(roots)!=hilbert:raise ArithmeticError('Jacobian Hilbert dimension mismatch')
    return graph,tuple(roots)

@lru_cache(None)
def tangent_kernel():
    _,source=quotient(6);target,_=quotient(18)
    images={};killed=[]
    for a in source:
        m=add(a,P2)
        if m not in target:killed.append(a);continue
        r,w=target[m]
        if r in images:raise ArithmeticError('nontrivial column collision')
        images[r]=(a,w)
    K=tuple(sorted(set(permutations((0,0,0,1,2,3)))))
    if tuple(killed)!=K or len(images)!=306 or len({character(k) for k in K})!=120:
        raise ArithmeticError('unexpected tangent kernel')
    return K


def det_laurent(rows):
    """A matrix entry k represents t^k, None represents 0."""
    n=len(rows);out=Counter()
    for p in permutations(range(n)):
        vals=[rows[i][j] for i,j in enumerate(p)]
        if None not in vals:
            out[sum(vals)]+=(-1)**sum(p[i]>p[j] for i in range(n) for j in range(i+1,n))
    return {i:v for i,v in out.items() if v}


def safe_minor(det,n):
    """Certify det = +/- t^a (t^6-1)^(n-1), never zero on smooth nonzero locus."""
    if not det:return False
    a=min(det);expected={a+6*i:(-1)**(n-1-i)*comb(n-1,i) for i in range(n)}
    return det==expected or det=={i:-v for i,v in expected.items()}

@lru_cache(None)
def annihilator(degree):
    """Common annihilator of K in R_degree, with nonvanishing block minors."""
    K=tangent_kernel();_,src=quotient(degree);tar,_=quotient(degree+6)
    blocks=defaultdict(list)
    for m in src:blocks[character(m)].append(m)
    witnesses=Counter();null=[]
    for key,ms in blocks.items():
        rows=set()
        for k in K:
            data=defaultdict(dict)
            for i,m in enumerate(ms):
                n=add(m,k)
                if n in tar:
                    r,w=tar[n];data[r][i]=w
            rows.update(tuple(row.get(i,None) for i in range(len(ms))) for row in data.values())
        if not rows:
            null.extend(ms);continue
        order=sorted(rows,key=lambda a:tuple(100 if v is None else v for v in a))
        if not any(safe_minor(det_laurent(rr),len(ms)) for rr in combinations(order,len(ms))):
            raise ArithmeticError(('missing uniform full-rank minor',degree,key))
        witnesses[len(ms)]+=1
    expected_null=1 if degree==12 else 0
    if len(null)!=expected_null or (null and character(null[0])!=(0,)*5):
        raise ArithmeticError('unexpected common annihilator')
    if null and quotient(12)[0][P2][0]!=null[0]:raise ArithmeticError('wrong invariant line')
    return {'degree':degree,'nullity':len(null),'minor_counts':dict(sorted(witnesses.items())),
            'null_basis':null,'rank':len(src)-len(null)}

@lru_cache(None)
def invariant_residue(m):
    """Reduce invariant pole-(k+1) monomial to eta_j = Res(P^j Omega/F^(j+1))."""
    if len(m)!=6 or min(m)<0 or len({v%6 for v in m})!=1 or sum(m)%6:
        raise ValueError('invariant monomial required')
    k=sum(m)//6
    if not 0<=k<=4:raise ValueError('unsupported pole order')
    if len(set(m))==1:return E[k]
    i=next(i for i,v in enumerate(m) if v>=6)
    a=tuple(v+1-6*(j==i) for j,v in enumerate(m))
    b=tuple(v-6*(j==i) for j,v in enumerate(m))
    return sp.expand(T*invariant_residue(a)+sp.Rational(m[i]-5,6*k)*invariant_residue(b))


def quadratic_supports():
    K=tangent_kernel();keys={character(a):i for i,a in enumerate(K)}
    out=[[] for _ in K]
    for i,j in combinations_with_replacement(range(len(K)),2):
        key=tuple((-a-b)%6 for a,b in zip(character(K[i]),character(K[j])))
        if key not in keys:continue
        a=keys[key];m=add(add(K[a],K[i]),K[j]);ty=tuple(sorted(m))
        if ty==(3,)*6:kind='A'
        elif ty==(0,0,0,6,6,6):kind='B'
        else:raise ArithmeticError('unexpected invariant cubic product')
        if i==j:raise ArithmeticError('unexpected diagonal quadratic term')
        out[a].append((i,j,kind))
    if any(Counter(v[2] for v in row)!={'A':6,'B':1} for row in out):
        raise ArithmeticError('incorrect Hessian support')
    if len({(i,j) for row in out for i,j,_ in row})!=840:
        raise ArithmeticError('overlapping obstruction monomials')
    return out


def leading_matching(rows,case,seed):
    """Lex leading monomials with a verified disjoint subset; no optimality claim."""
    if case not in ('A','B','AB'):raise ValueError('invalid support case')
    order=list(range(120));Random(seed).shuffle(order)
    rank={v:i for i,v in enumerate(order)}
    leading=[min(((i,j) for i,j,k in row if k in case),
                 key=lambda pair:tuple(sorted(rank[v] for v in pair))) for row in rows]
    edges=set(leading);match=[]
    while edges:
        deg=Counter(v for e in edges for v in e)
        i,j=min(edges,key=lambda p:(min(deg[p[0]],deg[p[1]]),sum(deg[v] for v in p),p))
        match.append((i,j));edges={p for p in edges if i not in p and j not in p}
    if len({v for e in match for v in e})!=2*len(match) or not set(match)<=set(leading):
        raise ArithmeticError('invalid monomial matching')
    return {'case':case,'variable_order':order,'leading_pairs':leading,
            'disjoint_leading_pairs':match,'dimension_upper_bound':120-len(match)}


def second_order_certificate():
    reduction=invariant_residue((0,0,0,6,6,6))
    expected=E[0]/1296+7*T*E[1]/216+T**2*E[2]/3+T**3*E[3]
    if sp.expand(reduction-expected)!=0:raise ArithmeticError('pole reduction mismatch')
    rows=quadratic_supports()
    # A=<v,eta3>, B=t^3 A+(t^2/3)<v,eta2>. They cannot both vanish.
    matches=[leading_matching(rows,case,seed) for case,seed in (('A',209),('B',0),('AB',330))]
    return {'type_B_reduction':str(reduction),'quadratics':len(rows),
            'monomials_per_quadratic':{'A':6,'B':1},'distinct_monomials':840,
            'support_cases':matches,'dimension_upper_bound':max(r['dimension_upper_bound'] for r in matches),
            'hodge_scheme_smooth_with_full_tangent':False}


def symmetry_certificate():
    xs=sp.symbols('x:6');P=sp.prod(xs);F=sum(x**6 for x in xs)-6*T*P
    H=sp.hessian(F,xs);D=sp.diag(*xs);scaled=D*H*D
    for i in range(6):
        for j in range(6):
            expected=30*xs[i]**6 if i==j else -6*T*P
            if sp.expand(scaled[i,j]-expected)!=0:raise ArithmeticError('Hessian identity failed')
    ranks=[H.subs(T,2).subs(dict(zip(xs,[1]*k+[0]*(6-k)))).rank() for k in range(1,6)]
    if ranks!=[1,2,3,6,6]:raise ArithmeticError('coordinate-stratum witness failed')
    if H.subs(T,-5).subs(dict.fromkeys(xs,1)).rank()!=1:raise ArithmeticError('exceptional torus control')
    return {'excluded_t6':[0,1,5**6], 'coordinate_rank_one_points':6,
            'coordinate_support_rank_witnesses':list(map(int,ranks)),
            'projective_and_abstract_automorphism_group':'(mu_6^4) semidirect S_6',
            'group_order':6**4*720,'invariant_block_action':'scalar permutation sign',
            'automorphism_projector_can_isolate_h22':False}


def certificate():
    dims={d:len(quotient(d)[1]) for d in EXPECTED}
    if dims!=EXPECTED:raise ArithmeticError('unexpected graded dimensions')
    K=tangent_kernel()
    return {'jacobian_dimensions':dims,'ivhs_rank':dims[6]-len(K),'tangent_dimension':len(K),
            'tangent_monomial_multiset':list(K[0]),'annihilators':[annihilator(d) for d in (0,6,12)],
            'second_order':second_order_certificate(),'symmetry':symmetry_certificate(),
            'unrestricted_invariant_hodge_rank':'unknown: 0 or 1'}

if __name__=='__main__':print(json.dumps(certificate(),indent=2))
