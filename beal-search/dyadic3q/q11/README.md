# q=11: x^3+y^11=2 — status 2026-12-10 (unreviewed)

1. New classes: searches over quadratic/cubic points (quadK.py R=60, cubpts.py), divisors x=p(y)/d (divx.py, deg<=4, |coef|<=6 for d=1, <=3 for d<=6),
   y=r(x)/d (divy.py, deg<=2) found only P=(1,1), the fibre y=1, and the quartic divisor D (y^4-y^3+3y^2-2y+1, x=y^3+y^2-y+2). No new class.
2. (1-zeta11)-descent over Q(zeta11, 2^(1/3)) (deg 30, Cl=[3], d11c.py): global part fine, but local points of degree 1,2 over Q11(zeta11)
   span only 3 of the expected 11 local dimensions (11th powers compress the image). No bound obtained.
3. Conditional Chabauty (chab11.py, output chab11.txt): with logs of P and D (2-adic, disc at infinity, T=y^7/x^2·c, v2(T)>=1)
   106 triples (d1,d2,d3) give a determinant series with unique minimal-valuation term T^1 for every v2(T)>=1.
   => IF rank J(C_11)(Q) = 2, the 2-adic disc at infinity contains only infinity, hence A^3+B^11=2^r has no coprime solutions with |A|,|B|>1.
   Unconditional status: rank <= 4 (3-descent, Cl of deg-22 field under GRH; bnfcertify running on Mac). Gap: show the two extra Selmer classes are Sha.

## 2026-12-10, attempt at unconditional rank 2
4. Divisor search by y-polynomial h with Res(h, y^11-2)*a^22 a cube (hsearch.py): deg 4 |c|<=30, deg 5 <=20, deg 6 <=10, deg 7 <=6, deg 8 <=4
   (~3.2e8 candidates): only the known quartic D and its degree-7 complements. No new class.
5. (1-zeta_p)-descent, p=q, tested on q=5 (rank 2 known): points over K_v and over tame, wild (w^5=pi*u) and unramified (deg 3,5) extensions
   span only 3 of the 5 local dimensions (dp5h.py, dp5u.py). Local Hilbert pairing (hilb.gp, via product formula with tame symbols) confirms the
   found subspace W3 is isotropic and P is orthogonal to it; W3^perp gives the valid bound Sel <= 3 for q=5 (truth 2). For q=11 the same bound
   is >= 8, useless. Conclusion: this route does not give rank 2 for q=11.
   Remaining route: Cassels-Tate pairing on Sel^(1-zeta3) (local image at 3 is complete there), no ready algorithm for superelliptic Jacobians.
