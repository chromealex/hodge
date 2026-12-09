"""WW-1 for d = 5 needs every Galois conjugate t*psi (t = 1..4) of a 3-dimensional piece to have pure Hodge type
(then the Q-structure W = sum_t P_{t psi} is CM by Q(zeta_5), isotypic of one CM type, constant in s).
Checks this for all non-Fermat pieces of the PFT-accepted classes.  Usage: python3 galois_purity.py residual_jf_d5_n8.txt"""
import sys, os
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'weil-wall'))
import classify_pieces, piece_ft, close_pieces
for mod in (classify_pieces, piece_ft, close_pieces): mod.d = 5
from close_pieces import piece_chars, judge
from classify_pieces import groups_of
from collections import Counter
d = 5; C = Counter()
for line in open(sys.argv[1]):
    S, _, rest = line.strip().partition(' : ')
    mons = [tuple(int(c) for c in m) for m in S.split()]
    for w in rest.split():
        a = tuple(int(c) for c in w)
        if not all(t[0] in ('ok', 'PFT') for t in judge(mons, a)): continue
        res = []
        for g in groups_of(mons):
            gm = [tuple(m[i] for i in g) for m in mons if any(m[i] for i in g)]
            if not gm: continue
            k = (-sum(a[i] for i in g)) % d
            bvec = tuple([a[i] for i in g] + ([k] if k else []))
            if len(bvec) - 2 != 3: continue
            sig = []
            for t in range(1, d):
                tb = tuple(t * x % d for x in bvec)
                sig.append(tuple(sorted(Counter(sum(b) // d - 1 for b in piece_chars(gm, tb)).items())))
            res.append(tuple(sig))
        C[tuple(res)] += 1
for k, v in C.most_common(): print(v, k)
