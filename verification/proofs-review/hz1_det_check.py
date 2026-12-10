"""Own check of HZ-1(c) (main 72b291c, verification/hz-5-3): V = HGM with cyclotomic data alpha=[2,3,6], beta=[1,1,1,1,1]
at t = 15625/729 (and inverse, both tried). delta(p) = sign of det(Frob_p|V)/p^10 (V = <v>(-2) + V', det V'(2) = +-1)
compared with (76/p) = (19/p)-type character; also the Euler factor has root +p^2 (the Hodge class)."""
import cypari2; pari = cypari2.Pari()
H = pari.hgminit([2, 3, 6], [1, 1, 1, 1, 1])
print('hgm params (weight etc):', pari.hgmparams(H))
for t in (pari('15625/729'), pari('729/15625')):
    ok = 0; tot = 0; root = 0
    for p in pari.primes(80):
        p = int(p)
        if p in (2, 3, 5, 7, 19): continue
        try:
            P = pari.hgmeulerfactor(H, t, p)
        except Exception as e:
            continue
        deg = int(pari.poldegree(P)); lead = P[deg] if False else pari.polcoef(P, deg)
        # P(T) = det(1 - Frob T); leading coeff = (-1)^deg det Frob
        detF = int(lead)*(-1)**deg
        s = 1 if detF > 0 else -1
        tot += 1; ok += (s == int(pari.kronecker(76, p)))
        root += (pari.subst(P, 'x', pari(1)/p**2) == 0)
    print('t =', t, ': deg', deg, '; sign det = (76/p) at', ok, 'of', tot, 'primes; +p^2 root at', root, 'of', tot)
