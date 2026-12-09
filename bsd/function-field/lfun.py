"""L-function of E: y^2 = x^3 + A(s)x + B(s) over F_p(s) (p>=5), via Euler product.
Model assumed minimal of height chi (deg A <= 4chi, deg B <= 6chi).
Usage: from lfun import Lpoly; Lpoly(Acoeffs, Bcoeffs, p, chi)
"""
import itertools, cypari2
pari = cypari2.Pari(); pari.allocatemem(2*10**9)

def irreducibles(p, d):
    for v in itertools.product(range(p), repeat=d):
        pol = pari(f"Mod(1,{p})*(s^{d}+Polrev({list(v)},s))")
        if pari.polisirreducible(pol):
            yield pol

def fibre(A, B, p, v_pol):
    """valuations of A,B,Delta at the place v_pol (pari poly mod p) -> Kodaira data"""
    def val(P):
        P = pari(P)
        if P == 0: return 99
        return int(pari.valuation(P, v_pol))
    a, b = val(A), val(B)
    D = pari(f"4*({A})^3+27*({B})^2")
    dl = val(D)
    return a, b, dl

def kodaira(a, b, dl):
    if dl == 0: return 'I0', 0
    if a == 0 and b == 0: return f'I{dl}', 1      # multiplicative
    if a >= 4 and b >= 6: return 'nonmin', None
    tab = {2:'II',3:'III',4:'IV',6:'I0*',8:'IV*',9:'III*',10:'II*'}
    if dl in tab and not (a>=2 and b>=3 and dl>6): return tab[dl], 2
    return f'I{dl-6}*', 2

def bad_places(Apol, Bpol, p, chi):
    """list of (pi or 'inf', deg, kodaira, f)"""
    D = pari(f"Mod(1,{p})*(4*({Apol})^3+27*({Bpol})^2)")
    out = []
    fa = pari.factor(D)
    for i in range(int(pari.matsize(fa)[0])):
        pi = fa[0][i]
        a, b, dl = fibre(f"Mod(1,{p})*({Apol})", f"Mod(1,{p})*({Bpol})", p, pi)
        k, f = kodaira(a, b, dl)
        out.append((pi, int(pari.poldegree(pi)), k, f))
    # infinity
    Ai = pari(f"Mod(1,{p})*substpol(s^{4*chi}*subst({Apol},s,1/s),s,s)")
    Bi = pari(f"Mod(1,{p})*s^{6*chi}*subst({Bpol},s,1/s)")
    a, b, dl = fibre(str(Ai), str(Bi), p, pari(f"Mod(1,{p})*s"))
    k, f = kodaira(a, b, dl)
    if f: out.append(('inf', 1, k, f))
    return out, str(Ai), str(Bi)

def a_v(Apol, Bpol, pi, p):
    d = int(pari.poldegree(pi))
    g = pari.ffgen(pi, 'u')
    a4 = pari.subst(pari.lift(pari(f"Mod(1,{p})*({Apol})")), 's', g)
    b6 = pari.subst(pari.lift(pari(f"Mod(1,{p})*({Bpol})")), 's', g)
    if 4*a4**3 + 27*b6**2 != 0:
        E = pari.ellinit([a4, b6], g)
        return d, p**d + 1 - int(pari.ellcard(E)), True
    # singular: a = -sum chi(f(x))
    q = p**d; z = pari.ffprimroot(g); S = 0; x = 0*g
    vals = [b6] ; xx = z**0
    for _ in range(q-1):
        vals.append(xx**3 + a4*xx + b6); xx *= z
    for v in vals:
        if v != 0: S += 1 if pari.issquare(v) else -1
    return d, -S, False

def Lpoly(Apol, Bpol, p, chi, verbose=True):
    bad, Ai, Bi = bad_places(Apol, Bpol, p, chi)
    cond = sum(d*f for (_, d, k, f) in bad if f)
    N = cond - 4
    if verbose: print('bad fibres:', [(str(pi), k) for pi, d, k, f in bad], 'deg cond', cond, 'deg L', N)
    D = N//2 + 1
    c = [0]*(D+1)
    places = []
    for d in range(1, D+1):
        for pi in irreducibles(p, d): places.append((Apol, Bpol, pi))
    places.append((Ai, Bi, pari(f"Mod(1,{p})*s")))
    for (A_, B_, pi) in places:
        d, a, good = a_v(A_, B_, pi, p)
        s0, s1 = 2, a
        for m in range(1, D//d + 1):
            sm = s1 if m == 1 else (a*s1 - (p**d)*s0 if good else a**m)
            if m > 1 and good: s0, s1 = s1, sm
            c[d*m] += d*sm
    # power series exp(sum c_n T^n / n)
    T = pari('T')
    logL = sum(pari(c[n])/n * T**n for n in range(1, D+1)) + pari(f'O(T^{D+1})')
    L = pari.exp(logL)
    b = [pari.polcoef(L, k, 'T') for k in range(D+1)]
    q = p
    res = {}
    for eps in (1, -1):
        coeffs = [None]*(N+1)
        ok = True
        for k in range(D):
            coeffs[k] = b[k]
        for k in range(N+1):
            if coeffs[k] is None:
                coeffs[k] = eps * pari(q)**(2*k-N) * coeffs[N-k]
            elif N-k < len(b) and k <= N-k:
                pass
        # consistency on overlapping coefficient D (if D <= N)
        if D <= N:
            if coeffs[D] != b[D]: ok = False
        if ok:
            res[eps] = sum(coeffs[k]*T**k for k in range(N+1))
    return res, bad, N

def ord_at(L, p):
    T = pari('T'); r = 0
    while pari.subst(L, 'T', pari(1)/p) == 0:
        L = pari(L) / (1 - p*T); r += 1
        L = pari.simplify(L)
    return r
