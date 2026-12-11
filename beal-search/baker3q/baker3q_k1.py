#!/usr/bin/env python3
"""
baker3q_k1.py -- Laurent 2008 Theorem 2 bound for x^3 + y^q = 2 once k = -1 is known
(BAKER3Q.md Section 12.2).

Input facts:
  * Section 11: every solution with |y| > 1 has q < 41338 (with the Section 7 sieve, |y| > 10^5).
  * Section 12.1 (kforce.c, kforce_cert.txt, kforce_verify.py): for every prime 13 <= q <= 41338,
    x - theta = eps^k alpha^q with |k| <= (q-1)/2 forces k = -1.
So Lambda_R = log((x-theta)^3/(x^3-2)) = q log beta - 3 log eps, beta = alpha^3/z > 0 real.

Laurent Thm 2, D = 3, (alpha1, b1) = (eps, 3), (alpha2, b2) = (beta, q):
  log beta = (3 log eps + Lambda_R)/q > 0 (since |Lambda_R| < 1e-200 < 3 log eps), and
  log beta <= (3 log eps + e^{CUP})/QMIN  (q >= QMIN).
  (4) alpha1 = eps:  (rho-1) log eps + 6 h(eps) = (rho+1) log eps                      =: a_e
      alpha2 = beta: (rho-1) log beta + 6 h(beta) = 4t + (rho+1) log beta  <= 4t + cb      =: a_b(t)
      with h(beta) = (2/3) t + |log beta|/3 (BAKER3Q 11.2) and cb = (rho+1)(3 log eps + e^CUP)/QMIN.
  (3) b1/a2 + b2/a1 = 3/a_b(t) + q/a_e <= 3/a_b(t0) + qup/a_e for t >= t0, so one fixed h works.
  (5) a_e a_b(t0) >= lambda^2.
  Conclusion as in baker3q_real.py: q <= 3 C0 G^2 a_e (4 + cb/t) + 3(CUP + sqrt(omega theta) G
  + log(C0' G^2 a_e (4t + cb)))/t, every term nonincreasing in t, so the value at t0 is valid for
  all t >= t0.

Also: the t -> infinity limit Q_inf (the best any lower bound for |y| can give with this method),
and the bound for hypothetical t0 = log 10^6 ... log 10^100.

Usage: python3 baker3q_k1.py > baker3q_k1.out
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


def amax(*xs):
    r = A(xs[0])
    for y in xs[1:]:
        y = A(y)
        r = (r + y + abs(r - y)) / 2
    return r


def hdr(s):
    pr("\n" + "=" * 78 + "\n" + s + "\n" + "=" * 78)


QMIN = 1000
th = arb(2).root(3)
eps = 1 + th + th * th
leps = eps.log()
LOG2 = arb(2).log()
X0 = (arb(5) ** QMIN - 2).root(3)
delta = 2 * (2 * arb(5) ** (-QMIN)) / 3 + 2 * (4 * th / X0)
cert(delta < arb("1e-200"), "delta")
CUP = up(arb(3).log() + th.log() + delta)          # log|Lambda_R| <= CUP - q t/3  (BAKER3Q 11.1)
# |Lambda_R| <= e^{CUP - q t/3} <= e^{CUP - QMIN log 5 / 3} < 1e-200; so log beta in (0, (3 log eps + 1e-200)/q]
LB_UP = (3 * leps + arb("1e-200")) / QMIN          # upper bound for log beta (q >= QMIN)
cert(A(CUP) - QMIN * arb(5).log() / 3 < arb(-400), "Lambda_R tiny")


def laurent(rho, mu, h, ae, a2):
    """Laurent Thm 2 constants C, C' (a2 = None: limit a2 -> infinity)"""
    sig = (1 + 2 * mu - mu * mu) / 2
    lam = sig * rho.log()
    H = h / lam + 1 / sig
    s = (1 + 1 / (4 * H * H)).sqrt()
    om = 2 * (1 + s)
    tht = s + 1 / (2 * H)
    if a2 is None:
        inner = om * om / 9 + arb(4) / 3 * (1 / A(ae)) * lam * om / H
    else:
        a1a2 = A(ae) * a2
        inner = om * om / 9 + 8 * lam * om ** arb("1.25") * tht ** arb("0.25") / (3 * a1a2.sqrt() * H.sqrt()) \
            + arb(4) / 3 * (1 / A(ae) + 1 / a2) * lam * om / H
    C = mu / (lam ** 3 * sig) * (om / 6 + inner.sqrt() / 2) ** 2
    Cp = (C * sig * om * tht / (lam ** 3 * mu)).sqrt()
    return sig, lam, om, tht, C, Cp


def thm2_one(t0, qup, rho, mu, detail=False):
    """t0 = None: the limit t -> infinity (value of lim_{t->inf} of the bound)."""
    rho, mu = A(rho), A(mu)
    sig = (1 + 2 * mu - mu * mu) / 2
    lam = sig * rho.log()
    ae = up((rho + 1) * leps)
    cb = up((rho + 1) * LB_UP)
    cert(A(ae) >= 1, "a_e >= 1")
    if t0 is None:
        ab0 = None
        req = amax(3 * ((A(qup) / A(ae)).log() + lam.log() + arb("1.75")) + arb("0.06"), lam, 3 * LOG2 / 2)
    else:
        T0 = A(t0)
        ab0 = 4 * T0 + A(cb)
        cert(A(ae) * ab0 >= lam * lam, "(5)")
        req = amax(3 * ((arb(3) / ab0 + A(qup) / A(ae)).log() + lam.log() + arb("1.75")) + arb("0.06"),
                   lam, 3 * LOG2 / 2)
    h = A(up(req))
    sig, lam, om, tht, C0, C0p = laurent(rho, mu, h, ae, ab0)
    G = h + lam / sig
    if t0 is None:
        val = 12 * C0 * G * G * A(ae)        # lim_{t->inf}; the remaining terms are O(log t / t)
    else:
        X = C0p * G * G * A(ae)
        cert((X * ab0).log() >= 1, "log term monotone")
        val = 3 * C0 * G * G * A(ae) * (4 + A(cb) / T0) \
            + 3 * (A(CUP) + (om * tht).sqrt() * G + (X * ab0).log()) / T0
    if detail:
        return dict(sigma=sig, lam=lam, ae=ae, cb=cb, h=h, C0=C0, C0p=C0p, G=G, val=val)
    return up(val)


def thm2(t0, qup):
    best = None
    for r2 in range(8, 161, 2):              # rho = 4 .. 80 step 1
        rho = fmpq(r2, 2)
        for m100 in range(34, 101, 2):
            mu = fmpq(m100, 100)
            try:
                u = thm2_one(t0, qup, rho, mu)
            except Fail:
                continue
            if best is None or u < best[0]:
                best = (u, rho, mu)
    for step_r, step_m in ((fmpq(1, 10), fmpq(1, 200)), (fmpq(1, 100), fmpq(1, 1000))):
        _, r0, m0 = best
        for dr in range(-10, 11):
            rho = r0 + dr * step_r
            for dm in range(-10, 11):
                mu = m0 + dm * step_m
                if rho <= 1 or mu < fmpq(1, 3) or mu > 1:
                    continue
                try:
                    u = thm2_one(t0, qup, rho, mu)
                except Fail:
                    continue
                if u < best[0]:
                    best = (u, rho, mu)
    return best


def run(label, t0, qup0, quiet=False):
    if not quiet:
        hdr(f"k = -1, t0 = {label}" + (f" (t0' = {fl(t0):.12f})" if t0 is not None else "") +
            f", start: q < {fl(qup0):.0f}")
    qup = qup0
    for it in range(1, 40):
        t2, rho, mu = thm2(t0, qup)
        new = fmpq(int(t2.ceil()))
        if not quiet:
            pr(f"iter {it}: a-priori q <= {fl(qup):.0f}: Thm 2 (rho={fl(rho)}, mu={fl(mu)}) q < {fl(t2):.3f}"
               f"  ==> q < {fl(new):.0f}")
        if new >= qup:
            break
        qup = new
    d = thm2_one(t0, qup, rho, mu, detail=True)
    pr(f"final data at qup = {fl(qup):.0f}: rho = {fl(rho)}, mu = {fl(mu)}, lambda = {d['lam'].str(8)}, "
       f"a_e = {fl(d['ae']):.6f}, a_b(t) = 4t + {fl(d['cb']):.6f}, h = {fl(up(d['h'])):.6f}, "
       f"C0 = {d['C0'].str(8)}, C0' = {d['C0p'].str(8)}, value = {d['val'].str(10)}")
    pr(f"RESULT k = -1, t0 = {label}: q < {fl(qup):.0f}")
    return qup


hdr("Constants")
pr(f"log eps = {leps.str(20)};  CUP = {fl(CUP):.15f};  log beta <= {LB_UP.str(10)}  (q >= {QMIN})")

QUP = fmpq(41338)        # BAKER3Q Section 11 (certified), the range covered by kforce_cert.txt
res = {}
T0_1E5 = lo(arb(10 ** 5).log())
res["log 10^5"] = run("log 10^5", T0_1E5, QUP)
T0_5 = lo(arb(5).log())
# unconditional (no sieve, |y| >= 5): Section 11 gives q < 159486, and kforce_cert.txt covers 13 <= q <= 159486
res["log 5 (no sieve)"] = run("log 5 (no sieve)", T0_5, fmpq(159486))
for e in (6, 7, 8, 9, 10, 11, 12, 15, 20, 30, 50, 100):
    tag = " (zsieve.c: |y| > 10^12 for 19041 <= q < 19921, Section 12.3)" if e == 12 else " (hypothetical)"
    res[f"log 10^{e}"] = run(f"log 10^{e}" + tag, lo(e * arb(10).log()), QUP)
for tv in (1000, 3000, 8800):
    res[f"t = {tv}"] = run(f"t = {tv} (hypothetical)", fmpq(tv), QUP)
res["infinity"] = run("infinity (limit; the bound decreases to this value)", None, QUP)

hdr("SUMMARY (k = -1 forced for 13 <= q <= 159486)")
for k, v in res.items():
    pr(f"t0 = {k:22s} q < {fl(v):.0f}")
pr(f"time {time.time() - T_START:.0f} s")
