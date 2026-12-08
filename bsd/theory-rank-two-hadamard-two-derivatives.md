# BSD — two-derivative Hadamard bound and the complete exact-rank square

Continuation of theory-rank-two-modular-symbol-reconstruction.md at 7ab00d17 and theory-rank-two-hadamard-bound.md at bc661b33. We derive an unconditional two-derivative upper bound on the complex analytic order, with a precise strip-positivity proof. We certify the remaining vertex D=2530 of the square at ab18c634. This is a finite application of a general analytic bound, not a rank-sensitive proof of BSD for arbitrary curves.

## 1. An unconditional two-derivative bound

Use the weight-two normalization with center 1. For a modular elliptic curve over Q, the completed L-function Lambda(s) is entire of order one, real on the real axis and satisfies Lambda(1+z)=epsilon Lambda(1-z). Its zeros lie in |Re z|<=1/2 in the shifted variable, by absolute convergence and nonvanishing of the Euler product for Re s>3/2 and the functional equation. See the standard elliptic L-function setup in https://mathworld.wolfram.com/Hasse-WeilL-Function.html and the Hasse/Euler-product discussion in the Cornell number theory notes https://pi.math.cornell.edu/~ls823/7370sp20.pdf#page=79 (retrieved text this session). We use the paired Hadamard factorization proved in bc661b33; no GRH is assumed.

Write r for the central order and G(x)=log|Lambda(1+x)| for x>1/2. Then
    U(x)=x G'(x)=r+sum over noncentral pairs {alpha,-alpha} K_x(alpha),
    K_x(alpha)=Re[x/(x-alpha)+x/(x+alpha)].
The paired products and their derivatives converge locally uniformly away from zeros, since the noncentral zeros satisfy sum |alpha|^-2<infinity. Write alpha=a+ib and s=x^2. Direct calculation gives
    K_x(alpha)/x^2 = 2*(s+b^2-a^2)/((s+b^2-a^2)^2+4*a^2*b^2).
Its derivative with respect to s is
    2*(4*a^2*b^2-(s+b^2-a^2)^2)
      /((s+b^2-a^2)^2+4*a^2*b^2)^2.
For s>=2*a^2 the numerator is nonpositive, since s+b^2-a^2>=a^2+b^2>=2*|a*b|. As |a|<=1/2, this holds for every zero when x>=1/sqrt(2). Consequently every pair contributes nonnegatively to
    K_x(alpha)-(x/2)*K'_x(alpha)
      = -(x^3/2)*d/dx(K_x(alpha)/x^2).
The central contribution to U-(x/2)U' is r. We obtain
    r <= (x*G'(x)-x^2*G''(x))/2, x>=1/sqrt(2).
This is a derivative version of taking a positive difference of two strip kernels. Specifically for y>x>=1/sqrt(2),
    r <= [U(x)-(x/y)^2 U(y)]/[1-(x/y)^2].
Taking y down to x gives the derivative bound. The threshold is sharp for the kernel positivity over the entire strip: at a=b=1/2 the derivative of K_x/x^2 is positive if 1/2<x<1/sqrt(2). This does not claim that actual elliptic zeros realize those boundary points, or that no other kernel could improve the threshold. No novelty or priority claim for the Hadamard method is made.

For fixed x the bound is computable at a point in the absolutely convergent half-plane. With positive root number, already established central vanishing and a bound strictly below four imply analytic rank exactly two. It is an upper bound independent of arithmetic rank; the arithmetic input in this application supplies central vanishing via the known rank-zero theorem and the even functional equation.

## 2. Rigorous certificate for the remaining vertex E_2530

Take E_D:y^2=x^3-D^2*x, D=2530=2*5*11*23. It is positive even squarefree, D=2 mod8, with N=16D^2 and sign +1. The exact Kummer point and Monsky certificates at ab18c634 establish algebraic rank two and trivial 2-primary Sha, hence the known rank-zero theorem forces L(1)=0. Thus its analytic rank is an even integer >=2.

Use x=3/4 and c=pi/(2D). The even Mellin identity gives, for j=0,1,2,
    Lambda^(j)(1+x)=integral_1^infinity f(i*y/sqrt(N))*w_j(y) dy,
    w_0=y^x+y^(-x),
    w_1=(y^x-y^(-x))*log y,
    w_2=(y^x+y^(-x))*log^2 y.
The derivative bound at x=3/4 is exactly
    r <= [12*(Lambda'/Lambda)+9*((Lambda'/Lambda)^2-Lambda''/Lambda)]/32,
where these Lambda values are all at 7/4. There is no central second derivative calculation in this certificate.

We use 57344 Fourier coefficients. The exact coefficient procedure is the CM sum-of-two-squares trace formula and good-prime recurrence used in the auxiliary-field certificate 0cd6d314, with the direct point-count cross-check at all 51 good primes <=257. The trace formula reference is Kowalski, Elliptic curves, rank in families and random matrices, Example 1.10 (as cited in that note), not a newly audited derivation. All coefficient calculations are exact integers within the binary64 integer range. The uniform Hasse consequence |a_n|<=2n controls all omitted coefficients.

Take K=57344, B=1611, Y=65536, with c>1/B. All three weights have 0<=w_j(y)<=2*y^2 on y>=1. In particular log y<=sqrt(y), by maximizing log(y)/sqrt(y) at y=e^2, so the largest weight is <=2*y^(7/4). Therefore the two tail estimates of bc661b33 apply to all three integrals:
    e1=4*(B+2B^2/(K+1)+2B^3/(K+1)^2)*(B+1)*exp(-(K+1)/B),
    e2=16*(B Y^2+2B^2 Y+2B^3)*exp(-Y/B).
The first bounds the omitted Fourier terms on the whole half-line, the second the truncated Fourier series on y>=Y. Exponentials in the bounds are replaced by (2/5)^floor(t), since e>5/2, and rounded up with BigInt.

## 3. Improved rigorous compact quadrature

A simple interval enclosure using only separate monotone Fourier sums is too wide for an efficient bound on the ratio of the first and second derivatives. Instead use the composite trapezoidal rule with an explicit second-derivative bound, not a floating-point difference of numerical derivatives.

Let F_K(y)=sum_(n<=K) a_n exp(-c*n*y) and A_K(y)=sum_(n<=K) |a_n| exp(-c*n*y). On a cell [a,b] with a>=1, the inequalities
    |F_K(y)|<=A_K(a/2),
    |F'_K(y)|<=A_K(a/2)/a,
    |F''_K(y)|<=4*A_K(a/2)/a^2
follow from max_(t>=0) t*exp(-t/2)=2/e<1 and max t^2*exp(-t/2)=16/e^2<4, with t=c*n*a. Put W(y)=y^(3/4)+y^(-3/4), and l=log b>=0. For the three weights, considered as the first j derivatives in x of y^x+y^-x, differentiating in y gives the uniform bounds
    |w_j|<=W(b)*l^j,
    |w'_j|<=W(b)/a * [(3/4)*l^j+j*l^(j-1)],
    |w''_j|<=W(b)/a^2 * [(21/16)*l^j+(5/2)*j*l^(j-1)+j*(j-1)*l^(j-2)].
Terms with zero coefficient are omitted, including at l=0. The increasing function W and the derivatives of x(x-1) and x(x+1) give these inequalities. By the product rule,
    |(F_K w_j)''| <= A_K(a/2)*W(b)/a^2
       * [8*l^j+5*j*l^(j-1)+j*(j-1)*l^(j-2)].
The trapezoidal error on [a,b] is bounded by (b-a)^3/12 times this upper bound. This standard error bound also follows by integrating the linear interpolation error <=M*(y-a)*(b-y)/2. Sum the positive cell errors separately for each integral. The mesh subdivides each dyadic interval into 64 cells, totaling 1024 cells. For the a/2 estimates reuse the previous dyadic mesh, computing the half-interval [1/2,1] additionally.

The exact interval scale for elementary functions and integral sums is 10^24. Pi, logarithm and negative exponential are bounded by the explicit series methods of earlier stages; the positive fourth root of y is enclosed by twice taking integer floor square roots of floor(y*10^96), then using a one-unit upper bound at scale 10^24. Cubing and reciprocation give y^(3/4) and y^(-3/4) with outward rounding. This handles all three Mellin weights without numerical Math.pow, exp or log.

To make polynomial evaluations efficient, bound the exponential at each endpoint by dyadics with denominator 2^52. These endpoint dyadics are exact binary64 numbers. Evaluate the positive and negative coefficient polynomials separately by Horner, and enclose each evaluation with the rigorous roundoff allowance used in 0cd6d314. There are 2K<2^18 operations per nonnegative Horner chain, no overflow since sum 2n<=K(K+1), relative error bounded by 2^-30 of the computed result and absolute underflow allowance far below 2^-20. At scale 2^20 the outward-rounded enclosure is floor(t)-ceil(t*2^-30)-2 to ceil(t)+ceil(t*2^-30)+2, with lower clipped to zero. This uses the IEEE binary64 round-to-nearest bound per elementary operation and the monotonicity of the nonnegative polynomials. Subtract the negative interval from the positive one to obtain the signed endpoint. All subsequent operations (including trapezoidal error terms, tails and final ratio) use outward BigInt rounding.

The executed intervals, in units of 10^-24, are:
    Lambda:
    [304017131306960763601660749020, 305562575687053870504269204780]
    Lambda':
    [2502544527683045447865493557558, 2517904128293341268850749729818]
    Lambda'':
    [20260736464309060655683685027818, 20417004346230787126548107379444]
at s=7/4. All lower bounds are positive. Take the upper bound of Lambda'/Lambda and the lower bound of Lambda''/Lambda, then round the expression in Section 2 upward. The resulting bound is
    3749024634140200327553199 / 10^24 < 3.75 < 4.
It proves analytic rank exactly two, independently of any p-adic comparison. The four vertices 210,138,154,2530 of ab18c634 now all have algebraic rank two, complex rank two, and trivial 2-primary Sha by the respective exact certificates. This is a finite square, not an arbitrary-dimensional exact-rank family or full BSD formula.

## 4. Why this bound still does not solve the tower-offset problem

For the completed abelian base-change products in bc661b33 at any fixed x>=1/sqrt(2), the conductor part of G' is (log C_n)/2 and the conductor part of G'' is zero. After division by the field degree, the gamma terms and the Euler logarithmic derivatives of orders one and two are uniformly bounded: the second derivative is bounded by the absolutely convergent prime sum with an extra log(ell) factor and the corresponding geometric-series derivative, since 1+x>3/2. Hence the new upper bound divided by the degree grows without bound with the root discriminant, just as the first-derivative bound did, though its conductor coefficient is smaller.

More generally take any finite real linear combination of the kernels K_x with x>1/2, with coefficients w_i, required to be nonnegative throughout the strip and to have strictly positive central weight sum_i w_i. On the imaginary axis K_x(it)=2*x^2/(x^2+t^2), whose integral over t in R is 2*pi*x. Positivity and the nonzero value at t=0 imply sum_i w_i*x_i>0. Thus the conductor coefficient in such a fixed positive-kernel test cannot be cancelled exactly. This is an elementary limitation of this class of tests, not of all possible explicit formulas or n-dependent test functions. It does not provide an upper bound uniform in the conductor for the family of algebraic rank-two curves.

## 5. Handoff

- Proved the strip-positive two-derivative inequality (and a finite difference form), without GRH, plus the fixed-kernel conductor-cancellation limitation.
- Executed rank-two-hadamard-two-derivatives-check.mjs: 57344 exact coefficients, 51 direct small-prime trace checks, 1024 trapezoidal cells, exact interval propagation and explicit truncation/rounding allowances. The exploratory first pass was floating point only; the reported bound is from the separate rigorous certificate.
- The previous exact rational square now has all four complex ranks certified. No full repository test suite, external CAS or formal proof audit was run.
- No proof of a uniform rank-two bound, rationality of the determinant, complex/p-adic quotient comparison, full Sha finiteness or general BSD. No originality claim.
- Next: a rank-sensitive estimate (using the actual Mordell-Weil/elliptic-unit data), rather than merely lowering a conductor-dependent analytic bound, remains the necessary new input for a general converse. 
