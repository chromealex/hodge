"""PFT: twisted-transposition (FT, k3-quotients K3-3) quotients applied to a single Shioda-Katsura piece.
Piece = H^m(V)_psi, V = {f_B + u^6 = 0} (k != 0, N = |B|+1 coords) or {f_B = 0} (k = 0, N = |B| coords), m = N - 2.
For a character b of the piece (entries 1..5, sum = 0 mod 6) and exponent columns col_j (col_u = 0):
 choose disjoint sets U inside classes of equal columns with pairwise distinct b-values; then
 pi^*K_{V/H} = (6 - N - sum_U [r'*C(|U|,2) + (q-1)|U|] - sum_{j not in any U} (r_j - 1)) H,
 r' = gcd(6, b_i - b_j), q = gcd(6, b_i, col_i entries for i in U), r_j = gcd(6, b_j, col_j).
Best (most negative) choice by brute force over set partitions of each column class."""
from math import gcd, comb
from functools import lru_cache
d = 6
def set_partitions(items):
    if not items:
        yield []
        return
    first, rest = items[0], items[1:]
    for p in set_partitions(rest):
        yield [[first]] + p
        for i in range(len(p)):
            yield p[:i] + [[first] + p[i]] + p[i+1:]
def gcd_list(xs):
    g = 0
    for x in xs: g = gcd(g, x)
    return g
def best_K(b, cols):
    """b: tuple char (len N); cols: tuple of column tuples (len N). returns min coefficient of H in pi^*K."""
    N = len(b)
    classes = {}
    for j in range(N): classes.setdefault(cols[j], []).append(j)
    red = 0
    for cl in classes.values():
        best = None
        for P in set_partitions(cl):
            r = 0; ok = True
            for U in P:
                qU = gcd(d, gcd_list([b[i] for i in U] + [e for i in U for e in cols[i]]))
                if len(U) == 1:
                    r += qU - 1; continue
                vals = [b[i] for i in U]
                if len(set(vals)) < len(vals): ok = False; break
                rp = gcd(d, gcd_list([vals[x] - vals[0] for x in range(1, len(vals))]))
                r += rp * comb(len(U), 2) + (qU - 1) * len(U)
            if ok and (best is None or r > best): best = r
        red += best
    return d - N - red
