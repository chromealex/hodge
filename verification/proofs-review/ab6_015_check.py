# Reviewer (independent) check of AB6-015 (main 989f56a): tau'^2, signatures, Hodge lines & decomposability for n=15, 24.
import math, cmath, itertools, sympy as sp
from itertools import product
x, t, lam = sp.symbols('x t lam')
def units(n): return [u for u in range(1, n) if math.gcd(u, n) == 1]
def tau_sq(n, k, a):
    a0, a1, a2, a3 = a
    assert (a2 - k*a1) % n == 0 and (a3 - k*a0) % n == 0 and sum(a) % n == 0
    f = x**a0*(x-1)**a1*(x-t)**a2
    Ex = -(a0+a1+a2+k*a0); E1 = a2-k*a1; Et = a1-k*a2
    assert Ex % n == 0 and E1 % n == 0 and Et % n == 0
    R = lam*x**(Ex//n)*(x-1)**(E1//n)*(x-t)**(Et//n)
    assert sp.simplify(R**n/(f.subs(x, t/x)/f**k) - lam**n/((-1)**(a1+a2)*t**(a0+a2))) == 0
    m = (k*k-1)//n
    g = sp.simplify(R.subs(x, t/x)*R**k*f**m)
    assert sp.diff(g, x) == 0 or sp.simplify(sp.diff(g, x)) == 0
    # numeric: lam = principal n-th root of A at t0; s = arg(g)/(2pi/n)
    t0 = sp.Rational(237, 100) + sp.Rational(61, 100)*sp.I
    A = complex(((-1)**(a1+a2)*t**(a0+a2)).subs(t, t0))
    l0 = A**(1/n)
    val = complex(g.subs({lam: l0, t: t0}))
    s = round(cmath.phase(val)/(2*math.pi/n)) % n
    assert abs(val - cmath.exp(2j*math.pi*s/n)) < 1e-9
    d = math.gcd(1+k, n)
    return s, d, s % d == 0
def sig(n, a, j):  # Chevalley-Weil: h^{1,0} of eigenspace j (one convention)
    return sum((j*ai) % n for ai in a)//n - 1
fams = {(15,4):[(1,5,5,4)], (24,5):[(1,3,15,5),(1,15,3,5)], (24,7):[(1,2,14,7),(1,8,8,7),(1,14,2,7),(1,20,20,7)],
        (24,11):[(1,3,9,11),(1,9,3,11),(1,15,21,11),(1,21,15,11)], (30,19):[(1,2,8,19),(2,25,25,8)], (20,9):[(1,5,5,9),(1,15,15,9)],
        (16,7):[(1,3,5,7),(1,5,3,7)]}
for (n, k), L in fams.items():
    for a in L:
        s, d, ok = tau_sq(n, k, a)
        U = units(n); cos = sorted({tuple(sorted({j, j*k % n})) for j in U})
        sg = {c: (sig(n, a, c[0]), sig(n, a, c[1])) for c in cos}
        print(f'n={n} k={k} a={a}: tau^2=zeta^{s}, gcd(1+k,n)={d}, splits={ok}; coset h10:', sg)
# ---- Hodge lines and decomposability (own implementation; two criteria)
def hodge_count(n, a, general=False):
    U = units(n); q = lambda c, u: sum((u*x) % n for x in c)
    alphas = [tuple(j*x % n for x in a) for j in U]
    curves = [(b0, b1, (-b0-b1) % n) for b0 in range(1, n) for b1 in range(1, n) if (b0+b1) % n]
    # precompute per-unit sums
    qa = {al: [q(al, u) for u in U] for al in alphas}; qc = {c: [q(c, u) for u in U] for c in curves}
    # Hodge (2,2) on F2 x F1 x F1: sum of <u c>/n over 10 entries = 5 for all u
    by = {}
    for c in curves: by.setdefault(tuple(qc[c]), []).append(c)
    nh = nd = 0; bad = []
    for al in alphas:
        for key_b, Bs in by.items():
            need = tuple(5*n - qa[al][i] - key_b[i] for i in range(len(U)))
            Gs = by.get(need, [])
            for b in Bs:
                for g in Gs:
                    nh += 1
                    if dec(n, U, al, b, g): nd += 1
                    elif len(bad) < 3: bad.append((al, b, g))
    return nh, nd, bad
def is_hodge_block(n, U, blk):
    return len(blk) % 2 == 0 and sum(blk) % n == 0 and all(sum((u*x) % n for x in blk) == n*len(blk)//2 for u in U)
def dec(n, U, al, b, g):
    # criterion (A) (as in the dossier, own code): SK split of al into two curve chars, then pair the 4 curve chars
    # into two Hodge blocks of length 6 that are divisor classes on F1 x F1 (complementary types for all u)
    for (i, j), (k_, l) in [((0,1),(2,3)), ((0,2),(1,3)), ((0,3),(1,2))]:
        s = (al[i]+al[j]) % n
        if not s: continue
        c1 = (al[i], al[j], (-s) % n); c2 = (al[k_], al[l], s)
        ch = [c1, c2, b, g]
        for p in [((0,1),(2,3)), ((0,2),(1,3)), ((0,3),(1,2))]:
            if all(is_hodge_block(n, U, ch[x]+ch[y]) for x, y in p): return True
    return False
for (n, k), a in [((15,4),(1,5,5,4)), ((24,5),(1,3,15,5)), ((24,7),(1,2,14,7)), ((24,11),(1,3,9,11))]:
    print(f'n={n} k={k} a={a}: Hodge lines / decomposable:', hodge_count(n, a), flush=True)
for (n, k), a in [((16,7),(1,3,5,7)), ((20,9),(1,5,5,9)), ((20,9),(1,15,15,9)), ((30,19),(1,2,8,19)), ((30,19),(2,25,25,8))]:
    print(f'n={n} k={k} a={a}: Hodge lines / decomposable:', hodge_count(n, a), flush=True)
