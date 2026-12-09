# PROOF-AR81 — Actual Frey-form sieve, a persistent imprimitive class, and the residual-motive barrier

## Scope and correction

Return to AR65–69 for primitive positive solutions A^3+B^11=(5c^3)^r, r>=5 prime, r!=11. Write r=3k+s, s=1,2, d=5^s and Z=5^k c^r. Then A^3+B^11=d Z^3. Under the AR63/64 assumptions the cubic descent AR65–66 gives 11 not dividing ABC and the unit class j=4 or10 in E_cub=Q(X), X^3=5, with epsilon=1-4X+2X^2. The signed Frey curve AR67 is a quadratic twist by +/-1 of
 E(A,Z,d): y²=x³-3dAZ x+d(dZ³+A³).
AR67 gives lowered levels 1350 (B even) and 10800 (B odd) for the residual mod11 representation. We use these earlier results conditionally, not a new verification of AR63, its Coleman computation, or AR67's full local level-lowering proof.

This stage actually retrieves and counts the rational newforms at both levels by modularity and the published Cremona elliptic-curve data, computes their integer Frobenius traces directly, and identifies the four surviving rational forms. More importantly it proves that the AR69 signed projective sieve CANNOT have the previously hoped-for four zero outcomes: an imprimitive global class supplies four persistent forms. This corrects the conditional goal stated in AR69 and AR70–80. It is not a proof of Beal and not a new family closure.

## 1. Exact data and finite sieve

Data source: https://github.com/JohnCremona/ecdata/tree/6fedd3ab463a70e52061ebc0b04832ad19fd2e01/allcurves (Cremona elliptic curve database, Artistic License 2.0; see https://mathbases.org/d/cremona-ecdata). Retrieved through the GitHub connector, pinned commit 6fedd3ab463a70e52061ebc0b04832ad19fd2e01. The file ar81-ecdata.json records one model (number 1) per isogeny class, exactly 22 at conductor1350 and 100 at conductor10800, together with source paths and blobs. By modularity, rational normalized weight-two newforms of these levels and trivial character correspond to rational elliptic isogeny classes. We rely on completeness of the published conductor data for the enumeration; the actual traces are recomputed by exact finite-field point counting, not copied from the database. For odd good prime l,
 a_l=-sum_(x in F_l) phi((a1*x+a3)^2+4*(x^3+a2*x²+a4*x+a6))
 for the general Weierstrass coefficients (a1,a2,a3,a4,a6), including the point at infinity. Reduce coefficients before arithmetic. Each trace checked against Hasse. Rational forms have only one residue coefficient modulo11, so no ambiguity of prime above11 arises.

The signed projective trace filter AR68 is exact for its relaxed union: scaling (A,Z) by h multiplies the norm difference by h³ and twists the Frey curve by h. On F_l*/F_l*^11 cubing is invertible, so all projective ratios can be considered while allowing both signs of a_l. At singular pairs allow +/- (l+1), the necessary residual trace at a removed multiplicative prime. In AR69 the local cubic condition is further required, with j fixed across all primes. At fully split primes 67,199,1123 use the exact common-scalar order-eleven character condition of AR69.

We add the previously unused type (1,2) cubic factorization at l=23,89,263, where l=2 mod3 and l=+/-1 mod11. The unique rational cube root R0 of 5 gives X=R0 in the linear factor and X=R0*zeta in F_(l²), zeta²+zeta+1=0, in the quadratic factor. These describe the full residue algebra because l is outside3,5. When l=1 mod11, let h run over the eleven scalar character values in F_l; its character in the quadratic factor is h² because l+1=2 mod11. For each nonzero component of Z X^s-A in a projective chart require the product of its character and the scalar character to equal the corresponding character of epsilon^j. Skip zero components, as in AR69. When l=-1 mod11 the linear component has trivial order-eleven quotient, and all rational scalars have trivial order-eleven character also in the quadratic factor; thus only the quadratic component is tested. This is a necessary condition even at singular pairs, not a sufficiency claim for global lifting. The two d charts have the same signed trace sets at all selected primes, checked independently.

The new type-(1,2) sets:
 l=23: j4 {2,3,5,6,8,9}, j10 {2,5,6,9};
 l=89: j4 {2,3,5,6,8,9}, j10 all F11;
 l=263: j4 F11 except 0, j10 all F11.
These sharpen the original ordinary prime filters. Exact results using original primes 7,13,17,19,23,67,199,1123, and also using the strengthened sets, are the same:
 level1350: all 22 rational forms excluded for both j;
 level10800: 96 of 100 rational forms excluded for both j, four survive for j=4 only.
The surviving models in Cremona notation are
 10800n1 [0,0,0,-6750,219375],
 10800o1 [0,0,0,-750,-8125],
 10800ba1 [0,0,0,-270,1755],
 10800bb1 [0,0,0,-30,-65].
Their traces are computed in verifyAR81.mjs. The extra type-(1,2) sets were independently reproduced in Python for both coefficient charts. No nonrational form or prime of a nonrational coefficient field is certified by this run. The newspace dimensions 26 and152 of AR67 leave dimensions 4 and52 outside the rational part. Do not equate 118 rational exclusions with exclusion of 118 arbitrary eigenforms of any coefficient field.

## 2. Persistent imprimitive projective class

The four models above are exactly quadratic twists by 15,-5,3,-1, respectively, of
 E_*: y²=x³-30x+65 = E(2,1,5).
The projective coefficient ratio here is A/Z=2 and the norm difference is 5-8=-3. In the cubic field X³=5 there is the elementary exact identity
 (X-2)^3=-3*epsilon.
Hence (X-2)^12=81*epsilon^4, or
 (X-2)/81=epsilon^4*(X-2)^(-11).
Taking norms gives the rational signed coefficient equation with A=2/81,Z=1/81,B=-1/3:
 5*Z³-A³ = (-1/3)^11.
Clearing denominators with the weighted scaling (A,Z)->3^11*(A,Z), B->3³ B gives (A,Z,B)=(2*3^7,3^7,-9), an exact nonprimitive solution of A³+B^11=5 Z³. It is NOT a solution of the positive primitive problem or evidence for a counterexample to Beal. It has a common factor3, and the sign of B is negative.

At every rational prime l outside {2,3,5,11}, the rational coefficient pair (2/81,1/81) consists of units or admissible projective coordinates with denominator prime to l. Its algebraic factor is precisely epsilon^4 times an eleventh power, and its rational norm is an eleventh power. In fact X-2 has norm -3 and is a unit at all such primes, so there is no exceptional denominator. It therefore passes every ordinary projective trace test and every cubic-unit character test used in AR69 or section1, for j=4. Its Frey curve is a quadratic twist of E_*, with twist factor 1/81; thus its good trace is the same up to sign. All four displayed forms are twists of E_* by rational numbers supported on 2,3,5, so their good traces differ only by a sign at all of those primes. Because the filters admit both signs, all four pass at EVERY such prime, not merely the finite list tested.

The same barrier holds in the d=25 chart. Use X²-5/2=-(5/2)*(X-2)/X and X^12=5^4. These identities give
 X²-5/2=-(81/250)*epsilon^4*(X/(X-2))^11.
Choose Z=-250/81, A=(5/2)Z, so Z X²-A is epsilon^4 times an eleventh power; its norm is (-5/3)^11. All denominators and nonunit places are supported on 2,3,5. The projective Frey model E(5/2,1,25) is the twist of E_* by 5/2, as direct coefficients verify. Therefore the same four signed trace profiles survive this chart too.

This proves a precise limitation of the relaxed AR69 target: at level10800,j4 the common Hecke constraints have at least four matching rational eigencharacters. When the matrices are 11-integral, reducing a primitive eigenvector for any one such character yields a nonzero common kernel; one must NOT claim four linearly independent reductions without a separate argument. The characteristic-polynomial upper-bound route of AR68/69 has zero-root multiplicity at least four for every tested combination, by the four characteristic-zero eigencharacters whose reductions satisfy all the tests. In either implementation a ZERO certificate at this case is impossible. The other three cases still require checking all nonrational forms. Any claimed four-zero AR69 run must be treated as inconsistent with this exact construction and debugged. A stronger condition at the excluded primes, a genuine symplectic/local representation criterion, or a method retaining primitivity and the sign/support is needed. This is a rigorous barrier for the signed projective good-prime tests, not a theorem that all modular methods fail.

## 3. Why direct identification with the string-motivic sector does not work

Use AR76/80's universal discriminant model C_kappa and its labelled two-dimensional sectors V_j over E=L(mu_q). Here q=11, L the full splitting field of the two radicals. The model construction and trace identity do not require the singular branch q|B; in fact AR65 excludes that branch for D=5 under its hypotheses. We compare only the representations for a possible positive scale ratio in the regular branch. There is NO known morphism or motivic correspondence identifying the Frey representation and one of these sectors.

There is an exact obstruction to the most naive proposal. Choose the cohomology prime q and coefficients containing Q_q(mu_q), take a Galois-stable lattice in V_j, and reduce modulo the prime (1-zeta_q). For any good prime of E of residue cardinality Q_l (prime power), with d,kappa units and b²!=4, AR76's character-sum proof works unchanged over its finite residue field. It gives trace congruent to 2*phi(d) modulo (1-zeta_q). In this model d=U²-4=(P/Q-Q/P)² is a square in L, so phi(d)=1 outside the excluded primes. The sector determinant is the Tate line times the scalar twist of order q (AR80), hence reduces to 1 since E contains mu_q. Therefore at all but finitely many E-primes the residual trace is 2 and determinant is 1. By Chebotarev and Brauer–Nesbitt for semisimple residual representations (or the character criterion using their characteristic polynomials), its semisimplification is 1+1. We do not assert that every stable lattice gives a split residual extension.

For the D5 case r=5, AR69 at l=67 forces both A,Z to be units and excludes 67|B. The cubic field splits there, Q_67 contains mu3 and mu11, and X³=5 has all roots in Q_67; for the other radical the equation Y^5=A has a nonzero residue root because gcd(5,66)=1. Hensel lifts that root. The remaining extension to split this radical is obtained by adjoining mu5, of unramified degree ord_5(67)=4. Thus a Frobenius at a prime of E above67 restricts on the Frey residual representation to the fourth power of the rational Frobenius (the extension is unramified there). The rational Frey trace modulo11 is in {4,7} for j4 or {1,10} for j10 and determinant is 67=1 mod11. For a matrix with determinant1 and trace t, the trace of the fourth power is (t²-2)²-2. It is 7 for t=4 or7, and 10 for t=1 or10, never 2. Consequently the restricted Frey residual representation cannot have trivial semisimplification at this Frobenius, and cannot equal the residual motivic sector just described. This is a conditional incompatibility with a proposed IDENTIFICATION of representations, not an arithmetic contradiction to a Beal solution, because no such identification is necessary. It shows that matching their mod11 determinants or weights is not enough to build a bridge. The exact four candidate barrier of section2 provides a more immediate arithmetic target.

## 4. Verification and limits

verifyAR81.mjs executes the actual data sieve, exact residue-algebra calculations, quadratic twist traces and symbolic cubic identity. ar81-ecdata.json stores the data provenance. This run does not depend on GP; no standalone Node run claimed yet. Source for modularity and correspondence: classical modularity theorem and the LMFDB reviewed source of classical modular forms data, https://www.lmfdb.org/knowledge/show/rcs.source.cmf, retrieved; Cremona data as above. Classical cubic field identities, quadratic twisting, point counting and Brauer–Nesbitt are standard. Specific persistent class and application to the AR69 sieve, and the residual comparison with AR76, are recorded PRIORITY UNRESOLVED; no full novelty audit. No GP/newspace computation of the nonrational part, no complete family exclusion and no Beal proof. Future work should attack the four persistent rational candidates by a genuinely necessary local/inertial or symplectic condition and the remaining nonrational forms by actual computation.