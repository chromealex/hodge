"""Independent clean-room interval DP for Collatz m-cycles (Hercher/Daley framework).

All real quantities are handled as rational intervals derived from correctly
rounded Decimal logarithms (IEEE-style correct rounding of Decimal.ln), widened
by a few ulps.  Ladder rows (r,B,M,Bnext) are *inputs*; their validity must be
certified separately by the scanner (scan.c).
"""
from decimal import Decimal, getcontext
from fractions import Fraction as F
from functools import lru_cache
import json, sys, math

PREC = 700
getcontext().prec = PREC
ULP = F(1, 10**(PREC - 20))
LN2 = F(Decimal(2).ln()); LN3 = F(Decimal(3).ln())
LN2 = (LN2 - ULP, LN2 + ULP); LN3 = (LN3 - ULP, LN3 + ULP)
DLO = LN3[0] / LN2[1]; DHI = LN3[1] / LN2[0]          # delta = log2 3
X0 = 2**71                                            # Barina 2025: all n < 2^71 converge
EPS = F(1, X0) / LN2[0]                                # >= log2(1+1/X0)


def convergents(N):
    """Continued fraction of delta; partial quotients certified by interval."""
    lo, hi = DLO, DHI
    out = []; p0, q0, p1, q1 = 0, 1, 1, 0
    for n in range(N):
        a = math.floor(lo)
        assert math.floor(hi) == a, ("precision exhausted", n)
        p0, q0, p1, q1 = p1, q1, a * p1 + p0, a * q1 + q0
        out.append((a, p1, q1))
        lo, hi = 1 / (hi - a), 1 / (lo - a)
    return out


def lam_lower(p, q):
    """Rigorous lower bound for |p ln2 - q ln3|."""
    a = p * LN2[0] - q * LN3[1]; b = p * LN2[1] - q * LN3[0]
    assert a * b > 0, "sign undetermined"
    return min(abs(a), abs(b)), (1 if a > 0 else -1)


def log2_upper(x):
    """Rational upper bound for log2(x), x>0 rational."""
    # write x = 2^e * y, 1<=y<2 ; log2 y <= (y-1)/ln2 crude -> use Decimal
    d = Decimal(x.numerator) / Decimal(x.denominator)
    v = F(d.ln()) / LN2[0]
    return v + F(1, 10**100)


class Chain:
    def __init__(self, ladders):
        # ladders: list of rows (r,B,M,Bn); we index rungs by B
        self.rungs = sorted({tuple(r) for lad in ladders for r in lad}, key=lambda t: t[1])
        for (r, B, M, Bn) in self.rungs:
            # soundness of the step bound: B + (delta-1)(M-r) - r + r*eps < Bn
            assert B + (DHI - 1) * (M - r) - r + r * EPS < Bn, (r, B, M, Bn)

    @lru_cache(maxsize=None)
    def f(self, u, l):
        """Upper bound for sum of k_j over l consecutive sequences from v0 <= u."""
        if l == 0:
            return 0
        # classical step: k0 <= floor(u); v1 < u + (delta-1)k0 - 1 + eps
        k0 = math.floor(u)
        u1 = u + (DHI - 1) * k0 - 1 + EPS
        best = k0 + self.f(u1, l - 1)
        for (r, B, M, Bn) in self.rungs:
            if B >= u and r <= l:
                cand = (M - r) + self.f(F(Bn), l - r)
                if cand < best:
                    best = cand
        return best


def interval_bound(ch, m, p, q, thresholds=(75, 81, 83, 86, 89, 90, 92, 98, 144)):
    lam, sgn = lam_lower(p, q)
    if lam >= m * F(1, X0):
        return 0, 'threshold'
    u0 = log2_upper(m / lam + 1)
    best = ch.f(u0, m); how = ('single', float(u0))
    for B in thresholds:
        if lam <= m * F(1, 2**B):
            continue
        # s small minima (< 2^B):  lam < s/X0 + (m-s)/2^B
        s = math.floor((lam - m * F(1, 2**B)) / (F(1, X0) - F(1, 2**B))) + 1
        s = min(s, m)
        # max over compositions c_1+..+c_s=m of sum f(B,c_i)
        g = [0] + [ch.f(F(B), c) for c in range(1, m + 1)]
        # DP over parts
        NEG = None
        D = [None] * (m + 1); D[0] = 0
        for part in range(s):
            E = [None] * (m + 1)
            for tot in range(m + 1):
                if D[tot] is None: continue
                for c in range(1, m - tot + 1):
                    v = D[tot] + g[c]
                    if E[tot + c] is None or v > E[tot + c]:
                        E[tot + c] = v
            D = E
        if D[m] is not None and D[m] < best:
            best = D[m]; how = ('pigeon', B, s)
    return best, how


def main():
    m = int(sys.argv[1]); N = int(sys.argv[2]) if len(sys.argv) > 2 else 220
    rows = json.load(open('daley_rows.json'))
    extra = json.load(open('extra_rows.json')) if len(sys.argv) > 3 else {}
    ch = Chain([*rows.values(), *extra.values()])
    cf = convergents(N + 1)
    worst = []
    for n in range(N):
        a, p, q = cf[n]
        if q < 2: continue
        Kub, how = interval_bound(ch, m, p, q)
        ratio = Kub / q
        worst.append((float(ratio), n, how))
    worst.sort(reverse=True)
    for w in worst[:4]:
        print(m, 'n=%d ratio=%.6f' % (w[1], w[0]), w[2])


if __name__ == '__main__':
    main()


def tail_ok(m, qN):
    """Laurent 2008 Cor. 2 (C=25.2, as used by Daley) for K >= q_N; generous float check."""
    u = 25.2 * math.log(3) / math.log(2) * (math.log(3 * qN) + 0.46) ** 2 + 10
    d = float(DHI)
    ratio = u * (d ** m - 1) / (d - 1) / qN
    return ratio, ratio < 1e-6
