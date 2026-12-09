"""Direction C (iii): non-monomial special subvarieties inside the 72 components, detected by linear cycles.
For a component Z_A (tangent span S_A at Fermat) and a plane Pi = {x_i = z x_j, x_k = z x_l, x_m = z x_n}
(15 pairings; z = e^{i pi/6}, other z give torus translates, and the torus preserves span S_A):
    d     = dim( span S_A  cap  ker(G -> G P_Pi) )      (Zariski tangent space of Z_A cap HL([Pi]) at Fermat)
    dmono = #{m in S_A : x^m P_Pi = 0 in R_18}           (its monomial part)
    inP   = supp(Pi) <= P(A)   (then Z_A lies in HL([Pi]) and d = |S_A|).
d > dmono means a non-monomial tangent direction of the sub-locus 'Z_A members containing a plane near Pi'.
Needs structure_data.pkl, poset_classes.pkl."""
import os, sys, pickle
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE); sys.path.insert(0, os.path.join(HERE, '..'))
import numpy as np
from nonmonomial import plane_poly, mult_matrix, rank, R6


def pairings(items=tuple(range(6))):
    if not items:
        yield []
        return
    a = items[0]
    for b in items[1:]:
        rest = tuple(x for x in items if x not in (a, b))
        for p in pairings(rest):
            yield [(a, b)] + p


def plane_poly_pairing(pr):
    base = plane_poly()                          # pairs (0,1),(2,3),(4,5)
    order = [i for p in pr for i in p]           # new position of old coordinate
    out = {}
    for e, c in base.items():
        f = [0] * 6
        for old, new in enumerate(order):
            f[new] = e[old]
        out[tuple(f)] = c
    return out


if __name__ == '__main__':
    rows = pickle.load(open(os.path.join(HERE, 'structure_data.pkl'), 'rb'))
    comps = [r for r in rows if r['PS'] == r['P'] and len(r['S']) == len(r['T1'])]
    pc = pickle.load(open(os.path.join(HERE, 'poset_classes.pkl'), 'rb'))
    idx = {m: j for j, m in enumerate(R6)}
    prs = list(pairings())
    mats = []
    for pr in prs:
        Pl = plane_poly_pairing(pr)
        supp = {tuple(x + 1 for x in e) for e in Pl}
        mats.append((pr, mult_matrix(Pl), supp))
    tot_nonmono = 0
    for i in pc['reps']:
        r = comps[i]; S = list(r['S'])
        res = []
        for pr, A, supp in mats:
            As = A[:, [idx[m] for m in S]]
            d = len(S) - rank(As) if np.abs(As).max() > 0 else len(S)
            dmono = sum(1 for j in range(As.shape[1]) if np.abs(As[:, j]).max() < 1e-12)
            res.append((d, dmono, supp <= set(r['P'])))
        nm = [x for x in res if x[0] > x[1]]
        tot_nonmono += bool(nm)
        print('%s dim %2d: (d, dmono, inP) over 15 pairings -> %s%s' % (
            pc['name'][i], len(S), sorted(set(res)), '   NON-MONOMIAL' if nm else ''))
    print('components with a non-monomial plane sub-locus direction:', tot_nonmono, 'of', len(pc['reps']))
