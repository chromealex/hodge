"""AB6-010: Weil classes (K imaginary quadratic) on 6-dim 'new parts' of J(C_t), C_t: y^n = x^a0 (x-1)^a1 (x-t)^a2
(exponent a3 at infinity), n in {7,9,14,18}, L = Q(zeta_n) sextic CM, dim_L H^1 = 2, signature (2,0),(1,1),(0,2).
For every such family (up to permuting points / multiplying exponents by units):
  (1) Hermitian discriminant det_K(H) from an explicit Delta-complex model of the cover (exact cup product) -> split?
  (2) every Hodge line in the Galois orbit of the Weil line, transported to Q^3 (Q = Kummer cover of P^2 along
      4 lines, = quotient of the Fermat surface of degree n) and split to Fermat curves (Shioda-Katsura),
      is a tensor product of three Hodge (1,1)-lines on products of two Fermat curves  => algebraic (Lefschetz).
  (3) generic Hodge group SL2^3.T2: Hodge ring = divisors + 2 Weil classes in H^6 (hodge_engine).
Run: python3 ab6_010_nonsplit.py   (~1-2 min)."""
import sys, itertools
from math import gcd
import sympy as sp
sys.path.insert(0, '.')
from ab6_010_cover_lattice import analyze

KSUB = {7: [1, 2, 4], 14: [1, 9, 11], 9: [1, 4, 7], 18: [1, 7, 13]}   # Gal(L/K) inside (Z/n)*

def units(n): return [u for u in range(1, n) if gcd(u, n) == 1]

def hvec(n, a): return {j: sum((j * x) % n for x in a) // n - 1 for j in units(n)}

def families():
    out = []
    for n in (7, 9, 14, 18):
        U = units(n); seen = set()
        for a in itertools.combinations_with_replacement(range(1, n), 4):
            if sum(a) % n or gcd(gcd(gcd(a[0], a[1]), gcd(a[2], a[3])), n) != 1: continue
            h = hvec(n, a)
            if any(h[j] + h[n - j] != 2 for j in U): continue
            if sum(h[j] for j in KSUB[n]) != 3 or len(set(h.values())) == 1: continue
            key = min(tuple(sorted((u * x) % n for x in a)) for u in U)
            if key in seen: continue
            seen.add(key); out.append((n, a))
    return out

def iota_matrix(n, TV, m):
    if n in (9, 18):                       # sqrt(-3) = zeta3 - zeta3^-1, zeta3 = T^(n/3)
        k = n // 3; return TV**k - TV.inv()**k
    z7 = TV**(n // 7)                      # Gauss sum sqrt(-7)
    return sum((z7**a for a in (1, 2, 4)), sp.zeros(m)) - sum((z7**a for a in (3, 5, 6)), sp.zeros(m))

def discriminant(n, a):
    g, T, E = analyze(n, a, None, None)
    T = sp.Matrix(T.nrows(), T.ncols(), lambda i, j: sp.Rational(int(T[i, j].p), int(T[i, j].q)))
    E = sp.Matrix(E.nrows(), E.ncols(), lambda i, j: sp.Rational(int(E[i, j].p), int(E[i, j].q)))
    N = T.shape[0]
    assert T**n == sp.eye(N) and T.T * E * T == E and E.det() != 0
    x = sp.symbols('x'); Phi = sp.Poly(sp.cyclotomic_poly(n, x), x)
    PT = sp.zeros(N)
    for c, (k,) in zip(Phi.coeffs(), Phi.monoms()): PT += c * T**k
    V = sp.Matrix.hstack(*PT.nullspace()); m = V.shape[1]; assert m == 12
    TV = (V.T * V).inv() * V.T * T * V; EV = V.T * E * V
    io = iota_matrix(n, TV, m); d = (io * io)[0, 0]; assert io * io == d * sp.eye(m)
    basis, cols = [], []
    for i in range(m):
        e = sp.eye(m)[:, i]
        if sp.Matrix.hstack(*(cols + [e, io * e])).rank() == len(cols) + 2:
            basis.append(e); cols += [e, io * e]
        if len(basis) == 6: break
    r = sp.sqrt(d)
    H = sp.Matrix(6, 6, lambda i, j: ((io * basis[i]).T * EV * basis[j])[0, 0] + r * (basis[i].T * EV * basis[j])[0, 0])
    det = sp.nsimplify(sp.expand(H.det()))
    import numpy as np
    w = np.linalg.eigvalsh(np.array(H.evalf(30).tolist(), dtype=complex))
    return d, det, (int(sum(w > 0)), int(sum(w < 0)))

def hilbert_is_norm(q, D):
    """is the rational q a norm from Q(sqrt D)?  (D=-3 or -7): local Hilbert symbols at 2, 3/7 and odd p | q."""
    q = sp.Rational(q)
    if q < 0: return False
    num, den = q.p, q.q
    primes = set(sp.factorint(num)) | set(sp.factorint(den)) | {2, abs(D)}
    for p in primes:
        if sp.ntheory.residue_ntheory.legendre_symbol if False else True:
            pass
        # Q_p(sqrt D): use hilbert symbol (q, D)_p
        if hilbert(q, D, p) == -1: return False
    return True

def hilbert(a, b, p):
    a = sp.Rational(a); b = sp.Rational(b)
    def split(x):
        v = sp.multiplicity(p, x.p) - sp.multiplicity(p, x.q); u = x / sp.Integer(p)**v; return v, u
    al, u = split(a); be, w = split(b)
    u = int(u.p) * pow(int(u.q), -1, p**3) ; w = int(w.p) * pow(int(w.q), -1, p**3)
    if p != 2:
        eps = 1 if (p - 1) // 2 % 2 == 0 else -1
        ls = lambda x: sp.legendre_symbol(x % p, p)
        return (eps if (al * be) % 2 else 1) * (ls(u) ** be) * (ls(w) ** al) if True else 0
    e = lambda x: ((x - 1) // 2) % 2
    om = lambda x: ((x * x - 1) // 8) % 2
    u %= 8; w %= 8
    s = e(u) * e(w) + al * om(w) + be * om(u)
    return -1 if s % 2 else 1

def weil_lines_decomposable(n, a):
    """Galois orbit of the Weil line (j in KSUB) -> Fermat chars j*a on Q; split each into two Fermat-curve chars,
    look for a pairing of the 6 curve chars into Hodge pairs (=> product of divisor classes)."""
    U = units(n)
    def hodge_pair(c, d):
        return all((sum((u * x) % n for x in c) == n) != (sum((u * x) % n for x in d) == n) for u in U)
    def splits(al):
        for i, j in [(0, 1), (0, 2), (0, 3)]:
            rest = [k for k in range(4) if k not in (i, j)]
            c = (-(al[i] + al[j])) % n
            if c: yield ((al[i], al[j], c), (al[rest[0]], al[rest[1]], (-c) % n))
    def pairable(cs):
        if not cs: return True
        c0 = cs[0]
        return any(hodge_pair(c0, cs[k]) and pairable(cs[1:k] + cs[k + 1:]) for k in range(1, len(cs)))
    res = []
    for u in U:
        alphas = [tuple((u * j * x) % n for x in a) for j in KSUB[n]]
        ok = any(pairable([c for p in sp_ for c in p]) for sp_ in itertools.product(*[list(splits(al)) for al in alphas]))
        res.append(ok)
    return all(res)

def generic_hodge_count():
    from hodge_engine import make, gl_std_dual, PRIMES
    sl2s = [gl_std_dual(0, 2, 2, special=True), gl_std_dual(4, 6, 2, special=True), gl_std_dual(8, 10, 2, special=True)]
    def t(w1, w2, w3):
        d = {}
        for off, w in ((0, w1), (4, w2), (8, w3)):
            d[off] = w; d[off + 1] = w; d[off + 2] = -w; d[off + 3] = -w
        return {k: v for k, v in d.items() if v}
    # places ordered so that K-embedding picks blocks with signatures (0,2),(1,1),(2,0); centre = Galois orbit of
    # c_j = h_j - 1, rank 2 (computed in __main__): weights (-1,0,1) and (0,1,1)-type
    G = make(12, sl2s, [t(-1, 0, 1), t(-1, -1, 0)], name='L sextic (0,2),(1,1),(2,0) SL2^3.T2')
    return [G.table(P) for P in PRIMES]

if __name__ == '__main__':
    fams = families()
    print('families:', fams)
    for n, a in fams:
        d, det, sig = discriminant(n, a)
        D = int(d)
        split = hilbert_is_norm(-det, D)
        dec = weil_lines_decomposable(n, a)
        print(f'n={n:2d} a={a}  K=Q(sqrt{D})  det_K H={det} = {sp.factorint(det)}  sig={sig}  '
              f'{"SPLIT" if split else "NON-SPLIT"}  Weil lines decomposable: {dec}')
        assert sig == (3, 3) and dec
    # centre rank for the h-pattern (same for all families): c_j = h_j - 1
    for n, a in fams[:1] + fams[-1:]:
        h = hvec(n, a); U = units(n)
        rows = [[h[(u * j) % n] - 1 for j in U] for u in U]
        print('centre torus rank (n=%d):' % n, sp.Matrix(rows).rank())
    print('generic Hodge ring (k, dim Hdg^k, dim divisor part):', generic_hodge_count()[0])
