"""Exact certificates for three-coordinate hyperplane sections of the Dwork sextic."""
from collections import Counter
from itertools import product, permutations
import json
import sympy as sp

x, y, q = sp.symbols('x y q')


def binary_forms(a, b):
    z = a*x+b*y
    return x*y*z, x**6+y**6+z**6


def symmetric_discriminant():
    A, B = binary_forms(-1, -1)
    D = B-3*q*A**2
    return sp.factor(sp.discriminant(D.subs(y, 1), x))


def character(e):
    return ((e[0]-e[2]) % 6, (e[1]-e[2]) % 6)


def min_degrees():
    result = {}
    for e in product(range(6), repeat=3):
        k = character(e)
        result[k] = min(result.get(k, 100), sum(e))
    return result


def rank_lower_bound(orbits):
    if orbits < 0:
        raise ValueError('negative orbit count')
    return sum(min(orbits, 8-m) for m in min_degrees().values())


def symmetric_character_ranks():
    # All three base representatives have product -2, and the same z torsor.
    return {k: min(3, 8-m) for k,m in min_degrees().items()}


def type_c_restrictions():
    types = ((1,1,3,4,4,5), (1,2,2,3,5,5))
    return Counter(character(a[3:]) for m in types for a in set(permutations(m)))


def modular_rank(rows, p):
    basis = {}
    for row in rows:
        r = [v % p for v in row]
        for j in range(len(r)):
            if not r[j]:
                continue
            if j in basis:
                c = r[j]
                r = [(a-c*b) % p for a,b in zip(r, basis[j])]
            else:
                inv = pow(r[j], -1, p)
                basis[j] = [(a*inv) % p for a in r]
                break
    return len(basis)


def symmetric_evaluation_rank_mod109():
    # Scale the common nonzero torus representative to 1; column scaling
    # does not change complex rank. Reduce the resulting cyclotomic matrix.
    p = 109
    root = next(r for r in range(2,p) if pow(r,6,p)==1
                and pow(r,3,p)!=1 and pow(r,2,p)!=1)
    exps = [(a,b,c,d,7-a-b-c-d) for a in range(8)
            for b in range(8-a) for c in range(8-a-b)
            for d in range(8-a-b-c)]
    points = [(a,b,pow(root,i,p),pow(root,j,p),pow(root,(-i-j)%6,p))
              for a,b in ((1,1),(1,-2),(-2,1)) for i,j in product(range(6),repeat=2)]
    rows = [[int(sp.prod(pow(v,e,p) for v,e in zip(point,m))) % p
             for m in exps] for point in points]
    return modular_rank(rows,p)


def certificate():
    A,B = binary_forms(-1,-1)
    D = B-3*q*A**2
    disc = symmetric_discriminant()
    expected = 139968*(q-1)**4*(2*q-11)**3
    square = (x-y)**2*(x+2*y)**2*(2*x+y)**2/2
    if sp.expand(disc-expected) or sp.expand(D.subs(q,sp.Rational(11,2))-square):
        raise ValueError('symmetric discriminant certificate failed')
    ranks = symmetric_character_ranks()
    missing = {k:3-v for k,v in ranks.items() if v<3}
    restrictions = type_c_restrictions()
    return {'character_minimum_degrees':dict(sorted(Counter(min_degrees().values()).items())),
            'lower_bounds':{n:rank_lower_bound(n) for n in range(1,8)},
            'symmetric':{'special_t_to_6':'1331/8','nodes':108,
                         'evaluation_rank':sum(ranks.values()),
                         'mod109_rank':symmetric_evaluation_rank_mod109(),
                         'defect':sum(missing.values()),
                         'deficient_characters':[list(k) for k in sorted(missing)],
                         'type_c_character_candidates':sum(restrictions[k] for k in missing)},
            'new_persistent_algebraic_rank_constructed':0}


if __name__ == '__main__':
    print(json.dumps(certificate(),indent=2))
