# HODGE — stages 209–210: exact spin denominators and a termwise approximation obstruction

Base: 09c084dd953109abc036b291a9347322e95ac8c4 (stage 208).

Scope. Determine the exact reduced denominator of every coefficient of the normalized Yang solution R0, give explicit sufficient all-order clearing bounds for R1,R2,R3, and test whether replacing the old rank-five series by the spin series removes the exponential denominator obstacle at the two reciprocal rational parameters. It does not remove that obstacle for termwise Taylor clearing. This is not a no-go theorem for Padé approximation, and it does not decide the remaining special-value relation. We use the exact Hadamard pullback of stage 58 and the all-order spin/period identities of stage 208 as dependencies.

## 1. Stage 209: all-order exact valuations in the Hadamard factors

Let f_a(v)=(1-v)^(-1) 2F1(a,1-a;1;v/(v-1)), for a=1/6 and 1/3, and use the exact Hadamard identity of stage 58,

    H(r)=sum_(n>=0) f_(1/6,n)*f_(1/3,n)*r^n,
    x=-4r/(1-r)^2,
    R0(x)=(1-r)^2/(1+r)*H(r).

Here r is the analytic branch vanishing at x=0, and f_(a,n) denotes the coefficient of v^n, not the derivative. The classical Pfaff transformation of the Gauss series gives

    f_a(v)=(1-v)^(a-1) * 2F1(a,a;1;v),
    f_(a,n)=sum_(k=0)^n ((a)_k/k!)^2 * (1-a)_(n-k)/(n-k)!.

The same coefficient identity follows by expanding the original rational substitution using the binomial theorem and the finite Chu-Vandermonde identity. We use these elementary hypergeometric identities, not an independence theorem.

Fix a prime p dividing the reduced denominator of a, and put d=v_p(den(a))>=1. Every factor in the rising factorial (a)_k has valuation -d, and the same is true of (1-a)_l. Thus the valuation of the summand with index k is exactly

    -d*(n+k)-2*v_p(k!)-v_p((n-k)!).

Subtract the valuation at k=n. The difference is

    d*(n-k)+2*v_p(n!/k!)-v_p((n-k)!)
      >= d*(n-k)+v_p((n-k)!),

using integrality of binomial(n,k). For k<n this is strictly positive. There is therefore a unique summand of minimal valuation, and no cancellation at that minimum:

    v_p(f_(a,n))=-2*d*n-2*v_p(n!).

For p not dividing den(a), a and 1-a are p-adic integers and all coefficients (a)_n/n! and (1-a)_n/n! are p-integral. This is the binomial polynomial property: approximate the p-adic upper parameter by ordinary nonnegative integers in each fixed polynomial binomial(z,n); continuity and integrality on nonnegative integers imply integrality at the limit. The rising factorial convention is obtained by a sign and a change of upper parameter. It follows that f_(a,n) is p-integral.

We need more than integrality at p=2 for a=1/3. In F_2, squaring each coefficient separately leaves it unchanged. Consequently the coefficientwise square of the integral series (1-v)^(-a) reduces modulo 2 to that series itself. The product formula above then yields

    f_(1/3)(v) = (1-v)^(a-1)*(1-v)^(-a) = 1/(1-v) mod 2.

Thus every coefficient of f_(1/3) is a 2-adic unit, including at arbitrarily large n. This reduction is coefficientwise, not the Frobenius substitution v->v^2.

Writing h_n=f_(1/6,n)*f_(1/3,n), the conclusions are exact:

    v_2(h_n)=-2n-2*v_2(n!),
    v_3(h_n)=-4n-4*v_3(n!),
    v_p(h_n)>=0 for p>=5.

At both p=2 and p=3 the displayed sequences strictly decrease with n.

## 2. Transfer exact valuations through the quadratic pullback

Set w=-x/4. The defining equation of the branch is

    r=w*(1-r)^2.

It has a unique solution r in w Z[[w]], with coefficient of w equal to 1, by recursively comparing coefficients of w. Let G(r)=(1-r)^2/(1+r), an integral formal series with constant coefficient 1. Then

    R0(-4w)=G(r(w))*sum_(k>=0) h_k*r(w)^k.

The coefficient of w^n has the form h_n+sum_(k<n) m_(n,k) h_k with integer m_(n,k): the coefficient multiplying h_n is 1, because r=w+O(w^2), and G=1+O(w). The strict decrease of valuations in section 1 proves that the term h_n is the unique least-valuation term at p=2 and p=3, irrespective of the lower integer multipliers. Thus the coefficient a_n=[x^n]R0 has

    v_2(a_n)=-4n-2*v_2(n!),
    v_3(a_n)=-4n-4*v_3(n!),
    v_p(a_n)>=0 for p>=5.

The factor (-1/4)^n in substituting w=-x/4 accounts for the extra -2n at p=2. At p>=5 it is a unit. By the factorial digit-sum formula v_p(n!)=(n-s_p(n))/(p-1),

    v_2(a_n)=-6n+2*s_2(n),
    v_3(a_n)=-6n+2*s_3(n).

For n>=1 both numbers are negative. Consequently the exact positive reduced denominator is

    den(a_n)=2^(6n-2*s_2(n))*3^(6n-2*s_3(n)).

The formula includes n=0 with denominator 1. In particular 6^(6n)*a_n is integral and the nth-root growth of the reduced denominator tends to 6^6=46656, since the digit sums grow only logarithmically in n. This is an all-order theorem, not a conjectured pattern from the first coefficients. It depends on the earlier exact Hadamard identification of the normalized scalar solution. The audit independently compares the two coefficient constructions through n=32.

For example the denominators for n=1,2,3,4 are 1296, 6718464, 705277476864, 14624633760251904. Both nonarchimedean radii of R0 at the bad primes are exactly p^(-6) by the root formula for the radius, so neither of the marked arguments (with valuations at most three at these primes) lies in the corresponding convergence disk. This does not exclude other arithmetic continuations.

## 3. Stage 210: sufficient simultaneous clearing of the higher R_j

Use the all-order denominator bound for the reciprocal hypergeometric coefficients S_j in stage 152,

    6^(6n)*d_(6n)^j*[x^n]S_j in Z,

where d_m=lcm(1,...,m), d_0=1. The identities of stage 208 give

    u=S1/S0,
    b=2*S2/S0-u^2,
    c=6*S3/S0-6*u*S2/S0+2*u^3,
    f=D b/(D m), D=-x*d/dx, Dm=(1-x)*R0^2/S0^2,

and

    R1=R0*(u+f/2),
    R2=R0*(u^2+f*u-b)/2,
    R3=R0*(u^3/6+f*u^2/4-b*u/2+b*f/4-c/3).

Here b,c denote the cumulant corrections, not series coefficients or parameter denominators. Rescale x=6^6 z temporarily. For clarity call a rational series of weight j one whose degree n coefficient is cleared by d_(6n)^j. Products add weights: every summand of degree n has indices <=n, so each d_(6i) divides d_(6n). Sums preserve the larger weight, and D preserves weight since its action on coefficients multiplies by integers. An integral series with constant coefficient 1 has integral inverse, by formal coefficient recursion. Thus multiplication by such a series, or its inverse, does not increase weight. By the denominator bound, S0 in the rescaled variable is integral, as is R0 by section 2. Both have constant term 1. The factors 1-x and its inverse are integral after rescaling, and hence Dm and its inverse are integral, using the exact square identity. This last point avoids treating the inverse of an arbitrary weight-two series as weight two, which would not be justified.

It follows that u has weight at most one, b at most two, c at most three, and f at most two. The identities for R1,R2,R3 then have weights at most two, three, four respectively after clearing the fixed rational factors 1/2,1/6,1/4,1/3 by 12. Returning to x, an explicit sufficient bound is therefore

    12*6^(6n)*d_(6n)^(j+1)*[x^n]R_j in Z, j=1,2,3.

This is not asserted minimal. For all coefficients through n=N, one common sufficient clearing factor for the four series is 12*6^(6N)*d_(6N)^4. As in earlier stages, the elementary exponential lcm bound shows that it has at most exponential growth. The four series have now both explicit arithmetic growth bounds and explicit convergent recurrences, without requiring effective constants from the general G-operator theorem. We have not proved exact reduced denominators for the three higher series.

## 4. A limitation of ordinary Taylor truncation, not of Padé approximation

At either marked argument x0, write r_n=a_n*x0^n. Any positive integer K_N clearing all evaluated terms of R0 through n=N must clear r_N. At x0=8/1331 we have (v_2(x0),v_3(x0))=(3,0), and at x0=27/125 they are (0,3). Hence, using section 2,

    K_N >= 2^(3N-2*s_2(N))*3^(6N-2*s_3(N)) at 8/1331,
    K_N >= 2^(6N-2*s_2(N))*3^(3N-2*s_3(N)) at 27/125.

These inequalities may also be used for a common clearing integer for all four truncated series. Additional primes and constants in the final relation can only make such a termwise integer requirement larger. The nth-root lower bounds are 5832 and 1728 respectively.

The real Taylor radius of R0 at zero is exactly one (here real means the radius of the complex Taylor series used on the positive real branch). Stage 208 gives convergence inside |x|<1. Its square identity yields R0^2=S0^2*Dm/(1-x) for 0<x<1, with S0>=1 by its positive coefficients and Dm>=1 by the strict covariance inequality of stage 158. Thus R0 is unbounded on approach to x=1 from below. Its Taylor radius cannot exceed one.

For the Taylor tail E_N=R0(x0)-sum_(n=0)^N a_n*x0^n at either fixed 0<x0<1,

    limsup_N |E_N|^(1/N)=x0.

Indeed the upper bound follows from the Taylor radius and a geometric tail estimate with any root bound greater than x0 but less than one. If the limsup were strictly smaller, a_n*x0^n=E_(n-1)-E_N would have nth-root limsup strictly smaller than x0 as well, contrary to the exact radius. This argument allows zeros or cancellations in individual tails.

Combining this exact limsup with the all-N clearing lower bound gives

    limsup_N |K_N E_N|^(1/N) >= 46656/1331 >1 for x0=8/1331,
    limsup_N |K_N E_N|^(1/N) >= 46656/125 >1 for x0=27/125.

In particular the sequence of termwise-cleared Taylor tails cannot tend to zero in either case. This is an unconditional obstruction to that specific all-N approximation scheme for the base series, conditional only on the established spin identities. It does NOT prove that every subsequence fails. It does NOT give the reduced denominator of a whole evaluated partial sum, where cancellation could occur, or the reduced denominator or residual of a Padé combination. It does NOT give a lower bound for the residual of the actual three-series period relation, whose coefficients involve log(6^6/x0) and pi^2.

A successful simultaneous Padé construction would have to exploit genuine denominator cancellations or substantially stronger residual decay, together with independent evaluated linear forms and control of the transcendental coefficients in the target relation. No such construction with a proved useful inequality is provided here. In particular the exact denominator theorem is not a substitute for one. The new calculation shows that merely reducing the scalar order from five to four and then clearing Taylor terms is not sufficient.

## 5. Verification and research limits

Run node audit/stage210-spin-exact-denominators.mjs. Exact rational arithmetic independently constructs the Yang parameter recurrence through n=32, the two Pfaff coefficient series, the inverse branch r(w), and the Hadamard pullback. It checks all asserted finite instances of the valuation formula, exact reduced denominators, higher-row sufficient bounds, and the two exponential comparison inequalities. Executed in the JS tool runtime: PASS, 356 counted checks. These fixtures are consistency checks; the unique-minimum argument, binomial integrality, and formal substitution prove the all-order denominator identities, and the radius argument proves the approximation obstruction. Prior Hadamard and period identities were used as dependencies, not independently established anew. No new special-value evaluations, historical full regression, CI run or referee review.

Both marked ordinary invariant Hodge ranks remain 0 or 1. No independence of the three G-values, degree lower bound for W, effective bound on a hypothetical class denominator, proof or counterexample of the Hodge conjecture, or priority claim. Further work on Padé must address the actual cancellation and smallness of rational combinations, not just larger coefficient tables.

Files: this handoff, the exact audit, README summary.
