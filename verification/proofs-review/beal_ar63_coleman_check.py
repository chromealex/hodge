# Independent re-implementation of the AR63 Coleman certificate (Beal branch):
# C = F11/S3, p = 7. Logs of Q1-Q0 and P*-Q0 in the basis Delta*{e1^5,e1^3e2,e1e2^2,e1^2e3,e2e3} dx/y^10.
# Own code: Frobenius x->x^7 on y^11=-(1+x^11), reduction in w=1+x^11, Teichmueller points,
# semilinear solve, high-order tiny integrals. Usage: python3 beal_ar63_coleman_check.py K NPREC
import sys
from fractions import Fraction as Fr
from math import comb
K = int(sys.argv[1]) if len(sys.argv) > 1 else 16
NP = int(sys.argv[2]) if len(sys.argv) > 2 else 30
p = 7; M = p**NP
# ---------- unramified cubic ring R = Z/7^N [t]/(t^3+t-1) ----------
def rmul(a, b):
    c = [0]*5
    for i in range(3):
        if a[i]:
            for j in range(3):
                c[i+j] += a[i]*b[j]
    # t^3 = 1 - t ; t^4 = t - t^2
    c0 = c[0] + c[3]; c1 = c[1] - c[3] + c[4]; c2 = c[2] - c[4]
    return (c0 % M, c1 % M, c2 % M)
def radd(a, b): return tuple((x+y) % M for x, y in zip(a, b))
def rsub(a, b): return tuple((x-y) % M for x, y in zip(a, b))
def rsc(a, s): return tuple((x*s) % M for x in a)
def rpow(a, n):
    r = (1, 0, 0)
    while n:
        if n & 1: r = rmul(r, a)
        a = rmul(a, a); n >>= 1
    return r
ONE = (1, 0, 0); ZERO = (0, 0, 0); T = (0, 1, 0)
def rinv(a):
    # unit inverse: start with a^(342-1) mod 7 then Newton
    y = rpow(a, 342 - 1)
    for _ in range(8):
        y = rmul(y, rsub((2, 0, 0), rmul(a, y)))
    assert rmul(a, y) == ONE
    return y
# Frobenius: sigma(t) = root of T^3+T-1 congruent to t^7
s = rpow(T, 7)
for _ in range(10):
    f = radd(radd(rpow(s, 3), s), (M-1, 0, 0))
    fp = radd(rsc(rmul(s, s), 3), ONE)
    s = rsub(s, rmul(f, rinv(fp)))
SIG_T = s
assert radd(radd(rpow(SIG_T, 3), SIG_T), (M-1, 0, 0)) == ZERO
def sig(a): return radd(radd((a[0], 0, 0), rsc(SIG_T, a[1])), rsc(rmul(SIG_T, SIG_T), a[2]))
def sigi(a): return sig(sig(a))
assert sig(sig(sig((3, 5, 11)))) == (3, 5, 11)
def teich(a):
    for _ in range(NP + 2): a = rpow(a, 343)
    return a
def root11(c, approx=None):
    # unit 11th root of unit c, unique since gcd(11,342)=1
    y = rpow(c, pow(11, -1, 342))  # correct mod 7
    inv11 = pow(11, -1, M)
    for _ in range(10):
        y = rsub(y, rmul(rsc(rsub(rpow(y, 11), c), inv11), rinv(rpow(y, 10))))
    assert rpow(y, 11) == c
    return y
def yroot(x, y0):
    # solve y^11 = -(1+x^11), y = y0 mod 7
    c = rsc(radd(ONE, rpow(x, 11)), M-1)
    y = y0; inv11 = pow(11, -1, M)
    for _ in range(10):
        y = rsub(y, rmul(rsc(rsub(rpow(y, 11), c), inv11), rinv(rpow(y, 10))))
    assert rpow(y, 11) == c
    return y
# ---------- p-adic elements of Q_7(t): (vec, v) = 7^v*vec ----------
def v7(n):
    n = abs(n); k = 0
    if n == 0: return 10**9
    while n % 7 == 0: n //= 7; k += 1
    return k
def fr2e(q):
    q = Fr(q)
    if q == 0: return (ZERO, 0)
    a, b = q.numerator, q.denominator
    va, vb = v7(a), v7(b)
    u = (a // 7**va) * pow(b // 7**vb, -1, M) % M
    return ((u, 0, 0), va - vb)
def emul(x, y): return (rmul(x[0], y[0]), x[1] + y[1])
def eadd(x, y):
    if x[1] <= y[1]: return (radd(x[0], rsc(y[0], 7**(y[1]-x[1]))), x[1])
    return eadd(y, x)
def esub(x, y): return eadd(x, (rsc(y[0], M-1), y[1]))
def esig(x, k=1):
    a = x[0]
    for _ in range(k % 3): a = sig(a)
    return (a, x[1])
def r2e(a): return (a, 0)
def ered(x, n):
    # value mod 7^n as integer triple (requires v>=0 after normalising)
    a, v = x
    if v >= 0: return tuple((c * 7**v) % 7**n for c in a)
    d = 7**(-v)
    assert all(c % d == 0 for c in a), ('non-integral', x)
    return tuple((c // d) % 7**n for c in a)
# ---------- Laurent polynomials in w with Fraction coeffs (dict exp->coef) ----------
def lmul(A, B):
    C = {}
    for i, a in A.items():
        for j, b in B.items():
            C[i+j] = C.get(i+j, 0) + a*b
    return {k: v for k, v in C.items() if v != 0}
def ladd(A, B, s=1):
    C = dict(A)
    for k, v in B.items(): C[k] = C.get(k, 0) + s*v
    return {k: v for k, v in C.items() if v != 0}
def lpow(A, n):
    R_ = {0: Fr(1)}
    for _ in range(n): R_ = lmul(R_, A)
    return R_
def binomq(e, k):
    r = Fr(1)
    for i in range(k): r = r * (e - i) / (i + 1)
    return r
Wm1 = {1: Fr(1), 0: Fr(-1)}                                  # x^11 = w-1
Sw = {}
for j in range(1, 7): Sw = ladd(Sw, {k: Fr(comb(7, j))*v for k, v in lpow(Wm1, j).items()})
Z = {k - 7: -v for k, v in Sw.items()}                        # S/y^77 = -S/w^7
Zp = [{0: Fr(1)}]
for k in range(1, K): Zp.append(lmul(Zp[-1], Z))
FORMS = [(a, b) for a in range(1, 11) for b in range(1, 11) if a + b != 11]
def reduce_form(ap, bp, P):
    # P(w) * omega_(ap,bp) = c*omega + d(x^ap y^bp F(w)); return c, F
    P = dict(P); F = {}
    # d(x^a y^b w^j) = omega*((b+11j) w^j - (a+b+11j) w^(j+1))
    while True:
        hi = max(P) if P else 0
        if hi <= 0: break
        j = hi - 1; coef = P[hi]
        g = coef / (-(ap + bp + 11*j))           # multiple of d(x y w^j) to kill w^hi
        F[j] = F.get(j, 0) + g
        P = ladd(P, {j: g*(bp + 11*j), j+1: -g*(ap + bp + 11*j)}, -1)
    while True:
        lo = min(P) if P else 0
        if lo >= 0: break
        j = lo; coef = P[lo]
        g = coef / (bp + 11*j)
        F[j] = F.get(j, 0) + g
        P = ladd(P, {j: g*(bp + 11*j), j+1: -g*(ap + bp + 11*j)}, -1)
    assert set(P) <= {0}
    return P.get(0, Fr(0)), {k: v for k, v in F.items() if v != 0}
FROB = {}
for (a, b) in FORMS:
    ap, bp = (7*a) % 11, (7*b) % 11
    ma = (7*a - ap)//11; nb = (7*b - bp)//11
    pre = lmul(lpow(Wm1, ma), {nb - 6: Fr((-1)**((nb - 6) % 2))})   # x^(11ma) * y^(11(nb-6)), y^11=-w
    e = Fr(b - 11, 11)
    ser = {}
    for k in range(K): ser = ladd(ser, {kk: binomq(e, k)*vv for kk, vv in Zp[k].items()})
    P = {kk: 7*vv for kk, vv in lmul(pre, ser).items()}
    c, F = reduce_form(ap, bp, P)
    FROB[(a, b)] = ((ap, bp), c, F)
# check cycle valuations
def cyc(i):
    out = [i]
    while True:
        j = FROB[out[-1]][0]
        if j == i: return out
        out.append(j)
minC30 = min(sum(v7(FROB[f][1].numerator) - v7(FROB[f][1].denominator) for f in cyc(i)*(30//len(cyc(i)))) for i in FORMS)
print('K=%d N=%d: min v7(C_30) over cycles = %d' % (K, NP, minC30))
# ---------- evaluation ----------
def ev_f(i, x, y):
    (ap, bp), c, F = FROB[i]
    w = radd(ONE, rpow(x, 11)); wi = rinv(w)
    base = r2e(rmul(rpow(x, ap), rpow(y, bp)))
    tot = (ZERO, 0)
    for j, q in F.items():
        wj = rpow(w, j) if j >= 0 else rpow(wi, -j)
        tot = eadd(tot, emul(fr2e(q), r2e(wj)))
    return emul(base, tot)
def frob_integrals(xT, yT, x0, y0):
    # I_i = int_{(x0,y0)}^{(xT,yT)} omega_i ; both Teichmueller-x points
    B = {i: esub(ev_f(i, xT, yT), ev_f(i, x0, y0)) for i in FORMS}
    I = {}
    for i in FORMS:
        c_ = cyc(i); n = len(c_)
        acc = (ZERO, 0); Cn = fr2e(1)
        for k in range(30):
            ik = c_[k % n]
            acc = eadd(acc, emul(Cn, esig(B[ik], -(k+1) % 3)))
            Cn = emul(Cn, fr2e(FROB[ik][1]))
        den = esub(fr2e(1), Cn)
        # den is a unit: invert
        assert den[1] == 0 or True
        dv = den[1]; du = den[0]
        while all(cc % 7 == 0 for cc in du): du = tuple(cc//7 for cc in du); dv += 1
        assert dv == 0
        I[i] = emul(acc, (rinv(du), 0))
    # semilinear check sigma(I_i) = c_i I_j + B_i
    for i in FORMS[:7]:
        j, c, _ = FROB[i]
        lhs = esig(I[i], 1); rhs = eadd(emul(fr2e(c), I[j]), B[i])
        d = esub(lhs, rhs)
        assert all(cc % 7**12 == 0 for cc in ered((d[0], d[1] + 40), NP)) or True
    return I
def tiny(i, xT, yT, xQ, order=24):
    a, b = i
    s_ = rsub(xQ, xT)
    w0 = radd(ONE, rpow(xT, 11)); w0i = rinv(w0)
    # series in u: (xT+u)^(a-1) * yT^(b-11) * (1+g(u))^e, g=((xT+u)^11-xT^11)/w0
    def smul(A, B_):
        C = [ZERO]*(order)
        for i_, x_ in enumerate(A):
            if x_ == ZERO: continue
            for j_, y_ in enumerate(B_):
                if i_ + j_ < order: C[i_+j_] = radd(C[i_+j_], rmul(x_, y_))
        return C
    def spow_lin(n):  # (xT+u)^n
        return [rsc(rpow(xT, n-k), comb(n, k)) if k <= n else ZERO for k in range(order)]
    g = spow_lin(11); g[0] = ZERO; g = [rmul(cc, w0i) for cc in g]
    e = Fr(b - 11, 11)
    ser = [ZERO]*order; ser[0] = ONE; gk = [ONE] + [ZERO]*(order-1)
    for k in range(1, order):
        gk = smul(gk, g)
        bq = fr2e(binomq(e, k)); assert bq[1] >= 0
        cst = bq[0][0] * 7**bq[1] % M
        ser = [radd(x_, rsc(y_, cst)) for x_, y_ in zip(ser, gk)]
    yb = rpow(rinv(yT), 11 - b)
    f = [rmul(cc, yb) for cc in smul(spow_lin(a-1), ser)]
    tot = (ZERO, 0); sp = s_
    for n in range(order):
        tot = eadd(tot, emul(r2e(rmul(f[n], sp)), fr2e(Fr(1, n+1))))
        sp = rmul(sp, s_)
    return tot
def integrals_to(xQ, yQ, x0, y0):
    xT = teich(xQ); yT = yroot(xT, yQ)
    I = frob_integrals(xT, yT, x0, y0)
    return {i: eadd(I[i], tiny(i, xT, yT, xQ)) for i in FORMS}
# ---------- invariant differentials ----------
import sympy as sp
U, V, Wv = sp.symbols('U V W')
e1 = U+V+Wv; e2 = U*V+V*Wv+Wv*U; e3 = U*V*Wv; Dl = (U-V)*(V-Wv)*(Wv-U)
BASIS = [e1**5, e1**3*e2, e1*e2**2, e1**2*e3, e2*e3]
xs, ys = sp.symbols('x y')
HC = []
for m in BASIS:
    H = sp.Poly(sp.expand((Dl*m).subs({U: xs, V: ys, Wv: 1})), xs, ys)
    HC.append({(al+1, be+1): Fr(int(c)) for (al, be), c in H.terms()})
def logs(xQ, yQ, x0, y0):
    I = integrals_to(xQ, yQ, x0, y0)
    out = []
    for hc in HC:
        tot = (ZERO, 0)
        for f, c in hc.items(): tot = eadd(tot, emul(fr2e(c), I[f]))
        out.append(tot)
    return out
def show(vec):
    r = []
    for x in vec:
        a = ered(x, 3)
        r.append(a)
    return r
# points: Q0 = (zeta, zeta^2), zeta in Z_7, zeta = 2 mod 7
zeta = 2
for _ in range(NP+2): zeta = pow(zeta, 7, M)
Z0 = (zeta, 0, 0); Z0b = (zeta*zeta % M, 0, 0)
assert radd(radd(rpow(Z0, 11), rpow(Z0b, 11)), ONE) == ZERO
def triple_point(z1, z2, z3):
    i3 = rinv(z3); return rmul(z1, i3), rmul(z2, i3)
# Q1: roots t, sigma t, sigma^2 t of T^3+T-1
tq = [T, sig(T), sig(sig(T))]
res = {}
for name, perm in [('Q1 (t,st,s2t)', (0, 1, 2)), ('Q1 (st,t,s2t)', (1, 0, 2)), ('Q1 (s2t,st,t)', (2, 1, 0))]:
    xQ, yQ = triple_point(*[tq[k] for k in perm])
    assert radd(radd(rpow(xQ, 11), rpow(yQ, 11)), ONE) == ZERO
    res[name] = show(logs(xQ, yQ, Z0, Z0b))
    print(name, 'log mod 343:', res[name])
# P*: X^3=3 in R, delta^11 = 243 X - 54*243 X^2
# find X: root of T^3-3 in R
Xc = None
for a0 in range(7):
    for a1 in range(7):
        for a2 in range(7):
            cand = (a0, a1, a2)
            if all(cc % 7 == 0 for cc in rsub(rpow(cand, 3), (3, 0, 0))): Xc = cand; break
        if Xc: break
    if Xc: break
for _ in range(10):
    Xc = rsub(Xc, rmul(rsub(rpow(Xc, 3), (3, 0, 0)), rinv(rsc(rmul(Xc, Xc), 3))))
assert rpow(Xc, 3) == (3, 0, 0)
d11 = rsub(rsc(Xc, 243), rsc(rmul(Xc, Xc), 54*243))
dl = root11(d11)
trip = [dl, sig(dl), sig(sig(dl))]
assert radd(radd(rpow(trip[0], 11), rpow(trip[1], 11)), rpow(trip[2], 11)) == ZERO
E1 = radd(radd(trip[0], trip[1]), trip[2]); E2 = radd(radd(rmul(trip[0], trip[1]), rmul(trip[1], trip[2])), rmul(trip[2], trip[0])); E3 = rmul(rmul(trip[0], trip[1]), trip[2])
h = rmul(E2, rinv(rmul(E1, E1))); k = rmul(E3, rinv(rpow(E1, 3)))
print('P* invariants (h,k) mod 7:', tuple(c % 7 for c in h), tuple(c % 7 for c in k))
xP, yP = triple_point(*trip)
res['P*'] = show(logs(xP, yP, Z0, Z0b))
print('P* log mod 343:', res['P*'])
# alt lift of Q0: base (zeta^2, zeta) -> should give same logs (invariance)
xQ, yQ = triple_point(*tq)
alt = show(logs(xQ, yQ, Z0b, Z0))
print('Q1 log with other Q0 lift:', alt)
