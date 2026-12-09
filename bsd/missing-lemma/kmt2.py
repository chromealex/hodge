#!/usr/bin/env python3
"""KMT2 test: two-prime Kurihara number vs Tate-pairing (det^2) regulator, rank-2 curves.
usage: kmt2.py "[a1,a2,a3,a4,a6]" p Mmax [maxpairs]
delta(l1,l2) = sum_{a in (Z/M)^x} [a/M]^+ log_{eta1}(a) log_{eta2}(a)  mod p   (M=l1 l2)
R(l1,l2)     = B1(P1,P1)B2(P2,P2)+B1(P2,P2)B2(P1,P1)-2B1(P1,P2)B2(P1,P2) mod p
B_l(P,Q)     = log_{eta^{(l-1)/p}} ( tate_p(m P, Q)^{(l-1)/p} ),  m = #E(F_l)/p   (variant: m^{-1} m P)
Kurihara primes: l | N not, l = 1 mod p, a_l = 2 mod p, v_p(#E(F_l)) = 1.
"""
import sys, cypari2
import numpy as np
pari = cypari2.Pari(); pari.allocatemem(4*10**9)
ainv, p, Mmax = sys.argv[1], int(sys.argv[2]), int(sys.argv[3])
maxpairs = int(sys.argv[4]) if len(sys.argv) > 4 else 10**9
pari(f'E=ellinit({ainv}); [MS,SY]=msfromell(E,1); N=ellglobalred(E)[1];')
N = int(pari('N'))
rk = pari('ellrank(E)')
pts = pari(f'ellsaturation(E,{rk[3]},1000)')
assert len(pts) == 2, rk
pari.set_real_precision(38)
# normalise the plus symbol to primitive integer values: x -> x*DEN/GCD (scale reported)
pari('VV=concat(vector(150,M,vector(M,a,mseval(MS,SY,[oo,a/(M+1)]))));')
DEN = int(pari('denominator(VV)')); GCD = int(pari(f'content(VV*{DEN})'))
from fractions import Fraction
SCALE = Fraction(DEN, GCD)
print('symbol scale', SCALE, flush=True)
P = [pts[0], pts[1]]
ells = []
l = 2
Lmax = Mmax // (2*p+1)
for l in map(int, pari(f'primes([2,{Lmax}])')):
    if N % l == 0 or (l - 1) % p: continue
    al = int(pari(f'ellap(E,{l})'))
    Nl = l + 1 - al
    if Nl % p or (Nl // p) % p == 0: continue
    ells.append(l)
def data(l):
    El = pari(f'ellinit(E,{l})')
    eta = int(pari(f'znprimroot({l})').lift())
    # log table mod p on F_l^x
    lg = [0]*l; x = 1
    for k in range(l-1):
        lg[x] = k % p; x = x*eta % l
    Nl = int(pari.ellcard(El)); m = Nl // p
    zeta = pow(eta, (l-1)//p, l)
    zl = {pow(zeta, k, l): k for k in range(p)}
    def red(Pt):
        return pari(f'ellmul({El}, [Mod({Pt[0]},{l}),Mod({Pt[1]},{l})], 1)') if pari(f'denominator({Pt[0]})%{l}') != 0 else pari('[0]')
    R = [red(Pt) for Pt in P]
    def B(X, Y, inv=False):
        mX = pari.ellmul(El, X, m)
        if mX == pari('[0]') or Y == pari('[0]'): return 0
        t = pari.elltatepairing(El, mX, Y, p)
        v = int(pari(f'lift({t}^{(l-1)//p})'))
        b = zl[v]
        return (b * pow(m, -1, p)) % p if inv else b
    Bm = [[B(R[i], R[j]) for j in range(2)] for i in range(2)]
    Bi = [[B(R[i], R[j], True) for j in range(2)] for i in range(2)]
    return dict(lg=lg, Bm=Bm, Bi=Bi)
D = {}
LGDONE = set()
out = []
cnt = 0
for i, l1 in enumerate(ells):
    for l2 in ells[i+1:]:
        M = l1*l2
        if M > Mmax or cnt >= maxpairs: break
        for l in (l1, l2):
            if l not in D: D[l] = data(l)
        # Kurihara number computed inside PARI (fast): logs tables LG<l> built once per l
        for l in (l1, l2):
            if l not in LGDONE:
                pari(f'LG{l}=vector({l}-1,a,lift(znlog(Mod(a,{l}),Mod(znprimroot({l}),{l})))%{p});'); LGDONE.add(l)
        sc = f'{SCALE.numerator}/{SCALE.denominator}'
        delta = int(pari(f'my(s=0);for(a=1,{M}-1,if(a%{l1}&&a%{l2},s+=mseval(MS,SY,[oo,a/{M}])*LG{l1}[a%{l1}]*LG{l2}[a%{l2}]));lift(Mod(numerator(s*{sc}),{p})/denominator(s*{sc}))'))
        def reg(key):
            A, Bb = D[l1][key], D[l2][key]
            return (A[0][0]*Bb[1][1] + A[1][1]*Bb[0][0] - 2*A[0][1]*Bb[0][1]) % p
        Rm, Ri = reg('Bm'), reg('Bi')
        rat = lambda R: (delta * pow(R, -1, p)) % p if R else None
        out.append((l1, l2, delta, Rm, Ri, rat(Rm), rat(Ri)))
        cnt += 1
        print(l1, l2, 'delta', delta, 'Rm', Rm, 'Ri', Ri, 'ratio_m', rat(Rm), 'ratio_i', rat(Ri), flush=True)
from collections import Counter
print('N', N, 'p', p, 'pairs', len(out))
print('delta=0 & R=0:', sum(1 for o in out if o[2]==0 and o[3]==0), ' delta=0,R!=0:', sum(1 for o in out if o[2]==0 and o[3]), ' delta!=0,R=0:', sum(1 for o in out if o[2] and o[3]==0))
print('ratios m:', Counter(o[5] for o in out if o[5] is not None))
print('ratios inv:', Counter(o[6] for o in out if o[6] is not None))
