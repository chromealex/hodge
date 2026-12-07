# HODGE — handoff, stages 29–30: quadratic extension certificates

## Results

Base: d3458665db10568ae338eb5c79c13fe2d8f6b3ce.
Source: 4ca60aecfdeeb064047d1e245bedf3fc059b06c2.
Tests: bf51b19a7c0dd5145d607bf3fac1f28abfb88f6f.
Dependency update: 99582136db6f9bdb9950aceb14d155b101d4695b.

We extend the stage-28 arithmetic argument to all eight mixed character orbits, with dimensions 2 through 5, using two exact Frobenius traces per block. The default certificate uses six smooth reductions: p=13,31,37 for each special parameter. Both rank-four orbits have no Tate eigenvalues at some good reduction of each fiber. This excludes 70 additional possible algebraic directions. The new implementation also independently reproduces the previous 120- and 240-direction exclusions at these smaller primes. It uses no numerical complex period approximation.

| Orbit representative | Block count | Hodge capacity | Prime excluding all Tate roots, first fiber | Prime excluding all Tate roots, second fiber |
|---|---:|---:|---:|---:|
| (1,1,1,1,4,4) | 15 | 30 | 31 | 31 |
| (1,1,1,2,2,5) | 120 | 120 | 31 | 31 |
| (1,1,1,2,3,4) | 240 | 240 | 13 | 13 |
| (1,1,1,3,3,3) | 20 | 40 | 37 | 13 |

Thus the independent arithmetic upper bound on the primitive algebraic rank is 1751-430=1321 for both complex fibers. The prior lower bound, based on actual constructed cycles, is 1200 on each.

| Parameter z=t^6 | Constructed algebraic lower bound | Arithmetic algebraic upper bound | Conditional combined algebraic upper bound (stages 24,26) | Prior conditional Hodge rank bounds |
|---|---:|---:|---:|---|
| 1331/8 | 1200 | 1321 | 1201 | 1200..1391 |
| 125/27 | 1200 | 1321 | 1291 | 1290..1481 |

The conditional combined bounds subtract the disjoint 30-block non-CM orbit from both fibers and the 90-block quaternionic non-CM orbit from the first fiber, using earlier Hodge arguments that still need independent review. **They are algebraic rank upper bounds, not improved Hodge rank upper bounds.** If the Hodge conjecture holds on these fibers and the earlier period/CM arguments hold, the only possible primitive ranks are {1200,1201} and {1290,1291}, respectively. That is an implication of the conjecture, not a proof of it. In particular, the second fiber's conditional rank-90 Hodge contribution remains without a constructed cycle, and the 190 directions excluded in the three still-unclassified noninvariant orbits have not been excluded as rational Hodge classes.

## 1. Models with good reduction without a sixth root in the base field

Instead of requiring t in F_p, write z=t^6 and use the smooth projective model

    z^(-1) x_1^6 + x_2^6 + ... + x_6^6 = 6 product x_i.

Over an algebraic closure, rescaling the first coordinate by t identifies this with the Dwork model at t. It has good reduction for p not dividing 6 with z nonzero and z not equal to 1 modulo p, as seen directly from the partial derivatives. In general a diagonal form with coefficients a_i and product coefficient 6b has parameter z=b^6/product a_i.

For each q=p or p^2 with p=1 mod 6, choose a generator g_q of F_q^* with g_q^((q-1)/6) equal to the same fixed sixth root in F_p for both q. Represent elements of the diagonal symmetry group by e as in stage 28. The corresponding twisted fixed locus is counted by

    sum a_i g_q^e_i y_i^6 = 6 g_q^(sum e_i/6) product y_i.

Here a_i are the base-model coefficients with product z^(-1). Indeed alpha_i^6=g_q^e_i and alpha_i^(q-1) is the corresponding diagonal factor. The product coefficient is an integer power since sum e_i is divisible by 6. The convention for the Fourier sign may conjugate the traces, but the same convention is used for both powers.

Canonicalization takes the discrete logarithms of the six coefficients modulo 6, sorts them, and minimizes over common shifts. Multiples of 6 can be removed by rescaling variables. A common shift of all logs corresponds to multiplication of the entire defining equation by a scalar, followed by rescalings. Permutation does not affect the count. After these operations the product coefficient is determined up to a sixth root of unity by b^6=z*product a_i; a sixth root of unity on one coordinate absorbs that ambiguity. Consequently the 1296 twists reduce to 14 canonical forms in each witness. The same base model is used over F_p and F_(p^2), so the latter trace is the trace of the square of the former Frobenius, not the trace for an unrelated twist.

Although a twisted base model need not carry all coordinate permutations over F_p, over a finite extension it is isomorphic to the original Dwork model with all permutations and sixth roots defined. A root is p^2 times a root of unity if and only if its m-th power is p^(2m) times a root of unity. Passing to this extension therefore preserves the absence (and multiplicity) of normalized root-of-unity eigenvalues and transports the exclusion to all permuted character blocks. Complex-conjugate blocks are also covered by conjugation of the characteristic polynomial. This justifies using one representative of each orbit even in the twisted base model.

## 2. Exact quadratic field arithmetic and faster counts

Represent F_(p^2) elements by x+p*y encoding x+y*u with u^2=d for a nonsquare d in F_p. Addition, multiplication, inverses, and sixth powers are exact. Generator selection enforces the consistent sixth root described above.

For a triple of variables, let H(u,s) count its product u and weighted sixth-power sum s. For u not zero,

    H(c^3*u,c^6*s)=H(u,s).

There are only three cube classes in F_q^*. For each representative u=g^r (r=0,1,2), enumerate the two nonzero coordinates x,y and set the third equal to u/(xy), so O(q^2) arithmetic computes all three rows. Recover other rows by the scaling identity. The zero-product row is computed exactly by inclusion-exclusion of the three coordinate planes. Their pair intersections are the single-coordinate rows; add back the origin.

For the six-variable equation, the nonzero-product count is the sum over products u,v and weighted sum s of H_A(u,s)*H_B(v,6buv-s). Simultaneous scaling of all six coordinates shows the subtotal for a fixed u depends only on its cube class, since v and s range bijectively after scaling. Compute it for the three representatives and multiply by (q-1)/3. Handle zero products separately as in stage 28. The resulting affine count is converted to the projective count by (N-1)/(q-1). This reduces fixed-twist counting to O(q^2) field operations, with O(q^2) storage for the field tables. The implementation uses bounded signed 64-bit integer arrays, no FFT or floating point; q<=2401 is an explicit memory/overflow limit. The equation has at most 6*q^5 affine solutions because for each choice of five coordinates the sixth satisfies a monic polynomial up to a nonzero leading coefficient of degree six. Each nonnegative convolution subtotal is bounded by the solution count; 6*2401^5<2^63. Triple histogram totals are at most q^3.

## 3. Complete candidate enumeration through dimension five

The twisted Lefschetz trace formula and character Fourier sums from stage 28 give T1=tr(F) and T2=tr(F^2) in Z[zeta_6]. The second elementary symmetric function is e2=(T1^2-T2)/2. Purity gives each eigenvalue complex absolute value p^2, so if D is the determinant,

    e_(d-j) = D * conjugate(e_j) / p^(4*j).

Every determinant satisfies D*conjugate(D)=p^(4d). The same Eisenstein UFD enumeration as stage 28 generates all possible determinants. For d<=5, e0=1, e1=T1, e2 and D determine every other coefficient by the displayed identity. Reject inconsistent or nonintegral coefficients, or coefficients exceeding the elementary symmetric Weil bound. These necessary constraints retain a superset containing the actual characteristic polynomial; no unverified sufficiency or unique determinant assumption is used.

Test the norm polynomial of P(p^2*x) in Q[x] against all cyclotomic polynomials of degree at most 2d<=10. The elementary inequality phi(n)>=sqrt(n/2) follows by multiplying prime-power factors of phi(n)^2/n (each is at least 1 except the factor for 2^1, which is 1/2), so enumerating n<=2*(2d)^2 is complete. Divide repeatedly for multiplicity, then halve the norm count because conjugation preserves the number of roots of unity. The maximum over retained candidates, capped by the characteristic-zero (2,2) dimension, is a necessary upper bound for algebraic classes. In particular, when every candidate has zero normalized roots of unity, the block is excluded. No converse or Tate conjecture is used.

The rank-four witnesses have a unique candidate. The explicit characteristic polynomials in the unnormalized Frobenius variable x are:

| Orbit | z | p | T1 | T2 | P(x) |
|---|---|---:|---:|---:|---|
| (1,1,1,1,4,4) | both | 31 | -310 | -2227598 | x^4+310x^3+1161849x^2+286291510x+852891037441 |
| (1,1,1,3,3,3) | 1331/8 | 37 | -518 | 2395750 | x^4+518x^3-1063713x^2+970815398x+3512479453921 |
| (1,1,1,3,3,3) | 125/27 | 13 | 234 | -28730 | x^4-234x^3+41743x^2-6683274x+815730721 |

Exact cyclotomic division gives zero Tate roots in each. The two special z values are congruent modulo 31, so their p=31 certificate is the same reduction, not two independent primes. For the invariant rank-five block the arithmetic method does not improve the characteristic-zero capacity of one: in odd real dimension, purity already forces a real eigenvalue +/-p^2. The presence of a Tate root in a finite-field polynomial does not establish a complex algebraic class.

## 4. Verification

Python 3.13.5, SymPy 1.14.0, NumPy 2.3.5. Executed locally:

    python3 -m unittest discover -s tests -v

10/10 PASS in 19.535 seconds (five new tests and the five existing stage-28 tests). Verified the new optimized counts against the previous engine for all 14 canonical prime-field twists, and against unoptimized full triple histograms without canonicalization or cube scaling for three additional prime-field and three quadratic-field cases. Checked all mixed first traces against the old engine at p=13, field arithmetic, exact quartic coefficients, complete cyclotomic enumeration, a synthetic positive control with five Tate roots, and the full six-reduction bounds.

Published source/test Git blob hashes match the tested local files:
- higher_frobenius.py: 5f213e0e41cbdde8693a6a4d38abcb0792c011b5
- tests/test_higher_frobenius.py: 7323cea07ab94c488ee8c182a54c30dbc377b608

The local workspace contained only the stage-28 and new source/tests; no earlier historical tests or remote CI were run. The default certificate uses p=13,31,37; exploratory additional calculations at p=19 and 43 were not needed in the committed certificate. The mathematical arguments still need expert review.

## 5. Next steps

- Concentrate on a geometric cycle realizing the conditional 90 CM directions at z=125/27. The algebraic span must increase by at least 90 if the Hodge conjecture and the stage-26 Hodge argument hold.
- Investigate the rational Hodge ranks of the 120-, 30-, and 40-direction orbits independently of their now-established arithmetic algebraic exclusions. An exclusion of algebraicity alone cannot decide their rational Hodge rank; a positive rational Hodge witness would instead create a candidate obstruction to the conjecture and demand especially careful review.
- Determine the invariant one-dimensional Hodge capacity on each fiber.
- Run the full historical suite from a complete checkout; independently audit all arithmetic specialization and local-system descent arguments.

No proof or disproof of the general Hodge conjecture, no priority claim.
