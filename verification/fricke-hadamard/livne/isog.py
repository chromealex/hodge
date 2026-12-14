"""psi_B: E_B(r) -> E_B(1/(27r)) is a cyclic 9-isogeny over Q(r) followed by an isomorphism over Q(sqrt-3)(r).
Symbolic Velu over Q(r): E/<(0,0)> then the 3-subgroup x=(6r-1)/r; c4, c6 ratios 9r^4, -27r^6 => u^2=-3r^2."""
import cypari2; pari=cypari2.Pari(); pari.allocatemem(4*10**9)
pari('E=ellinit(ellfromeqn(x^2*y+x*y^2+1+((1-3*r)/r)*x*y)); I1=ellisogeny(E,[0,0]); E1=ellinit(I1[1])')
pari('Et=ellinit(ellfromeqn(x^2*y+x*y^2+1+((1-3*rr)/rr)*x*y)); Et=ellinit(substvec(Et[1..5],[rr],[1/(27*r)]))')
pari('I2=ellisogeny(E1,r*x+(-6*r+1)); E2=ellinit(I2[1])')
print('E:', pari('E[1..5]'))
print('j(E2)=j(E_B(1/27r)):', pari('simplify(E2.j-Et.j)')==0, '; j(E2)=j(E) (dual)?', pari('simplify(E2.j-E.j)')==0)
print('c4 ratio', pari('simplify(Et.c4/E2.c4)'), ' c6 ratio', pari('simplify(Et.c6/E2.c6)'))
print('3-division of E1:', pari('factor(elldivpol(E1,3))'))
