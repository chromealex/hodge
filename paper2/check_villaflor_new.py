"""Villaflor-formula test (as in paper/check_villaflor.py) on the NEW Fermat-limit surfaces of the
two-parameter family: the I-split limit (pair quadric + square triple + single cube) and the
cubic-lines surfaces of verification/cubic_lines.py. Same K = -1/6^7 (fixed by a plane); geometric
intersection lengths by Singular mod 109 and 157 must equal deg*deg'/6 + K*c.
Run: python3 paper2/check_villaflor_new.py   (needs SymPy and Singular)"""
import os, sys, random, itertools
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, '..', 'paper')); sys.path.insert(0, os.path.join(HERE, '..', 'verification'))
import check_villaflor as cv
from sympy import Rational, expand
X = cv.X; z, r = cv.z, cv.r
x0, x1, x2, x3, x4, x5 = X

def bases():
    out = {'plane1': cv.base_surfaces()['plane1']}
    d = 2*z**2 - 1                                   # sqrt(-3)
    T = x2*x3*x5
    out['isplit'] = (12, [x0**2 + x1**2, x0**4 - x0**2*x1**2 + x1**4,
                          x2**2 + x3**2 + x5**2, cv.Qf(x2**2, x3**2, x5**2),
                          x4**3 + d*T, x4**3 - d*T])
    import cubic_lines as cl
    sub = {cl.c: r**2, cl.om: z**4, cl.j: z**3}
    for nm in cl.LINES:
        G = [expand(g.xreplace(sub)) for g in cl.fermat_family(nm)]
        out['lines' + nm] = (12, [cv.red(g) for g in G])
    return out

if __name__ == '__main__':
    random.seed(11)
    base = bases(); dets = {}
    for k, (deg, G) in base.items():
        cv.check_decomp(G); dets[k] = cv.reduced_det(G)
    K = (Rational(21) - Rational(1, 6)) / cv.socle(dets['plane1'], dets['plane1'])
    assert K == Rational(-1, 6**7)
    cases = []
    for a, b in itertools.combinations_with_replacement(list(base), 2):
        if a == b == 'plane1': continue
        nz = zero = 0
        for _ in range(300):
            h = (random.sample(range(6), 6), [random.randrange(6) for _ in range(6)])
            G2, D2 = cv.transform(dets[b], base[b][1], h)
            cc = cv.socle(dets[a], D2)
            if (cc == 0 and zero >= 1) or (cc != 0 and nz >= 3): continue
            nz += cc != 0; zero += cc == 0
            cases.append((a, b, base[a][1], G2, Rational(base[a][0]*base[b][0], 6) + K*cc, cc != 0))
            if nz >= 3 and zero >= 1: break
    for p in (109, 157):
        res = cv.singular_lengths([(c_[2], c_[3]) for c_ in cases], p); seen = set(); n = 0
        for (a, b, _, _, pred, nt), (dim, mult) in zip(cases, res):
            if dim != 1: continue
            assert pred == mult, (p, a, b, pred, mult); n += 1
            seen.add((a, b, mult, 'c!=0' if nt else 'c=0'))
        print(f'p={p}: {n} proper pairs agree; {sorted(seen)}')
