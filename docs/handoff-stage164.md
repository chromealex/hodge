# HODGE — stages 163–164: explicit real polarization, endpoint control, and global height–norm comparison

Base: 4ffd4f7b6ebb2001d27f78c457314742ba13f174 (stage 162).

Scope. Compute the rational quadratic form on the fixed three-dimensional real period subspace of stage 160, up to a fixed positive rational scalar. Determine the limits of the normalized double-zero coefficients at the conifold and their growth at the maximally unipotent cusp. This proves an explicit global one-sided height bound in terms of the quadratic form, and a two-sided comparison between polarization norm, primitive projective height and the common projective denominator. It gives a LOWER bound on the norm as the parameter tends to zero, not the missing upper bound on norm in terms of algebraic parameter height. Neither ordinary invariant Hodge rank is determined.

## 1. Stage 163: polarization on the rational coefficient space

Use the previous rational Fermat-cycle normalization of stages 36, 128 and 136, and the real subspace from stage 160. In particular these geometric period identifications are dependencies, not reconstructed here. Write w=(1,-27,64,-27,1). A real cycle with Fourier coordinates S_j has holomorphic period proportional to sum_j d_j S_j G_j, where

    d_j=w_j * 6^j Gamma((j+1)/6)^6 / j!.

The normalized period coordinate form B of stage 136 is proportional to the anti-diagonal matrix with entries b=(1,-4,6,-4,1). This form is on the coordinate vector of period VALUES; the bilinear form on the corresponding coefficient vectors is its inverse. More explicitly, pairing a flat vector with the residue in a fixed rational cycle basis gives a vector of values in the dual space; changing that dual basis changes the polarization on the coefficient vectors contragrediently. Therefore the cycle form in the S coordinates is proportional to

    sum_j d_j d_(4-j)/b_j * S_j S_(4-j).

There is no assumption that a normalization of the complex differential system is itself an integral cycle basis.

To compute the proportionality across j, use the gamma identities from stage 128,

    Gamma((j+1)/6)^6 = pi^3 K_j R^(2-j),
    K=(27/4,1,1,64/27,256/27), R=Gamma(1/3)^6/pi^3,

and the rational numbers m_j=j!/(6^j K_j) of stage 136. Then

    d_j=w_j pi^3 R^(2-j)/m_j,
    3456 b_j m_j m_(4-j)=w_j,
    d_j d_(4-j)/b_j=3456 pi^6 w_j.

All the j-dependent gamma factors have canceled from the quadratic form, up to one common scalar. Thus the rational polarization is proportional to sum_j w_j S_j S_(4-j). The proportionality scalar is a positive rational number: the form just obtained is rational on rational Fourier vectors; the original polarization is rational on the rational cycle lattice. Evaluate both on a rational vector with only S_2 nonzero, which exists by the rational Fourier isomorphism and is a middle Hodge vector at Fermat. Both values are nonzero and positive by Hodge–Riemann and w_2=64. The common scalar is therefore rational and positive. Its absolute numerical value is not needed and has not been determined.

On the real three-dimensional subspace,

    S_0=A+i sqrt(3)b, S_1=A+i sqrt(3)c, S_2=A,
    S_3=conj(S_1), S_4=conj(S_0),

the form just computed is

    12 A^2+6 b^2-162 c^2.

Here b,c are real Fourier coordinates, not the numerator or denominator of the reciprocal parameter. The transformations of stage 160 give

    c_4=2A+b-9c,
    c_2=-10A-b+33c,
    c_0=(32/3)A.

Their inverse is

    A=(3/32)c_0,
    b=(11/8)c_4+(3/8)c_2+(3/32)c_0,
    c=(1/24)c_4+(1/24)c_2+(1/32)c_0.

Substitution gives

    12 A^2+6 b^2-162 c^2
       =(3/16) Q_*(c_4,c_2,c_0),
    Q_*=3c_2^2+30c_4 c_2+6c_4 c_0+59c_4^2.

Consequently the intrinsic polarization on this fixed rational subspace is kappa Q_* for a fixed positive rational kappa. The form has signature (2,1) by the displayed diagonal Fourier-coordinate form. In particular it is not positive definite on the entire space. Its restriction to the actual real Hodge line is positive. We do not identify Q_* with the integral cup-product form without the scalar kappa, or the coordinate integer lattice with the original saturated cohomology lattice.

## 2. Conifold endpoint and sharp cusp growth of the normalized coefficients

Write x=T^(-6) on the real sheet T>1, L=log(1/x). Stage 160 proves that y=T_2=M_2/M_0 is strictly increasing with L, that H(y)=T_4=M_4/M_0 has H''>0, and that the unique normalized double-zero coefficient pair is

    alpha=c_2/c_4=-H'(y)/(12 pi^2),
    beta=c_0/c_4=(y H'(y)-H(y))/(24 pi^4).

The coefficient c_4 is nonzero at every point by the strict monotonicity of T_2. Alpha strictly decreases and beta strictly increases with L.

We determine the one-sided limits at x=1 without approximating special values. Use the same conifold connection of stages 136 and 138. On the specified upper real sheet, Im G_j is a nonzero constant times the local vanishing solution at T=1, with exponent 3/2. The Barnes formula identifies it with a nonzero constant times F_4/T. It follows that F_4=O((1-x)^(3/2)) and theta_x F_4=O((1-x)^(1/2)) as x tends to 1 from below. Both tend to zero. This uses the convergent fractional-exponent Frobenius solution already identified in stage 136; no assertion about the values of other period branches is made.

The functions M_j and their first theta_x derivatives have finite one-sided limits at x=1, j=0,2,4. For a direct justification, in the notation of stage 159, near D=sum_l(1-u_l)=0, one has

    1-U >= max_l(1-u_l) >= D/5,
    density d mu <= constant * prod_l (1-u_l)^(-a_l) du.

The radial density factor in D is D^(3/2). At x>=1/2 and near this corner the log ell=-log(xU) is bounded; kernels for the moments and their first derivatives have magnitude bounded by a constant times 1+D^(-2), integrable by the radial exponent. Away from the corner the denominator is bounded away from zero and ordinary beta logarithmic moment bounds apply. Dominated convergence therefore gives the stated limits. The positive M_0 has a finite nonzero limit.

The covariance formula in stage 158 remains valid at the endpoint, by the same integrability estimates for h_x=xU/(1-xU) against the probability measure with density (1-xU)^(-1)/M_0. In particular the limiting dot T_2 is strictly positive, since its first term is 12 E[ell]>0 and the negative covariance term is nonnegative. Hence W(F_0,F_2) has a finite strictly positive limit (the factor C^2 M_0^2/2 from stage 158 is nonzero). The normalized double-zero equations can now be solved at x near 1 with A_4=1, using the invertible two-by-two system for A_2,A_0:

    F_4 + A_2 pi^2 F_2 + A_0 pi^4 F_0=0,
    dot F_4 + A_2 pi^2 dot F_2 + A_0 pi^4 dot F_0=0.

The right hand side tends to zero, and the coefficient determinant has a nonzero limit. Therefore A_2,A_0 tend to zero. By the rational change of stage 158,

    lim_(x->1-) alpha=-5,
    lim_(x->1-) beta=16/3.

Strict monotonicity in L then proves, at EVERY interior point, alpha<-5 and beta>16/3. These limits are boundary statements, not claims about Hodge classes on the singular fiber.

At the opposite endpoint x tends to zero, the logarithmic-moment expansions with derivative bounds of stage 160 give T_2~L^2, T_4~L^4, T_2'~2L, T_4'~4L^3, where primes mean d/dL. Consequently H'=T_4'/T_2'~2L^2, and

    alpha ~ -L^2/(6 pi^2),
    beta ~ L^4/(24 pi^4).

For the normalized quadratic form write

    P(alpha,beta)=Q_*(1,alpha,beta)/3
                =alpha^2+10 alpha+2 beta+59/3
                =(alpha+5)^2+2 beta-16/3.

At the conifold endpoint P tends to 16/3. At the maximally unipotent cusp, P~L^4/(9 pi^4). In particular the norm of the normalized line is not tending to zero at either end of this real interval. The limiting cusp direction in projective coordinates is [0:0:1], an isotropic direction of the quadratic form, but the normalization c_4=1 is increasingly large there. These are compatible statements.

## 3. Stage 164: explicit global comparison of primitive height and norm

Let a rational coefficient pair on the curve have primitive projective integer vector (d,p,q) with d=c_4>0, p=c_2, q=c_0, gcd(d,p,q)=1. Thus alpha=p/d, beta=q/d. Define H_proj=max(d,|p|,|q|) and h_0=max(1,|alpha|,beta). Then H_proj=d h_0.

The endpoint inequalities give a particularly simple explicit lower bound. Put v=-alpha-5>0. Since beta>16/3,

    P=v^2+2 beta-16/3 >= beta,
    P >= 1,
    P-abs(alpha) > v^2-v+1/3
                 =(v-1/2)^2+1/12>0.

Therefore P>=h_0 on the entire open interval. Multiplying by 3d^2 gives the unconditional coordinate inequality for any such rational line:

    Q_*(d,p,q) >= 3 d H_proj >= 3 H_proj.

In fact P/h_0 has a finite positive limit at each end: 1 at the conifold, and 8/3 at the cusp, where beta dominates h_0. Since P/h_0 is positive continuous on the open interval, it has a finite global upper bound C_0. Hence

    3 d H_proj <= Q_*(d,p,q) <= 3 C_0 d H_proj,
    Q_*(d,p,q) asymp d^2 (1+L)^4.

The last comparison follows from the positive continuous normalized function and its two endpoint limits. All implicit constants are fixed for the family and the specified real sheet, independent of the rational candidate and x. In particular the lower inequality is global and explicit; the upper constant is an existence bound, not a numerically certified optimum.

To pass to the true integral lattice, pull the saturated primitive invariant cohomology lattice back to the fixed rational three-dimensional coefficient space and intersect with that subspace. This gives a full rational lattice Lambda, commensurable with Z^3. There exists an integer m>=1 with m Z^3 subset Lambda subset (1/m) Z^3. For any primitive projective integer vector v, the primitive generator of Lambda intersect Q v is s v for a positive rational s in [1/m,m]: m v belongs to Lambda, and any scalar multiple in (1/m) Z^3 has scalar in (1/m) Z by Bezout for the coordinates of v. The intrinsic minimum positive integral norm N for the line is kappa s^2 Q_*(v). Thus

    N asymp d H_proj asymp d^2 (1+log(1/x))^4,
    H_proj <= C_1 N,
    N <= C_2 H_proj^2.

This gives a direct uniform conversion of the coordinate-height counting result of stage 162 to intrinsic integral norm on this real sheet, even near its endpoints. No exact lattice index or absolute scale kappa is asserted. For reduced coordinate pair height as in stage 162, H_pair<=H_proj<=H_pair^2: the upper follows by using the lcm of the two reduced denominators to represent both numerators with one common denominator. Consequently the earlier Pila–Wilkie bound also gives a subpolynomial count of this sheet's rational Hodge lines by intrinsic norm, consistent with the separate Urbanik application of stage 108. This does not improve the global complex counting result of that stage.

## 4. What this says about algebraic parameter height, and what is missing

For rational x=a/b in lowest terms, 0<a<b, the logarithmic absolute Weil height is h(x)=log b, while L=log(b/a)=h(x)-log a. The norm comparison gives

    N >= c d^2 (1+log(b/a))^4.

In particular for bounded numerator a, a hypothetical integral Hodge vector at x tending to zero must have norm at least a constant times (1+h(x))^4. This is a genuine lower growth condition as a parameter approaches the cusp. It is not a bound when x stays in an interior compact interval and a,b grow together. Nor is it an upper bound on N at a specified rational point.

For an implication in the needed direction, one would require an additional theorem of the form H_proj<=C H(x)^A for rational Hodge points, with H(x)=exp(h(x)), or a stronger estimate polynomial in h(x). For example under the first hypothesis, stage 162 would bound the number of rational parameter points with H(x)<=B by O_epsilon(B^epsilon), by applying its rational-pair bound with exponent epsilon/A. Under the stronger polynomial-logarithmic-height hypothesis the corresponding count would be O_epsilon((log B)^epsilon). These are explicitly conditional implications. Even such counts would not by themselves exclude the two marked points; an effective pointwise upper bound on primitive height or an exact arithmetic obstruction would still be needed. The polarization inequality proved here cannot be reversed to supply an upper bound on N in terms of x alone; d is an unknown common denominator of the real coefficient pair.

We checked the current arXiv abstract of D. Urbanik, On the Complexity of Atypical Special Points, arXiv:2512.04491 (https://arxiv.org/abs/2512.04491). Its count is in terms of a minimal integral Hodge tensor norm, not an upper bound on that norm at a fixed algebraic parameter. The search did not identify a theorem supplying the missing height comparison for ordinary rational Hodge vectors of this rank-five fourfold variation. No claim of exhaustive literature review, and no new external theorem is invoked in the proof of the quadratic form or height comparison.

## 5. Verification and limitations

Run node audit/stage164-polarization-height.mjs from the repository root. The exact rational script checks both directions of the rational coefficient transformation (18 identities), the five gamma-cancellation weight identities, the nine Gram matrix entries and the conifold/cusp scalar expressions. The same function was executed in the JS tool runtime: PASS, 34 comparisons. The endpoint and height arguments are mathematical derivations above, not numerical extrapolations. Earlier residue and rational period normalization, conifold connection, and strict convexity remain explicit dependencies. No full historical regression, CI run, independent period reconstruction or referee review. Neither ordinary invariant Hodge rank is determined; both remain 0 or 1. No general Hodge proof or counterexample, novelty or priority claim.

Research decision: the real-sheet height/norm conversion is now under control. It does not bound the missing denominator d from above at a rational parameter. Further refinements of the count or norm form alone cannot resolve the fixed-fiber ordinary rationality question. A genuine pointwise comparison/transcendence theorem or a new arithmetic argument is still required.

Files: this handoff, the exact rational audit and README summary.
