# HODGE — stages 225–226: localization as off-diagonal Padé, fixed-degree error rates, and a degree-one arithmetic obstruction

Base: 2593d1f12dc0cdeea35856b16696cefad1146e5e (stage 224).

Scope. Identify the polynomial localization exactly with a row of the transformed simultaneous Padé table. Use the fixed-degree scaled limits of stage 224 to compute the leading recovered error for all three diagonal components. Then prove an actual reduced-denominator obstruction for the scalar degree-one denominator row, at one marked parameter for every sufficiently large localization order and at the other on two residue classes. This is not a joint-degree estimate or a proof of failure of all Padé constructions. No new special-value theorem is assumed. The earlier exact moment valuations, signed measure, and fixed-degree limits remain dependencies.

## 1. Stage 225: the transformed Padé table

Write z=1/x, t=1/(1-z)=-x/(1-x), and define

    T_j(t)=integral w_j(u)/(1-t*(1-u)) d nu(u).

The identity 1-x*u=(1-x)*(1-t*(1-u)) gives R_j(x)=T_j(t)/(1-x). Put mu_(k,j)=integral (1-u)^k*w_j(u) d nu, a rational number by the binomial transform of the original moments. Then

    T_j(t)=sum_(k=0)^(N-1) mu_(k,j)*t^k
              + t^N*integral (1-u)^N*w_j(u)/(1-t*(1-u)) d nu.

The equality holds as an identity near t=0 by the finite geometric sum and extends to the marked arguments, where t is real negative. The degree-m monic polynomial Q_(N,m)(u) of stage 224 becomes the monic polynomial q_(N,m)(v)=(-1)^m Q_(N,m)(1-v) in v=1-u. Orthogonality to powers u^k up to k=n_j-1 is equivalent to orthogonality to powers v^k up to the same order, because the two polynomial bases are related by an invertible triangular transformation. Thus the rational approximations from stage 224, after this affine change, approximate the tail transform with a common denominator of degree at most m in t, numerator degree at most m-1, and component errors O(t^(m+n_j)). Adding the first N terms gives type-II approximants to T_j with numerator degree at most N+m-1, denominator degree at most m, and component errors O(t^(N+m+n_j)). This is precisely an off-diagonal family in the transformed Padé problem (with this numerator/denominator convention). Transforming back multiplies by 1/(1-x). This equality of constructions does not identify their reduced integer denominators with the earlier diagonal Padé denominators.

For completeness the error E_(N,j)(x) of the recovered approximant to R_j at fixed 0<x<1 is exactly

    E_(N,j)(x)=(1-z)^(-N)/Q_(N,m)(z)
              * integral Q_(N,m)(u)*w_j(u)*(1-u)^N/(1-x*u) d nu(u).

This follows directly by subtracting the rational correction in stage 224. Expand the kernel through degree n_j-1: the corresponding integrals vanish by orthogonality. Consequently the remaining integral equals

    x^n_j * integral Q_(N,m)(u)*u^n_j*w_j(u)*(1-u)^N/(1-x*u) d nu(u).

Both displayed formulas concern the exact recovered error, not an upper estimate of the modified transform alone.

## 2. Fixed-degree leading error, with a nonzero constant

For the diagonal m=3n, n>=1 fixed, all n_j=n. Let alpha=3/4 and c>0 be the density constant from stage 216, d nu/du ~ c*u^(alpha-1). The scaled monic polynomials P_(N,m)(y)=N^m Q_(N,m)(y/N) converge coefficientwise to P_m(y) by stage 224. Their coefficients are therefore uniformly bounded for all sufficiently large N. Moreover Q_(N,m)(z) -> z^m at fixed z>1, since its lower coefficients have scales N^(i-m). For each j=0,1,2,

    N^(m+n+alpha)/(log N)^j
      * integral Q_(N,m)(u)*u^n*w_j(u)*(1-u)^N/(1-x*u) d nu(u)
      -> (c/j!) * integral_0^infty P_m(y)*y^(n+alpha-1)*exp(-y) dy
      = (c/j!) * Gamma(n+alpha)*(n!)^3.

Indeed at u=y/N with y fixed the ratio w_j(y/N)/(log N)^j tends to 1/j!, including j=0. The endpoint estimates of stage 216 bound the scaled density and weights by a fixed multiple of y^(alpha-1)*(1+|log y|)^2 on y<N*eta for fixed small eta; for N>=3 the logarithmic denominator causes no singularity. Multiplication by the polynomial, the fixed power y^n, the factor 1/(1-x*u)<=1/(1-x), and (1-y/N)^N<=exp(-y) gives an integrable majorant independent of large N. On u>=eta the original finite absolute weight integrals are multiplied by exponentially decaying (1-eta)^N and at most polynomial factors in N. Dominated convergence applies. Finally the Mellin transform identity of stage 224 gives Gamma(s)*prod_(k=0)^(n-1)(s-k-alpha)^3 for P_m. At s=n+alpha this is Gamma(n+alpha)*(n!)^3>0.

Inserting into the exact recovered error gives the all-fixed-diagonal-degree asymptotic

    E_(N,j)(x) ~ (-1)^N*(z-1)^(-N)*
           [c*x^n*Gamma(n+alpha)*(n!)^3/(j!*z^m)]
           * N^(-m-n-alpha)*(log N)^j.

Here "~" means ratio tends to one, including the alternating sign factor. In particular for each of the three components

    lim_(N->infty) |E_(N,j)(x)|^(1/N)=1/(z-1)=x/(1-x).

The same proof in the scalar degree-one case uses m=n_0=1 and limiting polynomial P_1(y)=y-alpha, whose Mellin factor is s-alpha. It yields the nonzero leading constant c*x*Gamma(1+alpha)/z and power N^(-2-alpha). All these limits are fixed degree: no bound uniform in n, effective onset of normality, or rate in a joint limit n,N->infinity is claimed.

## 3. Stage 226: exact bad-prime valuations of transformed moments

Let a_k=[x^k]R0. The all-order valuation theorem of stage 210 gives

    v_p(a_k)=-6k+2s_p(k), p=2,3,

where s_p(k) is the base-p digit sum. Let mu_k=mu_(k,0). Because the consecutive valuations decrease by 4+2(p-1)*v_p(k)>0 in absolute drop, the last summand (-1)^k*a_k of the binomial transform mu_k is the unique least-valuation term at both primes. Integer binomial multipliers cannot reduce earlier valuations. Thus for every k>=0,

    v_p(mu_k)=-6k+2s_p(k).

This is exact for the whole modified moment, not a sufficient clearing estimate. For fixed rational t as above set b_k=mu_k*t^k and L_k=v_p(b_k). The two marked transformed arguments are

    x=8/1331: t=-8/1323, v_2(t)=3, v_3(t)=-3;
    x=27/125: t=-27/98, v_2(t)=-1, v_3(t)=3.

In particular for both primes and both arguments the valuations strictly decrease, with drop

    Delta_k=L_(k-1)-L_k=4-v_p(t)+2(p-1)*v_p(k)>0.

The scalar [N-1/0] ordinary Taylor row in t therefore has exact last-term valuation at both bad primes. It supplies no improved arithmetic cancellation via the affine transform. More importantly the first nontrivial denominator degree can be analyzed directly.

## 4. Scalar denominator degree one: a reduced-denominator lower bound

For m=1 with the single weight w0, the modified scalar orthogonal polynomial exists for every N, since nu_N is positive. Its form is

    Q_(N,1)(u)=u-mu_(N,1 in u)/mu_N
              =u-(mu_N-mu_(N+1))/mu_N,

where mu_(N,1 in u) denotes the integral of u*(1-u)^N d nu, not the signed moment indexed by j=1. The degree-one denominator Padé approximant to T0 is exactly

    C_N(t)=sum_(k=0)^(N-1) b_k + b_N/(1-b_(N+1)/b_N)
          =sum_(k=0)^(N-1) b_k + b_N^2/(b_N-b_(N+1)),

and the recovered approximant is A_N(x)=C_N(t)/(1-x). This is also obtained directly from the first two Taylor coefficients of the localized tail. At t<0 the denominator is nonzero by positivity of the original moments. The formula is valid for N>=1.

The first summand sum has valuation L_(N-1)=L_N+Delta_N. The second has valuation 2L_N-L_(N+1)=L_N+Delta_(N+1), since L_(N+1)<L_N. If v_p(N)!=v_p(N+1) these valuations differ, so no cancellation between these two terms is possible. One of N,N+1 is then a p-adic unit, and the smaller of the two drops is 4-v_p(t). It follows that

    v_p(A_N)=(-6+v_p(t))*N+2s_p(N)+4-v_p(t)-v_p(1-x)

whenever the adjacent integer valuations differ. This holds for p=2 for every N>=1, and for p=3 whenever N=0 or 2 modulo 3. For p=3, N=1 modulo 3 the two valuations agree; we make no assertion excluding extra cancellation there.

Write D_N for the actual positive reduced denominator of A_N(x). The scalar fixed-degree asymptotic of section 2 proves |R0(x)-A_N(x)|^(1/N) -> x/(1-x), with nonzero leading constant. At the second marked parameter v_2(t)=-1, so the exact binary valuation implies

    liminf D_N^(1/N) >= 2^7=128,
    liminf (D_N*|R0-A_N|)^(1/N) >= 128*27/98 > 1.

The digit sums are O(log N); the constant v_2(1-x) is irrelevant to the root limit. This proves that the reduced-denominator residual diverges exponentially for the entire scalar denominator-degree-one sequence at this parameter, including every infinite subsequence.

At the first marked parameter v_2(t)=3 and v_3(t)=-3. On the two residue classes N=0 or 2 modulo 3 the exact valuation formula holds at both primes, so their denominator prime powers combine to give

    liminf_(N=0 or 2 mod 3) D_N^(1/N) >= 2^3*3^9=157464,
    liminf_(N=0 or 2 mod 3) (D_N*|R0-A_N|)^(1/N)
             >= 157464*8/1323 > 1.

For N=1 modulo 3 we have only the binary lower bound, which is not sufficient for this conclusion. Indeed the finite checks show additional ternary cancellation in that class. This is a genuine gap, not an asymptotic estimate of the cancellation. No statement about all subsequences at the first parameter is asserted.

These are obstructions for the actual reduced rational scalar Padé approximants, not for an artificially large common clearing integer. They do not address scalar denominator degrees >=2, varying denominator degree, or the simultaneous diagonal approximants involving R1,R2. Even a successful irrationality criterion for R0 alone would not resolve the Hodge relation with its logarithmic coefficients.

## 5. Verification and limits

Run node audit/stage226-spin-localization-arithmetic.mjs. Executed exact rational arithmetic in the JS tool runtime: PASS, 230 counted checks. The audit reconstructs the canonical scalar Yang recurrence, verifies the transformed moment valuations through the required range, computes the actual degree-one reduced rational approximants for N=1,...,28 at both marked arguments, independently checks the affine transfer from the original modified measure, the exact binary and conditional ternary valuations and the strict exponential comparisons. The additional ternary cancellation orders in the remaining residue class are recorded as finite diagnostics only.

The Padé correspondence, fixed-degree asymptotic, binomial valuation proof and reduced denominator obstruction are all-N or all-fixed-degree deductions conditional on stages 210,214,216,224; earlier results were not independently rebuilt. The script's finite rational fixtures are not a proof of the analytic asymptotic by themselves. No new numerical evaluation of marked periods, effective joint growth threshold N_m, full historical regression, CI run or independent expert review. No bound on a hypothetical Hodge denominator or algebraic degree of W, no improvement in either ordinary invariant Hodge rank (both remain 0 or 1), no proof or counterexample of the Hodge conjecture, and no priority claim. Further work should target a genuine arithmetic cancellation mechanism or a different specialization argument, rather than increasing N at fixed small denominator degree.

Files: this handoff, the exact valuation and affine-transfer audit, README summary.
