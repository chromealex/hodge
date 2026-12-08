# HODGE — stages 101–102: independent special-cycle lower bounds and CM audit

Base: d39efe60945373bef7b658cec33e01dbad290b6c.

Scope: this stage independently replays the special complete-intersection lower bounds and audits the rank-90 CM comparison. It is not a determination of the ordinary invariant Hodge rank, nor a full independent replay of the old mixed-character Frobenius calculations. No novelty or priority claim.

## 1. Stage 101: characteristic-zero containment and independent modular rank certificates

For the two fibers let t^2=11/2 and 5/3 respectively, so t^6 is 1331/8 and 125/27. In the first case L=-(x+y), C=(x-y)(x+2y)(2x+y), d^2=-6 and scale=1/2. In the second L=l(x+y), l^2=1/2, C=l^3(x-y)(3x^2+4xy+3y^2), d^2=-3 and scale=1. Write P=uvw, A=xyL, U=u^2+v^2+w^2 and V=u^4+v^4+w^4-u^2v^2-u^2w^2-v^2w^2. Here the six variables are x,y,W,u,v,w (W is the eliminated variable). The interleaved factors of the sextic are

    W-L, sum_(j=0)^5 W^(5-j)L^j - 6t xy P,
    U, V,
    C+d(P-tA), scale*(C-d(P-tA)).

The binary identity scale*C^2 = x^6+y^6+L^6-3t^2 A^2 is checked by clearing denominators in both cases in the new script. Since UV=u^6+v^6+w^6-3P^2 and -scale*d^2=3, expanding the factor pairs proves the exact characteristic-zero sextic identity. The odd-indexed factors in this display (first, third and fifth) cut out a complete intersection surface: eliminate W using the first, the rank-three quadric U is irreducible, and the cubic is nonzero modulo U (evaluate x=1,y=u=v=w=0). This verifies the codimension-three regular-sequence condition. The standard complete-intersection residue determinant formula (Villaflor Loyola, Periods of Complete Intersection Algebraic Cycles, arXiv:1812.03964, cited in the original stage 22) represents the primitive cycle class in the degree-12 Jacobian ring, up to a nonzero normalization. We use that theorem, not an inference from modular containment alone.

The independent implementation audit/stage102-special-ranks.mjs uses packed monomial exponents, sparse polynomials and exterior-product dynamic programming over column masks for the determinant (instead of the old Leibniz/SymPy implementation). It reduces at the two known good primes 79 and 103 with the indicated roots of the number-field generators. The degree-12 relations are X_i^5=t times the product of the other five variables, multiplied by all monomials of degree seven. Weighted graph components compute the quotient exactly; inconsistent components vanish. The quotient has dimension 1751 at both primes.

Why this gives characteristic-zero lower bounds: the graph is the same before and after reduction, and the coefficients t and their inverses are units. Every consistent characteristic-zero component stays consistent modulo the chosen prime. Both characteristic-zero and residue-field dimensions are 1751 by the regular sequence Hilbert series of the smooth sextic Jacobian ring (6 is invertible). Thus the same components survive; the graph-root basis and its unit weights are compatible with reduction. The reductions of the determinants and permutation vectors in this basis are exactly those used by the script. A nonzero modular minor proves a nonzero characteristic-zero minor. It does NOT prove that a modular rank is an upper bound. Permutation signs in the residue form affect a vector by a nonzero scalar only. The blockwise calculation measures the orbit under diagonal symmetries and permutations in characteristic zero: the diagonal group splits into characters over a field containing sixth roots of unity and the projectors have denominators prime to these primes.

Executed in the JS tool runtime (same function as committed):

| z | prime | determinant terms | reduced terms | permutations | rank lower bound | mixed orbit 111135 |
|---|---:|---:|---:|---:|---:|---:|
| 1331/8 | 79 | 174 | 114 | 720 | 600 | 30 |
| 125/27 | 103 | 174 | 102 | 720 | 810 | 30 |

The per-orbit modular ranks are 30,30,180,360 for the first fiber and 30,60,360,360 for the second, in the order 111135,113355,113445,123345. This agrees with the historical exact rank claims, but does not independently certify the upper bound for the first pure-block ranks. The mixed orbit 111135 has middle capacity 30, so the 30 additional algebraic directions there saturate its capacity. Combining with the stage-97 noninvariant Chow-support argument and stage-100 census gives a lower bound of 1170+30=1200 on each fiber. This does not require adding ranks of the pure and special surfaces when their orbits overlap. We did not independently reconstruct every equation of the three historical persistent complete-intersection families.

## 2. Stage 102: audit the rank-90 Shimura CM criterion

The earlier docs/shimura-blocks.md identifies the rank-three residue system of character (1,1,2,2,3,3) with the adjoint local system of the discriminant-six quaternionic Shimura curve via the projective normal-form identity. Its Hodge indices after normalization are 1,0,-1. Review the rational structure: the coordinate permutation exchanging this character and its inverse gives a rational rank-three eigensystem inside their rational rank-six sum; a diagonal operator g-g^-1 exchanges the two rational eigensystems isomorphically. Thus nonzero rational Hodge contributions are detected in the plus eigensystem. The projective comparison is upgraded after a finite cover because the source determinant has finite image (an integral lattice is preserved), the adjoint determinant is one, and the ratio of the two monodromies is scalar. Its cube has finite image, hence so does the scalar character. Absolute irreducibility of the adjoint system on the finite cover gives rational descent of the intertwiner by linear equations. Under this comparison the F^3 period functional, up to a nonzero factor, is tr(vN(w)), N(w)=[[w,-w^2],[1,-w]], for v in the rational trace-zero quaternion algebra and w in the upper half plane. Vanishing means v fixes w projectively. A nonzero trace-zero rational quaternion fixing a nonreal w generates an imaginary quadratic field, so this is precisely the CM condition. Conversely a CM embedding supplies such a quaternion. Rationality and the three Hodge types make annihilation of F^3 equivalent to Hodge type (2,2). This confirms the logical conditional criterion; the scalar differential identities of the previous stage were not independently recomputed here.

Checked primary sources, not only the old table transcription:
- Elkies, Shimura Curve Computations, arXiv:math/0005160, pp. 23 and 26, and the rational CM classification argument on pp. 14–15. The text states completeness of the 27-point list using the completed class-number classification. At level five, x=7/30 is a fixed point of w5, with Elkies coordinate T=5776/3375 and discriminant -120.
- Errthum, Singular Moduli of Shimura Curves, arXiv:0711.4316v2, equation (30), Table 2 pp. 28–29, and the introductory description of the norm proof of the previously conjectural rational values. The coordinate convention is s=1-T. Page images of the tables and the Elkies fixed-point passage were inspected. Table 2 contains 26 finite rational CM values and one infinite value. Its signs conflict with the Elkies convention in some entries, so only denominators (which are in lowest terms, as seen from the displayed prime factorizations) are used for exclusion.
- Yang, Special values of hypergeometric functions and periods of CM elliptic curves, arXiv:1503.07971, confirms the normalization s=0,1,infinity at discriminants -4,-24,-3 and the Gauss parameters (1/24,5/24;3/4). These are the parameters in the historical projective comparison. We did not audit the entire primary uniformization proof.

The new exact rational calculation gives

    s=-(z-1)^2/(4z)
    s(1331/8)=-1750329/42592
    s(125/27)=-2401/3375.

The first reduced denominator 42592=2^5*11^3 matches none of the 26 finite rational CM denominators in Errthum's verified list. In particular no disputed sign is relevant. The second satisfies 1-s=5776/3375, and direct rational substitution into the level-five map and w5 gives the fixed point x=7/30. Thus the rational-coordinate comparison is independently checked, and, conditional on the rational period-system identification, the rank-90 orbit contributes 0 and 90 respectively. The stage-97 noninvariant Chow-support proof would supply algebraicity of all these 90 classes. This remains an existence argument, not 90 explicit surface equations.

## 3. Elliptic non-CM exclusions

Independently replayed the four ordinary reductions from docs/mixed-periods.md using direct counting of pairs (x,y) on E:y^2=x^3+3kx+2k, k=j/(1728-j). The parameter h solves h^2+(54-108z)h+729=0 and j=(h+27)(h+243)^3/h^3. Its discriminant squareclasses for the two parameters are nontrivial, so the two branches are conjugate over Q. At each prime the h-root is simple, the model has good reduction, and p does not divide its trace.

| z | p | points | trace | ordinary endomorphism field squareclass |
|---|---:|---:|---:|---:|
| 1331/8 | 17 | 12 | 6 | -2 |
| 1331/8 | 29 | 36 | -6 | -5 |
| 125/27 | 13 | 10 | 4 | -1 |
| 125/27 | 31 | 40 | -8 | -15 |

For each z the different ordinary reduction fields exclude CM, since a characteristic-zero CM field embeds in the ordinary geometric endomorphism algebra of either good reduction. The earlier period/Schneider argument then excludes the associated mixed orbits IF the full scalar elliptic and symmetric-square comparisons and the rational descent are correct. The replay does not independently derive the two Picard-Fuchs transformations. No new assertion about the unclassified invariant rank-five motive follows from these elliptic calculations.

## 4. Limits and rank status

The previous conditional exact algebraic ranks 1200 and 1290 and ordinary Hodge intervals 1200..1201 and 1290..1291 still rely on the historical mixed-character Frobenius exclusions (430 middle directions), the period/CM identifications, and noninvariant Chow support. The independent stage-98 invariant-block count does not substitute for the twisted noninvariant counts. Those 430 exclusions were not rerun here. In particular the 90-class CM contribution plus the lower-bound computation does not determine the complete rank without those exclusions.

The invariant block's rational Hodge rank is still unknown (0 or 1) at both fibers. Neither a rank calculation for known algebraic cycles nor CM of the separate rank-three summand resolves its rank-five ordinary Hodge problem.

Verification: ran the new functions in the JavaScript tool runtime, status PASS. No Node repository checkout, full historical regression, or CI run. To reproduce:

    node audit/stage102-special-ranks.mjs

Next audit target: independently replay the mixed-character Frobenius trace and cyclotomic-root bounds of stages 28–30 (not the invariant traces already checked), and verify the full scalar period identities used for the noninvariant exclusions. The pointwise invariant Hodge problem remains an open mathematical step, not a missing numerical test. No solution of the general Hodge conjecture claimed.
