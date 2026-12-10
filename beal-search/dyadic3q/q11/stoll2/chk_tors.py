from sage.all import *
exec(open('logs11.py').read().split("# P0: y=1")[0])
B = PolynomialRing(Q,'th'); th=B.gen()
R3 = B.quotient(th**11-2,'tb'); tb=R3.gen()
ti = tb**10/2 if False else tb**10 * Q(Rz(2).inverse_of_unit())
TW = -a*ti**4
for k in forms[:10]:
    v = horner(Gco[k], TW, R3(1))
    co = [lift3(c) for c in v.lift().list()]
    print(k, 'min val of log(W-inf)*3^E coeffs:', min([ZZ(x%3**N).valuation(3) if x%3**N else 999 for c in co for x in c]))
