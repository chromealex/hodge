# HODGE — stages 103–104: independent mixed-character arithmetic audit and rank accounting

Base: bbba0f2f0635f293b74371d0ac59ac1f5890f324.

Scope: replay the six distinct witnesses required for the exclusion of 430 noninvariant middle directions on each of the two test fibers, using a different torus-counting method from the historical twisted projective count. Review the exclusion logic and combine it with the previously audited pieces. No assertion about the existence of the last ordinary rational invariant Hodge vector.

## 1. Stage 103: direct Fourier count on the quotient torus

Let q=p or p^2, with p in {13,31,37}, and choose compatible primitive sixth roots in the two finite fields. The base equation is sum a_i x_i^6=6 product x_i with a_0=1/z, a_i=1 for i>0. For a diagonal phase tuple e of sum zero mod six, its twist has coefficients a_i g^e_i and product coefficient 6b with b^6=g^(sum e_i). The normalized torus quotient of every twist consists of nonzero ordered Y_i with

    sum Y_i=6,  product Y_i=1/z.

Indeed Y_i=a_i g^e_i x_i^6/(b product x_i). For any such Y, projective lifts with x_5=1 exist exactly when every (Y_i/Y_5)/(a_i g^e_i/(a_5 g^e_5)) is a sixth power. If this condition holds, choose the five sixth roots independently. The product constraint fixes one sixth-root phase: its sixth power already agrees by the equation for product Y_i, and changing one root traverses all six possible phases. Exactly 6^4 lifts remain. Hence every Y belongs to precisely one phase tuple e modulo simultaneous shifts, given by

    e_i = log_g Y_i - log_g a_i mod 6,

and that tuple has sum zero modulo six. This proves that the Fourier sum of all twisted torus counts divided by 1296 is exactly the weighted count on this fixed quotient torus, with weight

    zeta^(sum_i c_i log_g a_i - sum_i c_i log_g Y_i)

for character c. This is different from counting each twist by weighted sixth powers as in higher_frobenius.py. The common-shift choice of e does not change the weight since sum c_i=0 mod six.

The weighted count is computed by splitting the six Y's into triples. For fixed product u and sum s, the triple histogram records the sum of sixth-root weights. To compute it, choose two nonzero elements, determine the third from the product and add the weight at the resulting sum. Scaling the three elements by lambda sends (u,s) to (lambda^3 u,lambda s) and multiplies the weight by zeta^(-log_g(lambda) times the sum of the three c_i). This recovers all rows from three cube-class representatives. Convolve the two weighted histograms with product 1/z and sum 6. The constant base-coefficient weight is applied at the end.

Boundary counts are handled separately: the product term vanishes when a coordinate is zero. For each canonical twisted coefficient list, convolve the six histograms of a_i g^e_i x^6, once with and once without x=0. Subtract the nonzero-coordinate count and the affine origin; divide by q-1 for projective scaling. A common shift of the coefficient logs does not change the boundary equation, nor do sixth-power rescalings or permutation. Fourier transform these boundary counts, divided by 1296, and add to the weighted torus count. The ambient cohomology makes zero contribution because each tested character is nontrivial. Thus the result is the primitive character trace by the twisted trace formula, up to simultaneous conjugation convention. Choosing the primitive generator in the quadratic extension to give the same sixth root ensures that the second trace is the square of the original Frobenius, not the trace for an unrelated twist.

All field operations use exact small integers. The nonnegative boundary histogram partial sums are checked for the safe-integer range after every convolution; because the terms are nonnegative, any overflow of that range would also make the final entry unsafe. Triple row entries are bounded by (q-1)^2, and the sum of absolute contributions to either torus coordinate is at most 2(q-1)^4: fixing the first four nonzero coordinates leaves at most two ordered pairs with the required sum and product. Every signed Fourier boundary partial sum is checked. BigInt is used for determinant and cyclotomic arithmetic. This is exact integer computation, not a floating-point approximation of periods.

## 2. Stage 104: characteristic polynomials and exclusion

Write a trace in the Eisenstein basis 1,zeta with zeta^2-zeta+1=0. Executed independent code with the following results:

| z | p | orbit | T1 | T2 | candidates | root-of-unity count |
|---|---:|---|---|---|---:|---:|
| both | 31 | 111144 | (-310,0) | (-2227598,0) | 1 | 0 |
| both | 31 | 111225 | (-186,1116) | (576600,-1314648) | 1 | 0 |
| 1331/8 | 13 | 111234 | (182,-52) | (-35490,18928) | 1 | 0 |
| 125/27 | 13 | 111234 | (52,-208) | (25350,-13520) | 1 | 0 |
| 125/27 | 13 | 111333 | (234,0) | (-28730,0) | 1 | 0 |
| 1331/8 | 37 | 111333 | (-518,0) | (2395750,0) | 1 | 0 |

The p=31 reduction is shared since both z values are 23 mod 31. The three rational quartics agree with the historical printed witnesses. The rank-three and rank-two coefficients are also included in the machine-readable output.

For dimension d<=4, the first two traces determine e1 and e2 by Newton identities. The actual determinant D is an Eisenstein integer of norm p^(4d) by purity and algebraic integrality. The Eisenstein ring is a UFD and p splits, so enumeration of the six units times pi^i conjugate(pi)^(4d-i) is exhaustive. Purity implies e_(d-j)=D conjugate(e_j)/p^(4j); test divisibility, consistency and the elementary symmetric Weil bounds. This gives a necessary candidate set, not a presumption that every candidate is realizable. All six sets are singletons.

The norm of P(p^2 X) has rational integer coefficients and degree 2d<=8. A root of unity must be a root of a cyclotomic polynomial of degree at most eight. The elementary inequality phi(n)>=sqrt(n/2) makes n<=128 exhaustive. Construct those polynomials by recursive exact division of X^n-1 by proper-divisor cyclotomic factors; divide the norm polynomial repeatedly to count multiplicities. Every candidate has zero such factors. No Tate conjecture is used. A characteristic-zero geometric cycle class specializes compatibly with the diagonal character projectors and is fixed after some finite Galois extension in the Tate-normalized realization. Thus it requires a normalized Frobenius root of unity. This holds also for cycles originally over C by spreading the class to a number field. Passing to a common finite extension makes all coordinate permutations and diagonal actions available; raising eigenvalues to powers preserves the property of being a root of unity. Hence the exclusions apply to each permuted character and its conjugate, not just one representative.

The orbit capacities from stage 100 are 30,120,240,40 respectively. They are disjoint, and the witnesses exclude their whole middle capacity, a total of 430 on EACH fiber. This replays the essential six witnesses, not every earlier exploratory reduction or every trace of all eight mixed orbits.

## 3. Combining the reviewed rank bounds

Use the stage-97 two-quotient Chow-support theorem (candidate proof reviewed in this project, not independently refereed) to turn rational Hodge classes in the noninvariant block into algebraic ones. With that input the 430 exclusions also exclude ordinary rational Hodge classes in those noninvariant orbits. This inference is NOT available for the invariant block, whose geometric coniveau is different.

The rank account, in primitive cohomology, is:

- pure part: 1170, with algebraicity from the noninvariant argument;
- mixed orbit 111135: 30, lower bound and capacity agree, independently replayed at stage 102;
- four excluded orbits 111144,111225,111234,111333: zero, with the six independent arithmetic witnesses above and Chow support;
- remaining orbit 122223: zero conditional on the stage-24 elliptic period comparison and Schneider argument (the non-CM arithmetic was replayed at stage 102);
- orbit 112233: zero at z=1331/8 and 90 at z=125/27 conditional on the stage-26 rational Shimura period comparison and CM criterion; its algebraicity follows from Chow support;
- invariant orbit 111111: zero algebraic rank by the independent stage-98 discriminant obstruction; ordinary rational Hodge rank unknown, either zero or one.

Thus, subject to the geometric Chow proof and the scalar period-system comparisons, the primitive algebraic ranks remain exactly 1200 and 1290, with rational Hodge rank in {1200,1201} and {1290,1291}. The ambient h^2 adds one to all these numbers. The previous mixed-character arithmetic dependency is now independently replayed; the rational period-system comparisons themselves were NOT recomputed here and the geometric proof has not received independent expert review. Without the two period exclusions, the arithmetic and Chow arguments bound the primitive rational Hodge rank above by 1321, and the invariant arithmetic result bounds the primitive algebraic rank above by 1320. There is no inferred upper bound of 1320 on ordinary Hodge rank.

## 4. Verification and remaining proof obligation

Added audit/stage104-mixed-frobenius.mjs and ran the same functions in the JavaScript tool runtime, status PASS: 6 distinct witnesses, 12 traces, 6 unique characteristic polynomials, no cyclotomic factors, 430 excluded middle directions on each fiber. Reproduce:

    node audit/stage104-mixed-frobenius.mjs

No complete checkout or full historical CI/test run. No new period-height search. The arithmetic proof is complete given its standard trace, purity and cycle comparison inputs; this is not an external referee report. The outstanding scalar identities and geometric assumptions are explicitly retained. The next limited audit task is to verify the exact differential transformations underlying the two noninvariant period exclusions and the Shimura comparison, with a reproducible symbolic certificate. The substantive open problem afterward remains the pointwise ordinary invariant Hodge class; no claim that its absence follows from these calculations. No general Hodge conjecture proof or priority claim.
