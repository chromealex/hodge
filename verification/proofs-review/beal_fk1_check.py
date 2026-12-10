"""Own check of Beal FK1/DP1 (feature/beal-search 031b36d, darmon/FK-SYMPLECTIC.md): Frey curve E_{x,n}: Y^2+3xXY+2^nY=X^3.
(1) Delta = -27*2^(3n)*(2^n-x^3); (2) E0=E_{1,1} minimal [1,-1,1,1,-1], conductor 54, a_2, and the other level-54 newform;
(3) for x odd, 3 not| (2^n-x^3), all residue classes (x mod 3, n mod 6) [sampled pairs]: v2(Delta_min)=3n, split mult. at 2,
    (v3(c4),v3(c6),v3(Delta)) of minimal model, Delta~ mod 9, conductor exponent at 3 -> Freitas-Kraus Table 4 case (a)/(b)
    and level 18 classes."""
import cypari2; pari = cypari2.Pari()
x, n = pari('x'), pari('n')
from collections import defaultdict
E0 = pari.ellinit([1, -1, 1, 1, -1]); print('E0 conductor', pari.ellglobalred(E0)[0], ' a2', pari.ellap(E0, 2), ' j', E0[12])
Ef = pari.ellinit([3, 0, 2, 0, 0]); print('E_{1,1}: conductor', pari.ellglobalred(Ef)[0], ' j', Ef[12], ' same j as E0:', Ef[12] == E0[12])
mf = pari('mfinit([54,2],0)'); L = pari.mfeigenbasis(mf)
print('S2new(54): number of newforms', len(L), '; coefficients a1..a7:', [pari.mfcoefs(f, 7) for f in L])
print('S2new(18) dim:', pari('mfdim([18,2],0)'))
print('E0 a5,a7:', pari.ellap(E0, 5), pari.ellap(E0, 7))
def v(a, p):
    a = int(a)
    if a == 0: return 99
    k = 0
    while a % p == 0: a //= p; k += 1
    return k
tab = defaultdict(set)
for X in range(-301, 302, 2):
    for N in range(1, 25):
        Y = 2**N - X**3
        if Y == 0 or Y % 3 == 0: continue
        E = pari.ellinit([3*X, 0, 2**N, 0, 0]); Em = pari.ellminimalmodel(E)
        D = int(E[11]); assert D == -27*2**(3*N)*Y
        red = pari.ellglobalred(E); f3 = v(red[0], 3); f2 = v(red[0], 2)
        c4, c6, Dm = int(Em[9]), int(Em[10]), int(Em[11])
        trip = (min(v(c4, 3), 9), v(c6, 3), v(Dm, 3)); Dt = (Dm // 3**v(Dm, 3)) % 9
        case = 'a' if (trip[1:] == (3, 3) and trip[0] >= 2 and Dt not in (2, 4)) else '?'
        a2 = int(pari.ellap(E, 2))
        tab[(X % 3, N % 6)].add((trip if trip[0] < 9 else ('>=2',) + trip[1:], Dt, f3, case, v(Dm, 2) == 3*N, f2, a2))
for k in sorted(tab): print(k, sorted(tab[k], key=str))
