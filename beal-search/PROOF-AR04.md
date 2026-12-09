# PROOF-AR04 — Adaptive mixed-factor descent and exact dyadic pruning

## Adaptive determinant family: exact normal form and descent criterion

Let 0<x<y be coprime integers, z=x+y. For n>=2 define F_n by forming the positive triple
 (y-x, (n-1)x+y, (n-2)x+2y)
and dividing by its common gcd. This is additive, since the first two terms sum to the third. The common gcd is g=gcd(y-x,n): indeed (n-1)x+y=nx+(y-x), and gcd(x,y-x)=1. Put d=(y-x)/g and m=n/g. Then
 F_n(x,y,z)=(d,mx+d,mx+2d), gcd(d,m)=gcd(d,x)=1.
Thus it is a primitive positive triple, already ordered. Conversely, every divisor g of y-x and positive m with gcd(m,d)=1 and gm>=2 produces exactly this normalized triple with n=gm. Applying the same F_n to the output, the new normalizing gcd is gcd(mx,gm)=m, since gcd(x,g)=1. Its parameters are interchanged; the output is (x,g d+x,g d+2x)=(x,y,z). Hence F_n is an involution, not a universal descending map.

The change in maximum term is EXACT:
 H(F_n)-H=(m-2)x+(2-g)d.
For a fixed input all strictly decreasing parameters can be enumerated without a search over an unbounded n: enumerate divisors g of y-x, put d=(y-x)/g, then enumerate precisely
 1<=m<=floor((z-2d-1)/x), gcd(m,d)=1, gm>=2.
If the upper bound is less than 1 the list is empty. The formula follows from the integer inequality mx+2d<z. In particular m=1,g>=2 always decreases the height. The parameter depends on the input; this is outside the fixed-map hypothesis of AR01. It uses no numerical approximation.

Define G(t) as the gcd of positive prime valuations of t>1, and G(1)=infinity. For positive terms the Beal power condition is G>=3 (with the unit convention). A member of this family is a valid descent from a hypothetical primitive Beal counterexample IF AND ONLY IF the strict height condition above and G(d),G(mx+d),G(mx+2d)>=3 hold. This is a finite exact characterization for each input, not a guarantee of existence and not a uniform finite search across all inputs. For d>1 the first condition is equivalent to d being a nonunit perfect power of exponent >=3. No new perfect-power triple is asserted.

## Exact dyadic pruning theorem

Assume only that the unique even term among x,y,z is divisible by 8; this holds for every hypothetical primitive Beal counterexample. Then v2(y-x) is 0 when x,y have different parities and is 1 when both are odd: in the latter case y=-x mod 8 and y-x=-2x mod 8. Consequently v2(d)<=1. If d is even, it cannot be a perfect power of exponent >=3, and the even output term fails divisibility by 8.

If d is odd but x is even, x is divisible by 8, so mx+2d has v2=1 for every m. Hence no output of the family can be Beal in that case, regardless of n. When x,d are odd and m is odd, the unique even output is mx+d. When x,d are odd and m is even, the unique even output is mx+2d. We obtain the exact equivalence:
 all output terms are odd except for a multiple of 8
 iff d and x are odd and either (m odd and mx+d=0 mod 8) or (m even and mx+2d=0 mod 8).
For even m this requires v2(m)=1. These conditions are sufficient only for the divisibility-by-8 test, not for the global perfect-power conditions.

For m=1,g>=2, the equivalence specializes as follows. If x is even, fail. If x is odd and y is even, g,d are odd and gd=y-x=-x mod 8; x+d=0 mod 8 iff g=1 mod 8. If x,y are both odd, d must be odd and v2(g)=1, so g(x+d)=gx+y-x. Divisibility of x+d by 8 is equivalent to gx=x-y mod 16. Thus the exact test is g even and gx=x-y mod 16 (which itself implies v2(g)=1). Merely requiring g=2 mod 8 is necessary but NOT sufficient. The regression initially rejected that weaker equivalence; it is corrected here.

As a special case, n=3 never gives a Beal output when the input even term is divisible by 4. In that case g divides 3 and is odd. If both x,y are odd, y-x has v2=1; if x is even, the output sum (x+2y)/g has v2=1; if y is even, the second term (2x+y)/g has v2=1. Thus the simple fixed 3-dual has a dyadic obstruction even where it decreases height.

## Positive adaptive construction on a larger class

Let x=125=5^3 and d=27=3^3. Choose positive even b satisfying b=5 mod 27, b=6 mod 121, b=1 mod 5. The moduli 2,27,121,5 are coprime, so CRT provides infinitely many b, arbitrarily large. Put y=b^3, z=x+y, and for large b put g=(y-x)/27>=2, n=g,m=1. The input is primitive, because b is coprime to 5; g is coprime to 5 because gd=y-x. The normalization is exactly g. The input has two exact cubes, and its even term is divisible by 8. Also z=125+6^3=341 mod 121, so v_11(z)=1, proving explicitly that the third input term is NOT any perfect power. The output is always
 (27,152,179).
Its first term is a cube, and its unique even term has v2=3; the height is strictly smaller than z for large b. The output is NOT a Beal counterexample: 152=8*19 has depth 1 and 179 is prime. This demonstrates a genuinely adaptive height-lowering family surviving the basic dyadic test and using two globally exact input powers, without assuming the global third-power equality. It is not evidence that the final two power conditions can be enforced. The missing global condition remains decisive.

## Cyclic quadratic mixed-factor depth identity (derived arithmetic)

For T=x,y,z take respectively M=y+z,x+z,y-x. The product TM is the positive difference of squares of the other two terms; adjoining those squares yields a primitive additive triple because the two original terms are coprime. For odd T, gcd(T,M)=1, hence G(TM)=gcd(G(T),G(M)) using the unit convention. For even T with v2(T)>=2, gcd(T,M)=2 and v2(M)=1; the odd parts have disjoint support. Write h=v2(T), u=T/2^h and v=M/2. Then G(TM)=gcd(h+1,G(u),G(v)), and gcd(G(TM),G(T))=1 because G(T) divides h. This proves an exact global depth formula for the quadratic products, but does not force any of their depths to exceed two. These formulas are elementary consequences of unique factorization and are not submitted as original candidates.

## Verification and scope

Verifier: verifyAR04.mjs (commit 7e59cab1b3f0ceb7ad9ce14d021da4e85a6b924b). Exact integer JS fixtures, evaluated in the connector execution runtime, not a separate Node/CAS process:
- 346415 maps (coprime 1<=x<y<=120, 2<=n<=80); normalization, involution, primitivity, height.
- 22670 strictly decreasing maps in that bounded n grid; 53918 descending family enumerations with the analytic m bound and no n<=80 cap.
- 87295 maps in the v2(input even)>=3 subgrid, 10870 pass the exact dyadic equivalence, 6 also meet nonunit d depth>=3 and height decrease within the bounded grid. No fixture with x>1 and G(x)>=3 met all those latter filters within this small grid (witness=null).
- 2201 fixed n=3 dual checks with input even divisible by 4.
- 10971 cyclic quadratic depth checks.
- PASS; the initial overweak m=1 congruence failed and was corrected to the mod-16 equivalence before the passing run.
These are finite regressions, not a proof of global power preservation. The proofs above are symbolic. No independent review, no new Beal signatures solved, no Beal conjecture proof. Mac BNF untouched.

## Prior-art screen (2026-12-09)

Queries: generalized Fermat adaptive descent primitive abc triples linear fractional involution determinant perfect powers arithmetic progression; Beal conjecture descent transformation difference involution primitive triples; abc triples involution determinant descent mediant arithmetic progression perfect powers; primitive abc triple transformation 2a+b a+2b difference Eisenstein integers descent generalized Fermat. Related literature: Bennett–Chen–Dahmen–Yazdani, Generalized Fermat equations: A miscellany, DOI 10.1142/S179304211530001X (modular and descent methods); Perfect powers in arithmetic progression, https://math.unideb.hu/sites/default/files/inline-files/ramseyref.pdf (related constraints); Eisenstein integer arithmetic https://mathworld.wolfram.com/EisensteinInteger.html (classical background for the fixed 3-transform). No exact adaptive normal-form + height + dyadic classification identified in these preliminary search results. The linear algebra, gcd and CRT are standard; the combined research criterion is a PRIORITY UNRESOLVED candidate, not an assertion of novelty. A deeper prior-art check is required.
