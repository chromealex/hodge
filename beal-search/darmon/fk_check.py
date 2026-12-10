"""R1: Freitas-Kraus symplectic criterion at 3 for the Frey curve of x^3 + y^q = 2^n.
Needs cypari2.  Frey curve E_{x,n}: Y^2 + 3x XY + 2^n Y = X^3,  Delta = -27*2^(3n)*(2^n - x^3).
FK (arXiv 1607.01218, Table 5): at l=3, (v(c4),v(c6),v(D)) = (>=2,3,3) is
  case Ga (e=12, N=3^3) if Dt = D/3^3 mod 9 not in {2,4},  case B4,ii (e=4) otherwise.
"""
import cypari2
pari = cypari2.Pari(); pari.allocatemem(10**9)

def v3(m):
    m = int(m); k = 0
    if m == 0: return 99
    while m % 3 == 0: m //= 3; k += 1
    return k

def inv3(E):
    c4, c6, D = int(E[9]), int(E[10]), int(E[11])
    t = (v3(c4), v3(c6), v3(D))
    Dt = (D // 3**t[2]) % 9
    return t, Dt

def fk_case(t, Dt):
    if t[1] == 3 and t[2] == 3 and t[0] >= 2:
        return "Ga(e=12)" if Dt not in (2, 4) else "B4ii(e=4)"
    return "other" + str(t)

def cond3(E):
    N = int(pari.ellglobalred(E)[0]); return v3(N)

# E0 (trivial solution)
E0 = pari.ellminimalmodel(pari.ellinit([3, 0, 2, 0, 0]))
t0, D0 = inv3(E0)
print("E0 minimal", list(E0[:5]), "triple", t0, "Dt mod 9", D0, fk_case(t0, D0), "v2(D)", pari.valuation(E0[11], 2))

# 1. symbolic: Dt == -(-1)^n (2^n - x^3) mod 9 depends only on (x mod 3, n mod 6)
pred = {}
for xm in range(3):
    for nm in range(6):
        Dt = (-(-1)**nm * (2**nm - xm**3)) % 9
        pred[(xm, nm)] = Dt
# 2. numerical check of triple, Dt, case and conductor over many (x, n) with 3 not | y
from collections import defaultdict
seen = defaultdict(set)
for n in range(1, 40):
    for x in range(-301, 302, 2):
        u = 2**n - x**3
        if u == 0 or u % 3 == 0: continue
        E = pari.ellinit([3*x, 0, 2**n, 0, 0])
        t, Dt = inv3(E)
        assert t[1] == 3 and t[2] == 3 and t[0] >= 2, (x, n, t)
        assert Dt == pred[(x % 3, n % 6)], (x, n, Dt)
        seen[(x % 3, n % 6)].add((fk_case(t, Dt), cond3(E)))
dp1 = {(0,0),(0,2),(0,3),(0,5),(1,1),(1,3),(2,0),(2,4)}
for k in sorted(seen):
    print(k, "Dt", pred[k], sorted(seen[k]), "DP1-allowed" if k in dp1 else "")
    for case, c in seen[k]:
        assert (case.startswith("Ga") and c == 3) == (k in dp1)
print("OK: every DP1-allowed class is FK case Ga (e=12, N_3=27), same as E0; others e=4 (level 18)")
