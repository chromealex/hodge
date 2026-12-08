# Stage 204 — coherent parity-count compression of actual vacuum-relative loop amplitudes

Scope: actual finite periodic spatial SU(2) Wilson theory with spatial periods >=4, beta>=1. Use the actual Stage202 Gram map A, Stage203 exact reservoir, and Stage192 three-copy temporal tails. Establish a local lower occupation tail, a factorial upper tail for repeated simple cycles, and a phase-sensitive projection estimate on the actual amplitude vectors. No centered collective contraction or continuum mass gap. Independent analytic review required.

## 1. Low local occupation in the actual amplitude law

Take ||f||=1 physical, T=<f,Pf>, q=1-T. All amplitude masses below are unnormalized squares |a_L(f)|², of total T<=1. For a fixed vertex x let F_x consist of its six incident edges, d_x=sum_(e in F_x)n_e. Tilt the kinetic couplings on these edges DOWN to beta exp(-t), retaining the original w,h,lambda, with t=1/768. Put lambda_t=beta(1-exp(-t)). As in Stage202 the modified Gram form is exactly sum exp(-t d_x)|a_L(f)|². On the positive gauge-integral representation its quadratic form can be bounded using absolute values of f at both endpoints. Since f is gauge invariant, undo the relative gauge integration to use the original actual stationary raw pair (U,V) from Stage183. The factor changing the integrand is exp[-lambda_t(6-D)], where D=sum_(e in F_x)(1-U_e dot V_e). On D<=3 this factor is <=exp(-3 lambda_t), and on its complement it is <=exp(6 lambda_t). Using 2|f(U)f(V)|<=|f(U)|²+|f(V)|², reversibility, and Stage192's actual endpoint-weighted tail with m=6,u=1/2 yields
    sum exp(-t d_x)|a_L(f)|²
       <= exp(-3 lambda_t)+exp(6 lambda_t) [2*4^6 exp(-3 beta/8)+2q].
Here the temporal tail for the band is NOT being substituted for a vacuum tail; the additive q term of Stage192 is retained. The bound is valid for all normalized physical f, not only eigenfunctions. Applying the scalar exponential Markov bound on d_x<=3 beta/2 gives
    sum_(d_x<=3 beta/2) |a_L(f)|²
       <= min(1, exp(-beta/1024)+8192 exp(-beta/4)+2q exp(beta/64))
       = p_low.                                                   (1)
Indeed (3/4) beta t<=lambda_t<=beta t (use exp(-t)<=1-t+t²/2), so the first exponent is <=-(3/4)beta t=-beta/1024; the other exponents use (6+3/2)t=5/512<1/64. No extensive spatial factor occurs. This is an upper for a prescribed vertex; not a simultaneous lower bound on occupations everywhere.

## 2. Many repeats of a specified simple loop are rare in amplitude norm

Fix a simple cycle p of length ell>=3 with distinct vertices and edges, s=Re U_p. Mark j ordered distinct copies of this circuit in the labelled strand configuration. Delete them successively as in Stage203's first marked identity. Each deleted circuit multiplies the residual feature by s, and the extension weight gains 4 beta^ell divided by the product of the current moment denominators (4+d_x+2i) over p, where i is the number of copies already inserted. The ordered marking avoids a k! divisor from the order of insertion. Summing and bounding d_x>=0 gives, for integer j>=1,
    sum_L binom(N_p(L),j)|a_L(f)|²
       <= (4 beta^ell)^j/[j! prod_(i=0)^(j-1)(4+2i)^ell] ||A(s^j f)||²
       <= [beta^ell]^j/(j!)^(ell+1).                              (2)
In the second line use ell>=3, 4+2i>=2(i+1), |s|<=1 and ||A||<=1. All sums are nonnegative and their convergence is controlled by Stage202's occupation bound on the incident edges. With j=ceil(beta/4), j!>=(j/e)^j (by the integral lower on sum log k), e<3, we get
    sum_(N_p>=j)|a_L(f)|² <= min(1,[12^(ell+1)/beta]^j)=p_count.    (3)
This is useful for sufficiently large beta at fixed ell, uniformly over all states and surrounding spatial volume. It does not assert a Poisson law of actual amplitudes.

In the grouped residual/count coordinates of Stage203, d_x(R)=d_x(L)-2N_p(L) at each x in p. Call R good if d_x(R)>=beta at every cycle vertex. If some d_x(R)<beta, either some original d_x<3beta/2 or N_p>=ceil(beta/4). Consequently the total squared-amplitude mass on bad residuals is bounded by
    p_bad=min(1,ell p_low+p_count).                               (4)
The event is in the feature index, not in the original configuration space. In contrast to an upper on total occupation, (1)-(4) are designed to control the ratios of the count law on the actual retained amplitudes. They use no independence of amplitude indices.

## 3. Count-space Poincare at fixed residual and parity

Retain Stage203 grouped coordinates a_(R,k)(f)=sqrt(W(R)/lambda) sqrt(w_R(k)) I_R(s^k f), with I_R(g)=int b F_R g dm. For a good residual R and parity epsilon in {0,1}, define w_j=w_R(2j+epsilon) and a birth-death process on j>=0 with deaths j and births
    b_j=(j+1) w_R(2j+epsilon+2)/w_R(2j+epsilon).
The invariant normalized law has weights proportional to w_j, by detailed balance. The exact reservoir formula gives
    b_j=8 beta^(2ell)/[(2j+2epsilon+1) prod_(x in p)(4+d_x(R)+2k)(6+d_x(R)+2k)],
    k=2j+epsilon.
Thus b_j decreases in j and b_j<=8 whenever R is good. This is a reference count chain at fixed residual, NOT the distribution obtained by conditioning the squared amplitude law on R.

For completeness its rate-one-death Dirichlet form satisfies
    Var_w(u) <= sum_j (w_j/Z) b_j |u_(j+1)-u_j|², Z=sum w_j.       (5)
On a finite truncation j=0,...,K set b_K=0. For an eigenfunction of the positive generator L, take its forward differences v_j=u_(j+1)-u_j. Subtracting the adjacent generator equations shows that the difference generator is a positive birth-death operator (birth b_(j+1), death j) plus multiplication by 1+b_j-b_(j+1)>=1. At a maximum of |v_j|, the real part of its product with the positive difference generator is nonnegative. Every nonconstant eigenfunction has a nonzero difference, hence eigenvalue >=1. This gives (5) for finite K by the spectral theorem. Let K increase; normalized restrictions converge, and variances and Dirichlet forms converge for square integrable u and finite energy (otherwise the inequality is trivial). Complex functions follow by real and imaginary parts. This derivation needs no assumption of independent physical contours.

## 4. Phase-sensitive projection in the actual feature space

In the grouped Hilbert space define C to be the orthogonal projection which, for each good R and each parity epsilon, projects the count coordinate vector onto the single normalized vector proportional to (sqrt(w_R(2j+epsilon)))_(j>=0). On bad R put C=0. The projection depends on beta and p but NOT on f; it is a linear orthogonal projection and is well defined since each count series converges. It preserves any common center sector, because changing the count by an even number leaves seam parity unchanged.

For good R, the distance of the actual amplitude vector to this one-dimensional count profile is the weighted variance of I_R(s^(2j+epsilon) f), multiplied by W(R)/lambda. Its forward difference is exactly I_R(s^(2j+epsilon)(s²-1) f). Use (5), b_j<=8, sum over R and parity, and then the original Gram contraction to obtain
    ||(I-C)Af||² <= p_bad + 8 ||A((1-s²) f)||²
                 <= p_bad + 8 ||(1-s²) f||².                      (6)
The use of complex amplitudes and orthogonal projection, rather than only their squares, is essential: this constrains their coherent count profiles. It is an actual all-function bound, with q-dependent p_bad. For an elementary plaquette in the low-energy band aE<=1/2 and beta>=8 with periods divisible by four, Stage61 as used in Stage203 bounds delta²=||(1-s²)f||² <=4u²+min(1,exp(aE+C_ent-7beta u/64)), 0<u<=1/2. Thus (6) vanishes uniformly over the band in a limit beta->infinity, B_ent=o(beta), and aE exp(beta/64)->0, taking u->0 with beta u/(1+B_ent)->infinity. This is conditional on the stated energy/scale regime; no independent cutoff law is proved. At beta large the explicit sufficient rate is very conservative. For the actual vacuum q=0, no scale hypothesis is needed beyond the curvature estimate. One may also apply (6) to individual low-band states without any limiting statement.

The count profile of the projected vector is independent of f within each residual and parity. Its residual coefficient is not independent of f. In particular orthogonality of A1 and Af for centered f does not imply that these coefficients coincide. This is the precise unresolved collective information in this reduction. The bound applies to one prescribed cycle, not an unrestricted simultaneous projection on all cycles, and it does not assert that the retained residual distribution mixes. It does not establish a positive lower on I-P for centered physical states.

## 5. Research status

This is a genuine phase-sensitive compression of actual interacting amplitudes, extending Stage203's scalar presence bound. It also shows why the proposed approach must now address the residual and parity coefficients rather than the number of repeat insertions. The small error is not automatically o(a), and the projection is not a Markov dynamics or a physical spatial blocking. The center-even neutral sector still contains arbitrary residual coefficients. No independent Stage169 finite-physical-time contraction, Stage183 collective weighted Poincare inequality, scale relation, continuum existence/reconstruction, all-group extension, novelty claim or formal proof verification is obtained. All Stage153 global gates remain open. Independent review required, including inherited Stage192 and Stage61.

## 6. Implementation

continuum-loop-parity-coherence.mjs evaluates conservative rational bounds (1)-(6) with dyadic probability bounds, symbolic large-exponent caps and the explicit sufficient threshold beta>=2*12^(ell+1) for (3). For positive q when the exponential upper cannot be materialized it uses the trivial capped upper; it does not claim a small result for exponentially small q without resolving the exponent. The birth diagnostic checks the exact parity birth formula and monotonicity. These are arithmetic checks, not contour sampling, actual spectral computation or independent proof verification.
