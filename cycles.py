"""Exact complete-intersection certificates for the sextic Dwork pencil."""
from collections import Counter
from itertools import permutations, product
import json
import sympy as sp

X = sp.symbols("x0:6")
t, alpha, lam = sp.symbols("t alpha lam")
F = sum(x**6 for x in X) - 6*t*sp.prod(X)
REPRESENTATIVES = {
    "A": (1, 2, 3, 3, 4, 5),
    "B": (1, 1, 2, 4, 5, 5),
    "C": (1, 1, 3, 4, 4, 5),
    "D": (1, 1, 3, 3, 5, 5),
}


def cubic_factor(a, b, c):
    return a*a + b*b + c*c - a*b - b*c - c*a


def triple_cycle():
    """Degrees (2,2,3); lambda^2 - 2*t*lambda + 1 = 0."""
    a, b, c = (x*x for x in X[:3])
    d, e, f = (x*x for x in X[3:])
    u, v = sp.prod(X[:3]), sp.prod(X[3:])
    forms = (a+b+c, cubic_factor(a,b,c),
             d+e+f, cubic_factor(d,e,f),
             u-lam*v, 3*(u-(2*t-lam)*v))
    return forms, lam, lam**2-2*t*lam+1


def pair_cycle():
    """Degrees (1,3,2); alpha^6 - 2*t^3*alpha^3 + 1 = 0."""
    x0,x1,x2,x3,x4,x5 = X
    a,b,c = x2*x3,x4*x5,x1*x1
    p,q = x2**3+x3**3,x4**3+x5**3
    k = -t*alpha
    forms = (x0-alpha*x1,
             sum(x0**(5-j)*(alpha*x1)**j for j in range(6))-6*t*x1*a*b,
             p+sp.I*q,p-sp.I*q,
             a+b+k*c,-2*cubic_factor(a,b,k*c))
    return forms, alpha, alpha**6-2*t**3*alpha**3+1


def verify_identity(family):
    forms, parameter, relation = family()
    # Coefficients in Q(i)[t,x0,...,x5]; the relation is monic.
    delta = sp.expand(sum(forms[i]*forms[i+1] for i in (0,2,4))-F)
    return sp.Poly(delta, parameter).rem(sp.Poly(relation, parameter)).is_zero


def fermat_class(family):
    """Jacobian determinant modulo (x0^5,...,x5^5), over Q(i)."""
    forms, parameter, _ = family()
    special = [sp.expand(f.subs({t:0,parameter:sp.I})) for f in forms]
    jac = sp.Matrix([[sp.diff(f,x) for x in X] for f in special])
    polynomial = sp.Poly(jac.det(method="domain-ge"), *X, domain=sp.QQ_I)
    return {tuple(e+1 for e in m):c for m,c in polynomial.terms()
            if max(m)<5 and c!=0}


def pure_characters():
    """All primitive characters in restricted blocks of pure type (2,2)."""
    result = set()
    for a in product(range(1,6), repeat=6):
        if sum(a)!=18:
            continue
        shifts = [tuple((v+n)%6 for v in a) for n in range(6)]
        if all(sum(b)==18 for b in shifts if 0 not in b):
            result.add(a)
    return result


def orbit_support(support):
    # The full Fermat diagonal group separates one-dimensional characters;
    # coordinate permutations propagate nonzero components.
    return {b for a in support for b in permutations(a)}


def certificate():
    families = {"triple":triple_cycle,"pair":pair_cycle}
    pure = pure_characters()
    coverage = set()
    rows = {}
    for name,family in families.items():
        if not verify_identity(family):
            raise ValueError(f"{name}: polynomial identity failed")
        support = fermat_class(family)
        orbit = orbit_support(support)
        if not orbit <= pure:
            raise ValueError(f"{name}: support outside pure blocks")
        coverage.update(orbit)
        rows[name] = {"terms":len(support),"orbit_rank":len(orbit)}
    # Representatives up to shifts and coordinate permutations.
    def kind(a):
        return min(tuple(sorted((v+n)%6 for v in a)) for n in range(6)
                   if all((v+n)%6 for v in a))
    kinds = {v:k for k,v in REPRESENTATIVES.items()}
    total = Counter(kinds[kind(a)] for a in pure)
    covered = Counter(kinds[kind(a)] for a in coverage)
    return {"families":rows,"persistent_rank":len(pure),
            "covered_rank":len(coverage),"remaining_rank":len(pure-coverage),
            "blocks":{k:{"covered":covered[k],"total":total[k]} for k in sorted(total)}}


if __name__ == "__main__":
    print(json.dumps(certificate(), indent=2))
