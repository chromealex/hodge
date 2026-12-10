"""Own check of the Fuchs-relation irreducibility argument for AESZ 258: own local exponents (indicial equations from
L = sum z^j P_j(theta)), then for k=1,2,3 the minimal possible Fuchs sum of a right factor vs the required -k(k-1)."""
import sympy as sp, itertools
from fractions import Fraction as Fr
z, th, r, t = sp.symbols('z theta rho t')
P = [th**4, -2**4*(16*th**4+224*th**3+156*th**2+44*th+5), -2**14*(48*th**4+48*th**3-120*th**2-66*th-11),
     -2**22*(16*th**4-192*th**3-156*th**2-48*th-5), 2**32*(2*th+1)**4]
def apply(f):   # L f as expression
    out = 0
    for j, p in enumerate(P):
        pp = sp.Poly(sp.expand(p), th); g = 0; cur = f
        coeffs = pp.all_coeffs()[::-1]; terms = []
        acc = 0; cur = f
        for k, c in enumerate(coeffs):
            acc += c*cur; cur = sp.expand(z*sp.diff(cur, z))
        out += z**j*acc
    return sp.expand(out)
def exps(s):
    # y = (z-s)^rho : leading coefficient in (z-s)
    f = (z - s)**r
    e = sp.simplify(apply(f)/(z-s)**r)
    e = sp.expand(e.subs(z, s + t)); e = sp.expand(sp.simplify(e))
    pl = sp.Poly(sp.expand(e*t**4), t)
    low = min(m[0] for m in pl.monoms()); ind = sp.factor(pl.coeff_monomial(t**low))
    return sorted(sp.roots(sp.Poly(ind, r), multiple=True))
E = {}
E['0'] = sorted(sp.roots(sp.Poly(P[0].subs(th, r), r), multiple=True))
for s in (sp.Rational(1, 1024), sp.Rational(1, 256), sp.Rational(-1, 512)): E[str(s)] = exps(s)
E['inf'] = sorted(sp.roots(sp.Poly(sp.expand(P[4].subs(th, -r)), r), multiple=True))
print('exponents:', E)
print('Fuchs for L:', sum(sum(v) - 6 for v in E.values()), '(must be -12)')
for k in (1, 2, 3):
    best = None
    for sel in itertools.product(*[[sum(c) for c in itertools.combinations(v, k)] for v in E.values()]):
        tot = sum(s - sp.Rational(k*(k-1), 2) for s in sel); need = -k*(k-1) - tot
        if need >= 0 and need.is_integer: best = sel; break
    print('k=%d right factor possible:' % k, best)
