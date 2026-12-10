"""AB6-014: five-point cyclic covers y^n = prod_{i<5} (x-b_i)^{a_i}, n in {8,12} (phi(n)=4, dim_L H^1_new = 3).
These are the only remaining (N,n) for which the primitive part of one cyclic cover is a 6-dim Weil abelian variety:
(N-2)phi(n)=12 with an imaginary quadratic K in Q(zeta_n):  (4; 7,9,14,18) [AB6-010], (5; 8,12) [here], (8; 3,4,6) [AB6-012].
For each Weil family (up to S_5 and units):  (1) discriminant by the AB6-013 formula AND by Kita-Yoshida (cross-check),
(2) Weil lines -> Fermat 3-fold characters (Sym^3 trick, 5 hyperplanes in P^3 rigid) -> 6 Fermat-curve characters
paired into Hodge pairs (=> algebraic), (3) generic Hodge ring (hodge_engine, SL3 x SL3 . T), (4) Lie algebra of the
Zariski closure of the adjacent-collision monodromy on V_1 (dim 8 => contains su(1,2))."""
import sys, itertools, random
from math import gcd
import numpy as np, sympy as sp, mpmath as mp
sys.path.insert(0, '.')
from ab6_012_kita_yoshida_N import gram, is_norm, units
from ab6_012_kita_yoshida_N import run as ky_run

KS = {8: {5: ('Q(i)', -1), 3: ('Q(sqrt-2)', -2)}, 12: {5: ('Q(i)', -1), 7: ('Q(sqrt-3)', -3)}}

def hvec(n, a): return {j: sum((j * x) % n for x in a) // n - 1 for j in units(n)}

def families():
    out = []
    for n in (8, 12):
        U = units(n); seen = set()
        for a in itertools.combinations_with_replacement(range(1, n), 5):
            if sum(a) % n or gcd(gcd(*a), n) != 1: continue
            h = hvec(n, a)
            for hh, (Kname, D) in KS[n].items():
                if h[1] + h[hh] != 3 or h[1] in (0, 3): continue
                key = (min(tuple(sorted((u * x) % n for x in a)) for u in U), hh)
                if key in seen: continue
                seen.add(key); out.append((n, a, hh, Kname, D))
    return out

def NFP(n, a, hh):
    z = lambda k: mp.e ** (2j * mp.pi * k / n)
    v = 1
    for j in (1, hh):
        for x in a: v *= (1 - z(j * x))
    assert abs(mp.im(v)) < 1e-40
    return sp.Rational(sp.nsimplify(round(float(mp.re(v)), 9), rational=True))

def ky_class(n, a, hh, D):
    """independent det_K H from Kita-Yoshida + exact lattice (ab6_012_kita_yoshida_N.run), extended to Q(sqrt-2)."""
    if D == -2:
        import ab6_012_kita_yoshida_N as M
        # iota = zeta8 + zeta8^3 = sqrt(-2): patch the K-branch via T
        return ky_run_sqrt2(n, a)
    det_sign_key = {-1: '4', -3: '3'}[D]
    d, det, sig = ky_run(n, a, det_sign_key)
    assert sig == (3, 3) and d == D
    return det

def ky_run_sqrt2(n, a):
    import ab6_012_kita_yoshida_N as M
    src = open(M.__file__).read()
    # reuse run() code with a different iota: build it here by copying the logic
    U = units(n); phi = len(U); N = len(a); m = N - 2
    z = lambda k: mp.e ** (2j * mp.pi * k / n)
    from fractions import Fraction
    B = [(ap, i) for ap in range(phi) for i in range(1, m + 1)]; dim = len(B)
    Dd = {j: [z(j * x) for x in a] for j in U}; Gj = {j: gram(Dd[j]) for j in U}
    def comp(ap, i, j):
        d = Dd[j]; v = [0] * m; v[i - 1] = z(j * ap) * (1 - d[i - 1]) * (1 - d[i]); return v
    E = [[None] * dim for _ in range(dim)]
    for p, (ap, i) in enumerate(B):
        for q, (bp, k) in enumerate(B):
            s = 0
            for j in U:
                x = comp(ap, i, j); y = comp(bp, k, n - j); s += x[i - 1] * Gj[j][i - 1][k - 1] * y[k - 1]
            E[p][q] = Fraction(mp.nstr(mp.re(s), 45)).limit_denominator(10 ** 8)
    Em = sp.Matrix(dim, dim, lambda p, q: sp.Rational(E[p][q].numerator, E[p][q].denominator)); assert Em.T == -Em
    x = sp.symbols('x'); cs = sp.Poly(sp.cyclotomic_poly(n, x), x).all_coeffs()[::-1]
    T = sp.zeros(dim)
    for col, (ap, i) in enumerate(B):
        if ap < phi - 1: T[B.index((ap + 1, i)), col] = 1
        else:
            for k in range(phi): T[B.index((k, i)), col] = -cs[k]
    io = T + T ** 3; d = (io * io)[0, 0]; assert io * io == d * sp.eye(dim) and d == -2
    basis = []; cols = []
    for i in range(dim):
        e = sp.eye(dim)[:, i]
        if sp.Matrix.hstack(*(cols + [e, io * e])).rank() == len(cols) + 2: basis.append(e); cols += [e, io * e]
        if len(basis) == dim // 2: break
    r = sp.sqrt(d); k = len(basis)
    H = sp.Matrix(k, k, lambda i, j: ((io * basis[i]).T * Em * basis[j])[0, 0] + r * (basis[i].T * Em * basis[j])[0, 0])
    det = sp.Rational(sp.nsimplify(sp.N(sp.radsimp(sp.expand(H.det())), 100), rational=True))
    w = np.linalg.eigvalsh(np.array(H.evalf(30).tolist(), dtype=complex)); assert (sum(w > 0), sum(w < 0)) == (3, 3)
    return det

def curve_splits(al, n):
    """Shioda-Katsura: Fermat 3-fold char (5 entries) -> three Fermat-curve chars (3 entries each), all choices."""
    al = list(al)
    for i, j in itertools.combinations(range(5), 2):
        c = (-(al[i] + al[j])) % n
        if not c: continue
        rest = [al[k] for k in range(5) if k not in (i, j)] + [(-c) % n]
        for p, q in itertools.combinations(range(4), 2):
            c2 = (-(rest[p] + rest[q])) % n
            if not c2: continue
            r2 = [rest[k] for k in range(4) if k not in (p, q)] + [(-c2) % n]
            if any(v == 0 for v in r2): continue
            yield [(al[i], al[j], c), (rest[p], rest[q], c2), tuple(r2)]

def weil_decomposable(n, a, hh):
    U = units(n)
    def hp(c, d):
        return all((sum((u * x) % n for x in c) == n) != (sum((u * x) % n for x in d) == n) for u in U)
    def pairable(cs):
        if not cs: return True
        return any(hp(cs[0], cs[k]) and pairable(cs[1:k] + cs[k + 1:]) for k in range(1, len(cs)))
    for u in U:
        A = [(u * x) % n for x in a]; B = [(u * hh * x) % n for x in a]
        if not any(pairable(s1 + s2) for s1 in curve_splits(A, n) for s2 in curve_splits(B, n)):
            return False
    return True

def centre_rank(n, a):
    h = hvec(n, a); U = units(n)
    return sp.Matrix([[2 * h[(u * j) % n] - 3 for j in U] for u in U]).rank()

def hodge_table(n, a, hh):
    from hodge_engine import make, gl_std_dual
    # coords: V_1 0-2, V_-1 3-5, V_hh 6-8, V_-hh 9-11
    U = units(n); h = hvec(n, a)
    order = [1, n - 1, hh, n - hh]
    parts = [gl_std_dual(0, 3, 3, special=True), gl_std_dual(6, 9, 3, special=True)]
    cart = []
    for u in U:
        d = {}
        for b, j in enumerate(order):
            w = 2 * h[(u * j) % n] - 3
            for c in range(3): d[3 * b + c] = w
        cart.append(d)
    G = make(12, parts, cart, name='SL3xSL3.T')
    return G.table()

def lie_dim(n, a, seed=0):
    z = lambda k: np.exp(2j * np.pi * k / n)
    best = 0
    for perm in sorted(set(itertools.permutations(a))):
        d = [z(x) for x in perm]
        G = np.array([[complex(x) for x in r] for r in gram([mp.mpc(v) for v in d])], dtype=complex)
        H = 1j * G
        if not np.allclose(H, H.conj().T): continue
        m = 3; I = np.eye(m, dtype=complex)
        R = []
        for k in range(1, m + 1):
            lam = d[k - 1] * d[k]; v = I[:, k - 1]; hv = v.conj() @ H @ v
            R.append(I + (lam - 1) * np.outer(v, v.conj() @ H) / hv)
        rng = random.Random(seed); X = []
        for _ in range(40):
            g = I.copy()
            for _ in range(rng.randrange(2, 9)): g = g @ R[rng.randrange(3)]
            ev, V = np.linalg.eig(g)
            if max(abs(abs(ev) - 1)) < 1e-6: continue       # elliptic
            X.append(V @ np.diag(np.log(abs(ev))) @ np.linalg.inv(V))   # hyperbolic part (in u(H) up to i)
        if not X: continue
        vec = lambda M: M.ravel()      # complex span: dim 8 = sl3(C) = Lie of SU(1,2) complexified
        basis = []
        def add(M):
            B = np.array([vec(x) for x in basis] + [vec(M)])
            if np.linalg.matrix_rank(B, tol=1e-7) > len(basis): basis.append(M / np.linalg.norm(M)); return True
            return False
        for M in X: add(M)
        ch = True
        while ch and len(basis) < 9:
            ch = False
            for P, Q in itertools.combinations(list(basis), 2):
                if add(P @ Q - Q @ P): ch = True
        best = max(best, len(basis))
        if best >= 8: return best
    return best

if __name__ == '__main__':
    fams = families()
    print(len(fams), 'Weil families (n, a, coset {1,h}, K)')
    for n, a, hh, Kn, D in fams:
        P = NFP(n, a, hh); assert P > 0
        dF = {8: 8, 12: 12}[n]                         # disc(F/Q), F = Q(zeta_n)^+ ; m = N-2 = 3 is odd
        pred = 'SPLIT' if is_norm(dF ** 3 * P, D) else 'NON-SPLIT'
        det = ky_class(n, a, hh, D)
        ky = 'SPLIT' if is_norm(-det, D) else 'NON-SPLIT'
        dec = weil_decomposable(n, a, hh)
        print(f'n={n:2d} a={a} K={Kn:10s} h={tuple(hvec(n,a)[j] for j in units(n))}  N_F(P)={P}={sp.factorint(P)} '
              f'formula(d_F^m N(P)) {pred}  KY det={det} {ky}  decomposable={dec}  centre rank={centre_rank(n,a)}  Lie dim={lie_dim(n,a)}',
              flush=True)
        assert pred == ky
    n, a, hh, _, _ = fams[0]
    print('generic Hodge ring (k, dim Hdg, divisor part):', hodge_table(n, a, hh))
