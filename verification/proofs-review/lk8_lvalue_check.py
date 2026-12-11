"""Independent numerical check of LK-8 (verification/link-5-3/PROOFS.md): L(U_Q,2) = 1.2089998050726772...
Own construction of a_n from the DATA files (split traces u_p, a'_p; inert a_V(p)) with the Euler factors stated in LK-8
and CC-7; then PARI lfun (its own Mellin/Bessel machinery, not the Arb Bessel sum of lcert.py): lfuncheckfeq and L(2).
Also checks the closed form F(n) = 16 pi K_2(2 sqrt y)/y against direct numerical Mellin inversion."""
import json, glob, os, sys
import cypari2
P = cypari2.Pari(); P.allocatemem(4 * 10**9); P('default(realbitprecision, 96)')
CC = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'common-conjectures')
BD = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'beilinson-5-3', 'data')
js = json.load(open(os.path.join(CC, 'u_split_3000.json')))
U = {int(k): v[0] for k, v in js.items()}; AA = {int(k): v[1] for k, v in js.items()}
for f in [os.path.join(CC, 'u_split_40000.txt')] + sorted(glob.glob(os.path.join(BD, 'u_part*.txt'))):
    for line in open(f):
        p, u = map(int, line.split()); U.setdefault(p, u)
INERT = {int(k): v for k, v in json.load(open(os.path.join(CC, 'inert_3000.json'))).items()}
N = 2**10 * 19**4
Lc = int(P(f'lfuncost(lfuncreate([n->1,0,[-1,0,0,1],4,{N},1]),[2])')[0])
print('coefficients needed:', Lc)
def leg(a, p): a %= p; return 0 if a == 0 else (1 if pow(a, (p - 1) // 2, p) == 1 else -1)
bad = {2: [1], 3: [1, 4, 39, 108, 729], 5: [1, 0, 250, 0, 15625], 7: [1, 0, 245, 0, 7**6], 19: [1]}
def euler(p):
    if p in bad: return bad[p]
    if leg(76, p) == 1:
        u = U[p] * leg(30, p)
        return [1, -u, AA[p] + 2 * p**3, -u * p**3, p**6] if p * p <= Lc else [1, -u]
    return [1, 0, INERT[p], 0, p**6] if p * p <= Lc else [1]   # eps(p) = -1: 1 - eps a X^2 = 1 + a X^2
a = [0] * (Lc + 1); a[1] = 1
done = [False] * (Lc + 1); done[1] = True
# multiplicative build: a_n = prod a_{p^k}
pp = {}
for p in map(int, P(f'primes([2,{Lc}])')):
    E = euler(p); K = 0; q = 1
    while q * p <= Lc: q *= p; K += 1
    inv = [1] + [0] * K
    for k in range(1, K + 1):
        inv[k] = -sum(E[j] * inv[k - j] for j in range(1, min(k, len(E) - 1) + 1))
    pp[p] = inv
spf = list(range(Lc + 1))
for i in range(2, int(Lc**0.5) + 1):
    if spf[i] == i:
        for j in range(i * i, Lc + 1, i):
            if spf[j] == j: spf[j] = i
for n in range(2, Lc + 1):
    p = spf[n]; m = n; k = 0
    while m % p == 0: m //= p; k += 1
    a[n] = a[m] * pp[p][k]
v = P.vector(Lc, a[1:])
Lf = P.lfuncreate(P([v, 0, P('[-1,0,0,1]'), 4, N, 1]))
print('lfuncheckfeq (bits, more negative = better):', P.lfuncheckfeq(Lf))
print('L(U_Q,2) (PARI lfun) =', P.lfun(Lf, 2))
# closed form check at one y
y = P('4*Pi^2*1000/sqrt(%d)' % N)
direct = P(f'intnum(t=[{y},0],[[1],1], 2*sqrt(t)*besselk(1,2*sqrt(t)))') if False else None
print('closed form check: y^-2 int_y^oo 2 t^(1/2) K1(2 sqrt t) dt vs 2 K2(2 sqrt y)/y :',
      P(f'my(y={y}); [y^-2*intnum(t=y,[oo,2],2*sqrt(t)*besselk(1,2*sqrt(t))), 2*besselk(2,2*sqrt(y))/y]'))
