# HODGE — stages 131–132: exclude sparse gamma-free resultants at the actual complex arguments

Base: ddc8ff2075963fa3314b1a87500fd5ad87cd80d2.

Scope. In contrast to the finite-place tests at stage 130, we certify nonvanishing directly on the complex continuation path of the rational Fermat-cycle basis. For every nonzero rational candidate whose Fourier support has at most three indices, the stage-128 gamma-free resultant (or single-coordinate condition) is nonzero at BOTH test fibers. No coefficient-height bound is imposed. This is a finite certified analytic computation establishing inequalities for fixed functions, not a proof of transcendence of arbitrary periods or an enumeration of rational candidates. Supports of size four and five are not decided here. The ordinary invariant Hodge ranks remain 0 or 1.

## 1. Stage 131: reduce sparse support to fixed determinants

Use the stage-128 normalized origin solutions G_j(T)=T^j A_j(T^6), j=0,...,4, of the invariant Picard–Fuchs equation. For either positive t_*=sqrt(11/2), sqrt(5/3), put z=t_*^6 and s=T/t_*. Define H_j(s)=s^j A_j(z s^6), so G_j(T)=t_*^j H_j(s). At s=1 on the prescribed continuation path put x_j=H_j(1), y_j=H'_j(1). Since theta_T=s*d/ds, the corresponding pair of G_j and theta_T G_j values is t_*^j (x_j,y_j). These are not new Betti periods: the stage-36 rational basis and the stage-128 gamma-factor formula are used as explicit dependencies for the Hodge interpretation.

Let b_j be the Fourier coefficients from stage 128 (including its rational scaling constants), with support S. The common-root condition for its resultant is equivalent to the existence of q in C* such that

    sum_(j in S) b_j q^j x_j = 0,
    sum_(j in S) b_j q^j y_j = 0.

Indeed substitute q=t_*/r in its polynomials, with r a common nonzero root, and cancel the common scalar r^(j_max). When x_a,x_b are nonzero for the exact support extremes a,b, the first polynomial in r has exact degree b-a and nonzero constant coefficient; the padded resultant is then zero exactly when there is such a common nonzero root. The single-term support case is tested directly, not by using a degree-zero resultant. This transformation avoids evaluating t_* or gamma constants in the new certificate.

The new certificate proves all five x_j nonzero at each fiber and all ten pair minors

    W_ij=x_i*y_j-x_j*y_i, 0<=i<j<=4,

nonzero. Thus for support one the necessary equation x_j=0 is false. For support two the two-by-two matrix is invertible, excluding the two equations for ANY nonzero complex coefficients on that support, for every q!=0. No rationality or height assumption is needed in this second statement. The minors for G_j differ from these by nonzero t_*^(i+j), hence have the same nonvanishing property.

## 2. Stage 132: three-term support forces an impossible real ratio

For a rational coefficient vector c in the original five-cycle basis, the Fourier sum at index 4-j is the complex conjugate of the sum at index j (the rational prefactors are nonzero). Therefore the support is symmetric under j -> 4-j. The only possible supports of size three are {0,2,4} and {1,2,3}. Let S={a,2,b}, b=4-a, a in {0,1}. With all pair minors nonzero, the two-by-three matrix of columns (x_j,y_j) has rank two and its kernel is the line of

    K=(W_2b,-W_ab,W_a2).

All entries of K are nonzero. A common nonzero q forces (b_a q^a,b_2 q^2,b_b q^b) proportional to K. Taking the product of the extreme coordinates divided by the square of the middle cancels both q and the common factor because a+b=4:

    b_a*b_b/b_2^2 = W_2b*W_a2/W_ab^2.

The left side is a positive rational number. In detail the rational factors k_j are (27/4,-162,1152,-2304,512) from stage 130; k_a*k_b>0. The Fourier sum at index 2 is rational, and the two extreme Fourier sums are complex conjugate, so their product is a nonzero norm from Q(zeta_6). In fact reality alone is sufficient for the contradiction below.

For the specified complex path, the certificate obtains these outward enclosures for the imaginary part of the right side:

| z | support | imaginary interval |
|---|---|---|
| 1331/8 | {0,2,4} | [-0.048786,-0.048785] |
| 1331/8 | {1,2,3} | [-0.008534,-0.008533] |
| 125/27 | {0,2,4} | [-0.035565,-0.035564] |
| 125/27 | {1,2,3} | [-0.008698,-0.008697] |

Each upper endpoint is strictly negative. Thus the exact complex ratio is not real, excluding the three-term condition for every rational coefficient vector on either support. This excludes vanishing of the resultant itself, even if its common root is not the physical gamma ratio. The conjugate lower path has the conjugate ratios and the same nonvanishing conclusion, but no assertion is made for arbitrary monodromy-transformed cycle bases.

Consequently any hypothetical rational invariant Hodge vector on either test fiber must have at least four nonzero Fourier coefficients in the specified transported basis. This is a structural restriction excluding entire rational subspaces, independent of denominator or height. It is not a reduction of the ordinary rank interval to zero.

## 3. Certified analytic continuation and exact arithmetic

We independently implement the stage-36 differential continuation method in dependency-free JavaScript, using normalized initial solutions rather than the gamma-scaled rational cycles. The scalar equation in s is

    (1-z*s^6) H^(5) = z*s*(H+31*s*H'+90*s^2*H''+65*s^3*H'''+15*s^4*H'''').

The Taylor jets of H_j at zero are precisely delta_(j,k) for k=0,...,4, where jets are divided by k!. The path in s is 0 -> i/8 -> 1+i/8 -> 1, in 80 steps of size 1/64, as in the original rational basis construction. Thus the endpoint is an analytic continuation to the desired sheet, not evaluation of a divergent series beyond |z|=1. See NIST DLMF section 16.2 (https://dlmf.nist.gov/16.2) for the generalized hypergeometric convergence disk and analytic continuation convention. The actual path and differential equation determine our values without invoking a connection-formula approximation.

At each step s=c+h*w, store the five normalized w-jets. For q(w)=1-z*(c+h*w)^6 and r_k(w)=z*C_k*h^(5-k)*(c+h*w)^(k+1), with C=(1,31,90,65,15), the coefficient recurrence of q*H^(5)=sum r_k*H^(k) is exactly the recurrence written in docs/invariant-periods.md. The new implementation obtains it by coefficient matching, dividing the n-th equation by 120*binomial(n+5,5)*q(0). All subsequent coefficient indices are lower than n+5. Initial direction changes multiply the k-th normalized jet by (h_new/h_old)^k, and the final first jet is multiplied by i*64 to express differentiation in s.

The analytic remainder argument is repeated here so the finite computation does not depend on floating point. At each step and on the closed w-disk of radius two, use

    lower(|q_0|) - sum_(j=1)^6 upper(|q_j|)*2^j > 0.

For lower bounds the maximum of the two rectangular coordinate absolute lower bounds is valid; for upper bounds the sum of absolute coordinate upper bounds bounds the complex modulus. The five-component first-order system of normalized jets has max row-sum bound M=max(4,ceil(sum_(k,j) k!*upper(|r_(k,j)|)*2^j/(24*lower(|q|)))). The certificate checks M=4 for every step and both fibers. Along a radial segment Gronwall bounds the norm of the solution on this disk by max initial jet norm times exp(2M), which is less than max initial jet norm times 2^(4M). Cauchy's estimate therefore bounds each Taylor coefficient by that quantity times 2^-n. For normalized derivatives of orders k<=4 at w=1, binomial(n,k)<=n^k and successive n^k/2^n terms have ratio at most 3/4 for n>=13. With N=180, the remainder is thus bounded by

    4 * max initial jet norm * 2^(4M) * (N+1)^k / 2^(N+1).

The code uses integer ceilings for this error and expands the rectangles before starting the next step. It represents intervals with scaled integers (scale 10^70), including outward floor and ceiling for multiplication, division and reciprocal. The only noninteger inputs are the exact rational z values and the exact dyadic steps. The fixed-size integer loop indices do not affect the interval bounds. The output shows coarse outward integer endpoints scaled by 10^6; these are not rounded-to-nearest approximate doubles. In particular signs are tested using the full working intervals, not displayed decimals. The 20 two-column determinant tests, 10 single-coordinate tests, and four strict imaginary-part tests all passed. The two-column minors in the output use H rather than G, which is harmless as explained above.

Reproduce from repository root:

    node audit/stage132-complex-sparse.mjs

The same certificate function was executed in the JS tool runtime twice during development (the final version with explicit assertions and outward display endpoints returned PASS). This is a certified numerical-analytic inequality argument: it avoids finite rational-vector searches, but it does not supply a symbolic special-value theorem. We did not independently redo the original rational-cycle construction, run the full historical test suite or CI, or prove that a rational Hodge vector must have sparse support. In particular the four- and five-term cases involve additional free parameters, and the three-term norm-ratio argument does not automatically generalize. The two fibers' ordinary invariant Hodge ranks remain 0 or 1. The earlier conditional arithmetic and noninvariant rank results are unchanged. No general Hodge conjecture proof, counterexample, or novelty claim.

Next: attack the four- and five-term cases by using additional real-structure constraints, taking care to distinguish the actual fixed gamma root from arbitrary roots of the resultant. A real analytic rank exclusion of four-term support is a weaker target than nonvanishing of every four-term resultant; do not identify the two. A full-support vector can have arbitrarily large rational height, so finite-height search is still not a proof.

Files: this handoff, the exact interval certificate and README summary.
