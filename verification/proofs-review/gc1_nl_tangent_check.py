"""Independent check of GC-1 (verification/guillera-cycles/RESULTS.md section 1), own code, no Singular.
Claim: for F = sum_{i<5} x_i^6 + s*x_5^6 - lam*Pi (s=+1 or -1), the kernel of multiplication by Pi^2 : R^6 -> R^18
(R = Jacobian ring) has dimension 120 and is spanned by the monomials x_i^3 x_j^2 x_k (i,j,k distinct).
Method: everything is graded by the characters of {zeta in mu_6^6 : prod zeta = 1}, i.e. exponent classes modulo
L = 6Z^6 + Z(1,...,1); partials dF/dx_i = 6 s_i x_i^5 - lam*Pi/x_i are homogeneous of class -e_i.  Per class we do exact
linear algebra mod a large prime.  Also: (R^12)^G = C*Pi^2 (G-invariant monomials of degree 12 reduce to Pi^2).
"""
import itertools, sys
from collections import defaultdict
P = int(__import__("os").environ.get("GC1_P", "1000003"))

def monos(d, n=6):
    for c in itertools.combinations(range(d + n - 1), n - 1):
        e = []; prev = -1
        for x in c: e.append(x - prev - 1); prev = x
        e.append(d + n - 2 - prev); yield tuple(e)

def cls(a):
    m = min(a); b = [(x - m) % 6 for x in a]   # subtract multiple of (1..1) then mod 6; normalise
    best = None
    for t in range(6):
        cand = tuple((x + t) % 6 for x in b)
        if best is None or cand < best: best = cand
    return best

def rank_mod(rows):
    rows = [dict(r) for r in rows if r]; piv = {}; rk = 0
    basis = []
    for r in rows:
        r = dict(r)
        for col in sorted(list(r)):
            pass
        # reduce
        changed = True
        while r:
            col = min(r)
            if col in piv:
                pr = piv[col]; f = r[col]
                for k, v in pr.items():
                    r[k] = (r.get(k, 0) - f * v) % P
                    if r[k] == 0: del r[k]
            else:
                inv = pow(r[col], P - 2, P)
                r = {k: v * inv % P for k, v in r.items()}
                piv[col] = r; rk += 1; break
    return rk, piv

def in_span(vec, piv):
    r = dict(vec)
    while r:
        col = min(r)
        if col not in piv: return False
        pr = piv[col]; f = r[col]
        for k, v in pr.items():
            r[k] = (r.get(k, 0) - f * v) % P
            if r[k] == 0: del r[k]
    return True

def run(lam, s5):
    sgn = [1] * 5 + [s5]
    def partial(i, m):   # m * dF/dx_i as dict exponent->coef
        out = {}
        e = list(m); e[i] += 5; out[tuple(e)] = 6 * sgn[i] % P
        e = [x + 1 for x in m]; e[i] -= 1
        if e[i] >= 0:
            out[tuple(e)] = (out.get(tuple(e), 0) - lam) % P
        return out
    def J(d):   # generators of J^d grouped by class
        g = defaultdict(list)
        for m in monos(d - 5):
            for i in range(6):
                v = partial(i, m)
                g[cls(next(iter(v)))].append(v)
        return g
    J6, J18 = J(6), J(18)
    S6 = defaultdict(list)
    for a in monos(6): S6[cls(a)].append(a)
    total_ker = 0; ker_monos = 0
    target = set()
    for i, j, k in itertools.permutations(range(6), 3):
        a = [0] * 6; a[i] += 3; a[j] += 2; a[k] += 1; target.add(tuple(a))
    for c, mons in S6.items():
        _, piv18 = rank_mod(J18.get(c, []))
        r6, piv6 = rank_mod(J6.get(c, []))
        # dim{A in S6_c : Pi^2 A in J18}: count via quotient
        # rank of (J18 + Pi^2 S6_c) - rank J18 = dim S6_c - dim{A : Pi^2 A in J18}
        rk18 = len(piv18)
        allrows = list(J18.get(c, [])) + [{tuple(x + 2 for x in a): 1} for a in mons]
        rkall, _ = rank_mod(allrows)
        dimpre = len(mons) - (rkall - rk18)
        total_ker += dimpre - r6
        for a in mons:
            if a in target and in_span({tuple(x + 2 for x in a): 1}, piv18) and not in_span({a: 1}, piv6):
                ker_monos += 1
    return total_ker, ker_monos

def dimR(d, lam, s5):
    pass

if __name__ == '__main__':
    # sqrt(5) mod P for lam' = 24 sqrt5
    r5 = next(x for x in range(2, P) if x * x % P == 5) if pow(5, (P - 1) // 2, P) == 1 else None
    tests = [('psi=5/3: lam=10, s=+1', 10, 1), ('w=-(3/4)^6: lam\'=8, s=-1', 8, P - 1), ('generic lam=7', 7, 1),
             ('generic lam=123457', 123457, 1), ('Fermat lam=0', 0, 1)]
    if r5: tests.append(('w=-1/80^3: lam\'=24 sqrt5, s=-1', 24 * r5 % P, P - 1))
    else: print('5 not a square mod P; skip sqrt5 test')
    # invariants of degree 12
    inv12 = [a for a in monos(12) if cls(a) == cls((2,) * 6)]
    print('G-invariant monomials of degree 12:', len(inv12))
    for name, lam, s5 in tests:
        k, km = run(lam % P, s5)
        print(name, ': dim ker(Pi^2 : R^6 -> R^18) =', k, '; of the 120 monomials x_i^3x_j^2x_k in kernel & nonzero in R:', km)
