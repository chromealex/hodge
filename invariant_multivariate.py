"""Full degree-four reduced scalar potential for the invariant Hodge line.

All polynomials are sparse and exact in (t,X,Y), where X=t*h3/h2 and
Y=t^2*h4/h2. Hodge vector rationality is not assumed or established.
"""
from collections import Counter, defaultdict
from functools import lru_cache
from itertools import combinations, combinations_with_replacement
from math import factorial, prod
from hashlib import sha256
from random import Random
import json
import sympy as sp
from invariant_deformations import T,E,add,character,quotient,tangent_kernel,invariant_residue,quadratic_supports
from invariant_prolongation import X,Y,Z, evaluate_jets,period_ratios,eval_rational,endpoints
from invariant_periods import C, FIBERS,SQUARES

ZERO=(0,)*5

def neg(a):return tuple(-v%6 for v in a)
def chadd(a,b):return tuple((x+y)%6 for x,y in zip(a,b))

@lru_cache(None)
def reduced_residue(m):
    """Invariant residue pairing normalized by h2; sort before caching."""
    return sp.expand((invariant_residue(m)/E[2]).subs({E[0]:0,E[1]:0,E[3]:X*E[2]/T,E[4]:Y*E[2]/T**2}))

def pairing(m):return reduced_residue(tuple(sorted(m)))

@lru_cache(None)
def normal_basis():
    K=set(tangent_kernel()); ns={character(a):a for a in quotient(6)[1] if a not in K}
    if len(ns)!=306 or any(neg(c) not in ns for c in ns):raise ArithmeticError('normal pairing not closed')
    hs={c:2*pairing(add(a,ns[neg(c)])) for c,a in ns.items()}
    if any(v==0 or v.has(X,Y) for v in hs.values()):raise ArithmeticError('bad normal Hessian')
    return ns,hs

@lru_cache(None)
def pair_buckets():
    K=tangent_kernel(); cs=tuple(map(character,K)); buckets=defaultdict(list)
    for i,j in combinations_with_replacement(range(len(K)),2):
        buckets[chadd(cs[i],cs[j])].append((i,j))
    return dict(buckets)

@lru_cache(None)
def normal_gradient():
    """Quadratic part of normal gradient of the full cubic potential."""
    K=tangent_kernel();ns,hs=normal_basis();q={}
    for c,a in ns.items():
        q[c]={}
        for i,j in pair_buckets().get(neg(c),()):
            v=sp.expand(-(3 if i==j else 6)*pairing(add(add(K[i],K[j]),a)))
            if v:q[c][i,j]=v
    return q

@lru_cache(None)
def cubic_terms():
    out={};K=tangent_kernel()
    for a,row in enumerate(quadratic_supports()):
        for i,j,_ in row:
            tr=tuple(sorted((a,i,j)))
            if tr not in out:out[tr]=sp.expand(-6*pairing(add(add(K[a],K[i]),K[j])))
    if len(out)!=280:raise ArithmeticError('unexpected cubic size')
    return out

@lru_cache(None)
def quartic_terms():
    """Return raw quartic and reduced quartic after normal elimination."""
    K=tangent_kernel();buckets=pair_buckets();ns,hs=normal_basis();q=normal_gradient()
    terms={tuple(sorted(p+r)) for c,ps in buckets.items() for p in ps for r in buckets.get(neg(c),())}
    raw={}
    for tr in sorted(terms):
        m=tuple(sum(K[i][j] for i in tr) for j in range(6))
        coeff=sp.Rational(24,prod(factorial(k) for k in Counter(tr).values()))
        raw[tr]=sp.expand(coeff*pairing(m))
    # g4 = f4 - (1/2) q^T H^-1 q. The normal basis is one per
    # character, so H is a weighted permutation matrix.
    corrections=defaultdict(Counter)
    for c in ns:
        for p,a in q[c].items():
            for r,b in q[neg(c)].items():
                corrections[tuple(sorted(p+r))][(a,b,hs[c])]+=1
    if not set(corrections)<=terms:raise ArithmeticError('noninvariant correction')
    def contribution(key):
        a,b,h=key
        return sp.expand(-a*b/(2*h))
    cache=lru_cache(None)(contribution)
    out={}
    for tr,v in raw.items():
        w=sp.expand(v+sum(n*cache(k) for k,n in corrections[tr].items()))
        if w:out[tr]=w
    return raw,out


@lru_cache(None)
def diagonal_symmetries():
    K=tangent_kernel();tri=cubic_terms();M=sp.zeros(len(tri),len(K))
    for i,tr in enumerate(tri):
        for j in tr:M[i,j]=1
    # The five independent weights are occurrence(1)-occurrence(2)
    # in the first five coordinate positions.
    W=sp.Matrix([[int(m[j]==1)-int(m[j]==2) for j in range(5)] for m in K])
    if W.rank()!=5 or M*W!=sp.zeros(len(tri),5) or M.rank()!=115:
        raise ArithmeticError('unexpected diagonal symmetry space')
    return W


@lru_cache(None)
def quartic_syzygies():
    """Euler and five diagonal symmetries supply quartic tangent-cone equations."""
    W=diagonal_symmetries();_,g=quartic_terms()
    deriv=[]
    for j in range(5):
        deriv.append({m:sp.expand(sum(W[i,j] for i in m)*v) for m,v in g.items() if sum(W[i,j] for i in m)})
    return deriv


@lru_cache(None)
def pair_obstructions():
    K=tangent_kernel();cs=list(map(character,K));rows=quadratic_supports();_,g=quartic_terms()
    active_pairs={(i,j) for row in rows for i,j,_ in row}
    out=defaultdict(list)
    for i,j in combinations(range(len(K)),2):
        c=chadd(cs[i],cs[j])
        if c==ZERO or chadd(c,c)!=ZERO:continue
        if (i,j) in active_pairs or any((a,a) in active_pairs for a in (i,j)):
            raise ArithmeticError('pair does not lie in cubic critical locus')
        m=(i,i,j,j);v=g.get(m,0)
        out[tuple(sorted(add(K[i],K[j])))].append((i,j,v))
    return dict(out)


def normalized_pair_polynomials():
    """Remove nonzero t powers so the two coefficients depend on z=t^6."""
    out=[]
    for key,rows in sorted(pair_obstructions().items()):
        coeffs={sp.factor(v) for _,_,v in rows}
        if len(coeffs)!=1:raise ArithmeticError('nonuniform pair coefficient')
        coefficient=coeffs.pop()
        power=2 if key==(0,0,0,3,3,6) else -4
        n=sp.expand(coefficient/T**power)
        poly=0
        for (k,),a in sp.Poly(n,T).terms():
            if k%6:raise ArithmeticError('unexpected t dependence')
            poly+=a*Z**(k//6)
        out.append((key,len(rows),power,sp.factor(poly)))
    return out

@lru_cache(None)
def fiber_obstructions(z,square,order=150):
    jet,M=evaluate_jets(z,square,order);pivot,x,y=period_ratios(jet)
    if not x.lower() or not (x+C(1).divint(3)).lower():
        raise ArithmeticError('both cubic coefficients must be nonzero')
    rows=[]
    for key,count,power,p in normalized_pair_polynomials():
        v=eval_rational(p,x,y,z)
        if not v.lower():raise ArithmeticError('mixed quartic coefficient not separated from zero')
        rows.append({'type':key,'pairs':count,'t_power':power,'normalized_coefficient':endpoints(v)})
    return {'z':str(z),'scale':10**80,'order':order,'majorant':M,'pivot':pivot,
            'cubic_coefficients_nonzero':True,'mixed_pairs_excluded':sum(r['pairs'] for r in rows),
            'pair_coefficients':rows}


def weight_matching():
    rng=Random(24);w=[rng.randrange(1,1000000) for _ in range(120)]
    rows=quadratic_supports()
    leads=[]
    for row in rows:
        pairs=[(i,j) for i,j,_ in row]
        scores=[w[i]+w[j] for i,j in pairs]
        if scores.count(max(scores))!=1:raise ArithmeticError('ambiguous leading term')
        leads.append(pairs[scores.index(max(scores))])
    # Fixed disjoint edges from an exploratory maximum matching. The certificate
    # checks membership and disjointness; optimality is neither needed nor claimed.
    match=[(0,46),(2,59),(3,33),(9,82),(10,22),(12,119),(13,102),(15,86),(16,99),
           (18,29),(19,50),(20,105),(24,74),(25,89),(26,117),(30,54),(32,107),
           (34,40),(35,83),(37,115),(38,95),(41,51),(43,109),(44,110),(53,101),
           (56,103),(60,94),(61,98),(66,93),(67,84),(68,92),(70,96),(71,80),(73,88),(77,91)]
    if not set(match)<=set(leads) or len({i for p in match for i in p})!=2*len(match):
        raise ArithmeticError('invalid weighted leading matching')
    return {'weights':w,'leading_pairs':leads,'matching':match,'dimension_upper_bound':120-len(match)}


def certificate():
    raw,g=quartic_terms();W=diagonal_symmetries();syzygies=quartic_syzygies();pairs=pair_obstructions()
    return {'tangent_variables':120,'normal_variables':306,'cubic_terms':len(cubic_terms()),
            'raw_quartic_terms':len(raw),'reduced_quartic_terms':len(g),
            'diagonal_cubic_symmetry_dimension':W.cols,
            'quartic_syzygy_term_counts':[len(q) for q in syzygies],
            'pair_types':[{'exponents':k,'pairs':count,'t_power':power,'coefficient':str(p)} for k,count,power,p in normalized_pair_polynomials()],
            'quartic_sha256':sha256('\n'.join(f'{key}: {value}' for key,value in sorted(g.items())).encode()).hexdigest(),
            'fiber_obstructions':[fiber_obstructions(z,s) for z,s in zip(FIBERS,SQUARES)],
            'weighted_matching':weight_matching(),
            'unrestricted_hodge_rank':'unknown: 0 or 1'}

if __name__=='__main__':print(json.dumps(certificate(),indent=2))
