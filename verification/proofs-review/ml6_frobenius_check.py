"""ML-6 arithmetic check (own): for the hypergeometric motive H((1/6..5/6);0^5) = block V, count primes where the
Euler factor has the root +p^2 (Tate-class signature), and where det(Frob) = -1 (so the automatic O(5) eigenvalue is -p^2
and +p^2 is NOT forced). Compare psi=5/3 with control parameters."""
import cypari2
pari = cypari2.Pari(); pari.allocatemem(2*10**9)
H = pari('hgminit([2,3,6],[1,1,1,1,1])')
def test(z, lab, pmax=600):
    z = pari(z); num, den = int(pari.numerator(z)), int(pari.denominator(z))
    tot = root = forced_neg = root_when_neg = 0
    for p in pari.primes(pari.primepi(pmax)):
        p = int(p)
        if p < 7 or num % p == 0 or den % p == 0 or (num-den) % p == 0: continue
        P = pari.hgmeulerfactor(H, z, p)   # polynomial in x, constant term 1
        Px = pari('Pol(Vecrev(%s))' % P)   # reciprocal: roots = Frobenius eigenvalues
        tot += 1
        r = int(pari.subst(Px, 'x', p**2)) == 0
        rm = int(pari.subst(Px, 'x', -p**2)) == 0
        lead = int(pari.polcoef(P, 5))      # = -det(Frob) for deg-5 L-factor prod(1 - a_i T)
        detF = -lead // abs(lead) if lead else 0
        root += r
        if detF == -1:
            forced_neg += 1; root_when_neg += r
    print('%-22s z=%-14s primes %3d | root +p^2: %3d | det=-1: %3d, of these with root +p^2: %3d' % (lab, z, tot, root, forced_neg, root_when_neg))
test('15625/729', 'psi=5/3')
test('729/15625', 'inverse of psi=5/3')
test('15625/728', 'control a')
test('15626/729', 'control b')
test('4096/729', 'control psi=4/3')
test('117649/4096', 'control psi=7/4')
