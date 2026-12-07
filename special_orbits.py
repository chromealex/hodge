"""Exact rank of the type-C permutation orbit of the stage-14 special cycles."""
from collections import defaultdict
from itertools import combinations, permutations
from functools import lru_cache
import json
import sympy as sp
from cubic_squares import (X, character, compositions, determinant_mod, normal_form,
                           quotient_graph, special_forms, type_c_keys)

TARGET = character((1, 1, 3, 4, 4, 5))


def rank_two(vectors, mul, sub, zero):
    """Return rank and indices of witnesses in a two-dimensional space."""
    first = None
    for i, v in enumerate(vectors):
        if v[0] == zero and v[1] == zero:
            continue
        if first is None:
            first = (i, v)
        elif sub(mul(first[1][0], v[1]), mul(first[1][1], v[0])) != zero:
            return 2, (first[0], i)
    return (0, ()) if first is None else (1, (first[0],))


def orbit_vectors(vector, graph, roots, add, mul, zero):
    """Transport each projected polynomial into a fixed restricted-character block.

    Residue pullback also multiplies by the permutation sign; this is a
    nonzero scalar on each vector and cannot change the orbit rank.
    """
    out = []
    for perm in permutations(range(6)):
        v = [zero, zero]
        for m, c in vector.items():
            a = tuple(m[i] for i in perm)
            if character(a) != TARGET:
                continue
            if a not in graph:
                continue
            r, w = graph[a]
            j = roots.index(r)
            v[j] = add(v[j], mul(c, w))
        out.append((perm, tuple(v)))
    return out


def modular_orbit(which):
    p, t, forms = special_forms(which)
    graph = quotient_graph(p, t)
    roots = sorted({r for r, w in graph.values() if character(r) == TARGET})
    if len(roots) != 2:
        raise ValueError('unexpected target rank')
    vec = {m: c for m, c in normal_form(determinant_mod(forms, p), graph, p).items()
           if character(m) in type_c_keys()}
    rows = orbit_vectors(vec, graph, roots, lambda a,b:(a+b)%p,
                         lambda a,b:a*b%p, 0)
    rank, witnesses = rank_two([v for _, v in rows], lambda a,b:a*b%p,
                               lambda a,b:(a-b)%p, 0)
    selected = [{'permutation': list(rows[i][0]), 'vector': list(rows[i][1])}
                for i in witnesses]
    minor = None
    if rank == 2:
        u,v = (rows[i][1] for i in witnesses)
        minor = (u[0]*v[1]-u[1]*v[0])%p
    return {'prime': p, 'target_roots': [list(r) for r in roots],
            'block_rank_mod_p': rank, 'witnesses': selected,
            'minor_mod_p': minor, 'orbit_rank_lower_bound': 180*rank}


@lru_cache(None)
def exponent_graph(degree=12):
    """Homogeneous Jacobian quotient graph for t not a root of unity.

    The weight is the exponent k in M=t**k*root, not a floating value.
    A component is killed exactly when a cycle imposes t**k=1 with k != 0.
    """
    if degree < 5:
        raise ValueError('degree must be at least five')
    edges = {a:[] for a in compositions(degree,6)}
    for e in compositions(degree-5,6):
        for i in range(6):
            a = tuple(v+5*(j==i) for j,v in enumerate(e))
            b = tuple(v+(j!=i) for j,v in enumerate(e))
            edges[a].append((b,-1))
            edges[b].append((a,1))
    seen, graph = set(), {}
    for root in edges:
        if root in seen:
            continue
        weights, stack, ok = {root:0}, [root], True
        while stack:
            a = stack.pop()
            for b,k in edges[a]:
                v = weights[a]+k
                if b not in weights:
                    weights[b] = v
                    stack.append(b)
                elif weights[b] != v:
                    ok = False
        seen.update(weights)
        if ok:
            graph.update({a:(root,k) for a,k in weights.items()})
    return graph


@lru_cache(None)
def exact_forms(which):
    x,y,w,*zs = X
    P = sp.prod(zs)
    U = sum(z*z for z in zs)
    V = sum(z**4 for z in zs)-sum(a*a*b*b for a,b in combinations(zs,2))
    if which == 1:
        t,d = sp.sqrt(sp.Rational(11,2)), sp.sqrt(-6)
        L, C, scale = -x-y, (x-y)*(x+2*y)*(2*x+y), sp.Rational(1,2)
        field = sp.QQ.algebraic_field(t,d)
    elif which == 2:
        a,t,d = sp.sqrt(sp.Rational(1,2)), sp.sqrt(sp.Rational(5,3)), sp.sqrt(-3)
        L = a*(x+y)
        C,scale = a**3*(x-y)*(3*x*x+4*x*y+3*y*y), 1
        field = sp.QQ.algebraic_field(a,t,d)
    else:
        raise ValueError('unknown special fiber')
    A = x*y*L
    forms = (w-L, sum(w**(5-j)*L**j for j in range(6))-6*t*x*y*P,
             U,V,C+d*(P-t*A),scale*(C-d*(P-t*A)))
    return t, forms, field


@lru_cache(None)
def exact_determinant(forms, field):
    J = [[sp.Poly(sp.diff(f,v),*X,domain=field) for v in X] for f in forms]
    det = sp.Poly(0,*X,domain=field)
    for perm in permutations(range(6)):
        if any(J[i][j].is_zero for i,j in enumerate(perm)):
            continue
        term = sp.Poly(1,*X,domain=field)
        for i,j in enumerate(perm):
            term *= J[i][j]
        parity = sum(perm[i]>perm[j] for i in range(6) for j in range(i+1,6))
        det += (-1)**parity*term
    return det


def exact_orbit(which):
    t, forms, field = exact_forms(which)
    F = sum(v**6 for v in X)-6*t*sp.prod(X)
    if not sp.Poly(F-sum(forms[i]*forms[i+1] for i in (0,2,4)), *X, domain=field).is_zero:
        raise ValueError('exact containment identity failed')
    powers = exponent_graph()
    all_roots = {r for r,k in powers.values()}
    if len(all_roots)!=1751 or sum(character(r) in type_c_keys() for r in all_roots)!=360:
        raise ValueError('unexpected exact quotient dimension')
    target = sorted(r for r in all_roots if character(r)==TARGET)
    if len(target)!=2:
        raise ValueError('unexpected target rank')
    tt = field.from_sympy(t)
    power = {k:tt**k for _,k in powers.values()}
    graph = {m:(r,power[k]) for m,(r,k) in powers.items()}
    D = exact_determinant(forms, field)
    vec = defaultdict(lambda:field.zero)
    for m,c in D.rep.to_dict().items():
        if m in graph and character(m) in type_c_keys():
            r,w = graph[m]
            vec[r] += c*w
    vec = {m:c for m,c in vec.items() if c!=field.zero}
    rows = orbit_vectors(vec, graph, target, lambda a,b:a+b, lambda a,b:a*b, field.zero)
    rank, witnesses = rank_two([v for _,v in rows],lambda a,b:a*b,lambda a,b:a-b,field.zero)
    selected = [{'permutation':list(rows[i][0]),
                 'vector':[str(sp.simplify(field.to_sympy(c))) for c in rows[i][1]]}
                for i in witnesses]
    return {'target_roots':[list(r) for r in target], 'block_rank':rank,
            'witnesses':selected,'type_c_orbit_rank':180*rank,
            'permutations_checked':len(rows)}


def first_order_obstruction(which):
    """Check both CI-equation lifting and the infinitesimal Hodge condition."""
    t, forms, field = exact_forms(which)
    x,y,w,*zs = X
    L = w-forms[0]
    M = sp.prod(X)
    # F smooth implies all six interleaved factors have no common projective
    # zero. The elimination is valid because the first is monic linear in w.
    G = sp.groebner([f.subs(w,L) for f in forms[1:]],x,y,*zs,
                   domain=field,order='grevlex')
    _, remainder = G.reduce(M.subs(w,L))
    powers = exponent_graph(18)
    roots = {r for r,k in powers.values()}
    if len(roots)!=426:
        raise ValueError('unexpected degree-18 quotient dimension')
    type_c_roots = sum(character(r) in type_c_keys() for r in roots)
    if type_c_roots:
        raise ValueError('type C unexpectedly present in degree 18')
    tt = field.from_sympy(t)
    weights = {k:tt**k for _,k in powers.values()}
    reduced = defaultdict(lambda:field.zero)
    for m,c in exact_determinant(forms,field).rep.to_dict().items():
        a = tuple(e+1 for e in m)
        if a in powers:
            r,k = powers[a]
            reduced[r] += c*weights[k]
    nonzero = {r:c for r,c in reduced.items() if c!=field.zero}
    # The residue class of M*det J in R_18 is the Hodge obstruction.
    # A nonzero vector implies a nonzero pairing with some element of R_6.
    witness = min(nonzero) if nonzero else None
    if bool(remainder)!=bool(nonzero):
        raise ValueError('CI and Hodge obstruction certificates disagree')
    return {'ci_remainder':str(sp.simplify(remainder)),
            'ci_first_order_lift_obstructed':bool(remainder),
            'jacobian_degree18_dimension':len(roots),
            'type_c_degree18_dimension':type_c_roots,
            'hodge_obstruction_nonzero_coordinates':len(nonzero),
            'hodge_witness':None if witness is None else
                [list(witness),str(sp.simplify(field.to_sympy(nonzero[witness])))],
            'individual_class_first_order_hodge_obstructed':bool(nonzero)}


def certificate():
    results = {}
    for which,label in ((1,'1331/8'),(2,'125/27')):
        mod,exact = modular_orbit(which),exact_orbit(which)
        if mod['block_rank_mod_p']>exact['block_rank']:
            raise ValueError('inconsistent rank certificates')
        results[label] = {'modular':mod,'exact':exact,
                          'persistent_span_rank_on_special_fiber':810+exact['type_c_orbit_rank'],
                          'first_order':first_order_obstruction(which)}
    return {'special_fibers':results,'new_generic_persistent_rank':0,
            'generic_constructed_rank':810,'generic_remaining_rank':360}


if __name__ == '__main__':
    print(json.dumps(certificate(),indent=2))
