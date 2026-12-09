# PROOF-AR66 — Singular 11 branch and finite unit-twist reduction

## Statement and dependency
Retain AR65's hypotheses and notation: positive primitive A^3+B^11=C^r, C=D*c^3, D in {2,3,4,5}, r>=5 prime distinct from 11, X^3=D and E=Q(X). Primitivity means pairwise coprime A,B,C. Assume AR63's computational proof (Mac replay AR63-RUN-01), hence AR64. AR65 already excludes 11|AC. We now exclude 11|B, independently of any BNF, and reduce every remaining hypothetical solution, uniformly in r, to a rational point on one of at most 15 explicit smooth plane curves of degree 11. No claim that these curves lack rational points. This is not a full signature or Beal exclusion.

## 1. Global unit class
By AR65 sections 1–4, 3 does not divide B, alpha=c^r X^r-A is an integral 11-virtual unit of norm B^11, the cubic class group is trivial, and a specified epsilon generates O_E*/O_E*^11. The latter is a statement modulo eleventh powers, not a claim that epsilon is a fundamental unit. Thus
 alpha=epsilon^j beta^11, j in {0,...,10}, beta integral in E.
The units are epsilon=X-1 (D=2), X²-2 (D=3), X²/2-1 (D=4), 1-4X+2X² (D=5), all of norm 1. Since alpha is integral and epsilon is a unit, beta is integral. Write r=3k+s with s=1 or 2 and F=c^r D^k, so alpha=F X^s-A. When A,c are units at a prime not dividing D set t=A/F, so alpha=F(X^s-t). If j=0, the twist z=X^m beta with m=2 for s=1 and m=1 for s=2 gives z^11 as a sum of two nonzero radical monomials with distinct nonzero exponents mod3. AR64 excludes this. Consequently j cannot be zero for any solution, independent of divisibility by 11.

## 2. Singular branch 11|B
If 11 divides B then A,C,c,F are units at 11. The equation gives t³=D^s modulo 11^11 (in particular modulo121), since N(alpha)=F³(D^s-t³)=B^11. The cubing map on Z_11* is bijective: it is bijective on F11* and has unit derivative. Let R be the unique root of R³=D in Z_11*. Then t=R^s mod121. The completion algebra of E at 11 is Q_11 times its unramified quadratic extension. In the quadratic factor identify X=R*zeta with zeta²+zeta+1=0, a primitive cube root of unity; this quadratic polynomial is irreducible modulo11. Alpha is a unit there because zeta^s!=1 modulo11.

For a unit u in this quadratic factor define L_2(u)=(u^120-1)/11 mod11, expressed in basis 1,zeta of F121. This is a homomorphism on multiplicative classes with kernel the local eleventh powers, by AR65. Rational units have L_2 in F11. The identity
 (zeta^s-1)^2=-3*zeta^s
 implies L_2(zeta^s-1) is rational, since L_2(zeta)=0 and 2 is invertible mod11. But alpha=F*R^s*(zeta^s-1) mod121 in this factor. Hence its nonconstant zeta coordinate in L_2 vanishes. From alpha=epsilon^j beta^11, beta is a local unit in this quadratic factor and the coordinate equals j times the nonconstant coordinate of L_2(epsilon).

The AR65 unit logs in the global residue basis 1,X,X² are (0,b,d)=(0,1,6),(0,6,2),(0,6,6),(0,6,4) respectively. Evaluating X=R*zeta gives the coefficient bR-dR² of zeta. The lifted roots R modulo121 are 73,9,5,47 respectively. These give nonconstant coordinates 10,2,1,4 modulo11, all nonzero. Therefore j=0, contradicting section 1. This argument uses only the quadratic factor; we do NOT apply the unit logarithm to the vanishing linear factor. Thus 11|B is excluded. Together with AR65, every possible solution must satisfy 11 not dividing ABC.

## 3. Exact regular filter at 11
Now A,B,C,c,F are 11-units, and t is a unit with t³!=D^s modulo11. The full cubic residue logarithm L from AR65 is defined on X^s-t. Since L(F) has only constant coordinate, the two nonconstant coordinates of L(X^s-t) must equal j*(b,d) modulo11. Exhaustively enumerate the 99 eligible t residues mod121 for each s, comparing with each of 11 classes. The exact JS algorithm uses multiplication in (Z/121)[X]/(X³-D), exponent 120, and division by11 of the coefficient differences. The counts (including j=0 before the AR64 exclusion) are:

| D | passing t per chart | possible j |
|---|---:|---|
| 2 |19|0,1,2,3,4,5,6,7,8,9,10|
| 3 |8|0,1,3,4,6,9|
| 4 |19|0,1,2,3,4,5,6,7,8,9,10|
| 5 |8|0,4,5,6,10|

These sets do not depend on r except through s. The two charts correspond by t_2=D/t_1: X*(X²-t_2)=-t_2*(X-D/t_2); L(X) is rational because 3L(X)=L(D), and rational scalars do not change the nonconstant coordinates. The verifier checks this correspondence for all 54 passing rows of the first chart. It also emits every pair (t,j) so that the certificate is reproducible.

No contradiction follows from a passing row alone. In fact for each such t and fixed r, the constant coordinate can always be made equal to zero (the constant coordinate of L(epsilon^j)) by choosing the second 11-adic digit of c, with any prescribed nonzero residue c mod11. This follows because L(c^r D^k)=r L(c)+k L(D) and c=c0+11v gives an affine function of v with nonzero slope r*120/c0 mod11. Here r!=11. Then choose the 11-adic integer A=F*t. The local class of alpha/epsilon^j is an eleventh power, so its norm B^11 has a unit root B in Q_11; N(epsilon)=1. This gives local solutions, not global integer solutions. It explains why adding the rational norm condition at 11 alone cannot eliminate these passing classes. The verifier checks unique scale digits for six representative r values.

## 4. Auxiliary split prime 67
For D=3 and D=5, T³-D splits into three distinct linear factors modulo67; roots are respectively (18,53,63) and (32,45,57). The polynomial discriminant is a unit at67, so these give the three residue components of the maximal order. The unit character on F67* is chi(u)=u^6, with image mu_11 and kernel the eleventh powers. Choose any generator g of mu_11 (the algorithm searches nontrivial sixth powers); the character triples of epsilon are respectively (62,64,9) and (25,22,24).

If c is a unit at67, F is also a unit. Then for some t in F67 and scalar character g^h, h=0,...,10, each nonzero component of alpha requires
 g^h * (x_i^s-t)^6 = chi(epsilon(x_i))^j.
If x_i^s=t, alpha is zero in that component and we impose NO condition there. This omission is deliberate and makes the necessary test valid also for 67|B. If c is divisible by67, primitivity forces A a unit; alpha is then a rational unit modulo67 and the test uses the infinity row, all three components equal to the same g^h. Thus all possible cases at67 are covered. Allow every scalar character (no extra restriction on r or c). For each j, enumerate the 68 projective values of t and 11 scalar characters, separately for both s. The exact finite-field results are:
 D=3: j in {0,1,6,7,9,10};
 D=5: j in {0,2,4,8,9,10}.
For D=2,4 the polynomial is irreducible modulo67 and this auxiliary filter is not used. These are necessary tests only; passing does not prove a global solution.

Intersect the regular sets from section 3 and the split-prime sets, and remove j=0 by AR64. The remaining possibilities, in either chart, are:
 D=2,4: j=1,...,10;
 D=3: j in {1,6,9};
 D=5: j in {4,10}.
These reductions are uniform in every eligible prime r.

## 5. Remaining global curves (not solved)
Put z=X^m beta, with the same m as section1. For a solution, epsilon^j z^11=X^(11m)*alpha has zero trace and both nonconstant radical coefficients nonzero. Write z=u+vX+wX², u,v,w in Q. Thus [u:v:w] is a rational point on
 T_(D,j): Tr_E/Q(epsilon^j*(u+vX+wX²)^11)=0.
The form is homogeneous over Q. Over an algebraic closure, the linear change from (u,v,w) to the three conjugate coordinates is invertible by the Vandermonde determinant; multiplying coordinates by eleventh roots of the three nonzero unit conjugates gives the Fermat plane curve of degree 11. Hence T_(D,j) is a smooth geometrically integral plane curve of genus 45, a twist (a form isomorphic over an algebraic closure) of F11. This is a reduction to a necessary rational-point condition, not an equivalence: actual solutions also require the two radical coefficients to have the prescribed integer forms.

D=2 and D=4 have the same field and the same unit: under X_4=X_2², X_4²/2=X_2. Their cubic coordinate systems are related by an invertible rational linear change, so the trace curves are identical up to Q-isomorphism for the same j. Thus at most 10+3+2=15 curve models suffice for all four cores and all r (not asserting pairwise nonisomorphism of the fifteen). By Faltings each has finitely many rational points, but this gives neither a list nor an effective bound here. The rank-one AR63 quotient method for the untwisted j=0 case does not automatically apply to these twists: over Q the Galois action on the eleventh-root coordinate scalings may obstruct descent of the S3 quotient. A separate proof is needed.

## 6. Status and sources
AR66 proves the additional singular branch exclusion conditional only on AR63/64, and gives exact necessary unit-class filters and a finite uniform list of global curve models. It does NOT prove that the regular branch is empty or close new full signatures. No BNF or Coleman calculation is repeated. Standard ingredients: virtual units, Hensel, local logarithms, finite-field characters, twists and Faltings. Related general descent/twist methods occur in Siksek–Stoll, "Partial descent on hyperelliptic curves and the generalized Fermat equation x^3+y^4+z^5=0", BLMS 44 (2012), 151–166, DOI 10.1112/blms/bdr086 (abstract checked), and the Kummer descent exposition at https://sarangop1728.github.io/7-adic-settlers-of-cartan/ (web exposition checked). These do not establish priority for our exact filters. No comprehensive literature audit or independent review of AR63. Specific singular argument and restricted twist list marked PRIORITY UNRESOLVED. The JS verifier computes actual finite-ring arithmetic, not rational points. The all-integer computations fit within exact safe Number bounds in the given fixtures; no standalone Node run here. Reproduce node beal-search/verifyAR66.mjs.