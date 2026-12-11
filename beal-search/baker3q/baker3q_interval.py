#!/usr/bin/env python3
"""
baker3q_interval.py -- rigorous (interval-arithmetic) re-verification of BAKER3Q.

Everything that baker3q.py does in IEEE doubles is redone here with
  * exact rationals (flint.fmpq) for all parameters, integer parts and every
    polynomial / rational inequality, and
  * ball arithmetic (flint.arb / acb, 256 bits) for all transcendental quantities
    (pi, log, sqrt, cube roots, heights, Arg beta2, the logs in (2.8) and in Gouillon's (2)).
A comparison is accepted only when it is *certain* for the balls involved.

"For all t >= t0" is proved, not sampled:
  * every integer-parameter condition of the kit ((2.7) RST >= N, (2.9)-(2.13)) and of
    Gouillon's (1) is reduced to  p(t) > 0 (or >= 0) on [t0, oo)  for an explicit polynomial p
    with rational coefficients, and this is certified by expanding p(t0 + s) (Taylor shift):
    all coefficients >= 0 and the constant one > 0 (resp. >= 0);
  * conditions whose left side is nondecreasing in t (card conditions (2.10), Gouillon (C3))
    are checked exactly at t0;
  * (2.8) and Gouillon's (2) are bounded by explicit linear functions of t (each bound valid
    for all t >= t0, see the comments), and "linear >= linear on [t0,oo)" is certified by
    slope comparison + comparison at t0;
  * every final bound has the form 3*(c + d(t)/t) with d(t)/t nonincreasing, so it is
    evaluated at t0.
The parameter choices (rho, L, m, chi, Gouillon's kappa, R_i, x3, ...) are read from the
float runs baker3q_t0_log5.out / baker3q_t0_log1e5.out; they are only *choices* and are
re-validated here from scratch. The a-priori bound q_up is propagated rigorously: Matveev ->
iteration 1 -> ... -> iteration 4, each step using the rigorous bound of the previous one.

Literature statements used (checked against the primary sources, see BAKER3Q.md "Rigour status"):
  * Laurent, Acta Arith. 133 (2008), Corollary 1 (general complex case), Table 1 constants C1(m);
    we use h = max{log b' + 0.38, m/D, 1}, which is larger (= weaker) than the published 0.21.
  * Gouillon, JTNB 18 (2006), Theorem 2.1 with V = (1/4)(1 - 1/(L+1) + sqrt(1 - 2/(L+1)))(K+2)(L+1) log E.
  * Mignotte-Voutier, Math. Comp. 93 (2024) / arXiv:2205.08899v3, Theorem 2.1, Lemma 3.5(b).
  * Matveev via Mignotte-Voutier Thm 3.1 (and Bennett-Siksek form; the larger constant is used).

Usage:  python3 baker3q_interval.py > baker3q_interval.out     (about 5-10 minutes)
"""
import ast, os, re, sys, time
from fractions import Fraction
from flint import arb, acb, fmpq, fmpz, ctx

ctx.prec = 256
HERE = os.path.dirname(os.path.abspath(__file__))
T_START = time.time()

# ---------------------------------------------------------------------------
# helpers
# ---------------------------------------------------------------------------
def Q(x):
    """exact rational from int / str / float (floats are converted exactly)."""
    if isinstance(x, fmpq):
        return x
    if isinstance(x, float):
        f = Fraction(x)
        return fmpq(f.numerator, f.denominator)
    if isinstance(x, str):
        f = Fraction(x)
        return fmpq(f.numerator, f.denominator)
    return fmpq(x)

def A(x):
    """ball containing x (x rational or arb)."""
    return x if isinstance(x, arb) else arb(x)

def _exact(u):
    m, e = u.mid().man_exp()
    return fmpq(m) * fmpq(fmpz(2) ** e) if e >= 0 else fmpq(m, fmpz(2) ** (-e))

DEN = fmpz(2) ** 64
def up(x):
    """rational upper bound (denominator 2^64) for every point of the ball x."""
    v = _exact(A(x).upper())
    return fmpq((v * DEN).ceil(), DEN)

def lo(x):
    v = _exact(A(x).lower())
    return fmpq((v * DEN).floor(), DEN)

def amax(*xs):
    """ball enclosing max of balls"""
    r = A(xs[0])
    for y in xs[1:]:
        y = A(y)
        r = (r + y + abs(r - y)) / 2
    return r

def fl(x):
    """exact floor of a rational"""
    return int(Q(x).floor())

def ce(x):
    return int(Q(x).ceil())

class Fail(Exception):
    pass

def cert(cond, msg):
    if cond is not True:
        raise Fail(msg)

def tofloat(x):
    x = Q(x)
    return int(x.p) / int(x.q)

def ff(x):
    """float of the midpoint of a ball (display only)"""
    return tofloat(_exact(A(x).mid()))

def sci(x, d=5):
    return f"{tofloat(_exact(A(x).upper()) if isinstance(x, arb) else x):.{d}e}"

# polynomials in t: list of fmpq, index = degree
def padd(*ps):
    n = max(len(p) for p in ps)
    return [sum((p[i] if i < len(p) else fmpq(0)) for p in ps) for i in range(n)]

def pmul(*ps):
    r = [fmpq(1)]
    for p in ps:
        out = [fmpq(0)] * (len(r) + len(p) - 1)
        for i, a in enumerate(r):
            for j, b in enumerate(p):
                out[i + j] += a * b
        r = out
    return r

def psc(c, p):
    return [Q(c) * a for a in p]

def peval(p, t):
    return sum(a * Q(t) ** i for i, a in enumerate(p))

def taylor(p, t0):
    """coefficients of p(t0 + s) in s (repeated synthetic division by t - t0)"""
    t0 = Q(t0)
    c = list(p)
    out = []
    while c:
        n = len(c) - 1
        b = [fmpq(0)] * n
        acc = fmpq(0)
        for i in range(n, 0, -1):
            acc = acc * t0 + c[i]
            b[i - 1] = acc
        out.append(acc * t0 + c[0])
        c = b
    return out

def pos_on_ray(p, t0, strict=True, what=""):
    """certify p(t) > 0 (strict) or >= 0 for all real t >= t0 via Taylor shift."""
    co = taylor(p, t0)
    ok = all(c >= 0 for c in co[1:]) and (co[0] > 0 if strict else co[0] >= 0)
    cert(ok, f"polynomial condition failed on [t0,oo): {what}  taylor={[tofloat(c) for c in co]}")
    return co

def log_(x):
    return A(x).log()

# ---------------------------------------------------------------------------
# 1. constants
# ---------------------------------------------------------------------------
out_lines = []
def pr(*a):
    s = " ".join(str(x) for x in a)
    print(s)
    sys.stdout.flush()

def hdr(s):
    pr("\n" + "=" * 78 + "\n" + s + "\n" + "=" * 78)

hdr("1. Constants in ball arithmetic (256 bits)")
PI = arb.pi()
th = arb(2).root(3)
s3t = arb(3).sqrt() * th
cert(1000 + 100 * s3t < 3125, "R > 10 argument")                      # => |x - omega theta| > 10
c_up = (PI * s3t / 3).log() + (1 + s3t / 10).log() / 3
arch = (10 / (10 - s3t)).log() / 3
eps = 1 + th + th * th
cert(abs((th - 1) * eps - 1) < arb("1e-60"), "(theta-1) eps = 1")
h2 = eps.log() / 2
w = acb(0, 2 * PI / 3).exp()
thc = acb(th)
e1 = acb(eps); e2 = 1 + w * thc + w * w * thc * thc; e3 = e2.conjugate()
b2 = e2 / e3
cert(abs(abs(b2) - 1) < arb("1e-60"), "|beta2| = 1")
phi2 = abs(b2.arg())
# minimal polynomial of beta2: prod over ordered pairs of distinct embeddings of eps
embs = [e1, e2, e3]
roots = [embs[i] / embs[j] for i in range(3) for j in range(3) if i != j]
poly = [acb(1)]
for r in roots:
    newp = [acb(0)] * (len(poly) + 1)
    for i, c in enumerate(poly):
        newp[i + 1] += c
        newp[i] -= c * r
    poly = newp
target = [1, 12, 51, -20, 51, 12, 1][::-1]   # constant term first
for c, tg in zip(poly, target):
    cert(abs(c - tg) < arb("1e-50"), "min poly of beta2")
# Mahler measure: roots of modulus > 1 are eps1/eps2, eps1/eps3 (|.| = eps^{3/2}); others have modulus <= 1
big = [r for r in roots if abs(r) > arb("1.5")]
small = [r for r in roots if abs(r) < arb("1.0001")]
cert(len(big) == 2 and len(small) == 4, "conjugate moduli of beta2")
for r in small:                       # those 4 have modulus <= 1: eps^{-3/2} (2 of them) or exactly 1 (e2/e3, e3/e2)
    cert(abs(r) < arb("0.2") or abs(abs(r) - 1) < arb("1e-60"), "small conjugates")
h2_check = sum((abs(r).log() for r in big), arb(0)) / 6
cert(abs(h2_check - h2) < arb("1e-60"), "h(beta2) = log(eps)/2")
pr("theta        =", th)
pr("sqrt3*theta  =", s3t)
pr("c_up         =", c_up)
pr("arch part    =", arch)
pr("eps          =", eps)
pr("h2 = h(beta2) =", h2)
pr("phi2 = |Arg beta2| =", phi2)
pr("min poly of beta2 = x^6+12x^5+51x^4-20x^3+51x^2+12x+1 (coefficients enclosed): OK; h(beta2) = log(eps)/2: OK")

QLO = fmpq(10 ** 6)
CUP, ARCH, H2, PHI2 = up(c_up), up(arch), up(h2), up(phi2)
H2lo = lo(h2)
PIup, PIlo = up(PI), lo(PI)
# |u_P| <= |u_B|/2 + RAT |u_C|   (|6j| <= 3q(1+phi2/(2pi)) + 0.09, q >= QLO)
RAT = up(3 * (1 + phi2 / (2 * PI))) + fmpq(1, 10 ** 6)

def Bm_of(qup):
    """upper bound for all |b_i| in the 3-log form: q, |k| <= (q-1)/2, |6j| <= 3(q + phi2 (q-1)/(2pi) + 0.03)"""
    return up(3 * (A(qup) + phi2 * (A(qup) - 1) / (2 * PI) + arb("0.03")))

# ---------------------------------------------------------------------------
# parameter choices from the float runs
# ---------------------------------------------------------------------------
def parse_out(path):
    its = []
    cur = None
    for line in open(path):
        mm = re.match(r"5\. Iteration (\d+):", line)
        if mm:
            cur = {"kit": {}}
            its.append(cur)
            continue
        if cur is None:
            continue
        mm = re.search(r"Gouillon Thm 2\.1\): q < \S+\s+params (\{.*\})", line)
        if mm:
            cur["goui"] = ast.literal_eval(mm.group(1))
        mm = re.search(r"kit, index3 = (\w): .*\(rho=([\d.]+), L=(\d+), m=(\d+), chi=([\d.]+),", line)
        if mm:
            cur["kit"][mm.group(1)] = dict(rho=mm.group(2), L=int(mm.group(3)), m=int(mm.group(4)), chi=mm.group(5))
    return its

# ---------------------------------------------------------------------------
# 2. Matveev (a priori bound)
# ---------------------------------------------------------------------------
def matveev_bound(T0):
    """Returns rational Q with: every solution (any k, j) has q < Q.
    q t/3 - c_up <= C D^2 A1 A2 A3 log(1.5 e D q log(eD)), A1 = 2t + 3h2 + 6arch/QLO >= 6 h(beta1), >= pi.
    Dividing by t, the right side /t is nonincreasing in t, so q <= f(q) := value at t0."""
    D, chi = 6, 2
    e = arb(1).exp()
    import math
    Cn = arb(16) / (6 * chi) * e ** 3 * (2 * 3 + 1 + 2 * chi) * 5 * arb(16) ** 4 * (e * 3 / 2) ** chi
    C0 = (e ** (arb("4.4") * 3 + 7) * arb(3) ** arb("5.5") * D ** 2 * (e * D).log()).log()
    C1kit = arb(5) * arb(16) ** 5 / (6 * chi) * e ** 3 * (7 + 2 * chi) * (3 * e / 2) ** chi * (arb("26.25") + (arb(D) ** 2 * (e * D).log()).log())
    CM = amax(Cn * C0, C1kit)
    A2_ = 6 * A(H2); A3_ = PI / 3
    A1t0 = 2 * A(T0) + 3 * h2
    cert(A1t0 > PI, "A1 >= |log beta1|")
    cert(A(fmpq(1, 2)) * A2_ / A1t0 <= 1, "B condition (beta2)")
    cert(A(Bm_of(fmpq(10) ** 16)) / fmpq(10) ** 16 * A3_ / A1t0 <= 1, "B condition (zeta)")
    slope_int = 3 * A(H2) + 6 * A(ARCH) / A(QLO)
    W0 = arb("1.5") * e * D * (e * D).log()
    def f(q):
        return 3 * (A(CUP) / A(T0) + CM * D ** 2 * A2_ * A3_ * (2 + slope_int / A(T0)) * (W0 * A(q)).log())
    lo_, hi_ = 1e3, 1e17
    for _ in range(200):
        mid = (lo_ * hi_) ** 0.5
        if ff(f(Q(mid))) < mid:
            hi_ = mid
        else:
            lo_ = mid
    Qb = Q(f"{hi_ * (1 + 1e-6):.6e}")
    cert(f(Qb) < A(Qb), "Matveev: f(Q) < Q")
    # f'(q) = 3 CM D^2 A2 A3 (2 + ...)/q < 1 for q >= Q  => q - f(q) increasing => no q >= Q
    cert(3 * CM * D ** 2 * A2_ * A3_ * (2 + slope_int / A(T0)) / A(Qb) < 1, "Matveev: f' < 1")
    pr(f"  Matveev constant C = max(C(3,2)C0, C1_kit) = {sci(CM)};  certified a-priori bound q < {sci(Qb)}")
    return Qb

# ---------------------------------------------------------------------------
# 3. Laurent 2008, Corollary 1 (general case) -- Table 1, C1(m)
# ---------------------------------------------------------------------------
LAURENT_C1 = {10: "32.3", 12: "29.9", 14: "28.2", 16: "26.9", 18: "26.0", 20: "25.2", 22: "24.5",
              24: "24.0", 26: "23.5", 28: "23.1", 30: "22.8"}
H_ADD = arb("0.38")   # published value 0.21 (Cor. 1); 0.38 is weaker, kept for consistency with baker3q.py

def laurent_cor(D, lA1, lA2, bp):
    """upper bound (ball) for -log|Lambda|: min over table of C1 D^4 h^2 logA1 logA2"""
    # returns a ball enclosing the value for ONE table entry (the one with the smallest midpoint);
    # the true minimum over the table is <= that value, so its upper end is a valid bound.
    best = None
    lb = A(bp).log()
    for mm, C in LAURENT_C1.items():
        h = amax(lb + H_ADD, arb(mm) / D, arb(1))
        v = arb(C) * D ** 4 * h * h * A(lA1) * A(lA2)
        if best is None or ff(v) < ff(best):
            best = v
    return best

def bound_j0(T0, qup):
    """k != 0, j = 0: Lambda = q Log beta1 + k Log beta2 (Laurent Cor. 1, D = 3)."""
    D = 3
    cP = A(H2) / 2 + A(ARCH) / A(QLO)
    lA2 = amax(A(H2), A(PHI2) / D, arb(1) / D)
    lA1 = amax(A(T0) / 3 + cP, PI / D, arb(1) / D)           # at t0; logA1(t)/t nonincreasing
    bp = A(qup) / (D * lA2) + A(qup) / (2 * D * lA1)          # b' nonincreasing in t
    lb = laurent_cor(D, lA1, lA2, bp)
    return up(3 * (A(CUP) + A(lb)) / A(T0))

# ---------------------------------------------------------------------------
# 4. Gouillon 2006, Theorem 2.1 (k = 0, j != 0), alpha1 = beta1, alpha2 = zeta6
# ---------------------------------------------------------------------------
def gouillon(T0, qup, prm, literal_ts=()):
    """The float search returns the *smallest* kappa passing its check (bisection), i.e. zero margin.
    We enlarge kappa by the first factor in KAPPA_BUMPS for which everything is certified."""
    last = None
    for bump in KAPPA_BUMPS:
        try:
            r = gouillon_one(T0, qup, prm, bump, literal_ts)
            r[1]["bump"] = bump
            return r
        except Fail as e:
            last = e
    raise last

KAPPA_BUMPS = [fmpq(1001, 1000), fmpq(101, 100), fmpq(105, 100), fmpq(12, 10)]

def gouillon_one(T0, qup, prm, bump, literal_ts=()):
    D = 3          # true D is 1 or 3; all D-dependence in Thm 2.1 is monotone (larger D = stronger hypotheses)
    lam = Q(prm["lam"]); L = prm["L"]; kap = Q(prm["kap"]) * bump; R1, R2, R3 = prm["R"]; x3 = Q(prm["x3"])
    cert(lam >= 1, "E >= e")
    lamA = A(lam)
    E = lamA.exp()
    Ac = up(2 + (E * PI + 6 * A(ARCH) / A(QLO)) / A(T0))     # a1 = Ac t >= E|Log beta1| + 6 h(beta1) for t >= t0
    a2 = up(E * PI / 3)
    Rs = R1 + R2 + R3
    cert(max(R1, R2, R3) < QLO, "R_i < q")
    sig = [kap / (R1 + 1), 3 * kap / L, 3 * kap * L / ((R3 + 1) * x3)]
    tau = [kap, kap * L / (3 * (R2 + 1)), kap * x3]
    sg, ta = sum(sig), sum(tau)
    T0 = Q(T0)
    cert(kap * T0 >= 2, "K >= 1")
    t = [fmpq(0), fmpq(1)]           # the polynomial t
    one = [fmpq(1)]
    # ---- (1): K = floor(kap t), S_i = ceil(sig_i t), T_i = ceil(tau_i t); K <= kap t, S_i >= sig_i t, T_i >= tau_i t
    cert(tau[0] >= kap, "T1 >= K")
    pos_on_ray(padd(pmul([R1 + 1], padd(psc(sig[0], t), one)), psc(-kap, t), [-1]), T0, False, "G(1b) (R1+1)(S1+1) >= K+1")
    cert((ce(tau[0] * T0) + 1) * (R1 + 1) * min(ce(sig[0] * T0) + 1, 6) >= L + 1, "G(1c) at t0 (nondecreasing)")
    cert(ce(sig[1] * T0) >= 5, "S2 >= 5 so Card{beta1^r zeta^s} = 6(R2+1)")
    pos_on_ray(padd(psc(6 * (R2 + 1), padd(psc(tau[1], t), one)), psc(-2 * kap * L, t), [-1]), T0, False, "G(1d)")
    pos_on_ray(padd(pmul(padd(psc(tau[1], t), one), [R2 + 1], padd(psc(sig[1], t), one)), psc(-kap * kap, [0, 0, 1]), [-1]), T0, False, "G(1e)")
    pos_on_ray(padd(pmul(padd(psc(tau[2], t), one), [R3 + 1], padd(psc(sig[2], t), one)), psc(-3 * kap * kap * L, [0, 0, 1]), [-1]), T0, False, "G(1f)")
    # ---- (2), linear in t
    v = (1 - arb(1) / (L + 1) + (1 - arb(2) / (L + 1)).sqrt()) / 4
    LHS_s = v * (L + 1) * lamA * A(kap) / 2          # V/2 >= v (kap t + 1)(L+1) lam / 2
    LHS_i = v * (L + 1) * lamA / 2
    # D log(N/2), N <= (kap t+1)(kap t+2)(L+1)/2 ; derivative of log <= 2/t <= 2/t0
    psi0 = A((kap * T0 + 1) * (kap * T0 + 2) * (L + 1) / 4).log()
    RHS_s = A(fmpq(2 * D) / T0); RHS_i = D * (psi0 - 2)
    # (K/3) log((R b2 + S b1)/(2K)), b1 = q <= qup, b2 = |6j| <= 3.01 q, S <= sig t + 3, K >= kap t - 1;
    # (3.01 R + sig t + 3)/(kap t - 1) is decreasing in t
    lB = A(qup * (fmpq(301, 100) * Rs + sg * T0 + 3) / (2 * (kap * T0 - 1))).log()
    cert(lB > 0, "Gouillon lB > 0")
    RHS_s += A(kap) * lB / 3
    RHS_s += A(fmpq(1454) * kap / 927)
    # (K/3) log(T/(KL)), T <= tau t + 3, ratio (tau t+3)/((kap t-1)L) decreasing
    lT = A((ta * T0 + 3) / ((kap * T0 - 1) * L)).log()
    if lT > 0:
        RHS_s += A(kap) * lT / 3
    else:
        cert(lT < 0, "sign lT")
        RHS_s += A(kap) * lT / 3; RHS_i += -lT / 3
    RHS_i += 1
    # omega = 1, omega0 := w0h >= 2(R+1)(S+1)(T+1)/N for all t >= t0 (constant choice)
    w0h = 4 * (Rs + 1) * (sg + 4 / T0) * (ta + 4 / T0) / (kap * kap * (L + 1))
    # (T + w0)log(107(K+3)L/(309 T)), T >= tau t, K + 3 <= kap t + 3; log argument decreasing in t
    lw = A(fmpq(107) * (kap * T0 + 3) * L / (309 * ta * T0)).log()
    if lw > 0:
        RHS_s += A(ta) * lw; RHS_i += A(3 + w0h) * lw
    else:
        cert(lw < 0, "sign lw")
        RHS_s += A(ta) * lw
    RHS_s += 2 * A(ta); RHS_i += A(6 + w0h)                 # 2 omega T + omega0
    RHS_s += A(ta) * lamA; RHS_i += 3 * lamA                # T log E
    RHS_s += A(kap) * lamA / 3                              # (K/3) log E
    RHS_i += arb(2).log()
    # g: any g >= 1/4 - N/(12(R+1)(S+1)(T+1)); N/(...) >= (L+1)/(24(R+1)) f(t), f(t) = kap t(kap t+1)/((sig t+4)(tau t+4)),
    # f is increasing, or increasing-then-decreasing, on t > 0  => inf over [t0,oo) = min(f(t0), kap^2/(sig tau))
    f0 = kap * T0 * (kap * T0 + 1) / ((sg * T0 + 4) * (ta * T0 + 4))
    finf = min(f0, kap * kap / (sg * ta))
    g = max(fmpq(1, 4) - fmpq(L + 1) / (24 * (Rs + 1)) * finf, fmpq(0))
    RHS_s += A(g * (L + 1) / 2 * ((Rs + 1) * Ac + sg * a2))   # (S+1) <= sig t + 4
    RHS_i += A(g * (L + 1) / 2 * 4 * a2)
    cert(LHS_s >= RHS_s, "Gouillon (2): slope")
    cert(LHS_s * A(T0) + LHS_i > RHS_s * A(T0) + RHS_i, "Gouillon (2): at t0")
    slope_margin = (LHS_s - RHS_s) / LHS_s
    val_margin = (LHS_s * A(T0) + LHS_i - RHS_s * A(T0) - RHS_i) / (LHS_s * A(T0) + LHS_i)
    # conclusion: q t/3 - c_up <= V + log(L max(R,S)/2) + 1, V <= v(kap t + 2)(L+1) lam
    bnd = up(3 * (v * (L + 1) * lamA * A(kap) + (A(CUP) + 1 + 2 * v * (L + 1) * lamA
                                                 + (A(L * max(fmpq(Rs), sg * T0 + 3)) / 2).log()) / A(T0)))
    # literal checks at sample t (exact integer parameters, arb for (2))
    for tt in literal_ts:
        tt = Q(tt)
        K = fl(kap * tt)
        S_ = [ce(s * tt) for s in sig]; T_ = [ce(x * tt) for x in tau]
        S, T = sum(S_), sum(T_)
        N = fmpq((K + 1) * (K + 2) * (L + 1), 2)
        cert(T_[0] >= K and (R1 + 1) * (S_[0] + 1) >= K + 1
             and (T_[0] + 1) * (R1 + 1) * min(S_[0] + 1, 6) >= L + 1
             and (T_[1] + 1) * (R2 + 1) * min(S_[1] + 1, 6) >= 2 * K * L + 1
             and (T_[1] + 1) * (R2 + 1) * (S_[1] + 1) >= K * K + 1
             and (T_[2] + 1) * (R3 + 1) * (S_[2] + 1) >= 3 * K * K * L + 1, f"Gouillon literal (1) at t={tofloat(tt)}")
        gg = fmpq(1, 4) - N / (12 * (Rs + 1) * (S + 1) * (T + 1))
        om0 = 2 * (Rs + 1) * (S + 1) * (T + 1) / N
        V = v * (K + 2) * (L + 1) * lamA
        b2 = up(3 * A(qup) + arb("0.1")); b1 = qup
        rhs = (D * A(N / 2).log() + arb(K) / 3 * A((Rs * b2 + S * b1) / (2 * K)).log() + arb(1454 * K) / 927
               + arb(K) / 3 * A(fmpq(T, K * L)).log() + 1 + A(T + om0) * A(fmpq(107) * (K + 3) * L / (309 * T)).log()
               + 2 * T + A(om0) + T * lamA + arb(K) / 3 * lamA + arb(2).log()
               + A(gg) * (L + 1) / 2 * ((Rs + 1) * A(Ac * tt) + (S + 1) * A(a2)))
        cert(V / 2 > rhs, f"Gouillon literal (2) at t={tofloat(tt)}")
    return bnd, dict(slope_margin=slope_margin, val_margin=val_margin, g=g, A=Ac, a2=a2)

# ---------------------------------------------------------------------------
# 5. Mignotte-Voutier kit, Theorem 2.1 (k != 0 != j)
# ---------------------------------------------------------------------------
def kit(T0, qup, prm, idx3, literal_ts=(), full_box=True):
    D = 3
    rho = Q(prm["rho"]); L = prm["L"]; m = prm["m"]; chi = Q(prm["chi"])
    T0 = Q(T0)
    cert(rho >= 2 and L >= 5, "rho >= 2, L >= 5")
    cP = A(H2) / 2 + A(ARCH) / A(QLO)                     # h(beta1) <= t/3 + cP
    Ac = up(2 + (A(rho) * PI + 6 * cP) / A(T0))            # a_P = Ac t >= rho|Log beta1| + 6 h(beta1) for t >= t0
    aB = up(A(rho) * phi2 + 6 * h2)
    aC = up(A(rho) * PI / 3)
    a = min(aB, aC)
    om0 = Ac * aB * aC
    kap = m * L * om0                                      # K = floor(kap t)
    c1 = up(amax(arb(2).root(3), (A(chi * m * L)) ** (arb(2) / 3), (A(2 * m * L / a)).sqrt()))
    c2 = up(amax(A(fmpq(m * L)) ** (arb(2) / 3), (A(fmpq(m) / a)).sqrt() * L))
    c3 = up(A(fmpq(3 * m * m)).root(3) * L)
    cs = [c1, c2, c3]
    sc = c1 + c2 + c3
    t = [fmpq(0), fmpq(1)]
    u = {"P": [aB * aC], "B": [fmpq(0), Ac * aC], "C": [fmpq(0), Ac * aB]}   # family products a_Y a_Z (Y,Z != X)
    def x_at(X, i, tt):     # exponent range of alpha_X in group i at t = tt (exact)
        return fl(cs[i] * peval(u[X], tt))
    def y(X, i):            # polynomial lower bound for x+1 valid for all t (strict unless X = P where exact)
        if X == "P":
            return [fmpq(x_at("P", i, 0) + 1)]
        return psc(cs[i], u[X])
    for X in "PBC":
        for i in range(3):
            cert(x_at(X, i, T0) >= 1, "parameters positive")
    K0 = fl(kap * T0)
    cert(K0 >= 3, "K >= 3")
    Kpoly = psc(kap, t)                                    # K <= kap t
    # (2.9): pairs   prod X > K (X_i + X_j - 1)
    for (I, J, Kk) in (("P", "B", "C"), ("P", "C", "B"), ("B", "C", "P")):
        yi, yj, yk = y(I, 0), y(J, 0), y(Kk, 0)
        cert(peval(yi, T0) >= 1 and peval(yj, T0) >= 1, "y >= 1")
        pos_on_ray(padd(pmul(yi, yj, yk), psc(-1, pmul(Kpoly, padd(yi, yj, [-1])))), T0, True, f"(2.9) pair {I}{J}")
    # (2.9): chi V part  <=>  prod X > chi^2 K^2
    pos_on_ray(padd(pmul(y("P", 0), y("B", 0), y("C", 0)), psc(-chi * chi * kap * kap, [0, 0, 1])), T0, True, "(2.9) chi V")
    # (2.10): card nondecreasing in t; exact at t0. zeta = alpha_C has order 6.
    card1 = (x_at("P", 0, T0) + 1) * (x_at("B", 0, T0) + 1) * min(x_at("C", 0, T0) + 1, 6)
    cert(card1 > L, "(2.10)")
    # (2.11)
    cert(x_at("C", 1, T0) >= 5, "(2.11) zeta range saturates")
    pos_on_ray(padd(psc(6, pmul(y("P", 1), y("B", 1))), psc(-2 * kap * L, t)), T0, True, "(2.11)")
    # (2.12), (2.13)
    pos_on_ray(padd(pmul(y("P", 1), y("B", 1), y("C", 1)), psc(-kap * kap, [0, 0, 1])), T0, True, "(2.12)")
    pos_on_ray(padd(pmul(y("P", 2), y("B", 2), y("C", 2)), psc(-3 * kap * kap * L, [0, 0, 1])), T0, True, "(2.13)")
    # (2.7) with R = R1+R2+R3+1 etc., and RST >= N = K(K+1)L/2
    FP = sum(x_at("P", i, 0) for i in range(3)) + 1
    Flo = {"P": [fmpq(FP)], "B": padd(psc(sc, u["B"]), [-2]), "C": padd(psc(sc, u["C"]), [-2])}
    cert(peval(Flo["B"], T0) > 0 and peval(Flo["C"], T0) > 0, "F lower bounds positive")
    pos_on_ray(padd(pmul(Flo["P"], Flo["B"], Flo["C"]), psc(-fmpq(L, 2), pmul(Kpoly, padd(Kpoly, [1])))), T0, False, "RST >= N")
    # (2.14) excluded: q = b_P > max of first two P-family members
    P12 = max(x_at("P", 0, 0), x_at("P", 1, 0))
    cert(P12 < QLO, "(2.14) threshold < QLO")
    # ---- (2.8), linear in t ----
    lr = A(rho).log()
    LHS_s = A(kap * (fmpq(L, 2) - fmpq(37, 100))) * lr                 # K >= kap t - 1
    LHS_i = A(-(fmpq(L, 2) - fmpq(37, 100)) + fmpq(L, 2) - 2) * lr
    psi0 = A(kap * T0 * (kap * T0 + 1) * L / 2).log()                 # log N, N <= kap t (kap t + 1) L/2
    RHS_s = A(fmpq(4 * 2) / T0)                                       # d/dt log(...) <= 2/t <= 2/t0
    RHS_i = 4 * psi0 - A(fmpq(8))
    beta = sc * Ac * aC; gam = sc * Ac * aB                           # F_B <= beta t + 1, F_C <= gam t + 1
    # N/(RST) >= (L/(2 FP)) r(t), r(t) = (kap t - 1) kap t/((beta t+1)(gam t+1)) increasing:
    pos_on_ray([-kap, 2 * kap * kap, kap * kap * (beta + gam) + kap * beta * gam], T0, True, "r(t) increasing")
    r0 = (kap * T0 - 1) * kap * T0 / ((beta * T0 + 1) * (gam * T0 + 1))
    g_hi = fmpq(1, 4) - r0 * L / (24 * FP)
    gg = max(g_hi, fmpq(0))
    sig_s = Ac * FP + aB * beta + aC * gam
    sig_i = aB + aC
    RHS_s += A(gg * L * sig_s); RHS_i += A(gg * L * sig_i)
    # log b (Lemma 3.5(b)), all b_i <= Bm, d_i >= 1, K >= kap t - 1
    Bm = Bm_of(qup)
    Fhi = {"P": (fmpq(0), fmpq(FP)), "B": (beta, fmpq(1)), "C": (gam, fmpq(1))}
    order = [X for X in "PBC" if X != idx3] + [idx3]
    s3, i3 = Fhi[idx3]
    lam_b = 2 * (A(Bm) / 2).log() + arb(11) / 3
    for o in order[:2]:
        so, io = Fhi[o]
        ns, ni = so + s3, io + i3 - 2
        cert(ns + kap * ni > 0, "ratio decreasing")
        lam_b += A((ns * T0 + ni) / (kap * T0 - 1)).log()
    cert(lam_b > 0, "lam_b > 0")
    RHS_s += 2 * A(kap) * lam_b                                         # 2(K-1) log b <= 2 kap t lam_b
    cert(LHS_s >= RHS_s, f"(2.8) slope idx3={idx3}")
    cert(LHS_s * A(T0) + LHS_i >= RHS_s * A(T0) + RHS_i, f"(2.8) at t0 idx3={idx3}")
    slope_margin = (LHS_s - RHS_s) / LHS_s
    val_margin = (LHS_s * A(T0) + LHS_i - RHS_s * A(T0) - RHS_i) / (LHS_s * A(T0) + LHS_i)
    # conclusion: q < 3 [kap L log rho + (c_up + 1 + log(L T))/t], T <= s3 t + i3; evaluated at t0
    nondeg = up(3 * (A(kap * L) * lr + (A(CUP) + 1 + A(L * (s3 * T0 + i3)).log()) / A(T0)))
    # ---- literal checks at sample t ----
    for tt in literal_ts:
        tt = Q(tt)
        aa = {"P": Ac * tt, "B": aB, "C": aC}
        a1, a2_, a3 = (aa[o] for o in order)
        K = fl(m * L * a1 * a2_ * a3)
        Rr = [fl(c * a2_ * a3) for c in cs]; Ss = [fl(c * a1 * a3) for c in cs]; Tt = [fl(c * a1 * a2_) for c in cs]
        R, S, T = sum(Rr) + 1, sum(Ss) + 1, sum(Tt) + 1
        N = K * (K + 1) * L // 2
        cert(R * S * T >= N, "literal RST >= N")
        P1 = (Rr[0] + 1) * (Ss[0] + 1) * (Tt[0] + 1)
        cert(P1 > K * max(Rr[0] + Ss[0] + 1, Ss[0] + Tt[0] + 1, Rr[0] + Tt[0] + 1) and fmpq(P1) > chi * chi * K * K, "literal (2.9)")
        def card(r_, s_, t_):
            rng = dict(zip(order, (r_, s_, t_)))
            return (rng["P"] + 1) * (rng["B"] + 1) * min(rng["C"] + 1, 6)
        cert(card(Rr[0], Ss[0], Tt[0]) > L and card(Rr[1], Ss[1], Tt[1]) > 2 * K * L
             and (Rr[1] + 1) * (Ss[1] + 1) * (Tt[1] + 1) > K * K
             and (Rr[2] + 1) * (Ss[2] + 1) * (Tt[2] + 1) > 3 * K * K * L, "literal (2.10)-(2.13)")
        g = fmpq(1, 4) - fmpq(N, 12 * R * S * T)
        logb = (A(Bm * (R + T - 2) / 2).log() + A(Bm * (S + T - 2) / 2).log() - 2 * arb(K).log() + arb(11) / 3)
        lhs = A(fmpq(K * L, 2) + fmpq(L, 2) - fmpq(37, 100) * K - 2) * lr
        rhs = (D + 1) * arb(N).log() + A(g * L * (a1 * R + a2_ * S + a3 * T)) + 2 * D * (K - 1) * logb / 3
        cert(lhs >= rhs, f"literal (2.8) at t={tofloat(tt)}")
    # ---- degenerate case (2.15) ----
    p = x_at("P", 0, 0)
    s_lo = lo((A((p + 1) * aB * aC)).sqrt())
    def Ub(a_o):
        den = c1 * Ac * T0 * (chi * s_lo - a_o) - p
        cert(den > 0 and chi * s_lo - a_o > 0, "U denominator")
        return (p + 1) * (c1 * Ac * a_o * T0 + 1) / den      # decreasing in t
    UB, UC = Ub(aB), Ub(aC)
    cert(UB < QLO and UC < QLO, "U < q  (cases u_B = 0 or u_C = 0 impossible)")
    nB, nC = fl(UB), fl(UC)
    lUB, lUC = A(UB).log(), A(UC).log()
    Bj = Bm
    piA = PI; lz = PI / 3
    def pair(uB, uC):
        upm = fl(fmpq(uB, 2) + uC * RAT)
        # eliminate the zeta term: gamma_P = beta1^{uC} zeta^{.}, gamma_B = beta2^{uC} zeta^{.}; coefficients q, |k| <= q/2
        lA_P = amax(uC * (A(T0) / 3 + cP), (uC * piA + upm * lz) / D, arb(1) / D)
        lA_B = amax(uC * A(H2), (uC * A(PHI2) + uB * lz) / D, arb(1) / D)
        bp = A(qup) / (D * lA_B) + A(qup) / (2 * D * lA_P)
        bC = 3 * ((lUC + A(CUP)) / A(T0) + laurent_cor(D, lA_P, lA_B, bp) / A(T0))
        # eliminate the beta2 term: gamma_P = beta1^{uB} beta2^{-uP}, gamma_C = zeta^{uB} beta2^{-uC}; coefficients q, |6j| <= Bm
        lA_P2 = amax(uB * (A(T0) / 3 + cP) + upm * A(H2), (uB * piA + upm * A(PHI2)) / D, arb(1) / D)
        lA_C2 = amax(uC * A(H2), (uB * lz + uC * A(PHI2)) / D, arb(1) / D)
        bp2 = A(qup) / (D * lA_C2) + A(Bj) / (D * lA_P2)
        bB = 3 * ((lUB + A(CUP)) / A(T0) + laurent_cor(D, lA_P2, lA_C2, bp2) / A(T0))
        return (bC if ff(bC) < ff(bB) else bB).upper()      # exact ball; either elimination is valid
    corner = pair(nB, nC)
    if full_box:
        worst = corner
        for i in range(1, nB + 1):
            for j in range(1, nC + 1):
                v_ = pair(i, j)
                if v_ - worst > 0:
                    worst = v_
        deg = up(worst)
    else:
        deg = up(corner)
    return nondeg, deg, dict(kap=kap, P12=P12, UB=UB, UC=UC, slope_margin=slope_margin, val_margin=val_margin,
                             lam_b=lam_b, g=gg, corner=corner)

# ---------------------------------------------------------------------------
# 6. driver
# ---------------------------------------------------------------------------
def run(T0arb, outfile, label):
    hdr(f"t0 = {label}")
    T0 = lo(T0arb)                    # rational t0' <= t0 ; everything is proved for t >= t0'
    pr(f"t0' (rational lower bound of t0) = {tofloat(T0):.15f}")
    pr(f"Liouville (k = 0 = j): q < {tofloat(6 + 3 * (CUP + 6 * up(arb(2).log()) + 1) / T0):.3f}")
    Q0 = matveev_bound(T0)
    its = parse_out(os.path.join(HERE, outfile))
    qup = Q0
    for n, it in enumerate(its, 1):
        pr(f"\n-- iteration {n}: a-priori bound q <= qup = {sci(qup, 6)} (rigorous)")
        bj0 = bound_j0(T0, qup)
        pr(f"   k != 0, j = 0 (Laurent Cor. 1):  q < {sci(bj0)}")
        lit = [T0 * k for k in (1, fmpq(3, 2), 3, 10, 100, 10000)] if n == len(its) else []
        gb, gi = gouillon(T0, qup, it["goui"], literal_ts=lit)
        pr(f"   k = 0, j != 0 (Gouillon Thm 2.1): q < {sci(gb)}   (2): slope margin {ff(gi['slope_margin']):.4f}, "
           f"t0 margin {ff(gi['val_margin']):.4f}, g <= {tofloat(gi['g']):.5f}, kappa = float kappa * {tofloat(gi['bump'])}" + ("; literal checks at 6 t: OK" if lit else ""))
        worst = max(bj0, gb, QLO)
        cache = {}
        for idx3 in "PBC":
            prm = it["kit"][idx3]
            key = (prm["rho"], prm["L"], prm["m"], prm["chi"])
            nd, dg, info = kit(T0, qup, prm, idx3, literal_ts=lit, full_box=key not in cache)
            if key in cache:          # degenerate case does not depend on idx3; full box already scanned
                dg = cache[key]
            cache[key] = dg
            pr(f"   kit idx3={idx3} (rho={prm['rho']}, L={prm['L']}, m={prm['m']}, chi={prm['chi']}): "
               f"nondeg q < {sci(nd)}, degenerate q < {sci(dg)}; (2.8) slope margin {ff(info['slope_margin']):.5f}, "
               f"t0 margin {ff(info['val_margin']):.5f}; (2.14): q <= {info['P12']}; "
               f"U_B <= {tofloat(info['UB']):.2f}, U_C <= {tofloat(info['UC']):.2f}"
               + ("; literal checks at 6 t: OK" if lit else ""))
            worst = max(worst, nd, dg)
        newq = Q(f"{tofloat(worst) * (1 + 1e-7):.7e}")
        cert(newq >= worst, "rounding")
        pr(f"   ==> certified: q < {sci(newq, 6)}")
        qup = newq
    pr(f"\nRESULT t0 = {label}: every solution with |y| >= e^t0, k,j arbitrary, has q < {sci(qup, 6)}  "
       f"(or q <= 10^6)")
    return qup

if __name__ == "__main__":
    hdr("0. Sources")
    pr("Laurent 2008 Cor. 1 / Table 1 (C1): " + ", ".join(f"({k},{v})" for k, v in LAURENT_C1.items()) + "; h uses +0.38 (published +0.21)")
    pr("Gouillon 2006 Thm 2.1: V = (1/4)(1 - 1/(L+1) + sqrt(1-2/(L+1)))(K+2)(L+1) log E")
    r5 = run(arb(5).log(), "baker3q_t0_log5.out", "log 5 (unconditional)")
    r1e5 = run(arb(10 ** 5).log(), "baker3q_t0_log1e5.out", "log 10^5 (needs the sieve, |y| > 10^5 for q > 31)")
    hdr("SUMMARY")
    pr(f"unconditional (|y| >= 5):  q < {sci(r5, 6)}")
    pr(f"with sieve   (|y| > 10^5): q < {sci(r1e5, 6)}")
    pr(f"all checks certified in ball/rational arithmetic; time {time.time() - T_START:.0f} s")
