"""Decompose S_2^new(N) by Hecke charpolys without eigenbases (for big N).
Saves cache/hk_N.bin = [ [h, [charpoly of T_l on ker h(T_5) for l in primes 5..LM]], ... ].
usage: python3 split_big.py N [LM]"""
import sys, time, os
import cypari2
pari = cypari2.Pari(); pari.allocatemem(int(float(os.environ.get("PARIMEM", "8e9"))))
N = int(sys.argv[1]); LM = int(sys.argv[2]) if len(sys.argv) > 2 else 150
t = time.time()
mf = pari.mfinit([N, 2], 0); print("mfinit", time.time() - t, pari.mfdim(mf), flush=True)
L = [int(p) for p in pari.primes([5, LM]) if N % int(p)]
M = {l: pari.mfheckemat(mf, l) for l in L}; print("hecke mats", time.time() - t, flush=True)
P = pari.charpoly(M[L[0]]); fa = pari.factor(P); print("T5 factor degrees", [(int(pari.poldegree(h)), int(e)) for h, e in zip(fa[0], fa[1])], flush=True)
out = []
for h in fa[0]:
    K = pari.matker(pari.subst(h, 'x', M[L[0]]))
    cps = []
    for l in L:
        R = pari.matinverseimage(K, M[l] * K)
        cps.append(pari.charpoly(R))
    out.append([h, cps])
pari.writebin("cache/hk_%d.bin" % N, out)
print("done", len(out), time.time() - t, flush=True)
