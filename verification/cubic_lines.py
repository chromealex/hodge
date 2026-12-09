"""Cycles from lines on a cubic surface: the last 24 classes of Fermat + s0 x4^3x5^3 + s1 x0...x5.

With p = x0^3 + x2^3, q = x1^3 + x3^3, w = x0x2, v = x1x3, P = x4^2 + x5^2, m = x4x5:

    x0^6 + x2^6 = p^2 - 2w^3,   x1^6 + x3^6 = q^2 - 2v^3,   x4^6 + s0 x4^3x5^3 + x5^6 = P^3 - 3Pm^2 + s0 m^3,

so F_s = alpha*beta - R_s(w, v, P, m) with alpha, beta = p +- i q and

    R_s = 2w^3 + 2v^3 - (P^3 - 3Pm^2 + s0 m^3) - s1 w v m,

a cubic form in the four quadrics w, v, P, m. (F_s is the pullback of the hypersurface
alpha*beta = R_s from the quotient by x0 <-> x2, x1 <-> x3 and (x0, x2) -> (om x0, om^-1 x2), etc.)
For every line {L1 = L2 = 0} on the cubic surface {R_s = 0} in P^3(w, v, P, m), R_s = L1 M1 + L2 M2, and

    {L1(w, v, P, m) = L2(w, v, P, m) = alpha = 0}

is a complete-intersection surface of degrees (2, 2, 3) on X_s. At s = 0 the surface
2w^3 + 2v^3 = ((P + im)^3 + (P - im)^3)/2 is a smooth (Fermat-type) cubic surface, so its 27 lines
deform with s. Here this is certified for the lines used, by the implicit function theorem: a line
w = a1 P + b1 m, v = a2 P + b2 m is 4 unknowns, R_s restricted to it is a binary cubic (4 equations),
and the 4x4 Jacobian at the Fermat line is invertible.
"""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from itertools import permutations
from sympy import symbols, expand, div, Poly, rem, Matrix, root, I as sI, exp, pi, nsimplify, N
import cycle_engine as ce
import multi_families as mf
from multi_engine import X
from persistence import persistent_characters

x0, x1, x2, x3, x4, x5 = X
w, v, Pp, m, c, om, j = symbols('w v P m c om j')
a1, b1, a2, b2, s0, s1 = symbols('a1 b1 a2 b2 s0 s1')
SUB = {w: x0*x2, v: x1*x3, Pp: x4**2 + x5**2, m: x4*x5}
RELS = {c: c**3 - 4, om: om**2 + om + 1, j: j**2 + 1}
ALPHA = x0**3 + x2**3 + j*(x1**3 + x3**3)
BETA = x0**3 + x2**3 - j*(x1**3 + x3**3)
A, B = Pp + j*m, Pp - j*m
# lines on 4w^3 + 4v^3 = A^3 + B^3 (c^3 = 4, so c^2/4 = 1/c)
LINES = {'WC': (w - om*A*c**2/4, v - B*c**2/4), 'WD': (w - om*B*c**2/4, v - A*c**2/4)}


def R(s0v=0, s1v=0):
    return 2*w**3 + 2*v**3 - (Pp**3 - 3*Pp*m**2 + s0v*m**3) - s1v*w*v*m


def _red(e):
    e = expand(e)
    for s_, r_ in RELS.items():
        e = rem(Poly(e, s_), Poly(r_, s_)).as_expr()
    return expand(e)


def fermat_family(name):
    L1, L2 = LINES[name]
    M1, r1 = div(expand(R()), L1, w)
    M2, r2 = div(expand(r1), L2, v)
    assert _red(r2) == 0
    G = [e.subs(SUB) for e in (L1, -M1, L2, -M2)] + [ALPHA, BETA]
    return G


def fermat_identity(name):
    G = fermat_family(name)
    return _red(sum(t**6 for t in X) - sum(G[2*k]*G[2*k+1] for k in range(3))) == 0


def ift_det(name):
    """Jacobian of the line condition at the Fermat line, as a complex number."""
    L1, L2 = LINES[name]
    eqs = Poly(expand(R(s0, s1).subs({w: a1*Pp + b1*m, v: a2*Pp + b2*m})), Pp, m).coeffs()
    Jm = Matrix([[e.diff(z) for z in (a1, b1, a2, b2)] for e in eqs])
    lw, lv = expand(-L1.subs(w, 0)), expand(-L2.subs(v, 0))      # w = lw, v = lv on the line
    num = {c: root(4, 3), om: exp(2*pi*sI/3), j: sI}
    pt = {a1: lw.coeff(Pp), b1: lw.coeff(m), a2: lv.coeff(Pp), b2: lv.coeff(m), s0: 0, s1: 0}
    pt = {k: N(expand(val).subs(num), 30) if hasattr(val, 'subs') else val for k, val in pt.items()}
    vals = [abs(N(e.subs(pt), 30)) for e in eqs]
    return max(vals), complex(N(Jm.subs(pt).det(), 30))


def coverage():
    P = set(persistent_characters(6, 6, mf.MONOS_2))
    perms2 = [p for p in permutations(range(6))
              if {tuple(mm[p[i]] for i in range(6)) for mm in mf.MONOS_2} == set(mf.MONOS_2)]
    S = set()
    for name in LINES:
        ch, _ = ce.fermat_characters(6, lambda tt: (fermat_family(name), RELS))
        S |= {tuple(a[q[i]] for i in range(6)) for a in ch for q in perms2}
    return S, P


def ift_det_exact(name):
    """Exact Jacobian determinant at the Fermat line, reduced modulo c^3=4, om^2+om+1, j^2+1."""
    L1, L2 = LINES[name]
    eqs = Poly(expand(R(s0, s1).subs({w: a1*Pp + b1*m, v: a2*Pp + b2*m})), Pp, m).coeffs()
    Jm = Matrix([[e.diff(z) for z in (a1, b1, a2, b2)] for e in eqs])
    lw, lv = expand(-L1.subs(w, 0)), expand(-L2.subs(v, 0))
    pt = {a1: lw.coeff(Pp), b1: lw.coeff(m), a2: lv.coeff(Pp), b2: lv.coeff(m), s0: 0, s1: 0}
    return _red(Jm.subs(pt).det(method='berkowitz')), [_red(e.subs(pt)) for e in eqs]


def generic_residual(S0=0.05, S1=0.07, name='WC'):
    """Continue the line to (s0, s1) by Newton and check F_s - sum A_i B_i numerically."""
    from sympy import nsolve
    L1, L2 = LINES[name]
    num = {c: root(4, 3), om: exp(2*pi*sI/3), j: sI}
    lw, lv = expand(-L1.subs(w, 0)), expand(-L2.subs(v, 0))
    start = [complex(N(lw.coeff(Pp).subs(num))), complex(N(lw.coeff(m).subs(num))),
             complex(N(lv.coeff(Pp).subs(num))), complex(N(lv.coeff(m).subs(num)))]
    eqs = Poly(expand(R(S0, S1).subs({w: a1*Pp + b1*m, v: a2*Pp + b2*m})), Pp, m).coeffs()
    sol = nsolve(eqs, [a1, b1, a2, b2], start, prec=40)
    l1 = w - sol[0]*Pp - sol[1]*m
    l2 = v - sol[2]*Pp - sol[3]*m
    M1, r1 = div(expand(R(S0, S1)), l1, w)
    M2, r2 = div(expand(r1), l2, v)
    G = [e.subs(SUB) for e in (l1, -M1, l2, -M2)] + [ALPHA.subs(j, sI), BETA.subs(j, sI)]
    F = sum(t**6 for t in X) + S0*x4**3*x5**3 + S1*x0*x1*x2*x3*x4*x5
    res = Poly(expand(F - sum(G[2*k]*G[2*k+1] for k in range(3))), *X)
    line_res = max([abs(complex(t)) for t in Poly(expand(r2), Pp, m).coeffs()] + [0.0]) if expand(r2) != 0 else 0.0
    return max([abs(complex(t)) for t in res.coeffs()] + [0.0]), line_res


def total_coverage():
    """Union with the earlier families: (number covered, number of persistent classes)."""
    import pts_roles as pr
    n, nnew, tot, rest = pr.coverage()
    S, P = coverage()
    return tot + len(set(rest) & S), len(P)


if __name__ == '__main__':
    for nm in LINES:
        print(nm, 'identity', fermat_identity(nm), 'line residual, IFT det', ift_det(nm))
    S, P = coverage()
    print('characters', len(S), 'persistent', len(S & P), 'outside', len(S - P))
    for nm in LINES:
        print(nm, 'exact IFT det', ift_det_exact(nm)[0], 'generic residuals', generic_residual(name=nm))
    print('total', total_coverage())

