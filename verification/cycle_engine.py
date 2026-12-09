"""Generic cycle engine for Dwork pencils X_t: sum x_i^d - d t x^W = 0 in P^5.

A family is a function tt -> (G, rels): G = [A1, B1, A2, B2, A3, B3] in the
variables X = x0..x5 (and parameters), rels = {param: monic relation in param, tt}.
The engine
  1. checks F_t = A1 B1 + A2 B2 + A3 B3 modulo rels with t symbolic
     (so the surfaces {A1=A2=A3=0} lie on every fiber, over the parameter cover);
  2. computes Villaflor Loyola's class det Jac(A1,B1,A2,B2,A3,B3) at t = 0 in the
     Fermat Jacobian ring C[x]/(x_i^(d-1)), over every branch of the parameters,
     modulo a prime ideal over a prime p in which all relations split;
  3. closes the resulting Fermat characters under the full torus mu_d^6 (each
     g maps the member over delta t into X_t) and under the permutations fixing W;
  4. compares with the persistent characters from dwork_census.census.
A coefficient nonzero mod p is nonzero in characteristic 0, so 'covered' is a
rigorous lower bound, assuming the families are flat (regular sequences on every
smooth fiber), which this engine does NOT check.
"""
from collections import Counter
from itertools import permutations, product
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from dwork_census import census
from sympy import symbols, Matrix, Poly, expand, rem, isprime, Integer

X = symbols('x0:6')
t = symbols('t')


def fermat_F(d, W, tt):
    mono = 1
    for v, w in zip(X, W):
        mono *= v**w
    return sum(v**d for v in X) - d*tt*mono


def reduce_rel(ex, rels):
    ex = expand(ex)
    for v, rel in rels.items():
        ex = rem(Poly(ex, v), Poly(rel, v)).as_expr()
    return expand(ex)


def check_identity(d, W, family):
    G, rels = family(t)
    return reduce_rel(fermat_F(d, W, t) - sum(G[2*i]*G[2*i+1] for i in range(3)), rels) == 0


def _modp(q, p):
    """Rational number modulo p (the denominator must be prime to p)."""
    from sympy import Rational
    q = Rational(q)
    assert q.q % p
    return q.p * pow(q.q, p - 2, p) % p


def _roots(poly, v, p):
    return [z for z in range(p) if Poly(poly, v).eval(z) % p == 0]


def _split_prime(rels, d, start=11):
    p = start
    while True:
        p += 1
        if not isprime(p) or (p - 1) % d:
            continue
        if all(len(_roots(rel, v, p)) == Poly(rel, v).degree() for v, rel in rels.items()):
            return p


def fermat_characters(d, family):
    """Characters a = e + 1 in the support of the class at t = 0, over all branches."""
    G, rels = family(Integer(0))
    J = Poly(expand(Matrix([[g.diff(v) for v in X] for g in G]).det(method='berkowitz')), *X)
    terms = [(e, c) for e, c in J.terms() if max(e) <= d - 2]
    params = list(rels)
    p = _split_prime(rels, d)
    out = set()
    for br in product(*[_roots(rels[v], v, p) for v in params]):
        sub = dict(zip(params, br))
        for e, c in terms:
            val = _modp(Poly(c, *params).eval(sub) if params else c, p)
            if val:
                out.add(tuple(x + 1 for x in e))
    return out, p


def symmetry_closure(chars, W):
    perms = [s for s in permutations(range(6)) if all(W[s[i]] == W[i] for i in range(6))]
    return {tuple(a[s[i]] for i in range(6)) for a in chars for s in perms}


def run(d, W, families):
    """families: dict name -> family. Returns a report dict."""
    _, persistent = census(d, W)
    persistent = set(persistent)
    report, union = {}, set()
    for name, fam in families.items():
        assert check_identity(d, W, fam), f'{name}: F_t != sum A_i B_i'
        chars, p = fermat_characters(d, fam)
        S = symmetry_closure(chars, W)
        assert all(sum(a) == 3*d for a in S)
        report[name] = {'prime': p, 'characters': len(S), 'outside_persistent': len(S - persistent)}
        union |= S
    missing = persistent - union
    report['total'] = {'persistent': len(persistent), 'covered': len(union & persistent),
                       'outside_persistent': len(union - persistent),
                       'missing_by_multiset': dict(Counter(tuple(sorted(a)) for a in missing))}
    return report


def triple_family(d, w):
    """d = 3k, W = (w,w,w,k-w,k-w,k-w). With a,b,c = x0^k,x1^k,x2^k (resp. x3..x5),
    a^3+b^3+c^3 = (a+b+c) Q(a,b,c) + 3abc, so
    F_t = A1 B1 + A2 B2 + 3(U^k + V^k) - d t U^w V^(k-w),  U = x0x1x2, V = x3x4x5,
    and the binary form splits: A3 = U - lam V, lam a root of 3(lam^k+1) - d t lam^w."""
    from sympy import symbols, div, Poly
    k = d // 3
    lam, u = symbols('lam u')

    def Qf(a, b, c):
        return a**2 + b**2 + c**2 - a*b - b*c - c*a

    def fam(tt):
        a, b, c, e, f, g = [x**k for x in X]
        U, V = X[0]*X[1]*X[2], X[3]*X[4]*X[5]
        q, _ = div(Poly(3*(u**k + 1) - d*tt*u**w, u), Poly(u - lam, u))
        B3 = expand(q.as_expr().subs(u, U/V) * V**(k-1))
        return [a+b+c, Qf(a, b, c), e+f+g, Qf(e, f, g), U - lam*V, B3], \
            {lam: expand(3*(lam**k + 1) - d*tt*lam**w)}
    return fam
