import cypari2; from fractions import Fraction as F
pari=cypari2.Pari(); pari.allocatemem(10**9)
H=pari.hgminit([6,3,2],[1,1,1,1,1])
for name,t in [('46656/1e6',F(46656,10**6)),('1e6/46656',F(10**6,46656))]:
    for p in [7,11,13,17,19,23]:
        P=pari.hgmeulerfactor(H,pari(f"{t.numerator}/{t.denominator}"),p)
        print(name,p,P, 'root p^-2:', pari.subst(P,'x',pari(f"1/{p}^2")), pari.subst(P,'x',pari(f"-1/{p}^2")))
