# HODGE — stages 141–142: arithmetic denominator control and the hypergeometric moment construction

Base: ed5c95ce484e00cf508393cba6cb082505ab5b2e (stage 140).

Scope. This improves the auxiliary G-function embedding of stage 140, proves an all-orders denominator bound by exploiting the factorial-ratio structure of the original hypergeometric coefficients, and obtains an exact type-II moment construction with a geometric remainder estimate for the unperturbed hypergeometric function. We also replay the finite type-I approximations for the actual three Wronskian functions. None of these proves the needed simultaneous height/remainder inequality for the three target values. No rational Hodge rank is resolved.

## 1. Stage 141: arithmetic refactoring of the logarithm and pi

Fix x0=8/1331 or 27/125. Set M=198 or 60 respectively, so 6^6/x0=M^3. Instead of the split logarithm and Machin arctangent series of stage 140, use the rational identities

    198 = 2*3^4*(11/9),    60 = 2^2*3^2*(5/3),
    atanh(1/d) = (1/2) log((d+1)/(d-1)),
    arctan(1/2)+arctan(1/3)=pi/4.

The last identity follows from the addition formula for tangent and the fact that the sum of the two positive angles is in (0,pi/2). Define the analytic germs

    L_198(s)=6*(atanh(s/3)+4*atanh(s/2)+atanh(s/10)),
    L_60(s)=6*(2*atanh(s/3)+2*atanh(s/2)+atanh(s/4)),
    p(s)=4*(arctan(s/2)+arctan(s/3)).

Their values at s=1 are log(6^6/x0) and pi. Their series are analytic in |s|<2 and have rational coefficients. For odd n>=1,

    [s^n]L_M(s)=(6/n)*sum_(w,d) w/d^n,
    [s^n]p(s)=(4/n)*(-1)^((n-1)/2)*(2^-n+3^-n),

where (w,d) are the weights and denominators displayed above. All even coefficients are zero.

Keep B_j(x,L,p), D=-6x partial_x+6 partial_L, and w_j=B_j D B_1-(D B_j)B_1 exactly as in stage 140. Define the new triple

    g_4=w_4/s,    g_2=p(s)^2 w_2/s,    g_0=p(s)^4 w_0/s,

with substitution (x,L,p)=(x0*s,L_M(s),p(s)) after applying D. The derivative D is NOT the derivative of the composed functions of s. At s=1 the three values are unchanged from stage 140 and the necessary Hodge relation is unchanged.

The same functional independence argument applies. At s=2 the hypergeometric series and its derivatives are holomorphic since 2*x0<1; p(s) is holomorphic near s=2 (its closest singularities are at +/-2i). The L_M monodromy about s=2 shifts it by a nonzero constant, because only the atanh(s/2) term has a singularity there. The highest L-degrees of w_4,w_2,w_0 are 4,2,0 with leading coefficients -w_0/8,-w_0/2,w_0. Thus a C(s)-linear relation, continued repeatedly around this loop, forces each coefficient to be zero by the polynomial-in-L argument of stage 140. This is independence as functions only.

## 2. Stage 142: exact all-orders denominator bound

Let d_m=lcm(1,...,m), with d_0=1. Write S_j(x)=[e^j]S(e,x) for the parameter series of stage 138. Let C_n=(6n)!/(n!)^6, an integer multinomial coefficient. The unperturbed coefficient of S(e,x) is C_n/6^(6n). More precisely after substitution x=x0*s, the n-th coefficient, as a formal Taylor series in e, is

    (C_n/M^(3n)) *
    prod_(k=0)^(n-1) prod_(l=1)^5 (1-6e/(6k+l))
    * prod_(k=1)^n (1-e/k)^(-5).

This follows directly from the Pochhammer factors and M^3=6^6/x0. In particular it incorporates the large factorial cancellation before expanding. All denominators of the individual linear factors divide d_(6n); the coefficient of e^a in an inverse fifth power is an integer binomial coefficient divided by k^a. By multiplication, for every j>=0,

    M^(3n) d_(6n)^j [s^n] S_j(x0*s) belongs to Z.

No j-dependent exponential in n has been omitted.

Put

    D_198=lcm(198^3,2,3,10)=38811960,
    D_60=lcm(60^3,2,3,4)=216000.

The arctangent denominators 2 and 3 are included. Denote the relevant integer by D0 in the remainder of this section (not the differential operator D). Then D0^n d_(6n) clears both n-th coefficients of L_M and p(s) for n>=1. The preceding hypergeometric bound also holds with D0 replacing M^3.

We can propagate these denominator bounds exactly through the Wronskian construction. In a product of series, for a coefficient of total degree n the powers D0^i multiply to D0^n; each d_(6i) divides d_(6n). Assign harmonic-denominator weight j to S_j, weight one to L_M,p(s). For j<=4 the coefficient of e^j in exp(L e-5p^2 e^2/2-43p^4 e^4/12) is a polynomial of weight j with rational coefficients whose denominators divide j!. For example the coefficient of p^4 at order four is 25/8-43/12=-11/24. Hence

    j! D0^n d_(6n)^j [s^n] B_j belongs to Z  (0<=j<=4).

For D B_j, the x derivative on S_j after substitution multiplies coefficients by -6n, while the L derivative gives 6 B_(j-1). The same bound holds. For w_j, multiplying B_j and D B_1 (or vice versa) requires weight j+1 and factorial j!. After multiplying by p(s)^(4-j), for j=0,2,4, weight five suffices in all cases. Division by s shifts the coefficient index by one. Therefore the following all-orders statement holds:

    24 D0^(n+1) d_(6(n+1))^5 [s^n]g_j(s) belongs to Z
         for every n>=0 and j in {0,2,4}.

In fact the bound with index N clears simultaneously all coefficients of the three numerators through degree N. The constant 24 accommodates the factorial denominators. This is a sufficient bound, not a claim that the displayed common denominator is minimal. The elementary exponential lcm estimate makes it an exponential bound in n. For example d_m<=8^m follows by induction from d_m dividing d_ceil(m/2)*binomial(m,floor(m/2)): for a prime power exceeding ceil(m/2) its valuation contribution to the binomial is at least one, and other prime-power contributions are nonnegative. Then use binomial <=2^m and check m=1,2 directly.

The previous stage-140 representation would admit the same weight bound but with base lcm(M^3,2, denominator(lambda),5,239)=1195*M^3: the two old lambda denominators are 99^3 and 15^3 respectively, dividing the corresponding M^3. Thus the sufficient exponential base is reduced by the factors 239 and 1195. This comparison concerns the chosen bound, not necessarily the actual minimal denominators.

## 3. A special type-II construction for the base hypergeometric function

The unperturbed S_0 has a positive moment representation. For l=1,...,5 let U_l have the beta probability measure with parameters (l/6,1-l/6) on (0,1), and take the product measure on five copies. Let mu be the distribution of U=product U_l. Euler's beta integral gives

    integral U^n d mu = prod_(l=1)^5 (l/6)_n/(1)_n = C_n/6^(6n).
    S_0(x)=integral (1-x U)^(-1) d mu,   |x|<1.

Interchange follows by uniform absolute convergence on compact subsets. The measure has infinite support in (0,1), so its moment Hankel matrices are positive definite. The degree-n monic orthogonal polynomial P_n exists uniquely and has rational coefficients (solve the rational moment system). Its n roots are distinct in (0,1): otherwise the polynomial consisting of the sign-changing roots in (0,1) would have smaller degree, and its product with P_n would have constant sign on the support, contradicting orthogonality. Define Q_n(x)=x^n P_n(1/x). Then the polynomial

    A_(n-1)(x)=integral (Q_n(x)-x^n P_n(U))/(1-x U) d mu

has degree <=n-1 and rational coefficients by polynomial division. Orthogonality gives a type-II Padé identity of order >=2n for Q_n S_0-A_(n-1). More strongly, for 0<x<1, testing P_n against the degree-(n-1) polynomial (P_n(1/x)-P_n(U))/(1-x U) gives the exact positive remainder

    S_0(x)-A_(n-1)(x)/Q_n(x)
      = x^(2n)/Q_n(x)^2 * integral P_n(U)^2/(1-x U) d mu.

Since Q_n(x)>= (1-x)^n, and the monic orthogonal polynomial minimizes its squared norm among monic polynomials, comparison with the shifted monic Chebyshev polynomial 2^(1-2n) T_n(2U-1) yields, for n>=1,

    0 < S_0(x)-A_(n-1)(x)/Q_n(x)
      <= 4/(1-x) * (x^2/(16*(1-x)^2))^n.

This is an all-n geometric error bound for the actual hypergeometric base function, not for the three Wronskian values. It is not an irrationality theorem even for S_0: clearing denominators of the orthogonal polynomials may be expensive. We have not extended this construction to simultaneous approximants for the parameter derivatives and Wronskians, which involve products and logarithmic derivatives. Positive moment structure alone does not control their common arithmetic denominators or evaluated row rank.

## 4. Exact finite audit

Run node audit/stage142-denominator-pade.mjs from the repository root. The script reuses the rational Taylor recurrence and type-I row reduction of stage 140 with the new log and arctan series. It verifies the factorizations, the denominator bounds for S_j, B_j, D B_j and the three numerators through degree 15 (288 checks at each fiber), the Padé cancellation, and rank three of the evaluated rows for n=1..4. For the base-function moment construction it solves the rational Hankel systems for n=1..4 and checks all orthogonality identities and the monic norm bound. Both fibers passed.

Maximum coefficient digit counts of the particular cleared-denominator type-I basis:

| n | old 8/1331 | new 8/1331 | old 27/125 | new 27/125 |
|---|---:|---:|---:|---:|
| 1 | 12 | 6 | 9 | 5 |
| 2 | 97 | 65 | 73 | 44 |
| 3 | 238 | 168 | 190 | 119 |
| 4 | 442 | 321 | 354 | 228 |

These are finite examples for that basis, not asymptotic or minimal height estimates. The earlier criterion still requires an infinite sequence of full-rank evaluated rows with (n+1) H_n epsilon_n -> 0. The explicit denominator bound for coefficients of g_j is not a bound of the required strength on integer kernel vectors of the Padé linear system. Nor does the geometric remainder for S_0 establish a remainder bound after integer denominator clearing for all three target functions. No such inequality is obtained here.

## 5. Literature and limits

A relevant new publication is S. David, N. Hirata-Kohno and M. Kawashima, Linear independence of values of hypergeometric functions and arithmetic Gevrey series, Acta Arithmetica, online 2 December 2026, DOI 10.4064/aa251128-5-7. The publisher abstract was checked at https://www.impan.pl/en/publishing-house/journals-and-series/acta-arithmetica/online/116618/linear-independence-of-values-of-hypergeometric-functions-and-arithmetic-gevrey-series . Their type-II constructions concern generalized hypergeometric functions and contiguous families under arithmetic hypotheses. We have not established applicability to the particular products, parameter derivatives, and Wronskians of the stage-138 necessary relation, nor verified quantitative hypotheses at our two points. No theorem from that paper is invoked in the proof. The older preprint arXiv:2203.00207 abstract likewise specifies sufficiently small arguments for its contiguous G-function families. We did not audit the full published proofs.

The new script was executed in the JS tool runtime. The all-orders denominator and moment arguments are mathematical derivations, not extrapolations from its finite checks. No full historical regression, CI run, or independent expert review. Earlier Betti/residue/Barnes comparisons are dependencies. The ordinary invariant rank at both fibers remains 0 or 1. The next substantive target is a simultaneous type-II or multiple-orthogonality construction that includes the required parameter derivatives and products, together with a strong integer height bound and evaluated rank control. Increasing finite degrees alone would not prove independence. No general Hodge conjecture proof or counterexample is claimed.
