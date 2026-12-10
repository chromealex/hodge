"""AB6-009: AB6-008 for other quartic CM fields L via cyclic covers C_t: y^m = x^a (x-1)^b (x-t)^c, infinity exponent d.
Sym^2 trick (AB6-008, check_sym2_lines.py, works for any exponents): (C_t x C_t)/(antidiag mu_m x| S2) ~ mu_m-cover of P^2
w^m = l_0^a l_1^b l_t^c l_inf^d along 4 tangent lines of a conic ~ FIXED Q: w^m = U0^a U1^b U2^c U3^d, sum U = 0,
a quotient of the Fermat surface F^2_m; M_t = sum_{n prim} wedge^2 H^1_n(C_t)  <->  sum_n H^2_{n(a,b,c,d)}(F^2_m).
Partner N: H^1 pieces of Fermat curves mod m with CM by K, K' (biquadratic L) or by L (cyclic L, CM surface).
Test: every Hodge line in H^2_alpha (x) H^1_beta (x) H^1_gamma is decomposable after the Shioda-Katsura split
alpha=(a0,a1|a2,a3) -> (a0,a1,-(a0+a1)) (x) (a2,a3,a0+a1) into two pairs, each a divisor class on a product of
two Fermat curves  =>  algebraic on Q~ x E x E'  =>  (AB6-008 correspondences) algebraic on B4_t x E x E' for ALL t."""
import math, sys
from itertools import product, combinations

def run(m, verbose=True):
    U = [u for u in range(1, m) if math.gcd(u, m) == 1]
    assert len(U) == 4
    mul = lambda k, a: tuple(k * x % m for x in a)
    ok = lambda a: all(x % m for x in a)
    q = lambda a: sum(x % m for x in a) // m - 1          # Fermat char: H^{p,q}, q = |a| - 1
    # 1) families with pattern (2,0),(1,1) on primitive eigenspaces
    fams = set()
    for a in product(range(1, m), repeat=4):
        if sum(a) % m or math.gcd(math.gcd(*a), m) != 1: continue
        h = {n: -1 + sum((-n * x) % m for x in a) // m for n in U}   # h^{1,0}_n (Chevalley-Weil)
        pairs = sorted(sorted((h[n], h[(-n) % m])) for n in U if n < m - n)
        if pairs != [[0, 2], [1, 1]]: continue
        # canonical form up to S4 (permuting branch points) and units
        canon = min(tuple(sorted(mul(u, a))) for u in U)
        fams.add(canon)
    # 2) partner curve pieces: chars beta mod m with entries nonzero; orbit type set
    curves = sorted({min(mul(u, b) for u in U) for b in product(range(1, m), repeat=3) if sum(b) % m == 0})
    def typeset(b): return frozenset(u for u in U if q(mul(u, b)) == 0)  # u with (1,0)
    # imaginary quadratic subfields: CM type induced from index-2 subgroup H iff typeset is a coset-union of H
    subgroups = [frozenset(H) for H in combinations(U, 2) if 1 in H and all(x * y % m in H for x in H for y in H)]
    def cm_field(b):
        T = typeset(b)
        for H in subgroups:
            if all(frozenset(t * h % m for h in H) <= T for t in T): return H
        return None  # primitive CM type: piece is a CM abelian surface with CM by L
    def ph(a, b):   # H^1_a (x) H^1_b is a Hodge (1,1) line for all Galois conjugates: opposite types
        return all(q(mul(u, a)) != q(mul(u, b)) for u in U)
    def splits(al):
        out = []
        for i, j, k, l in [(0, 1, 2, 3), (0, 2, 1, 3), (0, 3, 1, 2)]:
            s = (al[i] + al[j]) % m
            if s: out.append(((al[i], al[j], -s % m), (al[k], al[l], s)))
        return out
    def decomposable(al, b, g):
        for c1, c2 in splits(al):
            ch = [c1, c2, b, g]
            if not all(ok(c) for c in ch): continue
            for p in [((0, 1), (2, 3)), ((0, 2), (1, 3)), ((0, 3), (1, 2))]:
                if all(ph(ch[x], ch[y]) for x, y in p): return True
        return False
    res = []
    for a in sorted(fams):
        alphas = [mul(n, a) for n in U]
        types = sorted(q(al) for al in alphas)
        assert types == [0, 1, 1, 2], (a, types)       # M has h^{2,0}=1, h^{1,1}=2
        # partner pairs (E,E') or CM surface: all pairs of curve chars, any orbits
        best = None
        for b, g in [(b, g) for b in curves for g in curves]:
            n_h = n_d = 0
            for al in alphas:
                for u in U:
                    for v in U:
                        bb, gg = mul(u, b), mul(v, g)
                        if all(q(mul(w, al)) + q(mul(w, bb)) + q(mul(w, gg)) == 2 for w in U):
                            n_h += 1; n_d += decomposable(al, bb, gg)
            if n_h:
                kind = (cm_field(b), cm_field(g))
                res.append((a, b, g, kind, n_h, n_d))
    return fams, res, cm_field, subgroups

def fieldname(m, H):
    if H is None: return 'L'
    names = {8: {frozenset({1, 3}): 'Q(sqrt-2)', frozenset({1, 5}): 'Q(i)', frozenset({1, 7}): 'Q(sqrt2)'},
             12: {frozenset({1, 5}): 'Q(sqrt-3)', frozenset({1, 7}): 'Q(i)', frozenset({1, 11}): 'Q(sqrt3)'}}
    return names.get(m, {}).get(H, str(sorted(H)))

def check_sym2(a):
    """Sym^2 identity for exponents a=(a,b,c,d): f_t(x1)f_t(x2) = l_0^a l_1^b l_t^c and
    U0^a U1^b U2^c U3^d = const(t) * l_0^a l_1^b l_t^c e0^d with sum U = 0 (const(t) != 0 for t != 0,1)."""
    import sympy as sp
    x1, x2, t, e0 = sp.symbols('x1 x2 t e0')
    A, B, C, D = a
    f = lambda x: x**A * (x - 1)**B * (x - t)**C
    l = lambda p: x1 * x2 - p * (x1 + x2) + p**2 * e0
    assert sp.expand(f(x1) * f(x2) - (l(0)**A * l(1)**B * l(t)**C).subs(e0, 1)) == 0
    Us = [(t - 1) * l(0), -t * l(1), l(t), -t * (t - 1) * e0]
    assert sp.expand(sum(Us)) == 0
    const = (t - 1)**A * (-t)**B * (-t * (t - 1))**D
    assert sp.expand(Us[0]**A * Us[1]**B * Us[2]**C * Us[3]**D - const * l(0)**A * l(1)**B * l(t)**C * e0**D) == 0
    return sp.factor(const)

if __name__ == '__main__':
    for m in [5, 8, 10, 12]:
        fams, res, cmf, subs = run(m)
        print(f'=== m = {m}: families with signature (2,0),(1,1): {sorted(fams)}')
        for a in sorted(fams): print('   Sym^2 identity ok for', a, ' const =', check_sym2(a))
        summ = {}
        for a, b, g, kind, nh, nd in res:
            key = (a, tuple(sorted(fieldname(m, k) for k in kind)))
            s = summ.setdefault(key, [0, 0, 0])
            s[0] += 1; s[1] += (nd == nh); s[2] += nh
        for (a, kinds), (npairs, nfull, nh) in sorted(summ.items()):
            print(f'  fam {a} partner {kinds}: partner choices with Hodge lines {npairs}, of them fully decomposable {nfull}')
