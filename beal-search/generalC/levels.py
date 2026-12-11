"""Levels (N_E, N_F) of the two Frey curves for A^3 + B^q = C^n, n = 3j + r, j >= jmin.
usage: python3 levels.py C [jmin=1]"""
import sys, itertools, random
from collections import defaultdict
from frey import *

def levels(C, jmin=1, jmax=None, samples=12, seed=1):
    random.seed(seed)
    S = sorted(set([2, 3] + primes_of(C)))
    out = defaultdict(set)    # r -> {(N_E, N_F, divB)}
    jmax = jmax if jmax is not None else jmin + 6
    for r in range(3):
        for j in range(jmin, jmax + 1):
            n = 3 * j + r
            if n < 1: continue
            cand = [p for p in S if C % p and can_divide_B(C, n, p)]
            for k in range(len(cand) + 1):
                for divB in itertools.combinations(cand, k):
                    for q in QS:
                        for _ in range(samples):
                            NE = NF = 1; ok = True
                            for p in S:
                                A = sample_A(C, n, p, p in divB, q)
                                if A is None: ok = False; break
                                fE, fF = local_pair(C, n, p, p in divB, q, A)
                                NE *= p**fE; NF *= p**fF
                            if ok: out[r].add((NE, NF, divB))
    return out

if __name__ == "__main__":
    C = int(sys.argv[1]); jmin = int(sys.argv[2]) if len(sys.argv) > 2 else 1
    L = levels(C, jmin)
    for r in sorted(L):
        print("C=%d r=%d:" % (C, r), sorted(L[r]))
