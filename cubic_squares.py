"""Classify binary cubic squares and certify type-C classes on special fibers."""
from collections import defaultdict
from functools import lru_cache
from itertools import combinations, permutations
from fractions import Fraction as Q
import json
import sympy as sp

X = sp.symbols("x0:6")
# alpha=a^-6, beta=b^-6, gamma=3*q/(a^2*b^2), s=u^2, h=u*z.
SQUARES = (
    (Q(1), Q(1), Q(33,2), Q(2), Q(-2)),
    (Q(8), Q(8), Q(20), Q(9), Q(-9)),
    (Q(1), Q(1,8), Q(5,2), Q(2), Q(3,2)),
    (Q(1,8), Q(1), Q(5,2), Q(9,8), Q(3,2)),
)


def square_cases():
    """Exact coefficient identities; exhaustiveness is proved in the notes."""
    x,y = X[:2]
    result = []
    for alpha,beta,gamma,s,h in SQUARES:
        C = x**3+3/s*x*x*y+3/h*x*y*y+h/s*y**3
        D = alpha*x**6+beta*y**6+(x+y)**6-gamma*x*x*y*y*(x+y)**2
        if sp.expand(D-s*C*C) != 0:
            raise ValueError("binary square identity failed")
        result.append({"alpha":str(alpha),"beta":str(beta),"gamma":str(gamma),
                       "t6":str((gamma/3)**3/(alpha*beta))})
    return result


@lru_cache(None)
def compositions(n,k):
    if k==1:
        return ((n,),)
    return tuple((i,)+a for i in range(n+1)
                 for a in compositions(n-i,k-1))


def character(m):
    return tuple((v-m[-1])%6 for v in m[:-1])


@lru_cache(None)
def type_c_keys():
    return frozenset(character(a) for a in permutations((1,1,3,4,4,5)))


def special_forms(which):
    """Return prime, t, and six factors for the chosen exact reduction."""
    x,y,w,*zs = X
    P = sp.prod(zs)
    quad = sum(z*z for z in zs)
    dual = sum(z**4 for z in zs)-sum(a*a*b*b for a,b in combinations(zs,2))
    if which==1:
        p,t,d = 79,19,28
        # t^2=11/2, d^2=-6; L=-x-y.
        assert (2*t*t-11)%p==0 and (d*d+6)%p==0
        L = -x-y
        C = (x-y)*(x+2*y)*(2*x+y)
        scale = pow(2,-1,p)
    elif which==2:
        p,a,t,d = 103,19,6,10
        # a^2=1/2, t^2=5/3, d^2=-3.
        assert (2*a*a-1)%p==0 and (3*t*t-5)%p==0 and (d*d+3)%p==0
        L = a*(x+y)
        C = a**3*(x-y)*(3*x*x+4*x*y+3*y*y)
        scale = 1
    else:
        raise ValueError("unknown special fiber")
    A = x*y*L
    forms = (w-L, sum(w**(5-j)*L**j for j in range(6))-6*t*x*y*P,
             quad, dual, C+d*(P-t*A), scale*(C-d*(P-t*A)))
    return p,t,forms


def determinant_mod(forms,p):
    J = [[sp.Poly(sp.diff(f,v),*X,modulus=p) for v in X] for f in forms]
    det = sp.Poly(0,*X,modulus=p)
    for perm in permutations(range(6)):
        if any(J[i][j].is_zero for i,j in enumerate(perm)):
            continue
        term = sp.Poly(1,*X,modulus=p)
        for i,j in enumerate(perm):
            term *= J[i][j]
        inversions = sum(perm[i]>perm[j] for i in range(6) for j in range(i+1,6))
        det += (-1)**inversions*term
    return det


@lru_cache(None)
def quotient_graph(p,t):
    """Degree-12 Jacobian quotient, exactly over F_p for nonzero smooth t.

    A relation a=t*b identifies monomials with a weighted edge.
    An inconsistent cycle kills the whole connected component.
    Surviving components contribute one basis vector each.
    """
    if not sp.isprime(p) or p<=3 or t%p==0 or pow(t,6,p)==1:
        raise ValueError("nonzero smooth parameter over prime field required")
    edges = {a:[] for a in compositions(12,6)}
    inv = pow(t,-1,p)
    for e in compositions(7,6):
        for i in range(6):
            a = tuple(v+5*(j==i) for j,v in enumerate(e))
            b = tuple(v+(j!=i) for j,v in enumerate(e))
            edges[a].append((b,inv))
            edges[b].append((a,t))
    seen = set()
    result = {}
    for root in edges:
        if root in seen:
            continue
        weights,stack,ok = {root:1},[root],True
        while stack:
            a = stack.pop()
            for b,c in edges[a]:
                v = weights[a]*c%p
                if b not in weights:
                    weights[b]=v
                    stack.append(b)
                elif weights[b]!=v:
                    ok=False
        seen.update(weights)
        if ok:
            result.update({a:(root,v) for a,v in weights.items()})
    return result


def normal_form(poly,quotient,p):
    coeffs = defaultdict(int)
    for a,c in poly.terms():
        if a in quotient:
            root,w = quotient[a]
            coeffs[root]=(coeffs[root]+int(c)*w)%p
    return {a:c for a,c in coeffs.items() if c}


def special_certificate(which):
    p,t,forms = special_forms(which)
    F = sum(v**6 for v in X)-6*t*sp.prod(X)
    if not sp.Poly(F-sum(forms[i]*forms[i+1] for i in (0,2,4)),*X,modulus=p).is_zero:
        raise ValueError("surface containment failed")
    if [sp.Poly(f,*X,modulus=p).total_degree() for f in forms]!=[1,5,2,4,3,3]:
        raise ValueError("unexpected degrees")
    graph = quotient_graph(p,t)
    roots = {r for r,w in graph.values()}
    tc = type_c_keys()
    if len(roots)!=1751 or sum(character(a) in tc for a in roots)!=360:
        raise ValueError("unexpected smooth Jacobian dimensions")
    D = determinant_mod(forms,p)
    reduced = normal_form(D,graph,p)
    selected = {a:c for a,c in reduced.items() if character(a) in tc}
    blocks = {character(a) for a in selected}
    if not blocks:
        raise ValueError("no nonzero type-C projection")
    return {"prime":p,"t_mod_prime":t,"jacobian_dimension":len(roots),
            "type_c_nonzero_coordinates":len(selected),
            "type_c_nonzero_blocks":len(blocks),
            "witness":[list(min(selected)),selected[min(selected)]],
            "type_c_orbit_rank_lower_bound":len(tc)}


def certificate():
    return {"square_cases":square_cases(),
            "special_fibers":{"1331/8":special_certificate(1),"125/27":special_certificate(2)},
            "new_generic_persistent_rank":0,"previous_generic_constructed_rank":810}


if __name__=="__main__":
    print(json.dumps(certificate(),indent=2))
