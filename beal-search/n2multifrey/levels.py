import cypari2, math
from collections import defaultdict
pari = cypari2.Pari(); pari.allocatemem(10**9)
# conductor exponents of F_x (n=2) at 2 and 3, over x odd, 3 not | y
T = defaultdict(set)
for x in range(-3**6, 3**6, 2):
    if (4-x**3) % 3 == 0: continue
    N = int(pari.ellglobalred(pari.ellinit([3*x,0,4,0,0]))[0])
    e2 = 0
    while N % 2 == 0: N//=2; e2+=1
    e3 = 0
    while N % 3 == 0: N//=3; e3+=1
    T[x % 3].add((e2, e3))
print("F_x, n=2: x mod 3 -> {(v2(N),v3(N))}:", dict(T))
for N in (2, 6, 18, 54):
    mf = pari.mfinit([N,2],0); print("level",N,"newforms:",[[int(c) for c in list(pari.mfcoefs(f,13))[1:]] for f in pari.mfeigenbasis(mf)])
