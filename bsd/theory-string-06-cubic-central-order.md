# BSD-STRING-06 — certified central order of the cubic CM factor

Base 62f9b885df840ad0fa96d88642be69523e32dc55. We resolve the analytic quantity left open by STRING-05. For E34 and its CM Hecke character psi over Q(i), the cubic Hecke L-function has conductor 18496 over Q, root number -1, and its derivative at 2 lies in [9.89,10.21]. Thus its exact central order is one. The tensor summand U=H^1(E34)^{tensor 3} has exact order seven at s=2 using the earlier established analytic rank two. This is a new computed analytic certificate in the project, not a proof of the BSD leading-coefficient formula or Sha finiteness. No new primary Sha closure.

## 1. Conductor and functional equation

Use the primary-generator formula from theory-heat-weber-general-split.md: for a Gaussian integer a prime to (68), psi((a))=u(a)*(34/N(a))*a, where u makes the generator primary. The finite component takes values in mu_4. Its minimal conductor is (68): dyadic exponent 4, and exponent 1 at each prime above 17, as verified in that earlier note (the residue 3+2i shows nontriviality at the last dyadic unit step). Cubing is an automorphism of mu_4 and therefore does not alter the kernel on any local unit filtration. The infinity type becomes three, so the conductor of psi^3 remains (68). Hecke theta-series induction has level |D_K| Norm(68)=4*68^2=18496, weight 4. Both primes above 17 and the dyadic prime are ramified, so the local factors at rational 2 and 17 are 1. No imprimitive Euler factors are removed.

The induction W=Ind_K^Q psi^3 is self-dual up to the norm cube since psi psi^c=N_K. Its coefficients are real (conjugate ideals contribute conjugate values), and the completed L-function
    Lambda(s)=c^(-s) Gamma(s) L_K(psi^3,s),  c=2*pi/sqrt(18496)=pi/68
has functional equation Lambda(s)=epsilon Lambda(4-s), epsilon in {+1,-1}. Equivalently its weight-four CM theta cusp form satisfies
    theta(t)=epsilon t^(-4) theta(1/t),
    theta(t)=sum_(n>=1) b_n exp(-c*n*t).
These are the classical Hecke functional equation and theta transformation (or the Fricke relation for the associated newform of trivial character and even weight four). We determine epsilon by the explicit real interval below, not by guessing a local epsilon-factor sign. The Mellin transform is Lambda(s)=integral_0^infty theta(t)t^(s-1)dt, with rapid decay at both ends. The prior tensor-factor proof identifies W with the Hodge attractor plane, not with the whole cohomology of a resolved threefold.

Source audit: actually retrieved indexed excerpts of Hao Peng, Weber-Hecke L-functions for imaginary quadratic fields, Theorem 0.1.3.4 (https://math.mit.edu/~hao_peng/Hecke_L_Imaginary_Quadratic.pdf#page=5); J. Top, thesis 1989, Theorem 2.4.2 (https://www.math.rug.nl/~top/Thesis1989.pdf#page=9) on level formula; Miyake, Modular Forms, section 3.3, on primitive Hecke characters and Gauss sums; ordinary HTML Springer chapter DOI 10.1007/978-3-030-56694-4_1 on Mellin transform/functional equations of theta series. These are standard theory, and no new general Hecke theorem is asserted. PDF-linked indexed excerpts only, not PDF documents opened for analysis. The specific conductor calculation inherits the already documented CM primary rule, not an external numerical L-function database.

## 2. Exact coefficients and universal tails

At every good rational prime l, count points on E34 by the Legendre sum to obtain a_l. The cubic coefficient is b_l=a_l^3-3*l*a_l by STRING-05. The degree-two Euler factor is (1-b_l*T+l^3*T^2)^(-1). Recurrence b_(l^j)=b_l*b_(l^(j-1))-l^3*b_(l^(j-2)), b_1=1, and multiplicativity determine all b_n. At the two bad primes coefficients of positive prime powers vanish. The script counts all 194 good primes <=1200, including inert primes, and checks their inert traces are zero. Hasse, or the complex absolute values of the CM eigenvalues, implies |b_(l^j)|<=(j+1)l^(3j/2), hence |b_n|<=tau(n)n^(3/2)<=2n^2. This bound holds for every n, not merely the checked range.

Put r=24/25. The interval evaluation verifies 0<q=exp(-c)<r and 1/25<c<1. For N=1200 and t=N+1, the sums S_k=sum_(n>N) n^k r^n have closed formulas:
    S_2=r^t*(25t^2+1200t+29400)
    S_3=r^t*(25t^3+1800t^2+88200t+2160600).
They follow from differentiating the geometric series: sum_j r^j=25, sum_j j r^j=600, sum_j j^2 r^j=29400, sum_j j^3 r^j=2160600. The certificate uses 8*S_2 (a deliberately loose bound) for the theta value tail and later the exponential portion of the derivative, and 2*S_3 for the theta derivative tail, since c<1. All tails are rounded outwards.

## 3. Sign certified without a local Gauss sum

All real intervals are pairs of BigInt endpoints with common denominator D=10^70. Signed floor and ceiling are implemented explicitly. Addition, multiplication and division by positive integers round outward; multiplication takes the min and max of four endpoint products. Machin's identity pi=16 atan(1/5)-4 atan(1/239), with 90 alternating terms and next-term remainders, encloses pi. The exponential exp(-x) for 0<=x<=1 uses 80 Taylor terms and the alternating next-term bound. Thus q and all its powers have rigorous rational intervals. No machine floating-point exp or log is used. Point-count modular products with n<=1200 are exact safe integers; all coefficients, interval endpoints and tails use BigInt.

If epsilon=+1, differentiate the theta transformation at t=1:
    theta'(1)+2theta(1)=0.
The sum of the two interval evaluations including infinite tails instead encloses this expression in a positive interval near 245.00608136; exact endpoints (divide by D) are
    2450060813629394362588752466565418924755692616566451921206834088393543150
    2450060813630339535792273456777349661321232911905678653009377495063998202.
So epsilon=-1. In particular L(2)=0 exactly by functional equation. An initial exploratory check attempted to certify theta(1) nonzero and failed; the saved sign test is different and proves the correct negative sign. We do not infer vanishing from closeness to zero.

## 4. Rigorous first derivative

Split the Mellin integral at t=1 and use the functional equation with epsilon=-1. Differentiating at 2 gives
    Lambda'(2)=2 integral_1^infty theta(t)t log(t)dt.
Since Gamma(2)=1 and L(2)=0, L'(2)=c^2 Lambda'(2). For x>0 integration by parts gives
    integral_1^infty exp(-x*t)t log(t)dt=(exp(-x)+E1(x))/x^2,
    E1(x)=integral_1^infty exp(-x*t)/t dt.
Hence
    L'(2)=2 sum_(n>=1) b_n/n^2 * (exp(-cn)+E1(cn)).
Absolute convergence justifies termwise integration and differentiation, by the coefficient bound and exponential decay. We compute the exponential part for n<=N exactly in intervals, with the tail bounded as above.

For E1, sum n<=M=400 and integrate over [1,65] with step 1/128. For each n its integrand is positive decreasing. Left and right rectangular sums bracket the integral; the factor dt/t is exactly 1/(128+j) at a grid point. Iterate the outward interval for exp(-cn) and exp(-cn/128), multiply by signed b_n/n^2 using outward interval arithmetic. There are 61 nonzero terms, each with 8192 subintervals. There is no assumption that the combined signed integrand is monotone. The remaining n>M full E1 terms have absolute sum <=
    2 sum_(n>M) exp(-cn)/(cn) <= 1250 r^(M+1)/(M+1),
using E1(x)<=exp(-x)/x and c>1/25. The time tail for the included n is bounded above in absolute value by the sum over all n:
    2 sum_(n>=1) E1(65cn)
      <= 2 sum_(n>=1) exp(-65cn)/(65cn)
      < 2*(2/25)/((13/5)*(1-2/25)) < 7/100.
Here exp(-65c)<exp(-13/5)<2/25, the latter certified by the positive Taylor terms through degree seven of exp(13/5). This deliberately conservative tail bound suffices. The two truncation errors are added in both directions. No Euler constant, numerical incomplete gamma, or numerical log library is required.

The final enclosure of L'(2), in units D^(-1), is
    98920630734024062203447195162389601244241479708200987686859526421835426
    102080814114478389778284005194493104112621046033853086768930132636816516.
The replay asserts both positivity and containment in the outward displayed interval [9.89,10.21]. This proves exact central order one, using only the stated classical Hecke input and the integer certificate.

## 5. Consequence and remaining BSD problem

Let U=H^1(E34)^{tensor 3}. STRING-05 gives L(U,s)=L_K(psi^3,s)*L(E34,s-1)^3 including bad factors. Using the established analytic rank two,
    ord_(s=2) L(U,s)=7,
    L^(7)(U,2)/7! = L_K'(psi^3,2) * (L''(E34,1)/2)^3.
The new certificate proves the nonzero first factor and its sign; it does not calculate the elliptic regulator or identify the complex leading quotient as rational. No equality with classical attractor entropy has been established. In particular the pure weight-three factor has a simple central zero, not a nonzero central value. No claim about the full H^3 or total zeta function of a chosen crepant resolution.

Replay node bsd/string-cubic-central-order-check.mjs. Exact outward interval evaluation and all saved assertions executed in the connector JavaScript runtime. No repository-wide suite, formal proof-assistant verification, or independent expert review. Known Hecke theory and the approximate functional equation method are prior art; the specific certificate has not been comprehensively novelty-audited. No proof of new Sha vanishing, no global finiteness or BSD. Next investigate whether regulator-bearing cycles/extensions in the (2,1)+(1,2) complement yield a genuinely independent comparison with the elliptic height pairing, rather than merely restating the tensor leading-term identity.
