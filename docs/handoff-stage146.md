# HODGE — stages 145–146: sharp exponential denominator rate and an obstruction for positive integer-polynomial integrals

Base: b84e4764f8d948c70f0a747f45b5ad1b6859213e (stage 144).

Scope. We investigate the proposed factorial cancellation and alternative integer polynomials in the positive beta-moment integral. We establish two all-orders limitations: the exact exponential rate of the minimal common denominators of the unperturbed scaled hypergeometric coefficients, and a lower bound for every nonzero integer polynomial in the cleared positive square integral. The latter is not restricted to the Chebyshev polynomials of stage 144. Neither result bounds all possible cancellations in Padé approximants, proves a general impossibility for irrationality methods, nor determines either ordinary invariant Hodge rank.

## 1. Stage 145: factorial cancellation does not change the exponential rate

Write C_n=(6n)!/(n!)^6. The unperturbed scaled series at the two reciprocal arguments is

    S_0(x_0*s)=sum_(n>=0) C_n/M^(3n) s^n,

where x_0=8/1331 and M=198, or x_0=27/125 and M=60. This is the exact coefficient identity used at stage 142.

For every prime p and integer n>=1, the elementary factorial valuation formula (Legendre, obtained by counting multiples of p^r) gives

    v_p(C_n)=sum_(r>=1) [floor(6n/p^r)-6 floor(n/p^r)].

Each summand is floor(6 {n/p^r}), where braces denote fractional part, so it lies between zero and five. There are at most floor(log_p(6n)) nonzero summands. Therefore

    0 <= v_p(C_n) <= 5 floor(log_p(6n)).

In particular the factorial ratio introduces no exponentially growing p-power that cancels the base denominator at any fixed prime dividing M.

Let D_N be the MINIMAL positive common denominator of the coefficients of S_0(x_0*s) through degree N, N>=1. Since M^(3N) clears the whole truncation, D_N divides it. The denominator of its last coefficient alone has, at each p dividing M, exponent

    max(0,3N v_p(M)-v_p(C_N)).

Using the bound above and multiplying over the distinct primes dividing M, we obtain

    M^(3N)/(6N)^(5 omega(M)) <= D_N <= M^(3N),

where omega(M) counts the distinct prime factors. Indeed the denominator of the last coefficient is at least M^(3N)/prod_(p|M) p^(5 floor(log_p(6N))), and each factor in that product is at most (6N)^5. Both M=198 and M=60 have three distinct prime factors. In particular

    M^(3N)/(6N)^15 <= D_N <= M^(3N),
    lim_(N->infty) D_N^(1/N)=M^3.

The exact limiting bases are 7,762,392 and 216,000, respectively. This is sharper than a sufficient denominator bound: for the unperturbed series the exponential factor cannot be reduced by merely reducing each factorial-ratio coefficient and taking their least common denominator. The bound is NOT a lower bound for the reduced denominators of rational Padé approximants, the higher parameter coefficients, or the Wronskian functions. Linear combinations can introduce additional cancellations; proving useful such cancellations is a separate task.

The finite script independently forms C_n by the exact multinomial recurrence, checks the valuation formula at p=2,3,5,11 and checks the actual common denominators against the theorem through N=128. The proof of the limit is the all-N inequality above, not extrapolation of the finite table.

## 2. Stage 146: every integer polynomial has a large cleared positive square integral

Use the positive probability measure mu of stage 142: let U_l have the beta probability distribution (l/6,1-l/6) for l=1,...,5 on (0,1), and U=product_l U_l. Their product distribution is mu and

    S_0(x)=integral d mu(U)/(1-xU),   0<x<1.

We will need a uniform positive lower bound for its density on a fixed interior interval. The density of each U_l is

    f_l(u)=u^(l/6-1)(1-u)^(-l/6)/B(l/6,1-l/6).

By gamma reflection B(l/6,1-l/6)=pi/sin(pi*l/6)<=2pi<7. Both factors in the numerator are >=1 on (0,1), so f_l(u)>=1/7. Put V=U_2 U_3 U_4 U_5. The event that every one of these four variables lies in (31/32,1) has probability at least (1/224)^4. On that event V>(31/32)^4>7/8. Conditional on V=v, the density of U=U_1 v is f_1(u/v)/v for 0<u<v. On 1/8<=u<=7/8, it is at least 1/7 on this event, since v<1. Fubini therefore gives the density lower bound

    d mu(u)/du >= c=1/(7*224^4)

almost everywhere on [1/8,7/8]. The explicit constant is conservative. Absolute continuity follows from the same conditioning identity; no numerical beta integration is needed.

Now let x=a/b in lowest terms, a,b positive integers with a<b. Take any nonzero integer polynomial P(V) in one variable (here V is a polynomial indeterminate, not the conditional random variable used above), of degree n. Define its positive integral

    I_x(P)=integral P(aU)^2/(1-xU) d mu(U).

We prove

    I_x(P) >= 3c/[4(2n+1)] * (3a/16)^(2n).

Indeed the factor 1/(1-xU) is >=1 and the density lower bound gives

    I_x(P) >= c/a * integral_(a/8)^(7a/8) P(v)^2 dv.

The interval J=[a/8,7a/8] has length L=3a/4. The leading coefficient of P has absolute value at least one. On [0,1], the shifted Legendre polynomial P_n^*(t) has leading coefficient binomial(2n,n) and squared L2 norm 1/(2n+1), with uniform weight; these standard orthogonality data are in NIST DLMF Table 18.3.1 (https://dlmf.nist.gov/18.3, HTML table inspected). Under translation and scaling to J, the monic degree-n orthogonal polynomial has squared norm

    L^(2n+1)/[(2n+1) binomial(2n,n)^2].

Every monic degree-n polynomial has at least that norm, by subtracting the monic orthogonal polynomial and using orthogonality to every lower-degree polynomial. For a general nonzero integer polynomial multiply the lower bound by the square of its leading coefficient, which is at least one. Since binomial(2n,n)<=4^n, we obtain the claimed bound. It holds also at n=0. This is a uniform theorem over ALL integer polynomials of degree n, not a selection or enumeration of polynomials.

At the two numerators a=8 and a=27, the respective exponential bases (3a/16)^2 are 9/4 and 6561/256, both strictly greater than one. Therefore I_x(P_n) tends to positive infinity for every sequence of nonzero integer polynomials P_n of degrees tending to infinity. In fact there is a uniform positive lower bound over all nonzero integer polynomials regardless of degree: the displayed lower bound tends to infinity and its minimum over nonnegative integers is positive.

One can also obtain the stronger asymptotic statement liminf I_x(P_n)^(1/(2n)) >= a/4 when deg(P_n)=n tends to infinity. For every fixed 0<delta<1/2, the same density argument gives a positive constant on [delta,1-delta]: require V>1-delta by choosing each of the four other beta variables sufficiently close to one. The interval length after scaling is a(1-2delta). The Legendre estimate then gives liminf at least a(1-2delta)/4. Let delta tend to zero. The explicit estimate with delta=1/8 suffices for both parameters and avoids any need to optimize the constants.

## 3. Exact relation to the approximation strategy

For P in Z[V] with P(b)!=0, define the rational numerator

    N_P=integral (P(b)^2-P(aU)^2)/(1-xU) d mu(U).

It is rational because the polynomial P(b)^2-P(V)^2 is divisible by b-V in Z[V], and 1-xU=(b-aU)/b. Thus the integrand is an integer-coefficient polynomial in aU times b; all moments of U are rational. If M_P is any positive integer clearing N_P, the natural cleared error is

    M_P P(b)^2 (S_0(x)-N_P/P(b)^2)=M_P I_x(P).

It is positive and cannot tend to zero along ANY sequence of such integer polynomials, by section 2 and M_P>=1. For degrees tending to infinity it diverges. If S_0(x) were rational, multiplying further by its fixed denominator would make this cleared error an integer; it cannot provide the contradiction of a nonzero integer tending to zero. The obstruction applies to this natural clearing scale for every choice of P, not merely a fixed orthogonal family.

This includes the stage-144 construction: for an integer polynomial C_n(U) of degree n, set P(V)=a^n C_n(V/a), which has integer coefficients. Then P(b)=b^n Q_n(a/b) and I_x(P)=a^(2n) integral C_n(U)^2/(1-xU) d mu. Thus even switching to some better integer polynomial in place of the shifted Chebyshev polynomial cannot make the corresponding naturally cleared positive square integral small.

The theorem does NOT rule out obtaining a much smaller actual reduced denominator by a common divisor of M_P N_P and M_P P(b)^2. It also does not constrain integrals with sign cancellation, rational functions, other arithmetic normalizations, multivariable constructions, or simultaneous forms of Apéry type beyond this class. In particular one must not claim that all Padé or Apéry methods are impossible. The lower bound concerns the positive base-function error and does not directly bound every linear combination of the three target Wronskian values.

## 4. Verification and decision

Run from the repository root:

    node audit/stage146-integral-obstruction.mjs

The dependency-free script was executed in the JS tool runtime: PASS, 768 valuation/common-denominator checks through N=128 and 91 exact shifted-Legendre orthogonality and norm checks through degree 12, plus structural checks of the density cutoff and growth factors. It uses exact BigInt/rational arithmetic (small integer indices for loops and valuations). These checks illustrate the formulas; the all-orders arguments are the proofs, independent of the test cutoff. No actual irrationality or special-value independence test, full historical regression, CI run, or independent referee review was performed.

Research decision: the factorial-ratio cancellation at the coefficient level and arbitrary replacement of the integer polynomial in the natural positive square construction cannot supply the needed arithmetic smallness. A substantially different mechanism, such as a proven cancellation of common factors in the evaluated approximants or a pointwise special-value theorem, is still needed. We have not obtained such a mechanism. Neither ordinary invariant Hodge rank is determined; both remain 0 or 1. No general Hodge conjecture proof or counterexample is claimed. No further finite-degree table is proposed as a substitute for a new theorem.

Files: this handoff, the exact audit and README summary.
