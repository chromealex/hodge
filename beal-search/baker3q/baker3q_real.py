#!/usr/bin/env python3
"""
baker3q_real.py -- the REAL two-logarithm form for x^3 + y^q = 2 (BAKER3Q.md, Section 11).

Setting (BAKER3Q.md Sections 1-2): z = -y, x^3 - 2 = z^q, q prime, gcd(z,6) = 1, |z| >= 5,
theta = 2^{1/3}, K = Q(theta), eps = 1 + theta + theta^2 (N(eps) = 1),
x - theta = eps^k alpha^q with alpha in O_K and |k| <= (q-1)/2.  Hence N(alpha) = z and

    Lambda_R := log((x - theta)^3 / (x^3 - 2)) = 3k log(eps) + q log(beta),   beta := alpha^3 / z,

an identity between REAL logarithms (all three numbers are > 0 in the real embedding).
Facts used (proved in BAKER3Q.md Section 11, checked numerically in Part 0 below):
  (F1) (x-theta)^3/(x^3-2) = (x-theta)^2/(x^2+x theta+theta^2) = 1 - w,  w = 3 x theta/(x^2+x theta+theta^2),
       |Lambda_R| <= 3 theta / (|x| - 4 theta).
  (F2) h(beta) = (2/3) log|z| + |log beta| / 3   (exact, needs gcd(z,6) = 1),
       |log beta| = |Lambda_R - 3k log eps| / q <= (3/2) log eps.
  (F3) h(eps) = (1/3) log eps.
  (F4) eps, beta multiplicatively independent (beta has valuation 2e != 0 at the degree-1 prime
       above any prime l | z).
  (F5) for k != 0, sign(log beta) = -sign(k), so the form can be written as
       Lambda = b2 log alpha2 - b1 log alpha1 with alpha1, alpha2 > 1 real, b1, b2 positive integers,
       {alpha1, alpha2} = {eps, beta^{+-1}}, {b1, b2} = {3|k|, q}.  D = [K:Q]/[R:R] = 3.

Lower bounds: Laurent, Acta Arith. 133 (2008) 325-348, Corollary 2 (real case, Table 1 C2(m),
+0.38) and Theorem 2 (general, parameters rho, mu), both checked on the publisher's PDF.
k = 0: Liouville.

Everything is done with exact rationals (flint.fmpq) for parameters and 256-bit balls
(flint.arb) for transcendental quantities; a comparison counts only if certain.
"For all t >= t0" (t = log|z|): every final bound is a sum of terms each nonincreasing in t,
so its value at t0 bounds it for all t >= t0 (the reason is given next to each term).

Usage:  python3 baker3q_real.py > baker3q_real.out      (a few seconds)
"""
import sys, time
from fractions import Fraction
from flint import arb, fmpq, fmpz, ctx

ctx.prec = 256
T_START = time.time()


def pr(*a):
    print(*a)
    sys.stdout.flush()


class Fail(Exception):
    pass


def cert(cond, msg):
    if cond is not True:
        raise Fail(msg)


def A(x):
    return x if isinstance(x, arb) else arb(x)


def _exact(u):
    m, e = u.mid().man_exp()
    return fmpq(m) * fmpq(fmpz(2) ** e) if e >= 0 else fmpq(m, fmpz(2) ** (-e))


DEN = fmpz(2) ** 64


def up(x):
    """rational upper bound of every point of the ball x"""
    v = _exact(A(x).upper())
    return fmpq((v * DEN).ceil(), DEN)


def lo(x):
    v = _exact(A(x).lower())
    return fmpq((v * DEN).floor(), DEN)


def Qf(s):
    f = Fraction(s)
    return fmpq(f.numerator, f.denominator)


def fl(x):
    x = fmpq(x) if not isinstance(x, fmpq) else x
    return int(x.p) / int(x.q)


def ub(x):
    return fl(up(x))


def amax(*xs):
    r = A(xs[0])
    for y in xs[1:]:
        y = A(y)
        r = (r + y + abs(r - y)) / 2
    return r


def hdr(s):
    pr("\n" + "=" * 78 + "\n" + s + "\n" + "=" * 78)


QMIN = 1000          # we assume q >= QMIN throughout (all final bounds are >> QMIN)

# ---------------------------------------------------------------------------
# Part 0. Sanity checks of (F1)-(F3) with PARI (not part of the proof; the proof is in BAKER3Q.md)
# ---------------------------------------------------------------------------
hdr("0. Sanity checks with PARI (identities F1, F2, F3; not needed for the proof)")
try:
    import cypari2
    pari = cypari2.Pari()
    pari.set_real_precision(60)
    pari("th = Mod(y, y^3-2); ep = 1 + th + th^2")
    pr("N(eps) =", pari("norm(ep)"), "  minpoly(eps) =", pari("minpoly(ep)"),
       "  disc(Z[theta]) = nfdisc(y^3-2) =", pari("nfdisc(y^3-2)"), "= poldisc =", pari("poldisc(y^3-2)"))
    # F1: (x-theta)^3/(x^3-2) = (x-theta)^2/(x^2+x theta+theta^2) as elements of K
    cert(bool(pari("my(X=12345); (X-th)^3/(X^3-2) == (X-th)^2/(X^2+X*th+th^2)")), "F1 identity")
    # F2: h(beta) = (2/3) log|N alpha| + |log beta_real|/3 for alpha = (x0 - theta) eps^s, gcd(N,6)=1
    nchk = 0
    worst = 0.0
    for x0 in range(-201, 202, 2):
        n0 = x0 ** 3 - 2
        if n0 % 3 == 0 or abs(n0) < 5:
            continue
        for s in (-5, -2, -1, 0, 1, 3, 6):
            pari(f"a = ({x0} - th)*ep^({s}); n = norm(a); b = a^3/n; P = minpoly(b)")
            hb = float(pari("my(r = polroots(P)); (log(abs(pollead(P))) + sum(i=1,#r,log(max(1,abs(r[i])))))/poldegree(P)"))
            breal = float(pari("subst(lift(b), y, 2^(1/3))"))
            cert(breal > 0, "beta > 0 in the real embedding")
            import math
            pred = 2 / 3 * math.log(abs(n0)) + abs(math.log(breal)) / 3
            worst = max(worst, abs(hb - pred))
            nchk += 1
    cert(worst < 1e-9, "F2 height formula")   # doubles
    pr(f"F2 (h(beta) = 2/3 log|N| + |log beta|/3, beta real > 0) checked on {nchk} pairs (x0, s), "
       f"max deviation {worst:.1e}")
except ImportError:
    pr("cypari2 not available; skipped")

# ---------------------------------------------------------------------------
# Part 1. Constants
# ---------------------------------------------------------------------------
hdr("1. Constants (256-bit balls)")
th = arb(2).root(3)
eps = 1 + th + th * th
cert(abs((th - 1) * eps - 1) < arb("1e-70"), "(theta-1) eps = 1")
leps = eps.log()
heps = leps / 3                      # (F3): eps > 1, |conjugates| = eps^{-1/2} < 1, monic
LOG2, LOG3 = arb(2).log(), arb(3).log()
# (F1): |Lambda_R| <= 3 theta/(|x| - 4 theta); |x|^3 = |z^q + 2| >= |z|^q - 2 >= 5^QMIN - 2.
# log|x| >= q t/3 + (1/3) log(1 - 2*5^-QMIN), hence
# log|Lambda_R| <= log(3 theta) - q t/3 + delta,  delta = -(1/3)log(1-2*5^-QMIN) - log(1 - 4 theta/X0),
# X0 = (5^QMIN - 2)^{1/3} <= |x|.
X0 = (arb(5) ** QMIN - 2).root(3)
u1, u2 = 2 * arb(5) ** (-QMIN), 4 * th / X0
cert((u1 < arb("0.5")) is True and (u2 < arb("0.5")) is True, "u < 1/2")
delta = 2 * u1 / 3 + 2 * u2          # -log(1-u) <= 2u for 0 <= u <= 1/2
cert(delta < arb("1e-200"), "delta tiny")
CUP = up(LOG3 + th.log() + delta)    # log|Lambda_R| <= CUP - q t/3
pr(f"theta = {th.str(20)},  eps = {eps.str(20)},  log eps = {leps.str(20)}")
pr(f"h(eps) = (1/3) log eps = {heps.str(20)}")
pr(f"c_up^R = log(3 theta) + delta <= {fl(CUP):.15f}   (delta < 1e-200, using q >= {QMIN})")
cert(A(fmpq(3, 2)) * leps > arb("1e-100"), "|Lambda_R| <= (3/2) log eps")  # so |log beta| <= (3/2) log eps


# ---------------------------------------------------------------------------
# Part 2. k = 0 : Liouville
# ---------------------------------------------------------------------------
def liouville(t0):
    """k = 0: Lambda_R = q log beta, beta != 1.
    If |beta - 1| >= 1/2 then |log beta| >= log(3/2) and |Lambda_R| >= q log(3/2) > 1, impossible.
    Else beta in (1/2, 3/2), |log beta| >= (2/3)|beta - 1|, and by the product formula in K
    log|beta - 1|_real >= -3 h(beta - 1) >= -3 (h(beta) + log 2),
    h(beta) = (2/3)t + |log beta|/3 <= (2/3)t + (log 2)/3.
    So log q + log(2/3) - 2t - 4 log 2 <= log|Lambda_R| <= CUP - q t/3, i.e.
    q <= 6 + 3(CUP + 4 log 2 - log(2/3) - log q)/t  <= 6 + 3(CUP + 4 log2 + log(3/2))/t0."""
    cert(A(QMIN) * (arb(3) / 2).log() > A(CUP).exp(), "k=0: |beta-1| >= 1/2 impossible")
    b = 6 + 3 * (A(CUP) + 4 * LOG2 + (arb(3) / 2).log()) / A(t0)
    return up(b)


# ---------------------------------------------------------------------------
# Part 3. k != 0 : Laurent Corollary 2
# ---------------------------------------------------------------------------
C2TAB = {10: "25.2", 12: "23.4", 14: "22.1", 16: "21.1", 18: "20.3", 20: "19.7",
         22: "19.2", 24: "18.8", 26: "18.4", 28: "18.1", 30: "17.9"}
D = 3


def cor2(t0, qup):
    """Laurent Cor. 2: alpha1, alpha2 > 1 real, logs real positive (F5), mult. independent (F4), D = 3.
    log A_eps  := h(eps) = (log eps)/3  (>= |log eps|/3, >= 1/3);
    log A_beta := (2/3)t + (1/2) log eps >= h(beta) = (2/3)t + |log beta|/3 (F2), >= |log beta|/3, >= 1/3.
    b' = (coef of beta)/(3 log A_eps) + (coef of eps)/(3 log A_beta)  [both orientations of (F5) give this]
       <= q/(3 h(eps)) + 3|k|/(3 (2/3) t) <= qup (1/log eps + 3/(4 t))   (|k| <= (q-1)/2 < qup/2).
    Conclusion log|Lambda| >= -C2 81 Hc^2 h(eps) ((2/3)t + (1/2)log eps), Hc = max{log b' + 0.38, m/3, 1};
    with log|Lambda| <= CUP - q t/3:
       q <= 3 CUP/t + 243 C2 Hc^2 h(eps) (2/3 + (log eps)/(2t)).
    Every term is nonincreasing in t (b' bound decreases in t; Hc is nondecreasing in b'), so the value
    at t0 is valid for all t >= t0."""
    T0 = A(t0)
    bp = A(qup) * (1 / leps + arb(3) / (4 * T0))
    best = None
    for m, c in C2TAB.items():
        Hc = amax(bp.log() + arb("0.38"), arb(m) / 3, arb(1))
        val = 3 * A(CUP) / T0 + 243 * Qf(c) * Hc * Hc * heps * (arb(2) / 3 + leps / (2 * T0))
        u = up(val)
        if best is None or u < best[0]:
            best = (u, m)
    return best


# ---------------------------------------------------------------------------
# Part 4. k != 0 : Laurent Theorem 2
# ---------------------------------------------------------------------------
def thm2_one(t0, qup, rho, mu, detail=False):
    """Laurent Thm 2 with D = 3 and parameters rho > 1, 1/3 <= mu <= 1 (exact rationals).
    (4): for alpha > 1 real, rho|log alpha| - log|alpha| + 2D h(alpha) = (rho-1) log alpha + 6 h(alpha):
         alpha = eps:         (rho+1) log eps                                =: a_e  (constant)
         alpha = beta^{+-1}:  4t + (rho+1)|log beta| <= 4t + (3/2)(rho+1) log eps =: a_b(t) = 4t + cb
    (3): b1/a2 + b2/a1 = q/a_e + 3|k|/a_b(t) <= qup (1/a_e + 3/(2 a_b(t0)))  for t >= t0, so a fixed
         h >= 3(log(that) + log lambda + 1.75) + 0.06, >= lambda, >= 3 log2/2 works for all t >= t0.
    (5): a_e a_b(t) >= a_e a_b(t0) >= lambda^2 (checked).
    C(t) is decreasing in a2 = a_b(t) (terms 1/sqrt(a1 a2) and 1/a2), so C(t) <= C0 := C(t0), C' <= C0'.
    log|Lambda| >= -C0 G^2 a_e a_b(t) - sqrt(omega theta) G - log(C0' G^2 a_e a_b(t)),  G = h + lambda/sigma;
    with log|Lambda| <= CUP - q t/3:
       q <= 3 C0 G^2 a_e (4 + cb/t) + 3 (CUP + sqrt(omega theta) G + log(C0' G^2 a_e (4t + cb)))/t.
    First term decreasing in t; second: d/dt [log(X(4t+cb))/t] < 0 once log(X(4t0+cb)) >= 1 (checked),
    so the value at t0 is valid for all t >= t0."""
    rho, mu = A(rho), A(mu)
    sig = (1 + 2 * mu - mu * mu) / 2
    lam = sig * rho.log()
    ae = up((rho + 1) * leps)
    cb = up(arb(3) / 2 * (rho + 1) * leps)
    T0 = A(t0)
    ab0 = 4 * T0 + A(cb)
    cert(A(ae) >= 1, "a_e >= 1")
    req = amax(3 * ((A(qup) * (1 / A(ae) + arb(3) / (2 * ab0))).log() + lam.log() + arb("1.75")) + arb("0.06"),
               lam, 3 * LOG2 / 2)
    h = A(up(req))
    cert(A(ae) * ab0 >= lam * lam, "(5)")
    H = h / lam + 1 / sig
    s = (1 + 1 / (4 * H * H)).sqrt()
    om = 2 * (1 + s)
    tht = s + 1 / (2 * H)
    a1a2 = A(ae) * ab0
    inner = om * om / 9 + 8 * lam * om ** arb("1.25") * tht ** arb("0.25") / (3 * a1a2.sqrt() * H.sqrt()) \
        + arb(4) / 3 * (1 / A(ae) + 1 / ab0) * lam * om / H
    C0 = mu / (lam ** 3 * sig) * (om / 6 + inner.sqrt() / 2) ** 2
    C0p = (C0 * sig * om * tht / (lam ** 3 * mu)).sqrt()
    G = h + lam / sig
    X = C0p * G * G * A(ae)
    cert((X * ab0).log() >= 1, "log term monotone")
    val = 3 * C0 * G * G * A(ae) * (4 + A(cb) / T0) \
        + 3 * (A(CUP) + (om * tht).sqrt() * G + (X * ab0).log()) / T0
    if detail:
        return dict(sigma=sig, lam=lam, ae=ae, cb=cb, h=h, C0=C0, C0p=C0p, G=G, val=val)
    return up(val)


def thm2(t0, qup):
    best = None
    for r2 in range(8, 61):                  # rho = 4.0 .. 30.0 step 0.5
        rho = fmpq(r2, 2)
        for m100 in range(34, 101, 2):       # mu = 0.34 .. 1.00 step 0.02
            mu = fmpq(m100, 100)
            try:
                u = thm2_one(t0, qup, rho, mu)
            except Fail:
                continue
            if best is None or u < best[0]:
                best = (u, rho, mu)
    # refine around the best point
    _, r0, m0 = best
    for dr in range(-10, 11):
        rho = r0 + fmpq(dr, 20)
        for dm in range(-10, 11):
            mu = m0 + fmpq(dm, 500)
            if rho <= 1 or mu < fmpq(1, 3) or mu > 1:
                continue
            try:
                u = thm2_one(t0, qup, rho, mu)
            except Fail:
                continue
            if u < best[0]:
                best = (u, rho, mu)
    return best


# ---------------------------------------------------------------------------
# Part 5. Runs
# ---------------------------------------------------------------------------
def run(label, t0, qup0):
    hdr(f"t0 = {label}  (t0' = {fl(t0):.12f} <= {label}),  start: certified q < {fl(qup0):.6e} (BAKER3Q Sec. 9)")
    ql = liouville(t0)
    pr(f"k = 0 (Liouville): q <= {fl(ql):.4f}  (contradiction with q >= {QMIN})")
    qup = qup0
    for it in range(1, 30):
        c2, m = cor2(t0, qup)
        t2, rho, mu = thm2(t0, qup)
        new = min(c2, t2)
        new = fmpq(int(new.ceil()))
        pr(f"iter {it}: a-priori q <= {fl(qup):.6e}:  Cor. 2 (m={m}) q < {fl(c2):.6e};  "
           f"Thm 2 (rho={fl(rho)}, mu={fl(mu)}) q < {fl(t2):.6e}  ==> q < {fl(new):.6e}")
        if new >= qup:
            break
        qup = new
    d = thm2_one(t0, qup, rho, mu, detail=True)
    pr(f"final Thm 2 data at qup = {fl(qup):.0f}: rho = {fl(rho)}, mu = {fl(mu)}, sigma = {d['sigma'].str(8)}, "
       f"lambda = {d['lam'].str(8)}, a_e = {fl(d['ae']):.6f}, a_b(t) = 4t + {fl(d['cb']):.6f}, "
       f"h = {ub(d['h']):.6f}, C0 = {d['C0'].str(8)}, C0' = {d['C0p'].str(8)}")
    pr(f"RESULT t0 = {label}: every solution with |y| >= e^t0 and q >= {QMIN} has q < {fl(qup):.0f}")
    return qup


def chain(label, t0, qstart, qtop):
    """Kit-independent version: exclude every q in [qstart, qtop] using only Laurent (Thm 2 / Cor. 2).
    On an interval [lo, hi] every q satisfies q <= hi, so q < F(hi) (the bound computed with qup = hi);
    if F(hi) <= lo this contradicts q >= lo.  qtop is the certified Matveev bound (BAKER3Q Sec. 4 / 9),
    which depends neither on the Mignotte-Voutier kit nor on Gouillon."""
    lo, r, steps = fmpq(qstart), fmpq(102, 100), 0
    while lo < qtop:
        hi = fmpq(int((lo * r).ceil()))
        F = min(cor2(t0, hi)[0], thm2(t0, hi)[0])
        if F <= lo:
            steps += 1
            lo = hi
            r = min(r * r, fmpq(10) ** 6)
        else:
            r = fmpq(int((r - 1) * 2 ** 20), 2 ** 21) + 1     # halve the step
            cert(r > fmpq(10001, 10000), f"chain stalled at {fl(lo):.4e}")
    pr(f"KIT-INDEPENDENT ({label}): every q in [{fl(qstart):.0f}, {fl(qtop):.4e}] is excluded "
       f"({steps} intervals); with Matveev (q < {fl(qtop):.4e}) this gives q < {fl(qstart):.0f}")


QUP_LOG5 = Qf("8.406337e9")      # certified, baker3q_interval.out (unconditional, |y| >= 5)
QUP_1E5 = Qf("1.788175e9")       # certified, baker3q_interval.out (with the sieve |y| > 10^5)
T0_5 = lo(arb(5).log())
T0_1E5 = lo(arb(10 ** 5).log())
r5 = run("log 5", T0_5, QUP_LOG5)
r1e5 = run("log 10^5", T0_1E5, QUP_1E5)
chain("t0 = log 5", T0_5, fmpq(int((r5 * fmpq(1005, 1000)).ceil())), Qf("2.93677e15") + Qf("1e10"))
chain("t0 = log 10^5", T0_1E5, fmpq(int((r1e5 * fmpq(1005, 1000)).ceil())), Qf("1.94202e15") + Qf("1e10"))
extra = {}
for e in (6, 7, 8):
    extra[e] = run(f"log 10^{e} (hypothetical larger sieve, for comparison)", lo(arb(10 ** e).log()), QUP_1E5)

hdr("SUMMARY")
pr(f"unconditional (|y| >= 5):        q < {fl(r5):.0f}")
pr(f"with the sieve (|y| > 10^5):     q < {fl(r1e5):.0f}")
for e, v in extra.items():
    pr(f"(if |y| > 10^{e} were known:     q < {fl(v):.0f})")
pr(f"all comparisons certified in ball/rational arithmetic; time {time.time() - T_START:.0f} s")
