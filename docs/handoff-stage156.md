# HODGE — stages 155–156: sharp Rodrigues exponential rate and a subsequence denominator obstruction

Base: 663d92544c4fe5271450af96b4dde93b342533b5 (stage 154).

Scope. Compute the exact exponential decay rate of the positive value J_n(0,x) of the signed Rodrigues integral, rather than only its earlier upper bound. Prove an actual reduced-denominator obstruction for the rational boundary coefficient in the specified pole-shift representation, on the infinite subsequence n=1+6^m. For the second reciprocal argument the obstruction overwhelms even the exact analytic rate. This does not exclude other subsequences, cancellations in a different representation of the value, or a different integral construction. Neither ordinary invariant Hodge rank is determined.

## 1. Stage 155: the exact saddle exponent

Use the positive coefficient expression of stage 148, with e=0:

    J_n(0,x)=c_n sum_(k>=n) m_k(0) R_n(k,0)^5 x^k,
    c_n=C_n/6^(6n), m_k(0)=C_k/6^(6k),
    C_k=(6k)!/(k!)^6,
    R_n(k,0)=(k!)^2/[(k-n)!(k+n)!].

All terms are positive at real 0<x<1. The factor c_n and moment m_k(0) are polynomial rather than exponential on the n-scale: Stirling gives c_n ~ sqrt(6)/(2*pi*n)^(5/2), and the same expression with k for m_k(0). For s=k/n>=1, set 0 log 0=0 and

    phi_x(s)=s log x+5[2s log s-(s-1)log(s-1)-(s+1)log(s+1)].

On each compact interval 1<=s<=T, Stirling with logarithmic error, including 0! at the endpoint, yields uniformly

    log(c_n m_k(0) R_n(k,0)^5 x^k)=n phi_x(k/n)+O_T(log(n+1)).

For k>Tn, the elementary inequalities c_n<=1, m_k(0)<=1, R_n(k,0)<=1 give the geometric tail bound x^(floor(Tn)+1)/(1-x). Thus the exponential growth rate of the sum is max_(s>=1) phi_x(s): choose T large enough that T log x is below this maximum; the finite part has O(n) summands with the uniform estimate, and for a lower bound take the single integer k nearest the maximizing point times n. This proves the limit of nth roots, not an extrapolation from numerical integration. For s>1,

    phi'_x(s)=log x+5 log(s^2/(s^2-1)),
    phi''_x(s)=-10/[s(s^2-1)]<0.

The derivative tends to positive infinity at 1 and to log x<0 at infinity. Its unique zero is s_*=1/sqrt(1-x^(1/5)). Substitution of phi'_x(s_*)=0 in phi_x(s_*) gives

    lambda(x)=exp(phi_x(s_*))
       = ((s_*-1)/(s_*+1))^5
       = ((1-sqrt(1-x^(1/5)))/(1+sqrt(1-x^(1/5))))^5,
    lim_(n->infty) J_n(0,x)^(1/n)=lambda(x).

This is the sharp exponential rate. No leading asymptotic constant or uniform full saddle expansion is needed for the obstruction.

For completeness the same lambda is an upper exponential rate for each fixed parameter derivative through degree four and first theta_x derivative. On |e|<=1/12, relative to e=0, each quotient in m_k(e) is bounded by the exponential of a constant times 1/(i+1) (use a_l>=1/6 and denominator i+1-e). Their product is bounded by C(k+1)^C, with constants independent of n,k. For R_n(k,e)/R_n(k,0) the analogous sum over i=0,...,n-1 of 1/(k+i+1) is bounded by 1 for k>=n. These estimates follow by the elementary triangle inequality and 1+y<=exp(y); hence |J_n(e,x)| is bounded by the same positive sum with a fixed polynomial factor in k. The compact-range Stirling argument is unchanged, and the geometric tail with such a polynomial still has nth-root bound x^T. Cauchy's estimate on the parameter circle gives limsup of the nth roots of the absolute parameter coefficients <=lambda. A theta_x derivative contributes only the additional factor k, with the same argument. These are upper rates; equality for a particular higher coefficient is not asserted.

The audit isolates w=sqrt(1-x^(1/5)) by exact rational bisection on (1-w^2)^5=x, then evaluates ((1-w)/(1+w))^5 with outward endpoints. It yields the following enclosures (endpoints are integers scaled by 10^12):

| x | lower | upper |
|---|---:|---:|
| 8/1331 | 16808821 | 16808823 |
| 27/125 | 3418245513 | 3418245560 |

In particular 6^6*lambda(8/1331)<1 and 6^6*lambda(27/125)>1, certified by integer cross multiplication. The older upper bound x/4 was far from sharp.

## 2. Stage 156: the actual rational boundary on an infinite subsequence

Use the exact degree-four pole-shift reduction of stage 154. The boundary at e=0 is

    beta_n(X)=-X lim_(v->0) v^5 G(v-1,0,X)
             =-sum_(t=1)^n X^t B_(1,t)(0,0),    X=b/a.

This is the coefficient of the rational constant in that explicit representation; it is not an invariant of every possible representation of J_n. Let

    Z_n(X)=-beta_n(X)/c_n.

The balanced factorial formula of stage 154, with j=1, rearranges exactly to

    Z_n(X)=sum_(t=1)^n (-1)^(n-t) X^t (6^(6t)/C_t)
                  binom(2t-1,t)^5 binom(n+t-1,2t-1)^5.

Indeed multiplying c_n by the summand without the sign and X^t reproduces the earlier factorial ratio: the product of the two binomial coefficients is (n+t-1)!/[t!(t-1)!(n-t)!], and 6^(6t)/C_t=6^(6t)(t!)^6/(6t)!. No cancellation estimate is inferred from the earlier finite table.

Both rational arguments have v_p(X) >= -3 at p=2,3. The valuation bound from stage 145, v_p(C_t)<=5 floor(log_p(6t)), therefore gives for every summand, ignoring the sign,

    v_p(term_t) >= 3t-5 floor(log_p(6t)).

This bound tends to infinity uniformly in n. In particular for t>=32 it is >4 at both primes: if 2^k<=t<2^(k+1), k>=5, then floor(log_p(6t))<=k+3, and 3*2^k-5(k+3)>4. The tail of the sum beyond t=31 consequently has valuation strictly greater than 4, regardless of n.

Take the infinite subsequence n=1+6^m, m>=100. These n are odd. For each fixed t=2,...,31 the polynomial product in binom(n+t-1,2t-1) contains the factor n-1=6^m, since its consecutive integer numerator factors range from n-t+1 to n+t-1. Thus

    v_p(binom(n+t-1,2t-1)) >= m-v_p((2t-1)!) >= m-61.

Together with the preceding term bound this shows valuation >4 for every summand with 2<=t<=31. (For these t the floor logarithm is at most 7, so the lower bound is at least 3t-35+5(m-61)>4.) The first term for odd n is exactly X*(6^6/C_1)*n^5=X*(324/5)*n^5. Along this subsequence n is a p-adic unit at both 2 and 3, so its valuations equal those of X*324/5. This distinction between the term's value and its valuation is essential. The ultrametric inequality then gives the exact valuations

| x | v_2(Z_n) | v_3(Z_n) |
|---|---:|---:|
| 8/1331 | -1 | 4 |
| 27/125 | 2 | 1 |

for every n=1+6^m, m>=100. This uses only the elementary valuation of finite rational sums with a uniquely least-valuation summand; no identification of complex and p-adic special values is involved.

Since beta_n=-c_n Z_n and v_p(c_n)=v_p(C_n)-6n for p=2,3, the reduced denominator D_n^boundary of beta_n is divisible by

    2^max(0,6n-v_2(C_n)-v_2(Z_n)) *
    3^max(0,6n-v_3(C_n)-v_3(Z_n)).

In particular on the specified subsequence

    D_n^boundary >= 6^(6n-O(log n)),
    liminf (D_n^boundary)^(1/n) >= 6^6.

This is a lower bound on an actual reduced rational coefficient denominator, not a sufficient clearing-factor upper bound. Any positive integer clearing every coefficient of the specified stage-154 representation of J_n(0,x), including its rational boundary, is a multiple of this reduced denominator. The same applies to a clearing factor for the entire parameter family when it includes the e=0 row.

## 3. Consequence for the second reciprocal argument

Let K_n be ANY positive integer clearing the rational coefficients of that representation, including the boundary coefficient. The exact analytic rate and the actual denominator lower bound on n=1+6^m imply

    liminf_(m->infty) (K_(1+6^m) J_(1+6^m)(0,x))^(1/(1+6^m))
        >= 6^6 lambda(x).

For x=27/125 the right side is strictly greater than one (approximately 159.48). Consequently the positive normalized base residual grows exponentially along this subsequence, for every such clearing integer, even if the minimal clearing integer is chosen. This is a genuine obstruction for an all-n small-integer-form argument with the specified pole-shift representation. It is stronger than the failure of the conservative upper bound in stage 154.

For x=8/1331 the lower bound is approximately 0.78423, below one, so this argument does not decide whether the actual cleared residual can be small. Even there the earlier sufficient denominator bound is too large to certify smallness using the improved analytic rate. No assertion is made that the lower bound is the exact rate of the minimal denominator. Additional primes and cancellations in the full coefficients remain unexamined.

The obstruction is specifically on n=1+6^m and for the base residual in the given rational representation. It does NOT prove that every subsequence fails, that other independent linear forms cannot be constructed, or that different rational representations with new cancellations cannot work. It also does not give a contradiction from assuming the Hodge vector rational: the base value/jet linear forms are not the required Wronskian relation. The rank of evaluated integer rows and the passage to the actual period relation remain open.

## 4. Verification and limits

Run node audit/stage156-saddle-boundary.mjs from the repository root. The exact BigInt/rational script isolates the saddle root, compares the rates with 1/6^6, evaluates the normalized boundary on n=1,7,37,217, checks both primes' summand valuation bound and the observed normalized boundary valuations. The 1060 counted comparisons passed in the JS tool runtime. The finite examples include small n outside the range of the general subsequence proof; they are illustrative, not the basis for the infinite theorem. The analytic saddle proof and the elementary valuation proof above establish the corresponding infinite-order results. No historical full regression, CI run or independent expert review. Earlier period and Barnes identifications remain dependencies.

Research decision: do not extend the finite Padé table as a substitute for a new argument. For the second layer the specific all-n construction has a demonstrated arithmetic obstruction. The first layer is not excluded by this lower bound, but neither a smallness nor an evaluated independence theorem has been obtained. A different construction targeted directly at the Wronskian relation, or a valid pointwise comparison/transcendence theorem, is still needed. Both ordinary invariant Hodge ranks remain 0 or 1. The general Hodge conjecture remains open. No priority claim.

Files: this handoff, the exact audit and README summary.
