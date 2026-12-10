# q=11: x^3+y^11=2 — status 2026-12-10 (unreviewed)

1. New classes: searches over quadratic/cubic points (quadK.py R=60, cubpts.py), divisors x=p(y)/d (divx.py, deg<=4, |coef|<=6 for d=1, <=3 for d<=6),
   y=r(x)/d (divy.py, deg<=2) found only P=(1,1), the fibre y=1, and the quartic divisor D (y^4-y^3+3y^2-2y+1, x=y^3+y^2-y+2). No new class.
2. (1-zeta11)-descent over Q(zeta11, 2^(1/3)) (deg 30, Cl=[3], d11c.py): global part fine, but local points of degree 1,2 over Q11(zeta11)
   span only 3 of the expected 11 local dimensions (11th powers compress the image). No bound obtained.
3. Conditional Chabauty (chab11.py, output chab11.txt): with logs of P and D (2-adic, disc at infinity, T=y^7/x^2·c, v2(T)>=1)
   106 triples (d1,d2,d3) give a determinant series with unique minimal-valuation term T^1 for every v2(T)>=1.
   => IF rank J(C_11)(Q) = 2, the 2-adic disc at infinity contains only infinity, hence A^3+B^11=2^r has no coprime solutions with |A|,|B|>1.
   Unconditional status: rank <= 4 (3-descent, Cl of deg-22 field under GRH; bnfcertify running on Mac). Gap: show the two extra Selmer classes are Sha.
