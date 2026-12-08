# HODGE — stages 213–214: positive spin moments and exact scalar Padé decay

Base: 3265619e9b3c81edb18c78faa230b5e877590f10 (stage 212).

Scope. Replace the unstructured coefficient search with the positive integral representation of the base spin series arising from the stage-58 Hadamard factorization. This gives an all-order theorem on scalar Padé normality and its exact analytic decay, plus an improvement of the stage-211 ordinary truncation obstruction to every subsequence. We test actual reduced rational scalar Padé denominators at both marked parameters. We intentionally treat R0 alone: no corresponding positive simultaneous representation for R1,R2 or useful arithmetic cancellation theorem for the target linear relation has been established. Scalar Padé normality does not imply simultaneous Hermite–Padé normality or special-value independence.

## 1. Stage 213: convert the Hadamard factors to probability moments

Use the exact stage-58 and stage-210 identities

    f_a(v)=(1-v)^(-1) 2F1(a,1-a;1;v/(v-1)), a=1/6,1/3,
    H(r)=sum_n f_(1/6,n)*f_(1/3,n)*r^n,
    x=-4r/(1-r)^2,
    R0(x)=(1-r)^2/(1+r)*H(r).

Here r is the branch at zero. Let U_a be a beta(1-a,a) variable and let B_a independently be beta(a,1-a). Expansion of the beta integral gives

    2F1(a,1-a;1;q)=E[(1-q U_a)^(-a)].

Indeed E[U_a^n]=(1-a)_n/n!, so coefficient extraction proves this near zero. The change q=v/(v-1) yields

    f_a(v)=E[(1-v)^(-(1-a))*(1-v*(1-U_a))^(-a)].

For fixed U_a the product inside the expectation is the generating function of the moments of V_a=1-B_a U_a. To check this, write V_a=(1-B_a)*1+B_a*(1-U_a). The binomial expansion and beta mixed moments give

    E[(1-B_a)^(n-k) B_a^k]
      =(1-a)_(n-k)*(a)_k/n!.

Multiplying by binomial(n,k) and summing proves the claimed generating function. Consequently f_(a,n)=E[V_a^n], with 0<V_a<1 almost surely. With independent copies for a=1/6 and 1/3, put V=V_(1/6)*V_(1/3). The Hadamard coefficients are its moments, and H(r)=E[1/(1-rV)] for |r|<1. This is a combinatorial beta-integral construction, not an assertion that the parameter derivatives R_j also have positive representing measures.

On the real interval 0<x<1 write t=sqrt(1-x). Then r=(t-1)/(t+1) and the pullback is

    R0(x)= E[2/(t*(A+B*t))],
    A=1+V, B=1-V.

The names A,B here are scalar random variables and not the operator polynomials. Both sides agree as analytic germs by the stage-58 identity; the expectation is analytic along this interval and the equality continues there.

## 2. Positive measure in the original x variable

Write d sigma(u)=du/(pi sqrt(u(1-u))) for the arcsine probability measure. For each fixed V in (0,1), define

    D(u)=B^2+(A^2-B^2)*u,
    w_V(u)=2*A*u/D(u).

We have the exact transform identity

    integral_0^1 w_V(u)/(1-x*u) d sigma(u)
        = 2/(sqrt(1-x)*(A+B*sqrt(1-x))).

For verification the elementary arcsine integral is

    integral_0^1 1/(c+d*u) d sigma(u)=1/sqrt(c*(c+d))

for c,c+d>0. Substituting u=sin^2(theta) and then tan(theta) reduces it to an integral of 1/(c+(c+d)*s^2) on the positive half-line. Apply it to 1/(1-x*u) and 1/D. The partial-fraction identity

    u/(D*(1-x*u)) =
        (1/(1-x*u)-B^2/D)/(A^2-B^2+B^2*x)

gives the displayed transform, since the denominator on the right is A^2-B^2*t^2. The exceptional endpoint V=0,x=0 follows by continuity; V is almost surely strictly between zero and one. At x=0 the transform is 2/(A+B)=1, so w_V d sigma is itself a probability measure. Moreover for 0<u<1,

    u <= w_V(u) <= 2.

Indeed D<=A^2 gives w_V>=2u/A>=u; D>=A^2*u gives w_V<=2/A<=2. Define d nu(u)=E[w_V(u)] d sigma(u); boundedness and positivity justify interchanging the integrals and yield

    R0(x)=integral_0^1 (1-x*u)^(-1) d nu(u),
    u d sigma <= d nu <= 2 d sigma.

This proves an all-order positive Stieltjes representation of R0, with a full-support measure bounded between explicit comparison weights. Its Taylor coefficients a_n are the moments of nu by expanding the kernel on |x|<1. In particular

    binom(2n+2,n+1)/4^(n+1) <= a_n <= 1.

The lower bound is the (n+1)-st moment of sigma, computed by the beta recurrence; the upper bound follows from total mass one. The central binomial coefficient is the largest of 2n+3 coefficients in (1+1)^(2n+2), hence a_n>=1/(2n+3).

The ordinary tail E_N at any fixed real 0<x<1 now satisfies the two-sided all-N estimate

    x^(N+1)/(2N+5) <= E_N <= x^(N+1)/(1-x).

Thus lim |E_N|^(1/N)=x, not just the limsup of stage 210. Combining with the exact whole-partial-sum valuations of stage 211 gives at the two marked points

    liminf (K_N E_N)^(1/N) >= 46656/1331 and 46656/125,

respectively, for any positive integer K_N clearing the evaluated partial sum. Both constants exceed one. In particular the ordinary denominator-cleared tails cannot tend to zero along ANY infinite subsequence. This strengthens the earlier truncation obstruction; it does not apply to a rational approximation with a different numerator and denominator.

## 3. Stage 214: scalar Padé normality and exact error formula

For each n>=1 use the monic degree-n polynomial q_n orthogonal to polynomials of degree <n with respect to nu. It exists uniquely: for any nonzero real polynomial p the moment quadratic form integral p^2 d nu is positive, since nu has positive density on (0,1). Its coefficients are rational by the rational moment recurrence of stage 208 and nonsingularity of the rational Hankel matrix. All n roots are distinct in (0,1): otherwise multiply q_n by the product of its distinct interior sign-change factors. If there are fewer than n such factors the product has constant sign on (0,1), except finitely many zeros, contradicting orthogonality. This also proves q_n(z)>0 for z>1.

Put z=1/x, and define the rational-coefficient polynomial

    p_(n-1)(z)=integral (q_n(z)-q_n(u))/(z-u) d nu(u).

Its degree is at most n-1 (in fact exactly n-1, with leading coefficient one). The scalar rational approximant is

    A_n(x)=z*p_(n-1)(z)/q_n(z)
          = [x^(n-1) p_(n-1)(1/x)]/[x^n q_n(1/x)].

The numerator and denominator have the indicated Padé type [n-1/n], with denominator constant one. Orthogonality gives the exact error

    e_n(x)=R0(x)-A_n(x)
          = (1/q_n(z)^2) integral q_n(u)^2/(1-x*u) d nu(u)>0.

To prove it subtract the approximant from the transform, obtaining z/q_n(z) times integral q_n(u)/(z-u). Multiplying by q_n(z) inside that integral and subtracting q_n(u) gives a term integral q_n(u)*(q_n(z)-q_n(u))/(z-u), which is zero by orthogonality in u. At x=0 the error begins at exactly x^(2n), with positive coefficient integral q_n^2 d nu. The Hankel system is nonsingular, so the normalized Padé pair is unique; the n distinct poles are genuine as well. Indeed at a root u_j of q_n, p_(n-1)(u_j)=integral q_n(u)/(u-u_j) d nu(u). If l_j(u)=q_n(u)/((u-u_j)q_n'(u_j)), then l_j^2-l_j is divisible by q_n with quotient of degree <=n-2 (for n=1 it is zero). Orthogonality gives integral l_j=integral l_j^2>0. Hence p_(n-1)(u_j)=q_n'(u_j) integral l_j!=0. No cancellation of these polynomial poles occurs. These facts are for the scalar problem and do not prove any multivariate Padé normality.

## 4. Exact analytic rate by an extremal polynomial argument

The normalized polynomial q_n(u)/q_n(z) minimizes

    integral P(u)^2/(1-x*u) d nu(u)

among real polynomials P of degree <=n with P(z)=1. In fact any difference P-q_n/q_n(z) is (u-z) S(u) for a polynomial S of degree <n. The mixed term in the norm is zero because (u-z)/(1-x*u)=-z and q_n is orthogonal to S. The minimum equals e_n(x).

Let T_k be the Chebyshev polynomials defined by T_0=1,T_1=v,T_(k+1)=2v*T_k-T_(k-1). On u in [0,1], |T_k(2u-1)|<=1, since T_k(cos theta)=cos(k theta). The admissible trial polynomial T_n(2u-1)/T_n(2z-1) gives

    e_n(x) <= 1/((1-x)*T_n(2z-1)^2).

For a lower bound use d nu>=u d sigma>=u^2 d sigma and 1/(1-x*u)>=1. For any admissible P, the degree <=n+1 polynomial uP(u) has value z at u=z. The basis T_k(2u-1) is orthogonal in sigma, with norm squared 1 for k=0 and 1/2 for k>0, by the cosine representation. Expand uP and apply Cauchy–Schwarz to its evaluation at z, obtaining

    e_n(x) >= z^2/(1+2 sum_(k=1)^(n+1) T_k(2z-1)^2).

For v=2z-1>1 the recurrence explicitly gives T_k(v)=(rho^k+rho^(-k))/2 with rho=v+sqrt(v^2-1)>1. The upper and lower bounds therefore have exactly the same nth-root limit:

    lim_(n->infty) e_n(x)^(1/n) =
       rho^(-2) = ((1-sqrt(1-x))/(1+sqrt(1-x)))^2.

This all-order rate is proved using the actual positive measure, not a fit to sample Padé coefficients. There is also a finite exact rational bracket using h_n=integral q_n^2 d nu:

    h_n/q_n(z)^2 <= e_n(x) <= h_n/((1-x)*q_n(z)^2).

All quantities in these bounds except the actual error are rational when x is rational, using moments through index 2n. They yield simple rigorous comparisons without numerical integration.

## 5. Reduced scalar denominators and the arithmetic barrier

Write the evaluated scalar approximant A_n(x*)=a'_n/b'_n in lowest terms with b'_n>0. The primitive scalar residual is b'_n R0(x*)-a'_n=b'_n e_n(x*). Denote the exact analytic rate by lambda(x*). If limsup (b'_n)^(1/n)<1/lambda, this residual would tend to zero exponentially; if liminf (b'_n)^(1/n)>1/lambda, it grows exponentially. The equality case requires finer estimates. Neither inequality on the actual asymptotic reduced denominators is proved here. The rate is approximately 2.27154e-6 at 8/1331, and 0.00369197 at 27/125, with reciprocal thresholds about 440230 and 270.86. These approximate displays do not enter any exact arithmetic test.

For n=1,...,8 construct q_n,p_(n-1) with exact rational moments from the Yang recurrence and reduce A_n(x*) by its full gcd. Bound the primitive residual using the intersection of the rational inequalities of section 4. The resulting rigorous decades are:

### x=8/1331

| n | digits in reduced denominator | certified decade of primitive scalar residual |
|---:|---:|---|
| 1 | 6 | [10^-1,10^0) |
| 2 | 18 | [10^6,10^7) |
| 3 | 38 | [10^21,10^22) |
| 4 | 67 | [10^44,10^45) |
| 5 | 105 | [10^76,10^77) |
| 6 | 148 | [10^114,10^115) |
| 7 | 195 | [10^154,10^155) |
| 8 | 250 | [10^204,10^205) |

### x=27/125

| n | digits in reduced denominator | certified decade of primitive scalar residual |
|---:|---:|---|
| 1 | 4 | [10^0,10^1) |
| 2 | 14 | [10^9,10^10) |
| 3 | 33 | [10^25,10^26) |
| 4 | 60 | [10^50,10^51) |
| 5 | 97 | [10^84,10^85) |
| 6 | 138 | [10^123,10^124) |
| 7 | 184 | [10^167,10^168) |
| 8 | 236 | [10^216,10^217) |

The first scalar residual at 8/1331 is strictly between zero and one; all other audited scalar residuals are greater than one. The data do not establish an asymptotic denominator growth law. This is a finite diagnostic of actual scalar cancellation after evaluation, distinct from stage 212's simultaneous forms. A single residual below one is not an irrationality criterion. Even a sequence proving irrationality of R0 would not directly prove the required relation among R0,R1,R2 over Qbar(pi^2,log(6^6/x*)) is impossible.

## 6. Verification and research limits

Run node audit/stage214-spin-stieltjes-pade.mjs. Executed exact rational arithmetic in the JS tool runtime: PASS, 129 counted checks. The audit computes moments through index 16, verifies the moment bounds, exact positive elimination pivots and orthogonality, norms and nonzero evaluated denominators, and both rational residual bounds for n=1,...,8. The approximate lambda values are only displayed; all comparisons are exact. The beta integral, measure bounds, sign-change argument, Padé error and extremal comparison are all-order mathematical proofs, conditional on the earlier exact Hadamard/period identities. No new external theorem about Padé asymptotics is required. No historical full regression, CI run or independent expert review. Earlier stages are explicit dependencies and were not independently rebuilt.

The all-order analytic rate and strengthened no-subsequence truncation obstruction are genuine deductions. However, the proposed extension to simultaneous forms and a useful arithmetic bound for their reduced denominators remain open. No numerical independence of specialized periods, no algebraic degree bound excluding W, no improvement of either ordinary invariant rank (both remain 0 or 1), no proof or counterexample of the Hodge conjecture, and no priority claim. Future progress needs a different arithmetic construction for the actual three-series relation, not simply higher-order scalar approximants.

Files: this handoff, the exact scalar moment/Padé audit, and README summary.
