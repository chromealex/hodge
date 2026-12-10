"""Independent test of Freitas-Kraus Thms 10/11 (l=3, e=12) on genuine congruences E'[p] ~ E0[p], E0 = 54a1.
Data: Cremona allcurves files (github.com/JohnCremona/ecdata), paths given on the command line.
For each curve E' with 2 || N, 27 || N and a_l(E') = a_l(E0) mod p at all good l < 500 (p = 5,7,11,13,17,19):
  global symplectic type from the prime 2 (Kraus-Oesterle: both multiplicative,
  symplectic iff v2(D')/v2(D0) is a square mod p, needs p not | v2(D'));
  FK prediction at 3: same case of Table 4 as E0 (case (a): Ga,Gc,Gf) or (3/p)=1 -> symplectic.
Prints every congruence found and asserts the two agree.
"""
import sys, cypari2
pari = cypari2.Pari(); pari.allocatemem(2*10**9)
sys.path.insert(0, __file__.rsplit('/', 1)[0])

def v(m, l):
    m = int(m); k = 0
    while m % l == 0: m //= l; k += 1
    return k

def fk_case3(E):
    c4, c6, D = int(E[9]), int(E[10]), int(E[11])
    t = (v(c4, 3) if c4 else 99, v(c6, 3) if c6 else 99, v(D, 3)); Dt = (D // 3**t[2]) % 9
    a = (t[1] == 3 and t[2] == 3 and t[0] >= 2 and Dt not in (2, 4)) or t == (2, 4, 3) or t == (4, 6, 11)
    b = (t[1] == 6 and t[2] == 9 and t[0] >= 4 and Dt not in (2, 4)) or t == (2, 3, 5) or t == (4, 7, 9)
    return "a" if a else "b" if b else "?" + str(t)

def leg(a, p): return 1 if pow(a % p, (p - 1) // 2, p) == 1 else -1

E0 = pari.ellinit([1, -1, 1, 1, -1]); PR = [int(l) for l in pari.primes(95)][2:]
ap0 = {l: int(pari.ellap(E0, l)) for l in PR}
v2D0 = v(E0[11], 2); case0 = fk_case3(E0)
found = 0
for fn in sys.argv[1:]:
    for line in open(fn):
        N, cl, num, ai, r, t = line.split()
        N = int(N)
        if N % 2 or N % 4 == 0 or N % 27 or N % 81 == 0 or N == 54: continue
        E = pari.ellinit(eval(ai))
        aps = {l: int(pari.ellap(E, l)) for l in PR}
        for p in (5, 7, 11, 13, 17, 19):
            ok = True
            for l in PR:
                if l == p: continue
                if N % l: ok &= (aps[l] - ap0[l]) % p == 0
                else: ok &= ((l + 1)**2 - ap0[l]**2) % p == 0
                if not ok: break
            if not ok: continue
            v2D = v(E[11], 2)
            if v2D % p == 0: continue
            glob = leg(v2D * pow(v2D0, -1, p), p)          # +1 symplectic
            c3 = fk_case3(E)
            pred = 1 if (leg(3, p) == 1 or c3 == case0) else -1
            found += 1
            print(f"{N}{cl}{num} p={p} v2D={v2D} case3={c3} (3/p)={leg(3,p)} type@2={glob:+d} FK@3={pred:+d}", "OK" if glob == pred else "MISMATCH")
            assert c3 in ("a", "b") and glob == pred
print("congruences tested:", found)
