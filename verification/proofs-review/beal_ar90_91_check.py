"""Quick own checks: AR90 h(Q(zeta33)) = 1; AR91 epsilon/4 is an 11th power at the degree-one prime of Q(5^(1/3)) over 11."""
import cypari2; pari = cypari2.Pari(); pari.allocatemem(2*10**9)
print('h(Q(zeta33)) =', pari('bnfinit(polcyclo(33),1).no'), '(GRH; Masley-Montgomery list confirms h=1)')
print('AR91:', pari('''my(R=polrootspadic(x^3-5,11,12)[1], e=1-4*R+2*R^2, b=e/4); [R, valuation(b,11), (b^10-1)%11^2==0, (b^10-1)]'''))
