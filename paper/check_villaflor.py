"""Independent test of Villaflor Loyola's cycle-class formula on the surfaces of the paper.

Theorem 1 of arXiv:1812.03964 says [S] = (deg S/6) h^2 + kappa * res(det_S Omega/F^3) with a universal
kappa, and the cup product of two residues is a universal multiple of the coefficient of the socle
monomial (x0...x5)^4 in P*Q modulo the Jacobian ideal (x_i^5) (Carlson-Griffiths). Hence, on the
Fermat sextic X_0, for any two complete-intersection surfaces S, S' of the paper's type,

    S.S' = deg S * deg S' / 6 + K * c(S, S'),   c = socle coefficient of det_S * det_S',

with ONE constant K. We fix K by the known self-intersection 21 of a plane in a sextic fourfold
(c_2 of the normal bundle: d^2 - 3d + 3) and then compare with geometric intersection numbers
S.S' = length(S cap S') computed by Singular for pairs meeting in finitely many points (Serre:
both are Cohen-Macaulay, so length = intersection multiplicity), over F_p for two primes.

The algebraic side is exact over Q(zeta_12, 2^(1/3)).
Run: python3 paper/check_villaflor.py  (needs SymPy and Singular)
"""
import random, subprocess, itertools
from sympy import symbols, expand, Poly, rem, Rational, Matrix, cancel, nsimplify
X = symbols('x0:6'); z, r = symbols('z r')
RELS = [(z, z**4 - z**2 + 1), (r, r**3 - 2)]          # zeta_12 and 2^(1/3)

def red(e):
    e = expand(e)
    for v, m in RELS:
        e = rem(Poly(e, v), Poly(m, v)).as_expr()
    return expand(e)

def Qf(a, b, c): return a**2 + b**2 + c**2 - a*b - b*c - c*a
I_, EPS = z**3, 2*z**2 - 1                              # i, sqrt(-3)

def base_surfaces():
    x0, x1, x2, x3, x4, x5 = X
    out = {}
    for k in (1, 3):                                    # planes x_{2j} = eta x_{2j+1}, eta^6 = -1
        eta = z**k
        G = []
        for j in range(3):
            u, v = X[2*j], X[2*j+1]
            G += [u - eta*v, sum(u**(5-m)*(eta*v)**m for m in range(6))]
        out[f'plane{k}'] = (1, G)
    lam = I_                                            # family I, lambda = i at t = 0
    a, b, c, d, e, f = [w**2 for w in X]
    U, V = x0*x1*x2, x3*x4*x5
    out['I'] = (12, [a+b+c, Qf(a, b, c), d+e+f, Qf(d, e, f), U-lam*V, 3*(U+lam*V)])
    al = z                                              # family II, alpha^6 = -1, kappa = 0
    p, q = x2**3+x3**3, x4**3+x5**3
    out['II'] = (6, [x0-al*x1, sum(x0**(5-j)*(al*x1)**j for j in range(6)),
                     p+I_*q, p-I_*q, x2*x3+x4*x5, -2*Qf(x2*x3, x4*x5, 0)])
    x, y, w, a, b, c = X                                # family C, r^3 = 2, t = 0
    P, Vc = y**3+w**3, a*b*c
    out['C'] = (12, [x**2-r*y*w, x**4+r*x**2*y*w+r**2*y**2*w**2, a**2+b**2+c**2,
                     a**4+b**4+c**4-a**2*b**2-a**2*c**2-b**2*c**2, P+EPS*Vc, P-EPS*Vc])
    return out

def check_decomp(G):
    F = sum(v**6 for v in X)
    assert red(F - sum(G[2*i]*G[2*i+1] for i in range(3))) == 0

def reduced_det(G):
    D = Poly(expand(Matrix([[g.diff(v) for v in X] for g in G]).det(method='berkowitz')), *X)
    return {e: red(c) for e, c in D.terms() if max(e) <= 4}

def transform(dets, G, h):
    """h = (perm, ks): x_j -> zeta_6^{k_j} x_{perm[j]}.  S' = {A(h(x)) = 0}; det' = det(h(x)) * det(Dh)."""
    perm, ks = h
    sub = {X[j]: z**(2*ks[j]) * X[perm[j]] for j in range(6)}
    G2 = [g.xreplace(sub) for g in G]
    sign = Matrix(6, 6, lambda i, j: 1 if perm[i] == j else 0).det()
    jac = sign * z**(2*sum(ks))
    D2 = {}
    for e, c in dets.items():
        coef = c * jac * z**(2*sum(ks[j]*e[j] for j in range(6)))
        e2 = [0]*6
        for j in range(6): e2[perm[j]] = e[j]
        D2[tuple(e2)] = red(coef)
    return G2, D2

def socle(D1, D2):
    s = 0
    for e, c in D1.items():
        f = tuple(4 - k for k in e)
        if f in D2: s += c * D2[f]
    return red(s)

def singular_lengths(pairs, p):
    zp = next(a for a in range(2, p) if pow(a, 12, p) == 1 and pow(a, 6, p) != 1 and pow(a, 4, p) != 1)
    rp = next(a for a in range(2, p) if (a**3 - 2) % p == 0)
    def to_p(e):
        P_ = Poly(expand(e), *X, z, r)
        terms = []
        for mon, c in P_.terms():
            val = (int(c.p) * pow(int(c.q), -1, p) * pow(zp, mon[6], p) * pow(rp, mon[7], p)) % p
            if val:
                terms.append(str(val) + ''.join(f'*x{j}^{mon[j]}' for j in range(6) if mon[j]))
        return '+'.join(terms) or '0'
    s = f'ring R={p},(x0,x1,x2,x3,x4,x5),dp;\n'
    for n, (G1, G2) in enumerate(pairs):
        eqs = [to_p(G1[0]), to_p(G1[2]), to_p(G1[4]), to_p(G2[0]), to_p(G2[2]), to_p(G2[4])]
        s += f'ideal J{n}={",".join(eqs)}; ideal S{n}=std(J{n}); print(string(dim(S{n}))+" "+string(mult(S{n})));\n'
    out = subprocess.run(['Singular', '-q', '--no-rc'], input=s + 'quit;\n', capture_output=True, text=True).stdout
    return [tuple(map(int, l.split())) for l in out.strip().split('\n')]

if __name__ == '__main__':
    random.seed(7)
    base = base_surfaces()
    dets = {}
    for name, (deg, G) in base.items():
        check_decomp(G); dets[name] = reduced_det(G)
    # K from the plane: L.L = 21
    cLL = socle(dets['plane1'], dets['plane1'])
    K = (Rational(21) - Rational(1, 6)) / cLL
    print('c(L,L) =', cLL, ' K =', K)
    names = list(base)
    cases = []
    for a, b in itertools.combinations_with_replacement(names, 2):
        nz = zero = 0
        for _ in range(400):                  # keep pairs with nonzero primitive pairing (the real test)
            h = (random.sample(range(6), 6), [random.randrange(6) for _ in range(6)])
            G2, D2 = transform(dets[b], base[b][1], h)
            c = socle(dets[a], D2)
            if (c == 0 and zero >= 1) or (c != 0 and nz >= 4):
                continue
            nz += c != 0; zero += c == 0
            pred = Rational(base[a][0]*base[b][0], 6) + K*c
            cases.append((a, b, base[a][1], G2, pred, c != 0))
            if nz >= 4 and zero >= 1:
                break
    for p in (109, 157):
        res = singular_lengths([(c[2], c[3]) for c in cases], p)
        ok = 0; seen = set()
        for (a, b, _, _, pred, nontriv), (dim, mult) in zip(cases, res):
            if dim != 1:
                continue                      # not a proper intersection; skip
            assert pred == mult, (p, a, b, pred, mult)
            ok += 1; seen.add((a, b, int(mult), 'c!=0' if nontriv else 'c=0'))
        print(f'p={p}: {ok} proper pairs, all geometric intersection numbers match the formula; (type, type, S.S): {sorted(seen)}')
    print('predicted values (proper and improper):', sorted({str(c[4]) for c in cases}))
