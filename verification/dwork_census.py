"""Persistent Hodge census for generalized Dwork pencils (standard library only).

    X_t : x_1^d + ... + x_n^d - d t x^W = 0  in P^(n-1),   sum(W) = d, all w_i >= 1,

with n even (middle dimension m = n-2, middle type (m/2, m/2)). The group
Gamma_W = {zeta in mu_d^n : prod zeta_i^w_i = 1} acts on every fiber, and the
primitive middle cohomology splits into blocks {a + rW (mod d), totally nonzero}
of Fermat characters a. Following Katz ("Another look at the Dwork family",
Thm 5.3), each block is (after [d]-pullback) a hypergeometric sheaf with
upstairs all characters of order dividing d and downstairs the w_i-th roots of
chi^(a_i), cancelled. If the cancelled lists are disjoint the sheaf is
irreducible; if in addition it is not Kummer-induced the [d]-pullback stays
irreducible. Then a block carries persistent Hodge classes iff it is entirely of
type (m/2, m/2) and so are all its Galois conjugates
(u*a, u in (Z/d)^*). Blocks where this argument does not apply are reported as
'unresolved' and are NOT counted as persistent.

Usage: python3 dwork_census.py d W1 W2 ... Wn
"""
from collections import Counter
from fractions import Fraction
from itertools import product
from math import gcd
from functools import reduce
import sys


def census(d, W):
    n = len(W)
    assert n % 2 == 0 and sum(W) == d and min(W) >= 1 and reduce(gcd, W) == 1
    m = n - 2
    mid = d * (m // 2 + 1)
    chars = [a for a in product(range(1, d), repeat=n) if sum(a) % d == 0]
    seen, blocks = set(), []
    for a in chars:
        if a in seen:
            continue
        orbit = []
        for r in range(d):
            b = tuple((x + r * w) % d for x, w in zip(a, W))
            if 0 not in b and b not in orbit:
                orbit.append(b)
        seen.update(orbit)
        blocks.append(orbit)
    res = Counter()
    res['prim'] = len(chars)
    res['mid_prim'] = sum(sum(a) == mid for a in chars)
    res['blocks'] = len(blocks)
    # Rational structure: Gal(Q(zeta_d)/Q) maps the eigenspace of a to that of u*a,
    # u in (Z/d)^*, so P (x) C is Galois-stable. A pure block B carries persistent
    # rational classes only if no conjugate block is forced to meet P in 0
    # (a resolved mixed block, or a block with no middle-type characters).
    block_of = {a: i for i, bl in enumerate(blocks) for a in bl}
    status = []
    for bl in blocks:
        nmid = sum(sum(a) == mid for a in bl)
        if nmid == len(bl):
            status.append('pure')
        elif nmid == 0:
            status.append('none')
        else:
            up, dn = katz_lists(d, W, bl[0])
            status.append('unres' if set(up) & set(dn) or kummer_induced(d, up, dn) else 'mixed')
    units = [u for u in range(1, d) if gcd(u, d) == 1]
    persistent_chars = []
    for i, bl in enumerate(blocks):
        up, dn = katz_lists(d, W, bl[0])
        assert sum(up.values()) == sum(dn.values()) == len(bl), (d, W, bl)
        nmid = sum(sum(a) == mid for a in bl)
        if status[i] == 'pure':
            conj = {status[block_of[tuple(u * x % d for x in bl[0])]] for u in units}
            if conj == {'pure'}:
                res['persistent'] += len(bl)
                persistent_chars += bl
            elif conj & {'mixed', 'none'}:
                res['pure_not_rational'] += len(bl)
            else:
                res['unresolved'] += len(bl)
        elif status[i] == 'mixed':
            res['mixed_mid'] += nmid
        elif status[i] == 'unres':
            res['unresolved'] += nmid
    res['persistent_linear'] = sum(is_linear(a, d) for a in persistent_chars)
    return dict(res), persistent_chars


def katz_lists(d, W, a):
    up = Counter(Fraction(j, d) for j in range(d))
    dn = Counter()
    for ai, wi in zip(a, W):
        for j in range(wi):
            dn[(Fraction(-ai, d) + j) / wi % 1] += 1
    common = up & dn
    return up - common, dn - common


def kummer_induced(d, up, dn):
    for k in range(1, d):
        s = Fraction(k, d)
        if (Counter((x + s) % 1 for x in up.elements()) == up
                and Counter((x + s) % 1 for x in dn.elements()) == dn):
            return True
    return False


def is_linear(a, d):
    """Character splits into pairs summing to d (span of linear subspaces, Shioda)."""
    c = Counter(a)
    return all(c[x] == c[d - x] for x in c) and all(c[x] % 2 == 0 for x in c if 2 * x == d)


if __name__ == '__main__':
    d, W = int(sys.argv[1]), tuple(map(int, sys.argv[2:]))
    print(census(d, W)[0])
