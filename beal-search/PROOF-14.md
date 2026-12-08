# PROOF-14 — rational j descent sieve across residue fields

## Scope and dependencies
Continue PROOF-07–13 for the exponent multiset {3,4,13}. The four surviving pairs in Stage 08 are (864a1,2), (864b1,-6), (864c1,2), (864c1,-6). For each pair, the genus-2 model H over its degree-14 field K from PROOF-12 is a necessary projection of a direct 13-congruence. Quadratic twists preserve the generator-modulo-sign torsor, so the two pairs with target 864c1 have the same necessary genus-2 projection. This stage uses the published modular interpretation (Freitas–Naskrecki–Stoll, §9 and supplementary X1_13_opt.magma, linked in PROOF-12), not a new proof of that interpretation. No class groups, S-unit generators, global Selmer set or rational-point classification computed.

## 1. Good-place projection
Use the notation of PROOF-12:
P(v)=v^2+3v+9, R(v)=v^4+3v^3+5v^2-4v-4,
delta=(v+2)^2+4,
N=v(x^3-3x-1)-9x(x+1), D=x^3+3x^2-1+v*x*(x+1).
H: y^2=delta*((N+2D)^2+4D^2).
The j-map is J(u)=P(u)R(u)^3/(u-1) for u=N/D.
Let r=j/1728 and regard r as a point of P^1.

For a prime ideal of K outside rational primes 2,3,13, the base polynomial is etale by the Stage 12 discriminant certificate. The model H has smooth reduction: the leading coefficient is delta^2, a unit, and the sextic discriminant is a unit. The map [N:D] on P^1_x has no base points by Res_x(N,D)=-P(v)^3, a unit. At infinity use [v:1]. The homogeneous projection for r is
[P_h(N,D) R_h(N,D)^3 : 1728*(N-D)*D^13],
where P_h and R_h are the homogenizations of degree 2 and 4. It has no base points at these primes: the denominator vanishes at D=0 or N=D, while the numerator at [1:0] equals 1, and at [1:1] equals 13. Thus a K-point specializes to a point on the smooth finite-field curve and its projective r specializes compatibly. Every possible local reduction is covered by enumerating each affine x with square or zero right-hand side and the two points at infinity. We use necessity only.

For a rational r in lowest terms, the reduction in P^1(F_p) must belong to the projected set at every prime of K over p. For residue degree 2 we retain only values in the prime subfield, plus infinity. Intersect these sets for each model and p; take their union across the three models when all have a tested place. This union is necessary for any hypothetical solution, regardless of which surviving pair gives it. No assumption of independence between places is made.

## 2. Divisibility consequences
For a primitive signed solution U^4+V^3=W^13, r=V^3/W^13, with gcd(V,W)=1. Exactly:
- r mod p=0 iff p divides V;
- r mod p=1 iff p divides U;
- r mod p=infinity iff p divides W.
This is also valid projectively: at most one base vanishes by primitivity. It follows directly from PROOF-09 and pairwise coprimality. The three original positive orientations are included by the signed reduction of PROOF-07. In A^3+B^4=C^13, (U,V,W)=(B,A,C).

## 3. Actual computation and verification
All 575 good places of norm <=1153 are enumerated: 568 degree-one places and seven degree-two places, all above 31. Independent Frobenius gcd factor-degree audits of the degree-14 base polynomials for every rational prime in range (564 model-prime audits) certify no missing places of any admissible residue degree. Degree-two factors are independently checked for irreducibility, degree-one and degree-two roots are checked against the base polynomials, and duplicate places are rejected.

The first computation counts points by quadratic-residue sets, and checks its output using the degree-three fiber description N-uD=0 and the base double-cover equation. A separate verifier implements pair-valued finite-field operations, counts square frequencies and evaluates the homogeneous r-map directly without division by D. It compares all 575 projected sets and point counts, all 308 intersections, and all 107 intersections with Stage 09 data where applicable. Total finite-field points counted: 305022 (not rational points). The computations were actually executed in a JavaScript isolate, including the independent verifier against the committed data blob. Full raw certificate is included.

The sets from distinct tested places above a given p are equal in this run; taking their intersection gives no extra reduction beyond a single place for each model. Up to p=199 there is no further exclusion in the Stage 09 ratio sets tested. For p>199, there are 230 additional model-prime groups (77,84,69), all proper subsets of P^1(F_p). For 27 rational primes in this new interval, each of the three models has a tested place; the union gives 44 forbidden pairs (p,coordinate), with 18 cube-base, 13 fourth-base and 13 thirteenth-base prohibitions. In particular at p=227,751,911,983,1097 all three distinguished projective values 0,1,infinity are absent from every model's projected set, so gcd(U V W,227*751*911*983*1097)=1 for any primitive solution. These are new necessary restrictions relative to the Stage 09 range, not a claim of research priority or a complete characterization of allowable primes. No surviving global pair was eliminated. The result is a modular necessary-condition sieve derived from a global congruence theorem, not an unconditional local obstruction to the original equation alone.

## 4. Remaining boundary
The 2-descent class-group and S-unit bottleneck remains. This stage evaluates the rational j condition before the global descent rather than computing its Selmer set. The known target points still exist on the projected models; finite-field points and projective congruences do not establish completeness of K-points or of rational j. Need certified global S-class-group 2-primary data and local Kummer images at bad places, or another global arithmetic argument, followed by exclusion of every admissible nondegenerate rational j. No new proof of a complete Beal signature, no formal verification or external peer review.