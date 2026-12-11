"""AB6-016: O3 classes for quartic CM fields L = Q(zeta_n)^H, H ≅ (Z/2)^2 ⊂ (Z/n)^*, -1 ∉ H, phi(n) = 16.

The Klein group V4 acts on {0, 1, t, inf} for EVERY t:
  s1(x) = t/x            (0<->inf, 1<->t)
  s2(x) = (x-t)/(x-1)    (0<->t,  1<->inf)
  s3 = s1 s2             (0<->1,  t<->inf)
C_t: y^n = x^{a0} (x-1)^{a1} (x-t)^{at}, exponent ainf at infinity, with
  ainf = k1 a0, at = k2 a0, a1 = k3 a0   (H = {1,k1,k2,k3}, k1 k2 = k3).
Each s_i lifts to tau_i: (x,y) -> (s_i x, R_i(x) y^{k_i}).  If lifts can be chosen with tau_i^2 = 1 and commuting
(crossed product (Q(zeta_n)/L, V4, c) split by roots of unity), B4 := new part of J(C_t / <tau1', tau2'>),
End ⊇ L, dim 4.  Then everything as in AB6-015: M = wedge^2_L H^1(B4) is a direct summand of
M~ = sum_j wedge^2 H^1_j (same phi psi argument, averaging over V4), M~_t <-> M~_Q (Sym^2), Fermat check.
"""
import math, cmath, sys, functools
from itertools import product, combinations
import sympy as sp

def units(m): return [u for u in range(1, m) if math.gcd(u, m) == 1]

def klein_subgroups(n):
    U = units(n); out = []
    inv = [u for u in U if u != 1 and u * u % n == 1 and u != n - 1]
    for k1, k2 in combinations(inv, 2):
        k3 = k1 * k2 % n
        if k3 in (1, n - 1) or k3 * k3 % n != 1: continue
        H = tuple(sorted({1, k1, k2, k3}))
        if (H, ) not in [(h,) for h in out]: out.append(H)
    return sorted(set(out))

def families(n, H):
    _, k1, k2, k3 = H
    U = units(n)
    res = []
    for perm in [(k1, k2, k3), (k1, k3, k2), (k2, k1, k3), (k2, k3, k1), (k3, k1, k2), (k3, k2, k1)]:
        K1, K2, K3 = perm
        for a0 in range(1, n):
            a = (a0, K3 * a0 % n, K2 * a0 % n, K1 * a0 % n)   # (0, 1, t, inf)
            if 0 in a or sum(a) % n or math.gcd(math.gcd(*a), n) != 1: continue
            h = {j: -1 + sum((-j * x) % n for x in a) // n for j in U}
            cos = sorted({tuple(sorted({j * x % n for x in H})) for j in U})
            assert all(len({h[x] for x in c}) == 1 for c in cos), (a, h)
            seen, pairs = set(), []
            for c in cos:
                if c in seen: continue
                cc = tuple(sorted((-x) % n for x in c)); seen |= {c, cc}
                pairs.append(sorted((h[c[0]], h[cc[0]])))
            if sorted(pairs) == [[0, 2], [1, 1]]:
                res.append((a, (K1, K2, K3)))
    return res

X, T = sp.symbols('x t')
SIG = {1: T / X, 2: (X - T) / (X - 1), 3: None}
SIG[3] = sp.simplify(SIG[1].subs(X, SIG[2]))   # s1(s2(x))

def lift(n, a, i, k):
    """R_i with F(s_i x) = R_i(x)^n F(x)^k, R_i = lam * prod (x-p)^{e_p/n}, lam^n = c(t).  Returns (sympy R0, c)."""
    a0, a1, at, ainf = a
    F = X**a0 * (X - 1)**a1 * (X - T)**at
    ratio = sp.factor(sp.together(F.subs(X, SIG[i]) / F**k))
    num, den = sp.fraction(ratio)
    ex = {}
    rest = sp.Integer(1)
    for part, sgn in [(num, 1), (den, -1)]:
        coeff, facs = sp.factor_list(part, X)
        rest *= coeff**sgn
        for f, m in facs:
            pl = sp.Poly(f, X)
            if pl.degree() != 1: raise ValueError(f)
            lc = pl.LC(); root = sp.simplify(-pl.nth(0) / lc)
            rest *= lc**(sgn * m)
            ex[root] = ex.get(root, 0) + sgn * m
    assert all(e % n == 0 for e in ex.values()), (a, i, ex)
    R0 = sp.Integer(1)
    for r, e in ex.items(): R0 *= (X - r)**(e // n)
    return sp.lambdify((X, T), R0, 'mpmath'), complex(0) + 0, rest

def make_lifts(n, a, ks, t0):
    L = {}
    for i, k in zip((1, 2, 3), ks):
        R0, _, c = lift(n, a, i, k)
        cval = complex(sp.N(c.subs(T, t0)))
        lam = cmath.exp(cmath.log(cval) / n)
        s = sp.lambdify(X, SIG[i].subs(T, t0))
        L[i] = (s, lambda x, R0=R0, lam=lam: lam * complex(R0(x, t0)), k)
    return L

def act(tau, pt, r=0, n=1):
    s, R, k = tau
    x, y = pt
    return (complex(s(x)), cmath.exp(2j * math.pi * r / n) * R(x) * y**k)

def zeta_power(n, y1, y2):
    v = y1 / y2
    s = round(cmath.phase(v) / (2 * math.pi) * n) % n
    assert abs(v - cmath.exp(2j * math.pi * s / n)) < 1e-6, v
    return s

def split_check(n, a, ks, t0=2.37 + 0.61j):
    """find r1, r2 with (zeta^r1 tau1)^2 = 1, (zeta^r2 tau2)^2 = 1, commuting. Returns (r1, r2) or None."""
    Ls = make_lifts(n, a, ks, t0)
    a0, a1, at, ainf = a
    F = lambda x: x**a0 * (x - 1)**a1 * (x - t0)**at
    pts = []
    for x0 in [0.43 - 1.19j, 0.77 + 0.2j]:
        pts.append((x0, cmath.exp(cmath.log(F(x0)) / n)))
    # sanity: lifts map curve to curve
    for i in (1, 2, 3):
        for p in pts:
            q = act(Ls[i], p); assert abs(q[1]**n / F(q[0]) - 1) < 1e-8
    sols = []
    for r1, r2 in product(range(n), repeat=2):
        good = True
        for p in pts:
            q11 = act(Ls[1], act(Ls[1], p, r1, n), r1, n)
            q22 = act(Ls[2], act(Ls[2], p, r2, n), r2, n)
            q12 = act(Ls[1], act(Ls[2], p, r2, n), r1, n)
            q21 = act(Ls[2], act(Ls[1], p, r1, n), r2, n)
            if abs(q11[1] - p[1]) > 1e-7 * abs(p[1]) or abs(q22[1] - p[1]) > 1e-7 * abs(p[1]) or \
               abs(q12[1] - q21[1]) > 1e-7 * abs(p[1]) or abs(q12[0] - q21[0]) > 1e-9:
                good = False; break
        if good: return (r1, r2)
    return None

# --------- Fermat decomposability, vectorised by type vectors ---------
def fermat_check(n, a, partner_filter=None):
    U = units(n)
    mul = lambda u, c: tuple(u * x % n for x in c)
    q = lambda c: sum(x % n for x in c) // n - 1
    ok = lambda c: all(x % n for x in c)
    alphas = [mul(j, a) for j in U]
    curves = [(b0, b1, (-b0 - b1) % n) for b0, b1 in product(range(1, n), repeat=2) if (b0 + b1) % n]
    tv = {b: tuple(q(mul(u, b)) for u in U) for b in curves}
    by = {}
    for b, v in tv.items(): by.setdefault(v, []).append(b)
    ph = lambda c1, c2: all(q(mul(u, c1)) != q(mul(u, c2)) for u in U)
    def decomposable(al, b, g):
        for i, j, k, l in [(0, 1, 2, 3), (0, 2, 1, 3), (0, 3, 1, 2)]:
            s = (al[i] + al[j]) % n
            if not s: continue
            ch = [(al[i], al[j], -s % n), (al[k], al[l], s), b, g]
            if not all(ok(c) for c in ch): continue
            for p in [((0, 1), (2, 3)), ((0, 2), (1, 3)), ((0, 3), (1, 2))]:
                if all(ph(ch[x], ch[y]) for x, y in p): return True
        return False
    nh = nd = 0; bad = []
    for al in alphas:
        va = tuple(q(mul(u, al)) for u in U)
        for b in curves:
            need = tuple(2 - x - y for x, y in zip(va, tv[b]))
            for g in by.get(need, []):
                nh += 1
                if decomposable(al, b, g): nd += 1
                elif len(bad) < 3: bad.append((al, b, g))
    return nh, nd, bad

def piece_quadfield(n, b):
    U = units(n)
    q = lambda c: sum(x % n for x in c) // n - 1
    T_ = {u for u in U if q(tuple(u * x % n for x in b)) == 0}
    for Hs in combinations(U, len(U) // 2):
        Hs = set(Hs)
        if 1 not in Hs or not all(x * y % n in Hs for x in Hs for y in Hs): continue
        if all(t_ * h % n in T_ for t_ in T_ for h in Hs): return frozenset(Hs)
    return None

@functools.lru_cache(maxsize=None)
def name_quad(n, Hs):
    from sympy import isprime
    from sympy.functions.combinatorial.numbers import legendre_symbol
    def kron(d, u):
        p = u
        while not (isprime(p) and p > 2 and (4 * abs(d)) % p): p += n
        return legendre_symbol(d % p, p)
    for d in [-1, -2, -3, -5, -6, -7, -10, -11, -13, -14, -15, -17, -21, -30, -34, -35, -39, -51, -2 * 17, 2, 3, 5, 6, 7,
              10, 13, 14, 15, 17, 21, 30, 34, 35, 39, 51, -85, 85, -105, 105]:
        if all((kron(d, u) == 1) == (u in Hs) for u in units(n)): return f"Q(sqrt{d})" if d != -1 else "Q(i)"
    return str(sorted(Hs))

def quad_subfields(n, H):
    U = units(n); out = []
    for Hs in combinations(U, len(U) // 2):
        Hs = frozenset(Hs)
        if set(H) <= Hs and 1 in Hs and all(x * y % n in Hs for x in Hs for y in Hs): out.append(name_quad(n, Hs))
    return out

def cocycle(n, a, ks, t0=2.37 + 0.61j):
    """tau1^2 = zeta^s1, tau2^2 = zeta^s2, tau1 tau2 = zeta^c tau2 tau1 (action on points, zeta: y -> zeta y)."""
    Ls = make_lifts(n, a, ks, t0)
    a0, a1, at, ainf = a
    F = lambda x: x**a0 * (x - 1)**a1 * (x - t0)**at
    out = []
    for x0 in [0.43 - 1.19j, 0.77 + 0.2j]:
        p = (x0, cmath.exp(cmath.log(F(x0)) / n))
        for i in (1, 2, 3):
            q = act(Ls[i], p); assert abs(q[1]**n / F(q[0]) - 1) < 1e-8
        q11 = act(Ls[1], act(Ls[1], p)); q22 = act(Ls[2], act(Ls[2], p))
        q12 = act(Ls[1], act(Ls[2], p)); q21 = act(Ls[2], act(Ls[1], p))
        assert abs(q11[0] - p[0]) < 1e-9 and abs(q12[0] - q21[0]) < 1e-9
        out.append((zeta_power(n, q11[1], p[1]), zeta_power(n, q22[1], p[1]), zeta_power(n, q12[1], q21[1])))
    assert out[0] == out[1]
    return out[0]

def normal_forms(n, ks, coc):
    """all (r1, r2) with (zeta^r1 tau1)^2 = (zeta^r2 tau2)^2 = 1; returns set of commutator exponents e
    (u1 u2 = zeta^e u2 u1), or None if an involution lift by roots of unity does not exist."""
    k1, k2 = ks[0], ks[1]; s1, s2, c = coc
    R1 = [r for r in range(n) if (r * (1 + k1) + s1) % n == 0]
    R2 = [r for r in range(n) if (r * (1 + k2) + s2) % n == 0]
    if not R1 or not R2: return None
    return sorted({(c + r1 + k1 * r2 - r2 - k2 * r1) % n for r1 in R1 for r2 in R2})

def sym2_numeric(a, trials=3):
    """Sym^2 identity (AB6-008/009) checked numerically: f(x1)f(x2) = l0^a l1^b lt^c, and
    U0^a U1^b U2^c U3^d = const(t) * l0^a l1^b lt^c e0^d with sum U = 0."""
    import random
    A, B, C, D = a
    for _ in range(trials):
        x1, x2, t = [complex(random.uniform(-2, 2), random.uniform(-2, 2)) for _ in range(3)]
        f = lambda x: x**A * (x - 1)**B * (x - t)**C
        l = lambda p: x1 * x2 - p * (x1 + x2) + p * p
        assert abs(f(x1) * f(x2) / (l(0)**A * l(1)**B * l(t)**C) - 1) < 1e-8
        Us = [(t - 1) * l(0), -t * l(1), l(t), -t * (t - 1)]
        assert abs(sum(Us)) < 1e-9
        const = (t - 1)**A * (-t)**B * (-t * (t - 1))**D
        assert abs(Us[0]**A * Us[1]**B * Us[2]**C * Us[3]**D / (const * l(0)**A * l(1)**B * l(t)**C) - 1) < 1e-7
    return True

if __name__ == '__main__' and 'partners' not in sys.argv:
    ns = [int(x) for x in sys.argv[1:]] or [17, 32, 34, 40, 48, 60]
    for n in ns:
        if len(units(n)) != 16: continue
        for H in klein_subgroups(n):
            fams = families(n, H)
            print(f"n={n} H={H} L ⊃ {quad_subfields(n, H)}: {len(fams)} families (before Galois reduction)", flush=True)
            seen = set()
            for a, ks in fams:
                key = min(tuple(sorted(u * x % n for x in a)) for u in units(n))
                if key in seen: continue
                seen.add(key)
                coc = cocycle(n, a, ks)
                nf_ = normal_forms(n, ks, coc)
                sym2_numeric(a)
                nh, nd, bad = fermat_check(n, a)
                print(f"   FAM n={n} a={a} ks={ks} cocycle(s1,s2,c)={coc} commutator exps {nf_}; Sym2 ok; "
                      f"Hodge lines {nh}, decomposable {nd} {bad}", flush=True)


def stab_type(n, b, H):
    """classify partner piece A_b: 'quad:<field>' if CM type induced from an imaginary quadratic field,
    'L' if induced from L = Q(zeta_n)^H (CM surface, End ⊇ L) but not from a quadratic field, else 'other'."""
    U = units(n)
    q = lambda c: sum(x % n for x in c) // n - 1
    T_ = {u for u in U if q(tuple(u * x % n for x in b)) == 0}
    Q = piece_quadfield(n, b)
    if Q is not None: return 'quad:' + name_quad(n, Q)
    if all(t_ * h % n in T_ for t_ in T_ for h in H): return 'L'
    return 'other'

def partner_check(n, a, H):
    U = units(n)
    mul = lambda u, c: tuple(u * x % n for x in c)
    q = lambda c: sum(x % n for x in c) // n - 1
    ok = lambda c: all(x % n for x in c)
    alphas = [mul(j, a) for j in U]
    curves = [(b0, b1, (-b0 - b1) % n) for b0, b1 in product(range(1, n), repeat=2) if (b0 + b1) % n]
    tv = {b: tuple(q(mul(u, b)) for u in U) for b in curves}
    by = {}
    for b, v in tv.items(): by.setdefault(v, []).append(b)
    typ = {}
    ph = lambda c1, c2: all(q(mul(u, c1)) != q(mul(u, c2)) for u in U)
    def decomposable(al, b, g):
        for i, j, k, l in [(0, 1, 2, 3), (0, 2, 1, 3), (0, 3, 1, 2)]:
            s = (al[i] + al[j]) % n
            if not s: continue
            ch = [(al[i], al[j], -s % n), (al[k], al[l], s), b, g]
            if not all(ok(c) for c in ch): continue
            for p in [((0, 1), (2, 3)), ((0, 2), (1, 3)), ((0, 3), (1, 2))]:
                if all(ph(ch[x], ch[y]) for x, y in p): return True
        return False
    tab = {}
    for al in alphas:
        va = tuple(q(mul(u, al)) for u in U)
        for b in curves:
            need = tuple(2 - x - y for x, y in zip(va, tv[b]))
            for g in by.get(need, []):
                for c in (b, g):
                    if c not in typ: typ[c] = stab_type(n, c, H)
                key = tuple(sorted((typ[b], typ[g])))
                e = tab.setdefault(key, [0, 0]); e[0] += 1; e[1] += decomposable(al, b, g)
    return tab

if __name__ == '__main__' and 'partners' in sys.argv:
    for n, H, a in [(40, (1, 9, 11, 19), (1, 19, 11, 9)), (40, (1, 19, 29, 31), (1, 31, 29, 19)),
                    (48, (1, 7, 17, 23), (1, 23, 17, 7)), (48, (1, 23, 31, 41), (1, 41, 31, 23))]:
        print(f"n={n} H={H} fam {a}: Hodge lines [total, decomposable] by partner type:", flush=True)
        for k, v in sorted(partner_check(n, a, H).items()): print("    ", k, v, flush=True)
