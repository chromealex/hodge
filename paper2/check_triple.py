"""Checks for the triple family on the weighted Dwork pencils (d; k-1,k-1,k-1,1,1,1), d = 3k.

1. Flatness (Singular, over F_p): for many t and every lambda-branch in F_p, (A1,A2,A3) is a regular
   sequence (Krull dim 3), of degree 27 k^... = k*k*3*... and saturated.
2. Villaflor's formula at d = 9: S.S' = degS degS'/9 + K c(S,S') with one constant K, fixed by the
   plane self-intersection d^2-3d+3 = 57, tested against Singular intersection lengths.
Run: python3 paper2/check_triple.py   (needs SymPy and Singular)
"""
import random, subprocess, itertools, sys
from sympy import symbols, expand, Poly, rem, Rational, Matrix
X = symbols('x0:6'); z = symbols('z')

def Qf(a, b, c): return a**2 + b**2 + c**2 - a*b - b*c - c*a

def run_singular(script):
    return subprocess.run(['Singular', '-q', '--no-rc'], input=script + 'quit;\n',
                          capture_output=True, text=True).stdout.strip().split('\n')

def flatness(d, p, nt=25):
    k = d // 3; w = k - 1
    random.seed(d)
    ts = [0] + random.sample(range(1, p), nt)
    jobs = []
    for t in ts:
        # 3(lam^k + 1) - d t lam^w = 0  (U = lam V divides 3(U^k+V^k) - d t U^w V^(k-w))
        for lam in [l for l in range(p) if (3*(pow(l, k, p) + 1) - d*t*pow(l, w, p)) % p == 0]:
            jobs.append((t, [f'x0^{k}+x1^{k}+x2^{k}', f'x3^{k}+x4^{k}+x5^{k}', f'x0*x1*x2-({lam})*x3*x4*x5']))
    s = 'LIB "elim.lib";\n' + f'ring R={p},(x0,x1,x2,x3,x4,x5),dp;\n'
    for n, (t, eqs) in enumerate(jobs):
        s += (f'ideal I{n}={",".join(eqs)}; ideal G{n}=std(I{n}); print(string(dim(G{n}))+" "+string(mult(G{n}))'
              f'+" "+string(size(reduce(sat(I{n},maxideal(1)),G{n}))));\n')
    res = [l.split() for l in run_singular(s) if l.strip()]
    assert len(res) == len(jobs), res[:3]
    for (t, _), r in zip(jobs, res):
        assert r == ['3', str(k*k*3), '0'], (d, t, r)
    print(f'd={d}, p={p}: {len(ts)} values of t (incl. 0), {len(jobs)} branches: regular sequence, degree {k*k*3}, saturated')

# ---------- Villaflor test at d = 9 (k = 3) over Q(zeta_18) ----------
D = 9; PHI = z**6 - z**3 + 1          # zeta_18
def red(e): return expand(rem(Poly(expand(e), z), Poly(PHI, z)).as_expr())

def surfaces():
    out = {}
    for m in (1, 3):                  # eta^9 = -1: eta = zeta_18^odd
        eta = z**m; G = []
        for j in range(3):
            u, v = X[2*j], X[2*j+1]
            G += [u - eta*v, sum(u**(D-1-i)*(eta*v)**i for i in range(D))]
        out[f'plane{m}'] = (1, G)
    a, b, c, e, f, g = [x**3 for x in X]
    U, V = X[0]*X[1]*X[2], X[3]*X[4]*X[5]
    out['triple'] = (27, [a+b+c, Qf(a, b, c), e+f+g, Qf(e, f, g), U+V, 3*(U**2-U*V+V**2)])
    return out

def reduced_det(G):
    F = sum(v**D for v in X)
    assert red(F - sum(G[2*i]*G[2*i+1] for i in range(3))) == 0
    Dm = Poly(expand(Matrix([[g.diff(v) for v in X] for g in G]).det(method='berkowitz')), *X)
    return {e: red(c) for e, c in Dm.terms() if max(e) <= D-2}

def transform(dets, G, h):
    perm, ks = h
    sub = {X[j]: z**(2*ks[j]) * X[perm[j]] for j in range(6)}
    G2 = [g.xreplace(sub) for g in G]
    sign = Matrix(6, 6, lambda i, j: 1 if perm[i] == j else 0).det()
    D2 = {}
    for e, c in dets.items():
        e2 = [0]*6
        for j in range(6): e2[perm[j]] = e[j]
        D2[tuple(e2)] = red(c * sign * z**(2*sum(ks)) * z**(2*sum(ks[j]*e[j] for j in range(6))))
    return G2, D2

def socle(D1, D2):
    return red(sum(c * D2[tuple(D-2-k for k in e)] for e, c in D1.items() if tuple(D-2-k for k in e) in D2))

def lengths(pairs, p):
    zp = next(a for a in range(2, p) if pow(a, 18, p) == 1 and pow(a, 9, p) != 1 and pow(a, 6, p) != 1)
    def to_p(e):
        P_ = Poly(expand(e), *X, z); terms = []
        for mon, c in P_.terms():
            val = int(c.p) * pow(int(c.q), -1, p) * pow(zp, mon[6], p) % p
            if val: terms.append(str(val) + ''.join(f'*x{j}^{mon[j]}' for j in range(6) if mon[j]))
        return '+'.join(terms) or '0'
    s = f'ring R={p},(x0,x1,x2,x3,x4,x5),dp;\n'
    for n, (G1, G2) in enumerate(pairs):
        eqs = [to_p(G1[i]) for i in (0, 2, 4)] + [to_p(G2[i]) for i in (0, 2, 4)]
        s += f'ideal J{n}={",".join(eqs)}; ideal S{n}=std(J{n}); print(string(dim(S{n}))+" "+string(mult(S{n})));\n'
    return [tuple(map(int, l.split())) for l in run_singular(s) if l.strip()]

def villaflor_test():
    random.seed(9)
    base = surfaces(); dets = {k: reduced_det(G) for k, (_, G) in base.items()}
    cLL = socle(dets['plane1'], dets['plane1'])
    K = (Rational(D*D - 3*D + 3) - Rational(1, D)) / cLL
    print('d=9: c(L,L) =', cLL, ' K =', K)
    cases = []
    for a, b in itertools.combinations_with_replacement(list(base), 2):
        nz = zero = 0
        for _ in range(300):
            h = (random.sample(range(6), 6), [random.randrange(9) for _ in range(6)])
            G2, D2 = transform(dets[b], base[b][1], h)
            c = socle(dets[a], D2)
            if (c == 0 and zero >= 1) or (c != 0 and nz >= 3): continue
            nz += c != 0; zero += c == 0
            cases.append((a, b, base[a][1], G2, Rational(base[a][0]*base[b][0], D) + K*c, c != 0))
            if nz >= 3 and zero >= 1: break
    for p in (73, 109):
        res = lengths([(c[2], c[3]) for c in cases], p); seen = set()
        for (a, b, _, _, pred, nt), (dim, mult) in zip(cases, res):
            if dim != 1: continue
            assert pred == mult, (p, a, b, pred, mult)
            seen.add((a, b, mult, 'c!=0' if nt else 'c=0'))
        print(f'd=9, p={p}: {len(seen)} distinct proper cases agree: {sorted(seen)}')

if __name__ == '__main__':
    flatness(9, 109); flatness(15, 181)
    villaflor_test()
