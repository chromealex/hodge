# BSD — central asymptotics of the smoothed mean model and the two functional-equation contributions

Follow-up to theory-constructive-genus-three-mean-euler-product.md at 9cdb53d7. We evaluate the model smoothing at conductor length, using the previously established Rankin–Selberg factorization. The resulting constant is 4K, not the derivative 2K of the uncompleted model itself. We also evaluate the corresponding two-piece moving-shift model and give a precise one-sided finite-sum transfer criterion not requiring GRH. These model evaluations do NOT establish their transfer to actual central moments. No new analytic rank-two member or BSD proof is claimed.

## 1. Input and notation

Retain the rectangular prime-tuple family F_X, its rank-two algebraic certificate, and its conductor C_D comparable to R=X^8. Put Y_D=sqrt(C_D)/(2*pi), comparable to X^4. All members have analytic rank in {2,4,6,...} by the preceding root-number and rank-zero/rank-one arguments.

The previous note constructed a multiplicative real sequence A(k) of fixed-k limiting mean coefficients (the actual mean interpretation uses the Achenjang–Woo fixed-modulus prime-value theorem and its stated region extension). Its Euler product A(s)=sum A(k) k^(-s) converges absolutely for Re(s)>1 and has the factorization
    A(s)=R_ff(s)^(-2) R_fg(s)^(-1) T(2s-1) H(s),
where R_ff and R_fg are the incomplete unitary-normalized fixed Rankin–Selberg functions of the two elliptic curves E:y^2=x^3-x and E':y^2=x^3+27x, with the primes S={2,3,5,7} removed; T(s)=R_ff(s)/zeta^(S)(s). The local correction H(s) is holomorphic in Re(s)>3/4, with absolutely and normally convergent large-prime logarithms there. In a neighborhood of 1,
    A(1+z)=K*z^2+O(z^3), K>0.
This uses only fixed-curve Rankin–Selberg results and the defined local model, not GRH for any varying twist. We retain all these dependencies; no claim that A(s) is the central limiting mean of actual L-functions is made. As previously noted, actual uncompleted means converge to A only in Re(s)>3/2 by the available coefficientwise dominated convergence argument.

## 2. Bounds for a contour shift, using only fixed L-functions

We need an analytic continuation and polynomial bounds in a narrow strip at heights up to a slowly growing T0 (not uniform estimates for the varying E_D). For the two fixed Rankin–Selberg factors, the standard t-aspect zero-free region applies since both forms are self-dual and tempered. Reference: Peter Humphries, with appendix by Farrell Brumley, Standard zero-free regions for Rankin–Selberg L-functions via sieve theory, Math. Z. 292 (2019), 1105–1122, DOI 10.1007/s00209-018-2136-8, https://link.springer.com/article/10.1007/s00209-018-2136-8 ; Theorem 1.9 and Appendix A, abstract and theorem statement retrieved in this session. The Appendix proves the one-self-dual case. We use the standard region 1-c/log(|t|+3) for fixed representations, not a conductor-uniform estimate. For bounded heights reduce c using nonvanishing on Re(s)=1 and isolation of zeros, with the self-pair pole at 1 understood separately. The classical zeta zero-free region is also used. Removed local factors introduce no zeros or poles near that line: at these finitely many places the unitary local roots satisfy the usual bounds, and the factors are nonzero and regular in a sufficiently narrow strip. Equivalently shrink c if needed. No GRH assumption is used.

Here are details on the growth bound needed for the contour argument, to make its scope explicit. Fixed automorphic L-functions have polynomial growth on bounded vertical strips by their functional equations, absolute convergence and the Phragmen–Lindelof principle, away from their poles. In a slightly smaller zero-free region their reciprocals also have polynomial growth. One can deduce the latter directly: for sufficiently large height t take a disc centered at 1+2d+it of radius 4d where d=c1/log(|t|+3) and c1 is small enough that the disc is zero-free. At the center absolute convergence of the Euler logarithm and the local tempered bound give |log L|=O(log(1/d)) for the Euler branch. Choose its analytic continuation to the disc. Polynomial upper growth gives Re log L=log|L|=O(log(|t|+3)) on that disc. Borel–Caratheodory applied on a concentric radius 3d (or a slightly larger fixed fraction of 4d) gives |log L|=O(log(|t|+3)) there; in particular this bounds the reciprocal at the target horizontal segment from 1-d to 1+O(d). For Re(s)>=1+d the Euler product provides a reciprocal bound directly. Bounded heights follow from compactness, except at 1 where the inverse of R_ff is holomorphic with a zero. The same argument applies to zeta. The ratio T(s) has a removable singularity at 1 and is bounded near it. It follows that for a sufficiently small fixed c0>0 the model is holomorphic on the rectangles
    1-delta <= Re(s) <= 1+c_Y, |Im(s)| <= T0,
    delta=c0/log(T0+3), c_Y=C/log Y,
for T0>=2 and large Y, and is bounded there by O((T0+3)^B) for a fixed B. To apply the zero-free region to T(2s-1), shrink c0 for the doubled shift and height; for the H product keep delta<1/8. The local correction product is bounded uniformly in Re(s)>=7/8: the absolutely convergent tail has a uniform majorant and its finitely many local rational factors have denominators bounded away from zero there. These bounds do not assert holomorphy in the whole half-plane Re(s)>3/4, which may contain poles from zeros of reciprocal L-functions.

On the entire right vertical line Re(s)=1+c_Y with c_Y>0, the absolute model Dirichlet series gives the bound O((log Y)^B1), uniform in height. Indeed the local first coefficients are uniformly O(1) and the higher terms have absolute sums O(p^(-1-2c_Y)) for large primes, so the absolute Euler product is bounded by a fixed power of zeta(1+c_Y). The finite exceptional factors are bounded. For c_Y=C/log Y with fixed C>0 this yields the asserted power of log Y.

## 3. Evaluation of the smoothed model second derivative

Write
    V(y)=(1/2)*integral_y^infty exp(-u)*log^2(u/y) du.
Its Mellin representation for c>0 is
    V(y)=(1/(2*pi*i))*integral_(Re z=c) Gamma(1+z)*y^(-z)/z^3 dz.
Define
    S(Y)=4*sum_(k>=1) A(k)/k * V(k/Y).
Interchange of sum and integral is justified by absolute convergence of the model series at 1+c and exponential decay of Gamma on the line. Thus
    S(Y)=4/(2*pi*i)*integral_(Re z=c) Y^z Gamma(1+z) A(1+z)/z^3 dz.
We prove the stronger bound
    S(Y)=4K+O_N((log Y)^(-N))
for each fixed N>0 as Y tends to infinity.

Set L=log Y, c=1/L, T0=M log L with M a fixed sufficiently large constant depending on N, and delta=c0/log(T0+3) as above. Truncate the right contour at +/-T0. Its omitted part is O(L^B1 * (T0+3)^B2 * exp(-pi*T0/2)) by the full-line bound and Stirling's formula, since |Y^z|=e. Move the finite contour to Re z=-delta. By section 2 there are no singularities crossed except the possible pole at z=0 of the explicit kernel (Gamma has no poles here). The residue is exactly K because A(1+z)=Kz^2+O(z^3) and Y^z Gamma(1+z)=1+O_Y(z). On the left edge |Y^z|=exp(-delta L); Stirling and the polynomial rectangle bound give a bound O(exp(-delta L)*(T0+3)^B3*delta^(-3)), more than sufficient for any negative power of L. The horizontal segments are bounded by O((T0+3)^B4 exp(-pi*T0/2)) using |Y^z|<=e. All powers are fixed, and taking M large makes the tails and horizontal segments O(L^(-N)). The left edge is also O(L^(-N)) since delta L is comparable to L/log(log L+3). Multiplying the residue by 4 proves the theorem.

In particular the correct smoothing model for the actual second-derivative identity is 4K. It is not A''(1)=2K: the extra factor comes from the positive-sign functional equation, which contributes two equal halves to the central derivative. The evaluation concerns the defined sequence A(k), not the actual coefficient sequence averaged at growing length.

## 4. The completed moving-shift model

For an actual member write H_D(z)=Y_D^z Gamma(1+z)L(E_D,1+z). This is even and entire, and its growth and Gamma decay justify the contour identity, for real h>=0 and c>h,
    H_D(h)=2/(2*pi*i)*integral_(Re z=c) H_D(z)*z/(z^2-h^2) dz.
For h>0 shift to -c, crossing the poles +/-h, each with residue H_D(h)/2 by evenness. The integral on the left equals minus the right integral because the kernel is odd. At h=0 the identity is the corresponding residue of H_D(z)/z. No GRH is needed for this identity.

Define its formal coefficient model by replacing L(E_D,1+z) with A(1+z) and Y_D by a positive scale Y:
    J_Y(h)=2/(2*pi*i)*integral_(Re z=c) Y^z Gamma(1+z) A(1+z)*z/(z^2-h^2) dz.
Unlike H_D, the inserted analytic expression is not even. Thus the contour argument for the actual function cannot be reused as an exact equality between J_Y and a single value of A. Instead use the left shift of section 3: uniformly for 0<h<=C1/log Y and c=(C1+1)/log Y, the two poles have residues one half of the two values at +/-h. All tail and edge estimates remain valid (on the left delta is much larger than h for large Y). Consequently for every N>0,
    J_Y(h)=Y^h Gamma(1+h) A(1+h)
             +Y^(-h) Gamma(1-h) A(1-h)
             +O_(N,C1)((log Y)^(-N)).
This formula extends to h=0 by the residue at zero, with the sum of the two terms equal to zero there. In the scaled range,
    J_Y(h)=2K h^2 cosh(h log Y)+O_C1(h^3)+O_(N,C1)((log Y)^(-N)).
The O(h^3) follows from the uniform bounds on exp(+/-h log Y), Gamma(1+/-h)=1+O(h) and the Taylor expansion of A. For h comparable to 1/log Y the two main terms have comparable size and neither may be dropped.

For h=κ/log R with fixed κ>0 and Y=Y_D (or any scale comparable to sqrt(R)), this gives uniformly
    J_Y(h)=2K h^2 cosh(κ/2)+O_κ((log R)^(-3)),
    J_Y(2h)=8K h^2 cosh(κ)+O_κ((log R)^(-3)).
Dividing by the completion factor would give the corresponding uncompleted model
    K h^2*(1+exp(-κ))+O_κ((log R)^(-3))
at the first shift. This differs from K h^2, the hypothetical sufficient estimate in the preceding note. That earlier criterion remains logically sufficient if independently proved, but the model with both functional-equation pieces suggests a different target; no claim of inconsistency for the actual averages follows without a transfer theorem.

## 5. Corrected moving-shift transfer criterion (conditional on GRH)

Suppose a new analytic estimate proves that the true means of H_D(h) and H_D(2h) agree with the corresponding means of J_(Y_D)(h), J_(Y_D)(2h) to error o((log R)^(-2)). Assume GRH on the family. By the Hadamard product argument of the preceding note, H_D(h)>0 and H_D(2h)>=2^(r_D)*H_D(h), where r_D is the analytic rank. Therefore
    mean_X H_D(2h)/mean_X H_D(h) -> 4*cosh(κ)/cosh(κ/2).
For the limit to be less than 16, put t=cosh(κ/2)>=1. The condition is 2t^2-1<4t, equivalent to
    0<κ<2 arcosh(1+sqrt(3/2)).
In this range the H_D(h)-weighted proportion of rank-two members has lower limit at least
    (16-4*cosh(κ)/cosh(κ/2))/12 > 0.
The derivation uses the rank-two lower ratio 4 and the rank-at-least-four lower ratio 16. For unbounded X this would force infinitely many distinct D. This is still a weighted, not counting, proportion, and neither GRH nor either transfer estimate is proved. The point of the new result is the rigorously evaluated two-piece model target, not a claim that the actual moving shifts have this asymptotic.

## 6. A direct, finite, one-sided transfer criterion without GRH

The actual exact identity is
    L''(E_D,1)=4*sum_(k>=1) a_D(k)/k * V(k/Y_D).
By section 3, since Y_D is comparable to X^4, the model value S(Y_D)=4K+o(1) uniformly over the rectangle. Define
    Delta_X=mean_X sum_(k>=1) (a_D(k)-A(k))/k * V(k/Y_D).
Then the exact equality of averages gives
    mean_X L''(E_D,1)=4K+4 Delta_X+o(1).
Thus any new estimate liminf Delta_X > -K suffices for positive mean eventually, and even a subsequence bound Delta_X>=-K+epsilon suffices for infinitely many rank-two curves. No GRH is required here since nonzero second derivative plus the already proved analytic rank lower bound forces rank two. This criterion does not require each individual coefficient discrepancy to tend uniformly to zero.

It is enough to estimate a finite conductor-length sum with a logarithmic enlargement. Let Ymax be a fixed constant times X^4 bounding all Y_D, and choose N_X=ceil(10 Ymax log X). Both |a_D(k)| and |A(k)| are <=2k, by Hasse and the divisor-pair bound (the latter sequence is a limiting coefficient or equivalently a multiplicative model with local sign weights). For k> N_X, V(k/Y_D)<=exp(-k/Y_D)/(k/Y_D)^2<=exp(-k/Ymax), so the omitted absolute discrepancy is O(Ymax X^(-10))=O(X^(-6)), uniformly. Thus the finite sum has the same sufficient one-sided criterion. This does not reduce its polynomial length exponent four.

One can also formulate the error as a cumulative correlation. Define C_D(t)=sum_(k<=t)(a_D(k)-A(k))/k, and E_1(y)=integral_y^infty exp(-u)/u du (here E_1 is an exponential integral, not the name of the elliptic curve). Differentiating the smoothing kernel and integrating by parts gives V'(y)=-E_1(y)/y. Stieltjes partial summation (boundary terms vanish by exponential decay and C_D(t)=0 for t<1) yields exactly
    Delta_X=integral_0^infty mean_X C_D(Y_D*y) * E_1(y) dy/y.
Each integral converges for each finite family; there is no assertion of an X-independent absolute majorant. The missing transfer is a single signed integral estimate, not the impossible full residue-class equidistribution discussed in earlier notes. Coefficientwise convergence at fixed k is not enough because the important scale grows like X^4, and the kernel amplifies the small-y range. No estimate for this signed integral is proved here.

## 7. Handoff

- New symbolic results: smoothed model derivative tends to 4K with a saving of every fixed negative power of log Y; uniform two-piece moving-shift model; revised GRH-conditional shift-ratio threshold and weighted proportion; a finite, one-sided transfer criterion for the actual second derivative not requiring GRH.
- Literature checked: Humphries–Brumley zero-free region, Theorem 1.9 and Appendix A. The zero-free and growth arguments involve two FIXED Rankin–Selberg functions and zeta only; no new family zero-free region or GRH assertion. The actual fixed-prime interpretation still relies on the earlier Achenjang–Woo theorem and its stated region extension, not independently established here.
- Verification: this stage is symbolic; checked the contour residues, the two functional-equation contributions and the cumulative smoothing identity algebraically. No numerical experiment, repository-wide test suite, or proof assistant was run. No executable test is added because it would not verify the analytic transfer theorem.
- Remaining gap: prove the actual one-sided conductor-length discrepancy estimate, or the two moving-shift transfers plus GRH, or obtain independent nonvanishing. The model theorem does not prove analytic rank two infinitely often, odd-primary Sha finiteness, the full BSD leading-term formula, or general BSD. No originality claim.
