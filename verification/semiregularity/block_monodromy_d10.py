"""Open d=10 blocks: Katz hypergeometric parameters, Kummer induction [2]_*, Beukers-Heckman finiteness
(interlacing for all Galois conjugates) of the rank-4 block and of its rank-2 Kummer piece."""
import sys, pickle, os
from fractions import Fraction
from math import gcd
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
from dwork_census import katz_lists
res = pickle.load(open('/tmp/open10.pkl', 'rb'))
def interlace(up, dn):
    ev = sorted([(x, 0) for x in up] + [(x, 1) for x in dn])
    return all(ev[i][1] != ev[(i + 1) % len(ev)][1] for i in range(len(ev)))
def finite_BH(up, dn):
    D = 1
    for x in list(up) + list(dn): D = D * x.denominator // gcd(D, x.denominator)
    return all(interlace([(k * x) % 1 for x in up], [(k * x) % 1 for x in dn]) for k in range(1, D) if gcd(k, D) == 1)
seen = set()
for m, (P, op) in res.items():
    for a in sorted(op):
        up, dn = katz_lists(10, m, a)
        key = (m, tuple(sorted(up.elements())), tuple(sorted(dn.elements())))
        if key in seen: continue
        seen.add(key)
        u, v = list(up.elements()), list(dn.elements())
        u2 = sorted({(2 * x) % 1 for x in u}); v2 = sorted({(2 * x) % 1 for x in v})
        print(m, 'rank', len(u), 'up', [str(x) for x in sorted(u)], 'dn', [str(x) for x in sorted(v)],
              '| BH finite', finite_BH(u, v), '| rank-2 piece up', [str(x) for x in u2], 'dn', [str(x) for x in v2],
              'finite', finite_BH(u2, v2), '| exponent diffs', str((u2[1] - u2[0]) % 1), str((v2[1] - v2[0]) % 1),
              str((sum(v2) - sum(u2)) % 1))
