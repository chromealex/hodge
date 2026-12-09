"""Weights of the PFT quotient Y_b = V_B/H_b (H_b a product of reflection groups => Y_b quasi-smooth weighted
hypersurface of degree 6 in P(weights)).  mu_r on a single coordinate: weight r.  G(r', r'/q, n) on U: degrees
r', 2r', ..., (n-1)r', n*q (e_n(x)^{q}... = (prod x_i)^{q}: invariant degree n*q; note r'/p with p = r'/q gives n*r'/p = n*q).
Smoothness: for each prime p, at most one coordinate with p | weight, and then F must contain its pure power.
(Only checked for mu_r singletons; any U with r' >= 2 and n >= 2 gives >= 2 weights divisible by r' -> singular.)"""
import pickle, sys
from math import gcd, comb
from collections import Counter
from close_pieces import piece_chars
from pft_sanity import best_partition
from piece_ft import gcd_list
d = 6
def weights(b, cols):
    U = best_partition(b, cols); w = []
    for u in U:
        q = gcd(d, gcd_list([b[i] for i in u] + [e for i in u for e in cols[i]]))
        if len(u) == 1: w.append(q); continue
        vals = [b[i] for i in u]
        rp = gcd(d, gcd_list([v - vals[0] for v in vals[1:]]))
        n = len(u)
        w += [rp * k for k in range(1, n)] + [n * q]
    return sorted(w)
def smooth(w):
    for p in (2, 3, 5, 7, 11, 13):
        if sum(1 for x in w if x % p == 0) > 1: return False
    return True
if __name__ == '__main__':
    pieces, blocks = pickle.load(open(sys.argv[1], 'rb'))
    C = Counter(); MP = 0; tot = 0; ex = {}
    for (gm, bvec), cnt in pieces.items():
        n = len(bvec); m = n - 2
        cols = tuple(tuple(mm[i] for mm in gm) if i < len(gm[0]) else tuple(0 for _ in gm) for i in range(n))
        ws = [tuple(weights(b, cols)) for b in piece_chars(list(gm), bvec)]
        allsm = all(smooth(w) for w in ws)
        ones = min(w.count(1) for w in ws)
        idx = min(sum(w) - 6 for w in ws)
        key = (m, allsm, ones >= 3, idx > m / 2)
        C[key] += cnt; tot += cnt; ex.setdefault(key, (gm, bvec, ws[0]))
    for k, v in sorted(C.items()): print(k, v, ex[k])
