# HODGE — handoff, stages 27–28: independent arithmetic exclusions

## Scope and results

Requested base: 71273ffc1bd4f0e512d523a1b3c6378de383f059 (stage 24).
Actual integration base: 1a4be30861e7e7d26f806a8d4a0f54afb928353f (corrected stage 26 already present on main). No earlier work was overwritten.

For the smooth sextic fourfold X_t: sum x_i^6 - 6t product x_i = 0, we independently exclude algebraic classes in the 120-block orbit (1,1,1,2,2,5) at both special values z=t^6=1331/8 and 125/27. The 240-block orbit (1,1,1,2,3,4) is independently excluded as well. Unlike the preceding period arguments, these are arithmetic upper bounds for the span of algebraic cycle classes, NOT for the space of all rational Hodge classes.

| z | p | t mod p | representative | Frobenius trace | retained candidate polynomials | candidates with Tate roots |
|---|---:|---:|---|---|---:|---:|
| 1331/8 | 67 | 6 | (1,1,1,2,2,5) | 5092-4891*zeta | 42 | 0 |
| 125/27 | 43 | 4 | (1,1,1,2,2,5) | 86-1032*zeta | 42 | 0 |
| 1331/8 | 13 | 2 | (1,1,1,2,3,4) | 182-52*zeta | 1 | 0 |
| 125/27 | 43 | 4 | (1,1,1,2,3,4) | -86-516*zeta | 1 | 0 |

Here zeta is a primitive sixth root of unity with zeta^2-zeta+1=0. Choosing inverse Frobenius-character convention conjugates these traces and does not change the root exclusion. Four reductions (13,2), (67,6), (43,4), (61,12) are computed. In each reduction all twelve symmetry-orbit traces, representing all 1296 character blocks, are obtained. The upper bound from arithmetic exclusions and the Hodge-number census is 1751-240-120=1391 for the primitive algebraic rank of either special complex fiber. This does not need the Tate conjecture.

Combining with the stage-26 conditional Hodge exclusions gives the following DIFFERENT bounds:

| z | constructed primitive algebraic lower bound | arithmetic algebraic upper bound | conditional algebraic upper bound after combining earlier arguments | conditional Hodge rank bounds (unchanged) |
|---|---:|---:|---:|---|
| 1331/8 | 1200 | 1391 | 1271 | 1200..1391 |
| 125/27 | 1200 | 1391 | 1361 | 1290..1481 |

The constructed lower bound depends on the earlier cycle-class computations; the combined upper bounds depend on earlier conditional period/CM arguments. The 120-block orbit could still contain rational Hodge classes if the Hodge conjecture fails. Its Hodge rank is NOT determined by this calculation. No counterexample is exhibited. The 90-block CM orbit at z=125/27 still needs algebraic representatives.

## 1. Twisted point-count certificate

For p=1 mod 6, choose a generator g of F_p^*. The diagonal automorphism group G=(product-one sixth roots)/diagonal has order 6^4=1296. Represent its elements by e=(e_1,...,e_6), with e_5=0, sum e_i=0 mod 6. Let beta^6=g and alpha_i=beta^e_i; then alpha_i^(p-1)=(g^((p-1)/6))^e_i. The change of coordinates x_i=alpha_i y_i identifies the corresponding twisted fixed locus (up to inversion of the group element) with the F_p points on

    sum g^e_i y_i^6 - 6 t g^(sum e_i/6) product y_i = 0.

The integer exponent in the product coefficient is essential, not merely its residue mod 6. Permuting coordinates and adding a common residue mod 6 changes the form only by projective coordinate scaling and variable rescaling, with the displayed product coefficient accounting for all wraparounds. The 1296 elements reduce to 14 canonical twists under these symmetries.

For each triple of variables, count the pairs (sum of weighted sixth powers, product of variables). Convolving two triple histograms yields the exact number N of affine solutions; (N-1)/(p-1) counts the projective points. Zero-product contributions are handled separately, including tuples with both products zero exactly once. No probabilistic sampling is used.

The twisted Lefschetz trace formula removes the ambient contribution 1+p+p^2+p^3+p^4. Applying the character idempotent by the finite Fourier sum

    T_a = (1/1296) sum_e zeta^(-a dot e) (N_projective(e)-sum_{i=0}^4 p^i)

gives the primitive Frobenius trace on the character block, with conjugation depending on the twisting convention. The implementation uses exact integer pairs in Z[zeta], checks divisibility by 1296, and checks inversion at the identity and the Weil trace bound. The independent character census agrees in totals with earlier stages.

## 2. Exhaustive low-rank polynomial test

For a block of dimension d=2 or 3, let the eigenvalues be lambda_i. Smooth projective purity gives |lambda_i|=p^2 under every complex embedding. The traces of all Frobenius powers on the block lie in K=Q(zeta) by the same twisted Fourier argument over extension fields, so Newton identities give its characteristic polynomial in K. Eigenvalue integrality then implies coefficients in O_K=Z[zeta].

Write T=sum lambda_i and D=product lambda_i. Necessarily D*conj(D)=p^(4d) and

    e_(d-1)=D*conj(T)/p^4.

The identity follows from 1/lambda_i=conj(lambda_i)/p^4. Because Eisenstein integers are a Euclidean domain and p=1 mod 6 splits as pi*conj(pi), all possible D are exactly among

    unit * pi^j * conj(pi)^(4d-j), 0<=j<=4d.

Enumerate every such D. Require integrality of e_(d-1); for d=2 it must equal T. For d=3 the identity gives the middle coefficient. These conditions generate a superset of actual Weil polynomials; there is no need to identify the actual D or filter all non-Weil candidates.

For each candidate P, form the rational norm polynomial P(p^2 x)*conj(P)(p^2 x), of degree 2d<=6. A normalized root of unity exists exactly when one of the cyclotomic polynomials of degree <=6 divides the norm polynomial. The complete orders are 1,2,3,4,5,6,7,8,9,10,12,14,18. Exact polynomial division, repeated with multiplicity, gives the number of Tate roots in the norm; halving gives the number in P. For the witnesses in the table every candidate has zero such roots. The trace and determinant constraints therefore exclude Tate roots for the actual polynomial.

## 3. Specialization and limitations

For each special z, t^6=z, all six choices of t are geometrically isomorphic by diagonal scaling. Each displayed t mod p is a simple root of t^6-z and gives a good reduction: p does not divide 6, and t^6 is nonzero and not 1 mod p. It can be lifted to a place of the splitting field. Smooth proper base change preserves the cohomology and the character action. Algebraic cycles defined over the algebraic closure of a number field specialize to cycles defined over finite extensions of the residue field; their class is fixed by a power of Frobenius after the Tate twist. Thus any nonzero projection requires an eigenvalue p^2 times a root of unity. Complex algebraic cycle classes can be represented over the algebraic closure of the parameter number field by spreading out a Hilbert-scheme component and using constancy of cycle classes. This uses only the necessary condition for algebraicity, not the Tate conjecture or a converse.

Permutations and conjugate characters preserve root-of-unity exclusion. This transfers the witnesses to all 120 and 240 blocks of the two orbits. Each has h22=1 per block. The independent primitive Hodge number h22=1751 yields the arithmetic algebraic upper bound of 1391; subtracting the disjoint conditional exclusions for the 30-block C orbit (both fibers) and the 90-block D orbit (first fiber only) gives the combined bounds above. None of these arithmetic exclusions may be subtracted from the unconditional Hodge rank.

The 90-block orbit is self-conjugate up to coordinate permutation, so at good split primes its characteristic polynomial is real and of odd degree three. Purity forces at least one real root +/-p^2; single-prime Tate-root exclusion therefore cannot eliminate this orbit. This is consistent with the distinction between the stage-26 CM result and the arithmetic condition. The higher rank-four and rank-five blocks require additional Frobenius traces over extension fields, or other methods. Independent expert review remains necessary; no general Hodge conjecture proof or priority claim.

Background sources: Philippe Goutet, Isotypic Decomposition of the Cohomology and Factorization of the Zeta Functions of Dwork Hypersurfaces, arXiv:0912.2075 (Dwork symmetry and Frobenius decomposition); Deligne's purity theorem and the Grothendieck-Lefschetz trace formula; smooth proper base change and cycle-class specialization.

## 4. Verification and handoff

Source commit: 2ed3ad78e238ec89b9174b7e2dc24897847d98b7.
Test commit: cc1dcb60ffeea1c35e31ed36aa2e0fcf3191f528.
Verified remote Git blob hashes equal locally tested files:
- frobenius.py: 1e16ca1e1ce73276763de39ebe236e16ca216624
- tests/test_frobenius.py: 7ce93062de9d8433c82f7ca7bd31a3a46663fa5e

Python 3.13.5, SymPy 1.14.0. In an isolated local workspace, the five new tests passed in 8.644 seconds, including independent direct projective-chart enumeration for three twists at p=13, group/census checks, determinant completeness checks, positive-control Tate candidates, and full four-reduction execution. The source and test files were the only files in this local checkout; no historical tests or remote CI were run. This does not replace the earlier stage-26 test record.

Reproduce:

    python3 frobenius.py
    python3 -m unittest discover -s tests -p test_frobenius.py -v

Next: compute higher-degree block characteristic polynomials by twisted counts over extension fields; independently investigate the Hodge rank of the 120-block orbit; seek a geometric construction for the 90 CM directions at z=125/27; audit all mathematical descent arguments and run the complete repository suite.
