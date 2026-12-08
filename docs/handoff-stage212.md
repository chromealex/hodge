# HODGE — stages 211–212: simultaneous Hermite–Padé forms and exact evaluated residuals

Base: 6625b04e32038f662216a925c47141737e1326ce (stage 210).

Scope. Construct type-I simultaneous Hermite–Padé forms for the three canonical spin series R0,R1,R2. Establish the exact obstruction for cancellation in the ordinary evaluated partial sums at the two bad primes, and test actual primitive evaluated Hermite–Padé forms of degrees 1 through 6 with certified real bounds, not estimates of formal clearing factors. The existence argument is all-order, the normality and numerical comparison are finite checks. No proof of special-value independence or all-degree failure of Hermite–Padé is obtained.

## 1. Stage 211: strengthened ordinary truncation obstruction

Use the all-order exact valuation theorem of stage 210 for a_n=[x^n]R0:

    v_p(a_n)=-6n+2s_p(n), p=2,3,

where s_p is the base-p digit sum. For n>=1, s_p(n)-s_p(n-1)=1-(p-1)v_p(n) by the carry rule. Therefore for either x*=8/1331 or 27/125,

    v_p(a_n*x*^n)-v_p(a_(n-1)*x*^(n-1))
       = -4+v_p(x*)-2(p-1)v_p(n) <= -1.

Both valuations of x* are in {0,3}. The last summand of each ordinary Taylor partial sum is thus the unique term of smallest valuation at BOTH bad primes. There is no cancellation at these primes, for any N:

    v_p(sum_(n=0)^N a_n*x*^n)=(-6+v_p(x*))N+2s_p(N).

This improves stage 210, which bounded a clearing integer for all individual terms rather than for the reduced whole sum. Any integer clearing the rational partial sum itself must be a multiple of the product of those two prime powers in its reduced denominator. The liminf of its Nth root is therefore at least 5832 for x*=8/1331 and 1728 for x*=27/125. By the exact tail limsup x* of stage 210, the cleared tail still has limsup Nth-root growth at least 46656/1331 or 46656/125 respectively. This is an all-N obstruction even for the minimal reduced denominator of the whole partial sum. It does not exclude every subsequence, cancellation at the other primes, or combinations involving additional functions.

## 2. Simultaneous type-I construction

Use the rational coefficient recurrence of stage 208 for R_j, truncated at parameter degree two. For n>=1 choose polynomials P_j(x) of degrees at most n, j=0,1,2, such that

    E_n(x)=P_0(x)R_0(x)+P_1(x)R_1(x)+P_2(x)R_2(x)
             = O(x^(3n+2)).

This is type-I Hermite–Padé, not three separate rational approximants. There are 3(n+1) rational unknowns and 3n+2 homogeneous rational equations. A nonzero rational solution always exists by linear algebra. Clear the denominators and divide by the content of all coefficients to obtain an integer polynomial triple primitive up to sign and any freedom of choice in a larger kernel.

The formal remainder cannot be identically zero, conditional on the functional independence established in stage 202. Indeed the stage-208 identities express

    R1/R0=u+f/2,
    R2/R0=(u^2+fu-b)/2.

The three functions u,b,f are algebraically independent over C(x) by stage 202; setting f=0 in an alleged polynomial identity among u+f/2 and (u^2+fu-b)/2 would give the same polynomial identity in u and (u^2-b)/2, which are algebraically independent formal indeterminates. Thus R1/R0,R2/R0 are algebraically independent over C(x). In particular R0,R1,R2 are linearly independent over C(x). This justifies that every nonzero polynomial triple gives a nonzero analytic function, not that every value is nonzero.

For n=1,...,6 the exact rational coefficient matrix has full row rank 3n+2 and the coefficient at order 3n+2 of the primitive form is nonzero. These are finite normality checks, not a proof of normality for all n. The orders are respectively 5,8,11,14,17,20.

At a rational x*=a/b in lowest terms, form integer row

    U_n=(b^n P_0(a/b), b^n P_1(a/b), b^n P_2(a/b)).

Divide by gcd of its three integer components to produce a primitive evaluated row V_n. This uses all possible scalar rational content cancellation in the evaluated row, not just a conservative sufficient factor. If the row were zero, it would not give a meaningful linear form; the audited rows are nonzero. Define the actual evaluated primitive linear form

    L_n=V_(n,0) R0(x*)+V_(n,1) R1(x*)+V_(n,2) R2(x*).

The actual residual, rather than a bound on the unscaled formal remainder, is what is measured below.

## 3. Stage 212: rigorous evaluation of the residual

For clarity record the explicit all-order majorant used for interval certification. Write L4=theta^4+x A(theta)+x^2 B(theta) with the polynomials of stage 208. For |e|<=1/8, the scalar recurrence gives

    |A(n-1-e)/(n-e)^4| <=3, n>=1,
    |B(n-2-e)/(n-e)^4| <=1, n>=2.

To see the first inequality compare the polynomial obtained by substituting t+1/8 for the argument of the absolute-coefficient polynomial of A to 3(t+7/8)^4, t=n-1>=0. Every coefficient of the difference is nonnegative, as checked by exact rational arithmetic. The same coefficientwise comparison for B uses t=n-2 and (t+15/8)^4. These comparisons prove the inequalities for all n, not just n in the audit. Induct on the recurrence with c_0(e)=1, c_-1(e)=0. Since 3/(7/2)+1/(7/2)^2=46/49<1,

    |c_n(e)| <= (7/2)^n

on this parameter disk. Cauchy's coefficient bound gives

    |[e^j]c_n(e)| <=8^j*(7/2)^n, j=0,1,2.

Thus for q=(7/2)x*<1, the absolute tail of R_j after index T is bounded by

    8^j*q^(T+1)/(1-q).

The audit evaluates the weighted recurrence for x*^n c_n(e) modulo e^3 using intervals with integer endpoints on scale 10^220. Multiplication by any exact rational uses outward floor and ceiling, with endpoints reversed for negative coefficients. Each truncated convolution and sum is enclosed by interval operations. Add the proved tail bound outward at T=240 for x*=8/1331 and T=1200 for x*=27/125. Evaluate each integer linear form directly on the three certified intervals. The results are certified integral powers-of-ten brackets, not floating-point estimates. All twelve primitive residuals have absolute value strictly larger than one. The first three evaluated rows at either point are linearly independent over Q, by the nonzero integer determinant check. This finite independence does not establish a sequence of small independent forms.

### x=8/1331

| n | order | digits of evaluated primitive height | evaluated homogeneous content | bounds for absolute residual |
|---:|---:|---:|---:|---|
| 1 | 5 | 30 | 8 | [10^14,10^15) |
| 2 | 8 | 85 | 64 | [10^60,10^61) |
| 3 | 11 | 168 | 512 | [10^133,10^134) |
| 4 | 14 | 283 | 4096 | [10^239,10^240) |
| 5 | 17 | 421 | 32768 | [10^367,10^368) |
| 6 | 20 | 588 | 1310720 | [10^525,10^526) |

First three evaluated rows have a nonzero determinant of 266 decimal digits.

### x=27/125

| n | order | digits of evaluated primitive height | evaluated homogeneous content | bounds for absolute residual |
|---:|---:|---:|---:|---|
| 1 | 5 | 29 | 27 | [10^21,10^22) |
| 2 | 8 | 82 | 729 | [10^69,10^70) |
| 3 | 11 | 163 | 19683 | [10^146,10^147) |
| 4 | 14 | 277 | 531441 | [10^255,10^256) |
| 5 | 17 | 413 | 14348907 | [10^387,10^388) |
| 6 | 20 | 579 | 387420489 | [10^548,10^549) |

First three evaluated rows have a nonzero determinant of 264 decimal digits.


These are actual primitive evaluated rows, so the content column measures the cancellation after evaluation, including possible denominators eliminated by evaluation itself. There is no assumption that the polynomial heights have an asymptotic formula. The finite data indicate that primitive integer coefficients grow much faster than the residual decreases for these small degrees. One cannot infer an all-n obstruction from this pattern: a different degree distribution, a different variable, a different choice of form, or a more subtle construction may have different arithmetic. In particular no theorem on the asymptotic reduced Padé heights is proved.

## 4. What the calculation does and does not establish

The remaining target from stage 208 is the nonvanishing

    (ell^2-pi^2*w0) R0(x*)+2ell R1(x*)+2 R2(x*) !=0,

for real w0 of algebraic degree at most two and ell=log(6^6/x*). In this target the coefficients are not generally rational or algebraic. Even constructing small independent integer forms for the R_j would not, without an additional argument controlling ell and pi^2, suffice to rule out a relation over their field. None of the twelve forms in this stage satisfies the desired smallness test after primitive integer normalization. Their failure is a diagnostic of this particular low-degree family, not a proof that the target equality cannot hold, or that no Padé method can work.

No further rational class is excluded at either marked fiber; both ordinary invariant ranks remain 0 or 1. The proof gap is still a pointwise arithmetic result. A mathematically meaningful next step must change the construction or prove an all-order structural arithmetic bound, rather than extrapolate the displayed finite table.

## 5. Verification

Run node audit/stage212-spin-hermite-pade.mjs. Executed the exact JS audit in the tool runtime: PASS, 211 counted checks. It independently computes the rational Frobenius recurrence, kernel ranks and exact vanishing orders for n=1,...,6, majorant coefficient inequalities, finite partial-sum valuation consistency, evaluated content, nonzero row determinants and rigorous residual decades using outward interval arithmetic. The carry-rule argument and linear-algebra existence proof are all-order statements; the finite test does not establish all-order Padé normality or actual asymptotic cancellation. Earlier exact denominator theorem and spin/cumulant functional identities remain explicit dependencies and were not rebuilt here. No historical full regression, CI run or independent expert review. No proof or counterexample of the Hodge conjecture or priority claim.

Files: this handoff, the exact Hermite–Padé audit and README summary.
