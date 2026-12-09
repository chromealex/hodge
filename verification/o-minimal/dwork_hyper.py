"""Dwork pencil: hypergeometric parameters of each eigen-piece (Katz, 'Another look at the Dwork family', §5) and the
corrected typical/atypical verdict using Beukers–Heckman (O-MINIMAL.md §5).

Piece V = class of a in {1..5}^6 modulo (1,...,1). Distinct residues R = {a_i}. Katz: V is hypergeometric with
  alpha = {r/6 : r not in {a_i - 1}}            (all 6th roots of unity, cancelled against the a_i),
  beta  = multiset {(a_i - 1)/6} minus one copy of each distinct value.
rank = 6 - |R| = chain length (checked). Beukers–Heckman: varying (Higgs != 0) => primitive and infinite, and
G^0 = SO/Sp iff alpha, beta are both symmetric under x -> s - x for one s (twisted self-duality), else SL.
Jump-locus codimension in the period domain of the generic Mumford–Tate group:
  self-dual (real form):  h40(V) + h31(V)
  SL / unitary:           c(W) = h40+h31+h13+h04 of V (V != conj V)
On a curve, typical iff this codimension is <= 1.
"""
import itertools
from collections import Counter
from pieces import classify

def params(a):
    R = sorted(set(a))
    alpha = sorted((r) % 6 for r in range(6) if r not in {(x - 1) % 6 for x in a})
    beta = Counter((x - 1) % 6 for x in a)
    for r in R:
        beta[(r - 1) % 6] -= 1
    beta = sorted(beta.elements())
    return alpha, beta

def selfdual(alpha, beta):
    return [s for s in range(6) if sorted((s - x) % 6 for x in alpha) == alpha and sorted((s - x) % 6 for x in beta) == beta]

if __name__ == '__main__':
    res, det = classify([(1, 1, 1, 1, 1, 1)])
    tally = Counter()
    for kind, W in det:
        if W['h22'] == 0:
            continue
        a = W['rep']; al, be = params(a)
        assert len(al) == len(be) == W['rank'] // (1 if W['selfconj'] else 2), (a, al, be, W['rank'])
        sd = selfdual(al, be)
        hv = W['hv']
        if kind == 'persistent':
            new = 'persistent'; cod = 0
        elif W['rk'] == 0:
            new = 'flat'; cod = None
        else:
            cod = hv[0] + hv[1] if (sd or W['selfconj']) else W['c']
            new = 'typical' if cod <= 1 else 'atypical'
        tally[(kind, new, hv, W['selfconj'], bool(sd), cod)] += W['h22']
    for k, v in sorted(tally.items(), key=str):
        print(k, v)
    tot = Counter()
    for (k, new, *_), v in tally.items():
        tot[new] += v
    print(dict(tot))
