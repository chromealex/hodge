"""AB6-015: O3 classes for NON-cyclotomic quartic CM fields L via metacyclic (Prym-type) covers.

C_t: y^n = x^{a0} (x-1)^{a1} (x-t)^{a2}, exponent a3 at infinity, with a2 = k a1, a3 = k a0 (mod n),
k^2 = 1 mod n, k != +-1.  sigma(x) = t/x swaps 0<->inf, 1<->t for EVERY t and lifts to tau with
tau zeta tau^-1 = zeta^k.  New part J_new (primitive characters, phi(n) = 8, each H^1_j of dim 2) has
End ⊇ crossed product (Q(zeta_n)/L, k, tau^2); when split, J_new ~ B4^2 with End(B4) ⊇ L = Q(zeta_n)^<k>.
L-embeddings = cosets {j, kj}; h^{1,0}(B4)_c = h^{1,0}_j (Chevalley-Weil).  Keep signature (2,0),(1,1).

Algebraicity (see ORIGINAL-PROOFS.md AB6-015): M = wedge^2_L H^1(B4) is a direct summand of
M~ = sum_{j prim} wedge^2 H^1_j(C_t) by algebraic correspondences; M~_t <-> M~_Q (fixed Fermat quotient
Q, AB6-008/009 Sym^2 trick).  So it suffices: every Hodge line of M~_Q (x) H^1_beta (x) H^1_gamma
(Fermat curve pieces of degree N, n | N, realising E_K, E_K') is decomposable (Shioda-Katsura split).
"""
import math, sys
from itertools import product, combinations
from fractions import Fraction

def units(m): return [u for u in range(1, m) if math.gcd(u, m) == 1]

def families(n, k):
    U = units(n)
    out = set()
    for a0, a1 in product(range(1, n), repeat=2):
        a = (a0, a1, k * a1 % n, k * a0 % n)
        if sum(a) % n or any(x == 0 for x in a): continue
        if math.gcd(math.gcd(*a), n) != 1: continue
        h = {j: -1 + sum((-j * x) % n for x in a) // n for j in U}
        assert all(h[j] == h[k * j % n] for j in U)
        cos = sorted({tuple(sorted({j, k * j % n})) for j in U})
        pairs = sorted(sorted((h[c[0]], h[(-c[0]) % n])) for c in cos if c[0] < (n - c[0]) and min(c) == c[0]
                       and ((-c[0]) % n) not in c)
        # conjugate-coset pairs
        seen, pairs = set(), []
        for c in cos:
            if c in seen: continue
            cc = tuple(sorted({(-x) % n for x in c})); seen |= {c, cc}
            pairs.append(sorted((h[c[0]], h[cc[0]])))
        if sorted(pairs) != [[0, 2], [1, 1]]: continue
        out.add(a)
    return out

def canon(n, k, a):
    U = units(n)
    # equivalence: units u (Galois), and symmetries of the pattern (swap roles (0,inf)<->(1,t), and k-twist)
    cands = []
    for u in U:
        b = tuple(u * x % n for x in a)
        for p in [(0, 1, 2, 3), (1, 0, 3, 2), (3, 2, 1, 0), (2, 3, 0, 1)]:
            cands.append(tuple(b[i] for i in p))
    return min(cands)

def quad_subfields(n, k):
    """imaginary quadratic subfields of L = Q(zeta_n)^<k> as index-2 subgroups of (Z/n)^* containing <k>, and
    the real one.  Returns list of (H, discriminant) by testing which quadratic characters are trivial on H."""
    U = units(n)
    subs = []
    for H in combinations(U, len(U) // 2):
        H = frozenset(H)
        if 1 in H and k in H and all(x * y % n in H for x in H for y in H): subs.append(H)
    return subs

import functools
@functools.lru_cache(maxsize=None)
def name_quad(n, H):
    # find d in a small list such that the Kronecker character of Q(sqrt d) has kernel H on (Z/n)^*
    from sympy.functions.combinatorial.numbers import legendre_symbol
    def kron(d, u):
        # character of Q(sqrt d) evaluated on u mod n via Frobenius at a prime p = u mod n
        from sympy import nextprime
        p = u
        while True:
            if p > 1 and all(p % q for q in range(2, int(p ** .5) + 1)) and p % n == u and p > 2 and (4 * abs(d)) % p: break
            p += n
        return legendre_symbol(d % p, p)
    for d in [-1, -2, -3, -5, -6, -7, -10, -15, -30, 2, 3, 5, 6, 10, 15, 30, -11, -14, -21, -35, 7, 14, 21, 35]:
        if all((kron(d, u) == 1) == (u in H) for u in units(n)): return f"Q(sqrt{d})" if d != -1 else "Q(i)"
    return str(sorted(H))

def tau_square(n, k, a, t0=2.37 + 0.61j, x0=0.43 - 1.19j):
    """Lift of sigma(x)=t/x: tau*(y) = R(x) y^k, R = lam x^(ex/n) (x-1)^(e1/n) (x-t)^(et/n), lam^n = c(t), from
    F(t/x) = c(t) x^ex (x-1)^e1 (x-t)^et F(x)^k,  c = (-1)^(a1+a2) t^(a0+a2).   tau^2 acts on y by
    R(t/x) R(x)^k F(x)^((k^2-1)/n), a constant n-th root of unity zeta^s (checked at two x).  Rescaling lam by zeta^r
    changes s by r(1+k).  Returns s."""
    import cmath
    a0, a1, a2, a3 = a
    ex = -(a0 + a1 + a2 + k * a0); e1 = a2 - k * a1; et = a1 - k * a2
    assert ex % n == 0 and e1 % n == 0 and et % n == 0
    t = t0
    c = (-1) ** (a1 + a2) * t ** (a0 + a2)
    lam = cmath.exp(cmath.log(c) / n)
    F = lambda x: x ** a0 * (x - 1) ** a1 * (x - t) ** a2
    R = lambda x: lam * x ** (ex // n) * (x - 1) ** (e1 // n) * (x - t) ** (et // n)
    # sanity: F(t/x) = R(x)^n F(x)^k
    for x in [x0, 0.77 + 0.2j]:
        assert abs(F(t / x) / (R(x) ** n * F(x) ** k) - 1) < 1e-9
    vals = [R(t / x) * R(x) ** k * F(x) ** ((k * k - 1) // n) for x in [x0, 0.77 + 0.2j]]
    assert abs(vals[0] - vals[1]) < 1e-8 * abs(vals[0]), vals
    v = vals[0]
    s = round(cmath.phase(v) / (2 * cmath.pi) * n) % n
    assert abs(v - cmath.exp(2j * cmath.pi * s / n)) < 1e-8, v
    return s

if __name__ == '__main__':
    for n in [15, 16, 20, 24, 30]:
        U = units(n)
        if len(U) != 8: continue
        for k in U:
            if k in (1, n - 1) or k * k % n != 1: continue
            subs = quad_subfields(n, k)
            names = [name_quad(n, H) for H in subs]
            fams = sorted({canon(n, k, a) for a in families(n, k)})
            print(f"n={n} k={k} L ⊃ {names}: {len(fams)} families")
            for a in fams:
                s = tau_square(n, k, a)
                g = math.gcd(1 + k, n)
                print(f"   {a}  tau^2 = zeta^{s}  (split by root-of-unity rescaling: {s % g == 0})")


# ---------------- part 2: Fermat decomposability on the fixed surface Q x partner ----------------
def fermat_check(n, a):
    """alpha runs over j*a (j in (Z/n)^*) = characters of M~_Q in H^2(F^2_n); partner chars beta, gamma mod n
    (any nonzero entries, sum 0).  Count Hodge lines alpha (x) beta (x) gamma in H^4(Q~ x F^1 x F^1) and how many
    are decomposable after a Shioda-Katsura split into two divisor classes on products of two Fermat curves."""
    U = units(n)
    mul = lambda u, c: tuple(u * x % n for x in c)
    q = lambda c: sum(x % n for x in c) // n - 1
    ok = lambda c: all(x % n for x in c)
    alphas = [mul(j, a) for j in U]
    assert sorted(q(al) for al in alphas) == [0, 0, 1, 1, 1, 1, 2, 2], [q(al) for al in alphas]
    curves = [(b0, b1, (-b0 - b1) % n) for b0, b1 in product(range(1, n), repeat=2) if (b0 + b1) % n]
    ph = lambda c1, c2: all(q(mul(u, c1)) != q(mul(u, c2)) for u in U)
    def splits(al):
        for i, j, k, l in [(0, 1, 2, 3), (0, 2, 1, 3), (0, 3, 1, 2)]:
            s = (al[i] + al[j]) % n
            if s: yield (al[i], al[j], -s % n), (al[k], al[l], s)
    def decomposable(al, b, g):
        for c1, c2 in splits(al):
            ch = [c1, c2, b, g]
            if not all(ok(c) for c in ch): continue
            for p in [((0, 1), (2, 3)), ((0, 2), (1, 3)), ((0, 3), (1, 2))]:
                if all(ph(ch[x], ch[y]) for x, y in p): return True
        return False
    n_h = n_d = 0; bad = []
    for al in alphas:
        for b in curves:
            for g in curves:
                if all(q(mul(w, al)) + q(mul(w, b)) + q(mul(w, g)) == 2 for w in U):
                    n_h += 1
                    if decomposable(al, b, g): n_d += 1
                    elif len(bad) < 5: bad.append((al, b, g))
    return n_h, n_d, bad

def check_sym2(a):
    from ab6_009_other_L import check_sym2 as cs
    return cs(a)

if __name__ == '__main__' and 'fermat' in sys.argv:
    print('\n=== part 2: Sym^2 identity + Fermat decomposability (all partner pairs mod n)')
    for n in [15, 16, 20, 24, 30]:
        for k in units(n):
            if k in (1, n - 1) or k * k % n != 1: continue
            for a in sorted({canon(n, k, a) for a in families(n, k)}):
                c = check_sym2(a)
                nh, nd, bad = fermat_check(n, a)
                print(f"n={n} k={k} fam {a}: Sym^2 const {c}; Hodge lines {nh}, decomposable {nd}", bad[:2], flush=True)


# ---------------- part 3: controls ----------------
def piece_field(n, b):
    """CM field of the Fermat-curve piece A_b: returns the index-2 subgroup H of (Z/n)^* such that the CM type
    is induced from the imaginary quadratic field fixed by H (A_b ~ E_K^r), or None."""
    U = units(n)
    q = lambda c: sum(x % n for x in c) // n - 1
    T = {u for u in U if q(tuple(u * x % n for x in b)) == 0}
    for H in combinations(U, len(U) // 2):
        H = set(H)
        if 1 not in H or not all(x * y % n in H for x in H for y in H): continue
        if all(t * h % n in T for t in T for h in H): return frozenset(H)
    return None

def partner_table(n, k, a):
    """For each pair of imaginary quadratic K1, K2 (fields of Fermat pieces mod n, CM type induced), number of Hodge
    lines in M~_Q (x) H^1_beta (x) H^1_gamma, summed over partner chars realising E_K1, E_K2."""
    U = units(n)
    mul = lambda u, c: tuple(u * x % n for x in c)
    q = lambda c: sum(x % n for x in c) // n - 1
    alphas = [mul(j, a) for j in U]
    curves = [(b0, b1, (-b0 - b1) % n) for b0, b1 in product(range(1, n), repeat=2) if (b0 + b1) % n]
    fld = {b: piece_field(n, b) for b in curves}
    tab = {}
    for b in curves:
        if fld[b] is None: continue
        for g in curves:
            if fld[g] is None: continue
            key = tuple(sorted([name_quad(n, fld[b]), name_quad(n, fld[g])]))
            cnt = sum(all(q(mul(w, al)) + q(mul(w, b)) + q(mul(w, g)) == 2 for w in U) for al in alphas)
            tab[key] = tab.get(key, 0) + cnt
    return {kk: v for kk, v in tab.items()}

def control_nonvacuous(n, trials=4000, seed=1):
    """Hodge lines alpha (x) beta (x) gamma with alpha an ARBITRARY surface char mod n: how many are indecomposable
    by the same test (shows the test can fail)."""
    import random
    random.seed(seed)
    U = units(n)
    mul = lambda u, c: tuple(u * x % n for x in c)
    q = lambda c: sum(x % n for x in c) // n - 1
    ok = lambda c: all(x % n for x in c)
    ph = lambda c1, c2: all(q(mul(u, c1)) != q(mul(u, c2)) for u in U)
    def dec(al, b, g):
        for i, j, kk, l in [(0, 1, 2, 3), (0, 2, 1, 3), (0, 3, 1, 2)]:
            s = (al[i] + al[j]) % n
            if not s: continue
            ch = [(al[i], al[j], -s % n), (al[kk], al[l], s), b, g]
            if not all(ok(c) for c in ch): continue
            for p in [((0, 1), (2, 3)), ((0, 2), (1, 3)), ((0, 3), (1, 2))]:
                if all(ph(ch[x], ch[y]) for x, y in p): return True
        return False
    nh = nd = 0
    for _ in range(trials):
        al = [random.randrange(1, n) for _ in range(3)]; al.append(-sum(al) % n)
        b = [random.randrange(1, n) for _ in range(2)]; b.append(-sum(b) % n)
        g = [random.randrange(1, n) for _ in range(2)]; g.append(-sum(g) % n)
        al, b, g = tuple(al), tuple(b), tuple(g)
        if not (ok(al) and ok(b) and ok(g)): continue
        if all(q(mul(w, al)) + q(mul(w, b)) + q(mul(w, g)) == 2 for w in U):
            nh += 1; nd += dec(al, b, g)
    return nh, nd

if __name__ == '__main__' and 'controls' in sys.argv:
    print('\n=== part 3: partner fields and non-vacuity')
    for n in [15, 16, 20, 24, 30]:
        for k in units(n):
            if k in (1, n - 1) or k * k % n != 1: continue
            for a in sorted({canon(n, k, a) for a in families(n, k)}):
                print(f"n={n} k={k} fam {a}: Hodge lines by partner (E_K1,E_K2):", partner_table(n, k, a), flush=True)
        print(f"  control n={n}: random Hodge lines / decomposable:", control_nonvacuous(n), flush=True)
