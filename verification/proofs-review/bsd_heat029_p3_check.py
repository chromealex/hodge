"""Own check of HEAT-029 §3 (Sha(E34)[3^inf]=0 via Pollack-Rubin): plus modular-symbol group-ring sum at conductor 9.
H = sum_{a in (Z/9)^*} [a/9]^+ gamma^{k(a)}, 4^k(a) = +-a mod 9. Branch claims [128,-64,-64] with H/16 = real-period symbol.
We compute with PARI msfromell (sign +1, primitive integral normalisation) and also the real-period normalisation
via L(E,chi,1)-free check: the PARI symbol scale is fixed by mseval of {0,oo} against L(E^d,1) of a rank-0 twist is
not needed for lambda: only 3-adic valuation of the scale matters, reported separately."""
import cypari2; pari = cypari2.Pari(); pari.allocatemem(10**9, 8*10**9)
E = pari.ellinit([0, 0, 0, -1156, 0])
r = pari('(E)->my(M,x);[M,x]=msfromell(E,1);[M,x]')(E)
M, x = r[0], r[1]
def sym(a, b):
    return pari.mseval(M, x, pari(f'[oo,{a}/{b}]'))
    return pari.mseval(M, x, pari(f'[1/0? 0:0, {a}/{b}]') if False else pari.mseval(M, x, pari(f'[oo,{a}/{b}]'))) if False else pari.mseval(M, x, pari(f'[oo,{a}/{b}]'))
H = [0, 0, 0]
for a in range(1, 9):
    if a % 3 == 0: continue
    k = next(k for k in range(3) if pow(4, k, 9) in (a % 9, (-a) % 9))
    H[k] += sym(a, 9)
print('H (PARI primitive + symbol) =', H, ' ratio to (2,-1,-1):', [pari(h)/H[0]*2 for h in H])
print('augmentation', sum(H))
# scale: branch says H/16 is the real-period symbol and PARI symbol = 2 x Neron (bsd memory). Report 3-adic valuations
print('v3 of coefficients:', [pari.valuation(h, 3) if h != 0 else None for h in H])
