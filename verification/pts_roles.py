"""Roles of the Fermat-limit surface of I-split: pair quadric + square triple + single cube.

At the Fermat point the I-split surface is A1 = x_i^2 + x_j^2 (pair), A2 = sum of the squares
of a triple T, A3 = x_k^3 + d prod(T), d^2 = -3 (single k). Over the 60 roles (pair, triple,
single) of Fermat + s0 x4^3x5^3 + s1 x0...x5, 24 roles have a class whose Fermat characters are
all persistent. `roles()` lists them; together with II2, II2b, C2, I2s they reach 648/672.

The main block continues each of the 24 surfaces with newton_ci.run (all six polynomials fully
general, Gauss-Newton) along a path through generic (s0, s1). All stay at residual 4e-16, while
the obstructed C role (newton_ci.py) shows residual 1e-4 on the same kind of path.
Explicit formulas for all 24 roles: isplit_family.py (12 roles) and explicit_roles.py (roles b, c);
the continuation here is an independent numerical cross-check.
"""
import os, sys, io, contextlib
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from itertools import combinations, permutations
from sympy import sqrt, I
import cycle_engine as ce, cycle_span as cs, multi_families as mf, isplit_family as isf
from persistence import persistent_characters
from multi_engine import X

P = set(persistent_characters(6, 6, mf.MONOS_2))
BASE, _ = ce.fermat_characters(6, isf.fermat_limit)   # base role: pair (0,1), triple (2,3,5), single 4


def permuted(chars, sig):
    out = set()
    for a in chars:
        b = [0]*6
        for i in range(6):
            b[sig[i]] = a[i]
        out.add(tuple(b))
    return out


def roles():
    """sig maps base coordinates (0,1 | 2,3,5 | 4) to (pair | triple | single)."""
    good = []
    for pr in combinations(range(6), 2):
        rest = [i for i in range(6) if i not in pr]
        for k in rest:
            T = [i for i in rest if i != k]
            sig = [pr[0], pr[1], T[0], T[1], k, T[2]]
            if permuted(BASE, sig) <= P:
                good.append(sig)
    return good


def old_coverage():
    perms2 = [p for p in permutations(range(6))
              if {tuple(m[p[i]] for i in range(6)) for m in mf.MONOS_2} == set(mf.MONOS_2)]
    s = __import__('sympy').symbols('s0:2'); cov = set()
    from sympy import Integer, expand
    for fam in mf.FAMILIES_2.values():
        G, rels = fam(s); z = {x: Integer(0) for x in s}
        ch, _ = ce.fermat_characters(6, lambda tt: ([g.subs(z) for g in G], {v: expand(r.subs(z)) for v, r in rels.items()}))
        cov |= {tuple(a[q[i]] for i in range(6)) for a in ch for q in perms2}
    baseI, _ = ce.fermat_characters(6, lambda tt: cs.families(tt)['I'])
    for q in permutations(range(6)):
        if {4, 5} <= {q[i] for i in (3, 4, 5)} or {4, 5} <= {q[i] for i in (0, 1, 2)}:
            cov |= permuted(baseI, q)
    return cov & P


def coverage():
    new = set()
    for sig in roles():
        new |= permuted(BASE, sig)
    old = old_coverage()
    return len(roles()), len(new), len(old | new), sorted(P - old - new)


def continuation(path=((0.03, 0), (0.06, 0), (0.06, 0.03), (0.06, 0.06), (0.03, 0.06), (0, 0.06))):
    import newton_ci as nc
    G, _ = isf.fermat_limit()
    out = []
    for sig in roles():
        sub = {X[i]: X[sig[i]] for i in range(6)}
        Gs = [g.xreplace(sub).subs(isf.d, sqrt(3)*I) for g in G]
        buf = io.StringIO()
        with contextlib.redirect_stdout(buf):
            nc.run(Gs, [2, 4, 2, 4, 3, 3], path, label='')
        out.append((sig, max(float(l.split('resid')[1]) for l in buf.getvalue().splitlines() if 'resid' in l)))
    return out


if __name__ == '__main__':
    n, nnew, tot, rest = coverage()
    print('roles', n, 'characters', nnew, 'union', tot, 'of', len(P), 'left', len(rest))
    for sig, r in continuation():
        print(sig, 'max residual %.1e' % r)
