"""Exact type-C projector and complete-intersection obstruction at the Fermat fiber."""
from itertools import product, permutations
import json
import sympy as sp

X = sp.symbols('x0:6')
RHO = sp.root(2, 3)
Z = sp.Symbol('z')
PHI = sp.Poly(Z**2 - Z + 1, Z, domain=sp.QQ)
WEIGHTS = (1, 1, 0, -1, -1, 0)
TYPE_C = {(1, 1, 3, 4, 4, 5), (1, 2, 2, 3, 5, 5)}


def aoki_forms():
    """Known (2,3,1) complete intersection on the Fermat sextic."""
    a, b, c, d, e, f = X
    return (a*a-RHO*b*c, a**4+RHO*a*a*b*c+RHO**2*b*b*c*c,
            b**3+c**3+sp.I*d**3, b**3+c**3-sp.I*d**3,
            e-sp.I*f, sum(e**(5-j)*(sp.I*f)**j for j in range(6)))


def verify_fermat_identity():
    forms = aoki_forms()
    delta = sum(forms[j]*forms[j+1] for j in (0, 2, 4))-sum(x**6 for x in X)
    return sp.Poly(delta, *X, extension=[RHO, sp.I]).is_zero


def aoki_support():
    """Coefficients in Q(cuberoot(2),i), indexed by exponent plus one."""
    jac = sp.Matrix([[sp.diff(f, x) for x in X] for f in aoki_forms()])
    # Block diagonal by variables; Berkowitz avoids symbolic pivot divisions.
    det = jac[:4, :4].det(method='berkowitz')*jac[4:, 4:].det()
    p = sp.Poly(det, *X, extension=[RHO, sp.I])
    return {tuple(e+1 for e in m): c for m, c in p.terms()
            if max(m) < 5 and c != 0}


def shift(a, n):
    return tuple((v+n) % 6 for v in a)


def pure(a):
    return all(sum(b) == 18 for n in range(6)
               if 0 not in (b := shift(a, n)))


def filtration(support):
    """Support counts, not dimensions of a new space of geometric cycles."""
    upper = [a for a in product(range(1, 6), repeat=6) if sum(a) in (6, 12)]
    remaining = set(support)
    counts = [len(remaining)]
    for n in range(1, 7):
        targets = {shift(a, n) for a in upper}
        targets |= {tuple(-v % 6 for v in a) for a in targets}
        remaining -= targets
        counts.append(len(remaining))
    return counts


def fourier(weights, character):
    """Exact Fourier multiplier in Q[z]/(z^2-z+1), z a primitive sixth root."""
    if len(weights) != 6:
        raise ValueError('six weights required')
    return sp.Poly(sum(w*Z**((k*character) % 6) for k, w in enumerate(weights)),
                   Z, domain=sp.QQ).rem(PHI)


def projected_support(support, weights=WEIGHTS):
    """Nonzero terms of the weighted sum of diagonal pullbacks of the class."""
    return {a for a in support if not fourier(weights, a[4]).is_zero}


def binary_subsets(support):
    """All subsets of the six translates whose support lies in pure blocks."""
    return [w for w in product((0, 1), repeat=6)
            if all(pure(a) for a in projected_support(support, w))]


def binary_factor(support):
    """Check that selected terms factor as P_left*(c*u^4+d*v^4).

    Return the four nonzero left monomial coefficients. The original coefficients at
    characters (1,5) and (5,1) agree; each receives a distinct nonzero
    Fourier scalar, so both binary coefficients are nonzero.
    """
    left = {a[:4]: c for a, c in support.items() if a[4:] == (1, 5)}
    right = {a[:4]: c for a, c in support.items() if a[4:] == (5, 1)}
    selected = projected_support(support)
    if not left or left != right or selected != {
        a+b for a in left for b in ((1, 5), (5, 1))
    }:
        raise ValueError('binary factorization not certified')
    return left


def binary_annihilator(degree):
    """Kernel of multiplication by u^4*c+v^4*d in C[u,v]/(u^5,v^5).

    Coefficients c,d are independent indeterminates. For degrees 0..3 the
    kernel is exactly the mixed monomials, for every nonzero c,d, since the
    pure monomials have distinct nonzero images (degree zero has one image).
    """
    if not 0 <= degree <= 3:
        raise ValueError('certificate only concerns degrees 0..3')
    c, d = sp.symbols('c d', nonzero=True)
    columns = [(j, degree-j) for j in range(degree+1)]
    rows = [(j, degree+4-j) for j in range(5) if 0 <= degree+4-j <= 4]
    matrix = sp.zeros(len(rows), len(columns))
    for j, a in enumerate(columns):
        for b, k in (((4, 0), c), ((0, 4), d)):
            target = tuple(x+y for x, y in zip(a, b))
            if target in rows:
                matrix[rows.index(target), j] += k
    return columns, matrix


def certificate():
    if not verify_fermat_identity():
        raise ValueError('Fermat identity failed')
    support = aoki_support()
    projected = projected_support(support)
    left = binary_factor(support)
    orbit = {b for a in projected for b in permutations(a)}
    target = {a for m in TYPE_C for a in permutations(m)}
    if orbit != target or not all(pure(a) for a in orbit):
        raise ValueError('type-C coverage failed')
    for degree in range(4):
        cols, mat = binary_annihilator(degree)
        pure_cols = [j for j, a in enumerate(cols) if 0 in a]
        if mat[:, pure_cols].rank() != len(pure_cols):
            raise ValueError('axis obstruction failed')
        if any(mat[:, j] != sp.zeros(mat.rows, 1) for j, a in enumerate(cols) if 0 not in a):
            raise ValueError('mixed monomial certificate failed')
    return {
        'original_terms': len(support),
        'derivative_survivors': filtration(support),
        'weights': list(WEIGHTS),
        'projected_terms': len(projected),
        'projected_multisets': [list(a) for a in sorted({tuple(sorted(a)) for a in projected})],
        'left_factor_terms': len(left),
        'type_c_fermat_orbit_rank': len(orbit),
        'pure_binary_subsets': [list(w) for w in binary_subsets(support)],
        'single_ci_obstruction_at_fermat': True,
        'generic_fiber_type_c_algebraicity_proved': False,
    }


if __name__ == '__main__':
    print(json.dumps(certificate(), indent=2))
