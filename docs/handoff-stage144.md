# HODGE — stages 143–144: common rational approximations by beta moments and an arithmetic obstruction

Base: ebee717290b605a5cb557266b3640812913c418b (stage 142).

Scope. Extend the beta moment construction to the parameter-generating series. Obtain simultaneous rational approximations to its first five coefficients and their derivatives, then approximate the three Wronskian values by polynomial substitution. Give explicit common denominators and geometric errors. A rigorous negative result shows why natural denominator clearing fails even for the base function. This is not a no-go theorem for arbitrary Padé approximants, nor a decision of either invariant Hodge rank.

## 1. Stage 143: the parameter-dependent beta moment

For l=1,...,5 put a_l=l/6. On (0,1) use the normalized complex beta measure

    d mu_(l,e)(u) =
        u^(a_l-e-1) (1-u)^(-a_l) du / B(a_l-e,1-a_l).

For |e|<=rho=1/12 this is absolutely integrable: both real parts of the beta parameters are positive. The normalization is holomorphic and nonzero on this disk by the gamma quotient. Take the product measure on five copies and push forward by U=product u_l. Call the resulting complex measure mu_e. Its moments are

    m_k(e)=integral U^k d mu_e
          =prod_(l=1)^5 (a_l-e)_k/(1-e)_k.

The total variation is bounded uniformly on |e|<=rho by a finite constant K (one may bound each integrand by u^(a_l-rho-1)(1-u)^(-a_l) times the maximum reciprocal beta normalization on the compact disk). Holomorphy in e follows by dominated integration on a slightly larger disk, since rho<1/6. For |x|<1,

    S(e,x)=integral (1-xU)^(-1) d mu_e.

The series and integral may be interchanged by the geometric series and the total variation bound. This extends stage 142 from e=0 to the generating function for all five coefficients S_j=[e^j]S, j<=4.

Let C_n(U)=T_n(2U-1), the shifted Chebyshev polynomial of degree n>=1, and let Q_n(x)=x^n C_n(1/x). These have integer coefficients. Define

    A_n(e,x)=integral (Q_n(x)^2-x^(2n) C_n(U)^2)/(1-xU) d mu_e.

The quotient inside the integral is a polynomial in x and U. In fact if C_n(U)^2=sum_(k=0)^(2n)c_k U^k, it is

    sum_(k=1)^(2n) c_k x^(2n-k) sum_(i=0)^(k-1)(xU)^i.

Thus A_n has degree <=2n-1 in x and coefficients that are finite integer combinations of the moments m_0,...,m_(2n-1). Set A_(n,j)=[e^j]A_n. The identity

    S_j(x)-A_(n,j)(x)/Q_n(x)^2
      =[e^j] { x^(2n)/Q_n(x)^2
                        * integral C_n(U)^2/(1-xU) d mu_e }

is exact. All A_(n,j) are rational polynomials, with the same denominator polynomial Q_n^2 for all j. This is an explicit simultaneous rational approximation of order at least 2n at zero. It is not asserted to be an optimal or normal multiple-orthogonality Padé construction. Squaring the Chebyshev polynomial is used to get a positive base-function error and a simple all-orders estimate.

The roots r_i of C_n are in (0,1); its leading coefficient is 2^(2n-1), and |C_n(U)|<=1 on [0,1]. Consequently

    Q_n(x)=2^(2n-1) prod_i(1-r_i x)
          >=2^(2n-1)(1-x)^n,   0<x<1.

Put eta=x^2/(16(1-x)^2). By Cauchy's coefficient estimate on |e|=rho,

    |S_j-A_(n,j)/Q_n^2| <= 4 K rho^(-j)/(1-x) * eta^n.

For derivatives use theta=x d/dx. The logarithmic derivative of x^(2n)/Q_n^2 equals 2 sum_i (1-r_i x)^(-1), of absolute value <=2n/(1-x) for real x in (0,1). The derivative theta of the integral kernel (1-xU)^(-1) is xU/(1-xU)^2, bounded by x/(1-x)^2. Differentiating the exact identity under the integral and applying Cauchy gives

    |theta(S_j-A_(n,j)/Q_n^2)|
       <=4 K rho^(-j) (2n+x)/(1-x)^2 * eta^n.

The eta values are exactly a^2/(16(b-a)^2) for x=a/b: 64/(16*1323^2) and 729/(16*98^2), respectively, both less than 1/4. These are simultaneous geometric analytic error estimates, before integer clearing.

## 2. Stage 144: common integer denominators

Write d_N=lcm(1,...,N). Stage 142's factorial-ratio calculation, without the x scaling, gives

    6^(6k) d_(6k)^j [e^j]m_k(e) in Z.

Thus for all five A_(n,j) the integer

    M_n=6^(6(2n-1)) d_(6(2n-1))^4

clears their polynomial coefficients. Fix x=a/b in lowest terms, a,b positive, a<b. Write q_n=b^n Q_n(a/b) in Z, q_n>0. Evaluating M_n A_(n,j) with homogenization degree 2n shows that

    M_n q_n^2 * A_(n,j)(x)/Q_n(x)^2 in Z.

Also theta(A_(n,j)/Q_n^2)=(theta A_(n,j))/Q_n^2-2 A_(n,j)(theta Q_n)/Q_n^3. Because theta does not introduce denominators, M_n q_n^3 clears these derivatives at the same rational point, and hence clears all ten approximated values including derivatives. Denote it by H_n. The derivative dot=-6 theta in the previous Wronskian formulas also has this denominator.

To approximate the target triple of stage 138, use the factored log and arctangent series of stage 142, cut after degree 2n-1 and evaluate at s=1. Call the rational values L_n and p_n. Their errors are O(4^(-n)) by summing the odd geometric tails with d>=2. Their denominators divide

    E_n=d_(2n-1) D^(2n-1),
    D=30 at x=8/1331, D=12 at x=27/125.

Construct the coefficient polynomials B_j and their formal dot derivatives as in stages 138-142, substituting L_n,p_n and the above rational approximations for S_j and dot S_j. In particular dot B_j is formed by convolution of the exponential coefficients with dot S_j, plus 6 B_(j-1); do not differentiate L_n or p_n. Construct the three Wronskian terms w_4, p_n^2 w_2, p_n^4 w_0 by polynomial operations. They have a common sufficient integer denominator

    K_n=24 H_n^2 E_n^5.

Indeed each Wronskian is quadratic in the ten hypergeometric values, with log/pi polynomial degree at most five after the indicated pi power, and the factorial denominators divide 24. This is the same weight calculation as stage 142. All approximated inputs stay in a compact bounded set, since they converge to their targets. A fixed polynomial map is Lipschitz on this set and its convex hull. Hence the error of each of the three target approximations is O(n eta^n+4^(-n)) for fixed x, with constants independent of n. No integer small-linear-form estimate follows from this error bound alone.

## 3. Why natural denominator clearing fails

For e=0 the pushed-forward measure mu_0 is a probability measure absolutely continuous on (0,1). For example condition on the product of the other four beta variables and integrate the first one's density after the positive linear scaling; Fubini gives absolute continuity. Under U=(1+cos theta)/2, 0<theta<pi, the weighted measure d mu_0/(1-xU) also has an integrable density. The elementary Riemann-Lebesgue lemma for this integrable density gives

    integral C_n(U)^2/(1-xU) d mu_0
        -> (1/2) integral 1/(1-xU) d mu_0 = S_0(x)/2 > 0.

Indeed C_n(U)=cos(n theta), and cos^2(n theta)=(1+cos(2n theta))/2. The lemma follows, for instance, by approximating the integrable density in L1 by step functions and integrating cos on each interval. Thus this step does not depend on numerical asymptotics of the moments.

Multiply the exact positive base-function approximation error by its natural sufficient clearing factor M_n q_n^2. The identity becomes

    M_n q_n^2 (S_0(x)-A_(n,0)(x)/Q_n(x)^2)
       = M_n a^(2n) integral C_n(U)^2/(1-xU) d mu_0.

At both rational arguments this tends to positive infinity (a=8 or 27, M_n>=1). Even replacing M_n by 1 would not make this expression small. Therefore the natural clearing scale cannot yield an irrationality proof by producing nonzero integers tending to zero, even for this base-function construction. This is a statement about the specified scale, not a lower bound on the reduced denominator of the approximation. Cancellation of q_n factors or a different integral construction could change the arithmetic. In particular the result does not rule out general type-I/type-II Padé methods or prove anything about rationality of the actual base value.

It also illustrates why merely combining common-denominator rational approximations to three real numbers is not a proof of their rational independence. The criterion in stage 140 requires independent integer linear forms and an asymptotic size/error inequality. Neither has been established by the simultaneous rational approximations here.

## 4. Exact audit and status

Run node audit/stage144-common-chebyshev.mjs from the repository root. The dependency-free script calculates parameter moments through degree eight, builds C_n for n=1..4, and checks all coefficient cancellations of the five residual series below degree 2n and the leading coefficient identity. It checks M_n, the common denominator for all evaluated value/derivative approximations, the log/pi truncation denominators, and the common denominator of the three rational Wronskian approximations at each fiber. The same function was executed in the JS tool runtime with PASS for 240 counted identities/checks (excluding structural assertions). The analytic estimates and failure of the natural clearing factor are mathematical arguments, not extrapolations from these finite checks.

The script does not check the actual transcendental values, produce a small integer linear form, or compute an all-order minimal denominator. No full historical regression, CI run, or independent referee review. The previous period and Barnes comparisons remain dependencies. The ordinary invariant rank at both fibers remains 0 or 1. No general Hodge conjecture proof or counterexample is claimed.

Research decision: do not continue increasing the degrees of this construction as if convergence settled rationality. The meaningful next step would require a new arithmetic cancellation mechanism or a genuine special-value theorem; an explicit sufficient denominator bound and a geometric analytic estimate do not suffice. If no such mechanism is found, the remaining problem must be recorded as open rather than declared solved.
