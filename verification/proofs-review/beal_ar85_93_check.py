"""Own check of Beal AR85/86/93 (feature/beal-search): quotient equation, inverse reconstruction, P, torsion orders."""
import sympy as sp, cypari2
pari = cypari2.Pari()
X, t, z0, z1, z2 = sp.symbols('X t z0 z1 z2')
mod = X**3 - 5
red = lambda e: sp.rem(sp.expand(e), mod, X)
e = 1 - 4*X + 2*X**2
# AR93 reconstruction: with Y=(t-X)/(t+X), U^11 = e H/V^3 satisfies 1+3Y^2 = 4U^11/e ?
Y = (t - X)/(t + X); H = t**3 + 5; V = t + X
lhs = sp.together(1 + 3*Y**2 - 4*H/V**3)
print('1+3Y^2 = 4H/V^3 identically:', sp.simplify(red(sp.numer(lhs))) == 0)
# P: U=1, Y=-(X+2)/(X-2): 1+3Y^2 = 4/e
Yp = -(X + 2)/(X - 2)
num = sp.numer(sp.together(1 + 3*Yp**2 - 4/e))
print('P on C:', red(num) == 0)
# t=-2 gives Y = (-2-X)/(-2+X) = P's Y, and e H/V^3 = 1 at t=-2?
v = sp.together(e*(-8 + 5)/(-2 + X)**3 - 1); print('U^11=1 at t=-2:', red(sp.numer(v)) == 0)
# (X-2)^3 = -3e
print('(X-2)^3 = -3e:', red((X - 2)**3 + 3*e) == 0)
# AR85: e not an 11th power in E: check via a prime where e mod p is not an 11th power (p = 1 mod 11 with root)
nf = pari.nfinit('x^3-5')
for p in [23, 67, 89, 199, 331]:
    if (p - 1) % 11: continue
    for r in range(p):
        if (r**3 - 5) % p == 0:
            ev = (1 - 4*r + 2*r*r) % p
            print('  p=%d root %d: e^((p-1)/11) = %d (not 11th power iff !=1)' % (p, r, pow(ev, (p-1)//11, p)))
            break
# AR86 torsion: char polys at degree-one primes via PARI hyperellcharpoly on y^2 = x^11 - 3a^10, a = 12/e
def charpoly(p, r):
    ev = (1 - 4*r + 2*r*r) % p; a = 12*pow(ev, -1, p) % p
    P = pari.hyperellcharpoly(pari('Mod(1,%d)' % p)*(pari('x^11') - 3*pow(a, 10, p)))
    return P
for p in (13, 17, 23):
    r = next(r for r in range(p) if (r**3 - 5) % p == 0)
    P = charpoly(p, r); n = int(pari.subst(P, 'x', 1))
    print('p=%d root %d: #J(F_p) = %d, factor %s, mod 11 = %d' % (p, r, n, pari.factor(n), n % 11))
from math import gcd
print('gcd(#J(F13), #J(F17)) =', gcd(13**5 + 1, 17**5 + 1))
