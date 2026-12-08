# HODGE — stages 197–198: derivative of the cusp approximation and height-versus-parameter counting

Base: b1d507e3b27b81b51f6946d0d273e33b43be3488 (stage 196).

Scope. Strengthen the two-point gap of stage 196 from parameters separated by a factor four to arbitrary distinct parameters sufficiently near the cusp. Derive a quantitative bound for the number of rational Hodge coefficient pairs with bounded projective height in a cusp tail, and explicitly separate this bound from a hypothetical upper bound for the class height in terms of the rational parameter height. The latter is not proved here. The real moment and rational-cycle comparisons of earlier stages remain dependencies. Neither ordinary invariant rank at the two marked parameters is determined.

## 1. Stage 197: differentiate the controlled asymptotic, not an uncontrolled equivalence

Use the notation of stage 196:

    L=log(1/x), y=T_2/pi^2, h(y)=T_4/pi^4,
    C=420*zeta(3)/pi^3,
    h0(y)=y^2+20*y+36+4*C*sqrt(y-5),
    delta(y)=h(y)-h0(y),
    r=y-5.

The primes on h,delta below mean differentiation with respect to y. Put D=140/(81*pi^4). The first tilt correction of stage 162 and the normalization of stage 196 give delta(y(L))~D*L^2*exp(-L). For the derivative it is essential to justify differentiating the expansion. We record the stronger controlled form:

    delta(y(L))= exp(-L)*(D*L^2+O(L)) + O(exp(-2L)*(1+L)^m),
    d/dL delta(y(L))= exp(-L)*(-D*L^2+O(L))
                      + O(exp(-2L)*(1+L)^m),

for some fixed m.

Proof. The normalized moments admit T_j=p_j+x*q_j+R_j for j=2,4, as in stage 162, where p_j,q_j are the explicit polynomials of that stage. The remainder and its first two L derivatives have O(x^2*(1+L)^j) bounds. This follows by using the exact geometric remainder x^2 U^2/(1-xU), differentiating it up to twice, and bounding its derivatives by constants times x^2 for L>=log 2. Derivatives of the moment polynomial (L+Y)^j are bounded by a fixed polynomial in 1+L and the integrable log moments. The same bounds survive the reciprocal of M_0, which stays bounded away from zero and has bounded derivatives. Taylor-expand h0 at p_2/pi^2; its derivatives of each fixed order have polynomial bounds on large y. The resulting coefficient of x in delta is exactly the stage-162 bracket

    (q_4 - (p_4'/p_2')*q_2)/pi^4,

where the primes in this bracket alone are L derivatives. It is a rational function of L with real coefficients (p_j,q_j are polynomials, p_2'=2(L+u)), with leading term D L^2 by the exact cancellation in stage 162. Its derivative is 2D L+O(1) by polynomial division. The Taylor remainder and its L derivative are O(x^2*(1+L)^m) for a sufficiently large fixed m, by the preceding moment bounds and the chain rule. This proves both formulas. In particular, since y_L~2L/pi^2,

    delta'(y(L)) ~ -(D*pi^2/2)*L*exp(-L).

The argument also yields y_LL=2/pi^2+o(1), h''(y(L))=2+o(1) by differentiating the moment expansion up to twice, or by the derivative formula for h0 and its controlled error. Here no asymptotic identity is differentiated without a remainder derivative bound.

## 2. Exact differential identity for the auxiliary algebraic root

Use A=-6 alpha-15=h'/2-15 and B=24 beta-10A+11=r h'-h+161. As in stage 196 define

    s=(A+sqrt(A^2+3B))/3,
    C_hat=(A-s)*sqrt(s),
    Z=C_hat^2.

All these quantities are well-defined for sufficiently large L, with s~r~L^2/pi^2 and C_hat->C>0. The defining equation is F(s)=3s^2-2As-B=0. For arbitrary variations of A and B on this branch,

    ds=(2s dA+dB)/(6s-2A),
    dC_hat=sqrt(s) dA+(A-3s) ds/(2 sqrt(s))
           =(2s dA-dB)/(4 sqrt(s)).

Along the actual dual moment curve one has exactly B_y=r h''=2r A_y. Thus

    dC_hat/dy=(s-r)/(2 sqrt(s))*dA/dy.

The sign of this derivative comes from evaluating the same defining quadratic at r. On the comparison curve h0, the root is r, and A-A0=delta'/2, B-B0=r delta'-delta. Therefore

    F(r)=delta-2r delta',
    F(r)-F(s)=(r-s)*(3(r+s)-2A).

Using the controlled derivative expansion of section 1,

    F(r)~ D*L^3*exp(-L),
    3(r+s)-2A~4 L^2/pi^2,
    r-s ~ (D*pi^2/4)*L*exp(-L)>0.

Also A_L=h''(y)*y_L/2~2L/pi^2. The exact differential identity now gives

    (C_hat)_L ~ -(D*pi/4)*L*exp(-L)
              = -(35/(81*pi^3))*L*exp(-L).

Consequently, with K=70*C/(81*pi^3)>0 as in stage 196,

    Z_L ~ -K*L*exp(-L),
    Z_x ~ K*log(1/x).

This is a derivative theorem, not just the signed value asymptotic of stage 196. In particular Z is strictly increasing on a sufficiently small interval (0,x_c), and any two distinct parameters there give distinct Z values. One can choose fixed positive constants c_-,c_+ and x_c<1/e such that

    c_-*log(1/x) <= Z_x <= c_+*log(1/x)

throughout that interval. No explicit numerical x_c is obtained.

## 3. Stage 198: unconditional separation for any two rational coefficient pairs

Assume alpha,beta are rational at x_i in (0,x_c), i=1,2, and x_1<x_2. Write their primitive coordinates as (d_i,p_i,q_i) with positive d_i and H_i=max(d_i,abs(p_i),abs(q_i)). The integer polynomial P_i of stage 196 has degree two, height <=120000000 H_i^5, and exactly one positive root Z_i. By strict monotonicity these positive roots are distinct. Their primitive minimal polynomials have no common root: equality of minimal polynomials of degree two would force two distinct positive conjugates, which is impossible since each P_i has only one positive root. The degree-one case is immediate. As in stage 196 their Mahler measures are O(H_i^5), using bounded positive root and the negative-root formula, and their resultant gives

    Z_2-Z_1 >= c*(H_1 H_2)^(-10)

for a fixed c>0 independent of both parameters. This removes the factor-four separation hypothesis entirely. The derivative upper bound supplies

    Z_2-Z_1 <= c_+* integral_(x_1)^(x_2) log(1/u) du
             <= c_+*(x_2-x_1)*log(1/x_1).

In particular

    H_1 H_2 >= c' * ((x_2-x_1)*log(1/x_1))^(-1/10).

One can also use the sharper integral expression, whose antiderivative is u*(log(1/u)+1). These are lower bounds on the joint heights, not upper bounds. The variables x_i need not themselves be rational.

## 4. Count rational Hodge points in a shrinking cusp tail

Fix epsilon in (0,x_c). Let N(epsilon,H) be the number of parameters in (0,epsilon] with rational coefficient pair of projective height <=H, using the fixed basis of stage 164. Injectivity of Z on this interval and the uniform resultant lower bound imply pairwise separation by at least c*H^(-20). All Z values lie between C^2 and Z(epsilon), with

    Z(epsilon)-C^2=O(epsilon*log(1/epsilon)).

By ordering a finite set of points and summing adjacent separations (or applying this to arbitrary finite subsets), we obtain the unconditional bound

    N(epsilon,H) <= 1 + C_1*H^20*epsilon*log(1/epsilon).

The constant C_1 and cusp cutoff depend on this fixed family, not on H or epsilon. In particular any region with H^20*epsilon*log(1/epsilon) tending to zero contains at most one such rational point for sufficiently small epsilon. This differs from the earlier Pila–Wilkie global height count: it is a bound involving both the height and the distance to the cusp, with no counting by finite samples or conjectural arithmetic nature of C.

The denominator version is available on an interval exp(-L2)<=x<=exp(-L1), with L2>=L1 sufficiently large. If d_i<=Dmax, use the sharper polynomial height O(d_i^5*(1+L2)^6) from stage 196 in the same resultant estimate. The uniform separation is then at least a constant times Dmax^(-20)*(1+L2)^(-24), so the count is bounded by

    1+ C_2*Dmax^20*(1+L2)^24*L1*exp(-L1).

This is useful for tracking denominators rather than coefficients. Neither estimate provides a pointwise upper bound on d.

## 5. Precisely how a parameter-height theorem would help

For a rational x=a/b in (0,1), in lowest terms with positive a,b, the ordinary multiplicative height is B(x)=b. Fix a parameter-height cutoff B>=2. Suppose, as an additional hypothesis, a uniform estimate for the actual rational Hodge class existed:

    H(x) <= C_3 * B(x)^kappa

for all rational parameters with rational Hodge coefficient pair in the cusp regime, where kappa>=0 is fixed. This is NOT a result of the present work. For a fixed a0 in (0,1] with a0>20*kappa, consider rational x with B(x)<=B and x<=B^(-a0). For all sufficiently large B these lie in the cusp interval, and section 4 with H=C_3*B^kappa and epsilon=B^(-a0) would give

    N <= 1 + O(B^(20*kappa-a0)*log B).

The integer count is at most one for sufficiently large B. If kappa>=1/20 there is no a0 in (0,1] satisfying the strict inequality. Without the hypothetical estimate, the same count is unconditional only for the subset of rational parameters whose coefficient heights already satisfy H<=C_3 B^kappa. In particular the result is not a proof of the required height estimate or a pointwise exclusion even if that estimate were supplied. For rational x in (0,1) of height <=B one always has x>=1/B, which explains the range of a0.

We checked the actual abstract of Baldi–Binyamini–Urbanik, Algebraic Hodge generic points are dense (arXiv:2606.08882), reporting generic-point density and quantitative curve estimates based on G-operator relations. We also checked the abstract of Baldi–Binyamini–Daw–Urbanik, On the likelihood of likely intersections (arXiv:2612.07478, submitted 4 Dec 2026), which includes height estimates in the setting of abelian varieties and Shimura intersections. These abstracts do not assert the needed upper bound for our specific non-abelian-type invariant weight-four structure. An attempt to access the full HTML of the first preprint was unsuccessful; no claim is made to have audited its precise theorems or exhausted its applicability. Neither paper is used as an input to the derivative or resultant arguments. The known parameter-height estimates in a suitable family must not be reversed to assert an upper bound on the height of a primitive rational relation among numerical periods.

Research decision: the height approach yields a rigorous two-variable gap and tail count. It still cannot constrain the height of a single hypothetical class at a fixed parameter without additional arithmetic information. We did not find an upper bound from the height of the parameter. The two marked points have not been tested against an effective cusp cutoff, and even a cutoff covering them would not exclude their individual rationality. No new pointwise irrationality, no improvement of the ordinary ranks (both remain 0 or 1), no proof or counterexample of the Hodge conjecture, and no priority claim. Further work should target a genuine arithmetic comparison or applicable theorem about heights of linear period relations rather than deduce a missing upper bound from a lower-bound argument.

## 6. Verification

Run node audit/stage198-cusp-height-count.mjs from the repository root. Executed the exact JS audit in the tool runtime: PASS, 26 counted checks. It verifies the general differential formula at rational fixtures, the defining quadratic and residual factorizations, and the Sylvester resultant product and nonzero integer property for illustrative split rational quadratics. The controlled derivative expansion, monotonicity and resultant separation/counting proof above are all-input mathematical arguments; the finite fixtures are only algebraic consistency checks. No numerical evaluation of periods, effective constants or cusp cutoff, historical full regression, CI run or independent expert review. Earlier moment/rational-cycle comparisons remain dependencies.

Files: this handoff, the exact audit, README summary.
