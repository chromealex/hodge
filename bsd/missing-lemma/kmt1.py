#!/usr/bin/env python3
"""KMT1 test (single prime, full p-torsion): l with E(F_l)[p^inf] = (Z/p)^2  (so l = 1 mod p).
delta2(l) = sum_{a in F_l^x} [a/l]^+ log_eta(a)^2 mod p,  delta1 = sum [a/l]^+ log_eta(a) (should be 0)
R1(l)     = ( log_{eta^{(l-1)/p}} e_p(mP1,mP2) )^2 / m^2   (Weil pairing),  m = #E(F_l)/p^2
usage: kmt1.py "[a1,..,a6]" p Lmax
"""
import sys, cypari2
from fractions import Fraction
from collections import Counter
pari = cypari2.Pari(); pari.allocatemem(4*10**9)
ainv, p, Lmax = sys.argv[1], int(sys.argv[2]), int(sys.argv[3])
pari(f'E=ellinit({ainv}); [MS,SY]=msfromell(E,1); N=ellglobalred(E)[1];')
N = int(pari('N'))
rk = pari('ellrank(E)'); pts = pari(f'ellsaturation(E,{rk[3]},1000)'); assert len(pts) == 2, rk
pari('VV=concat(vector(150,M,vector(M,a,mseval(MS,SY,[oo,a/(M+1)]))));')
DEN = int(pari('denominator(VV)')); GCD = int(pari(f'content(VV*{DEN})')); SCALE = Fraction(DEN, GCD)
print('symbol scale', SCALE, 'points', pts, flush=True)
out = []
EXTRA = []
for l in map(int, pari(f'primes([3,{Lmax}])')):
    if N % l == 0 or (l-1) % p: continue
    El = pari(f'ellinit(E,{l})'); G = pari.ellgroup(El)
    if len(G) < 2: continue
    d1, d2 = int(G[0]), int(G[1])
    if d2 % p or (d2 // p) % p == 0 or (d1 // p) % p == 0: continue   # p-part exactly (Z/p)^2
    m = (d1*d2) // (p*p)
    eta = int(pari(f'znprimroot({l})').lift())
    lg = [0]*l; x = 1
    for k in range(l-1): lg[x] = k % p; x = x*eta % l
    zeta = pow(eta, (l-1)//p, l); zl = {pow(zeta, k, l): k for k in range(p)}
    c = pari(f'vector({l}-1,a,mseval(MS,SY,[oo,a/{l}]))')
    cc = [int(v*SCALE.numerator/SCALE.denominator) for v in c]
    d1s = sum(cc[a-1]*lg[a] for a in range(1, l)) % p
    d2s = sum(cc[a-1]*lg[a]*lg[a] for a in range(1, l)) % p
    R = []
    for Pt in pts:
        R.append(pari(f'[Mod({Pt[0]},{l}),Mod({Pt[1]},{l})]'))
    def B(X, Y):
        mX = pari.ellmul(El, X, m)
        if mX == pari('[0]'): return 0
        t = pari.elltatepairing(El, mX, Y, p)
        return zl[int(pari(f'lift({t}^{(l-1)//p})'))]
    Bm = [[B(R[i], R[j]) for j in range(2)] for i in range(2)]
    sym = Bm[0][1] == Bm[1][0]
    det = (Bm[0][0]*Bm[1][1] - Bm[0][1]*Bm[1][0]) % p
    mP = [pari.ellmul(El, X, m) for X in R]
    if mP[0] == pari('[0]') or mP[1] == pari('[0]'): wv = 0
    else: wv = zl[int(pari(f'lift({pari.ellweilpairing(El, mP[0], mP[1], p)})'))]
    W = wv*wv*pow(m,-2,p) % p   # R1 = (log e_p(mP1,mP2))^2 / m^2
    rat = (d2s * pow(W, -1, p)) % p if W else None
    det = W
    out.append((l, d1s, d2s, det, rat, sym)); EXTRA.append((l, d2s, wv, m % p, ((l-1)//p) % p, d1, d2))
    print(l, 'delta1', d1s, 'delta2', d2s, 'det', det, 'B', Bm, 'ratio', rat, flush=True)
print('N', N, 'p', p, 'primes', len(out), 'delta1!=0:', sum(1 for o in out if o[1]), 'asym B:', sum(1 for o in out if not o[5]))
print('delta2=0&det=0:', sum(1 for o in out if o[2]==0 and o[3]==0), 'delta2=0,det!=0:', sum(1 for o in out if o[2]==0 and o[3]), 'delta2!=0,det=0:', sum(1 for o in out if o[2] and o[3]==0))
print('ratios:', Counter(o[4] for o in out if o[4] is not None))

