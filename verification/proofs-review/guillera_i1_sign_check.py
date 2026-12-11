"""Own check of Guillera И1 (main 0355bdd) via cypari2: sign of the +-p^2 root of the HGM Euler factor
H=[1/2,1/3,2/3,1/6,5/6] at t=-80^3 vs chi_5(p); controls t=(5/3)^6 and -(4/3)^6 (expect +p^2)."""
import cypari2
pari = cypari2.Pari(); pari.allocatemem(10**9)
H = pari('hgminit([1/2,1/3,2/3,1/6,5/6])')
x = pari('x')
for name, t, ch in [('5/3', pari('(5/3)^6'), 1), ('-(4/3)^6', pari('-(4/3)^6'), 1), ('-80^3', pari('-80^3'), 5)]:
    ok = bad = und = 0; badl = []
    for p in pari.primes([7, 400]):
        p = int(p)
        if int(pari.numerator(t*(t-1))) % p == 0 or int(pari.denominator(t)) % p == 0: continue
        P = pari.hgmeulerfactor(H, t, p)
        if int(pari.poldegree(P)) < 5: und += 1; continue
        a = int(pari.valuation(P, 1 - p**2*x)); b = int(pari.valuation(P, 1 + p**2*x))
        if (a > 0) == (b > 0): und += 1; continue
        s = 1 if a > 0 else -1
        e = 1 if ch == 1 else int(pari.kronecker(ch, p))
        if s == e: ok += 1
        else: bad += 1; badl.append(p)
    print('t=%s: agree %d disagree %d undetermined %d %s' % (name, ok, bad, und, badl[:10]))
