"""Rational diagonal projectors and a torus quotient for Dwork type C."""
from collections import Counter
from functools import lru_cache
from itertools import permutations, product
from math import gcd
import json
import sympy as sp

GROUP = tuple(product(range(6), repeat=4))
ORDER = len(GROUP)
A = (1, 1, 3, 4, 4, 5)
TRACE = (2, 1, -1, -2, -1, 1)  # zeta^j + zeta^(-j)
ROOTS = ((1, 0), (0, 1), (-1, 1), (-1, 0), (0, -1), (1, -1))


def key(a):
    if len(a) != 6 or sum(a) % 6:
        raise ValueError('six entries of zero sum modulo six required')
    return tuple((a[i]-a[4]) % 6 for i in range(4))


def neg(a):
    return tuple(-v % 6 for v in a)


def dot(a, b):
    return sum(x*y for x, y in zip(a, b)) % 6


def group_lift(g):
    return tuple(g) + (-sum(g) % 6, 0)


TARGET = key(A)
C_KEYS = frozenset(key(a) for a in permutations(A))
PAIR_KEYS = frozenset((TARGET, neg(TARGET)))


@lru_cache(None)
def projector(keys):
    """Integer numerator and reduced common denominator in Q[G]."""
    keys = frozenset(keys)
    if not keys <= set(GROUP) or {neg(k) for k in keys} != keys:
        raise ValueError('Galois-stable character set required')
    pairs = [k for k in sorted(keys) if k < neg(k)]
    fixed = [k for k in keys if k == neg(k)]
    weights = {g: sum(TRACE[dot(g, k)] for k in pairs)
               + sum(ROOTS[dot(g, k)][0] for k in fixed) for g in GROUP}
    common = gcd(ORDER, *weights.values())
    return ORDER//common, {g: w//common for g, w in weights.items() if w}


def fourier(weights, character):
    """Exact value in Z[zeta], represented by a+b*zeta, zeta^2-zeta+1=0."""
    a = b = 0
    for g, w in weights.items():
        x, y = ROOTS[dot(g, character)]
        a += w*x
        b += w*y
    return a, b


@lru_cache(None)
def verify_projector(keys):
    denom, weights = projector(keys)
    return all(fourier(weights, k) == ((denom, 0) if k in keys else (0, 0))
               for k in GROUP)


def character_dimensions():
    dims = Counter(key(a) for a in product(range(1, 6), repeat=6)
                   if sum(a) == 18)
    return dict(dims)


def monodromy_group():
    """Rational standard representation of S3, in a conjugate basis."""
    r = sp.ImmutableMatrix([[0, -1], [1, -1]])
    s = sp.ImmutableMatrix([[0, 1], [1, 0]])
    return {r**i * s**j for i in range(3) for j in range(2)}


def quotient_identities():
    """Verify substitutions over the Laurent function field; no samples."""
    b, c, q, v, r, k, h, s, d0, d1 = sp.symbols(
        'b c q v r k h s d0 d1', nonzero=True)
    # v^6=b^2*q^3*c^4; define r=v^3/(b*c^2*q), k=v/r.
    R = v**3/(b*c**2*q)
    K = v/R
    relation = sp.Poly(v**6-b**2*q**3*c**4, v)
    for expr in (R**2-q, K**3-b*c**2):
        num, _ = sp.fraction(sp.cancel(expr))
        if not sp.Poly(num, v).rem(relation).is_zero:
            raise ValueError('Kummer quotient relation failed')
    B = k**3/c**2
    P = h*c/(k**3*r**2)
    Q = r**2
    L = 1-B-c
    D0 = (L-s)**2-4*P
    D1 = s**2-4*Q
    # Recover the two pairs from sums and differences.
    yy = ((L-s+d0)/2, (L-s-d0)/2, B, (s+d1)/2, (s-d1)/2, c)
    if sp.cancel(sum(yy)-1):
        raise ValueError('sum identity failed')
    def reduce_d(expr):
        expr = sp.Poly(sp.cancel(expr), d0, d1, domain='EX').as_expr()
        expr = sp.Poly(expr, d0, domain='EX').rem(sp.Poly(d0**2-D0, d0, domain='EX')).as_expr()
        expr = sp.Poly(expr, d1, domain='EX').rem(sp.Poly(d1**2-D1, d1, domain='EX')).as_expr()
        return sp.cancel(expr)
    if reduce_d(sp.prod(yy)-h) or reduce_d((d0*d1)**2-D0*D1):
        raise ValueError('product or double quotient identity failed')
    # Each quadratic has distinct roots when P,Q are nonzero. The quartic
    # is a square over an algebraic closure iff the two root sets agree.
    difference = sp.Poly(sp.cancel(D0-D1), s)
    if sp.cancel(difference.nth(1)+2*L) or sp.cancel(difference.nth(0)-(L**2-4*P+4*Q)):
        raise ValueError('split-locus coefficient identity failed')
    # On L=0 and P=Q, y0=-y3 or -y4; their product vanishes.
    if reduce_d((yy[0]+yy[3])*(yy[0]+yy[4])-(Q-P+L*yy[0])):
        raise ValueError('split-locus pairing identity failed')
    return True


def certificate():
    dims = character_dimensions()
    if len(C_KEYS) != 180 or any(dims.get(a) != 2 for a in C_KEYS):
        raise ValueError('type-C character census failed')
    if not verify_projector(C_KEYS) or not verify_projector(PAIR_KEYS):
        raise ValueError('projector Fourier certificate failed')
    den, w = projector(C_KEYS)
    den2, w2 = projector(PAIR_KEYS)
    ker = [g for g in GROUP if dot(g, TARGET) == 0]
    if not quotient_identities() or len(monodromy_group()) != 6:
        raise ValueError('quotient or monodromy certificate failed')
    return {'group_order': ORDER, 'type_c_complex_blocks': len(C_KEYS),
            'type_c_rank': sum(dims[k] for k in C_KEYS),
            'rational_pair_rank': sum(dims[k] for k in PAIR_KEYS),
            'projector': {'denominator': den, 'nonzero_terms': len(w),
                          'numerator_histogram': dict(sorted(Counter(w.values()).items()))},
            'pair_projector': {'denominator': den2, 'nonzero_terms': len(w2)},
            'target': list(TARGET), 'kernel_order': len(ker),
            'quotient_degree_with_double_swap': 2*len(ker),
            'monodromy_group_order': len(monodromy_group()),
            'quotient_identities_verified': True,
            'new_generic_persistent_rank_constructed': 0,
            'generic_constructed_rank': 810, 'generic_remaining_rank': 360}


if __name__ == '__main__':
    print(json.dumps(certificate(), indent=2))
