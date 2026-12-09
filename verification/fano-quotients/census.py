"""Census of the three criteria of README.md over the classes left open by pair criterion + roles + binary blocks.
F4: fourfold Fano quotient X/mu_e (Bloch-Srinivas).  J: join pieces all curves / (1,1)-surfaces (Lefschetz + E^N).
J3: join with one threefold piece H^3_chi whose quotient T/K is Fano (Bloch-Srinivas on threefold + Lefschetz on curve x curve)."""
import os, sys, pickle, collections
from math import gcd
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from classify import verdict, nonfermat_blocks
from fano_quotient import fano4

def j3(a, M, hard):
    if len(hard) != 1 or hard[0][1] != 3:
        return False
    b = hard[0][0]; ab = [a[i] for i in b]; s = sum(ab) % 6
    ks = [gcd(gcd(6, *[m[i] for m in M]), ab[j]) for j, i in enumerate(b)] + [gcd(6, 6 - s)]
    return sum(k - 1 for k in ks) >= 2     # pi^*K_{T/K} = (1 - sum(k-1)) H < 0

def classify(a, M):
    ps, hard = verdict(a, M)
    return {'F4': fano4(a, M), 'J': not hard, 'J3': j3(a, M, hard)}

if __name__ == '__main__':
    rows = pickle.load(open(sys.argv[1] if len(sys.argv) > 1 else '/tmp/remaining.pkl', 'rb'))
    c = collections.Counter(); left = collections.Counter(); fam = []
    for M, P, R, B in rows:
        sz = tuple(sorted(len(b) for b in nonfermat_blocks(M)))
        open_ = 0
        for a in R:
            v = classify(a, M)
            for k, x in v.items():
                c[k] += x
            c['any'] += any(v.values())
            if not any(v.values()):
                left[sz] += 1; open_ += 1
        fam.append((M, len(P), len(R), open_))
    print('remaining before', sum(f[2] for f in fam), dict(c))
    print('still open by block sizes', dict(left), sum(left.values()))
    full = sum(1 for f in fam if f[3] == 0)
    print('families fully covered', full, 'of', len(fam), ' covered classes', sum(f[1] - f[3] for f in fam), 'of', sum(f[1] for f in fam))
    for f in fam:
        if f[3]:
            print(sorted(f[0]), 'P', f[1], 'open', f[3])
