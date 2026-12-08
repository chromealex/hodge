# BSD — unconditional Hadamard rank bounds and the conductor barrier in towers

Continuation of theory-rank-two-heegner-analytic-offset.md at 81398d52. We obtain a simple unconditional analytic-rank upper bound, verify two more vertices of the exact rational square independently, and explain why the same fixed-point bound on a growing tower cannot prove its near-minimal analytic rank. This is not a general rank-two converse.

## 1. A positive logarithmic derivative without GRH

Use weight-two normalization, center s=1. The completed elliptic L-function Lambda(s) is entire of order one, real on the real axis, with functional equation Lambda(1+z)=epsilon Lambda(1-z). All its zeros lie in the closed strip |Re(z)|<=1/2 after shifting the center: the absolutely convergent Euler product is nonzero for Re(s)>3/2, and the functional equation supplies the opposite half-plane. Trivial zeros cancel the gamma poles, and the completed function is nonzero to the left of the strip by that same equation. These standard properties hold for the modular curves here, and for the abelian base-change products considered below. Compare the weight-two normalization in Lozano-Robledo, Elliptic Curves, Modular Forms and their L-functions, section 5.1, and the discussion of GRH-dependent zero-sum bounds in J. Bober, Conditionally bounding analytic ranks of elliptic curves, https://msp.org/obs/2013/1-1/obs-v1-n1-p07-s.pdf, and Sage's analytic_rank_upper_bound documentation https://doc.sagemath.org/html/en/reference/arithmetic_curves/sage/schemes/elliptic_curves/ell_rational_field.html . We do not apply the GRH-dependent bound.

Write r=ord_(s=1) Lambda(s), and group noncentral zeros in pairs {alpha,-alpha} with multiplicity in the shifted variable. Hadamard factorization of order one yields
    Lambda(1+z)=C*z^r*prod_pairs(1-z^2/alpha^2).
Indeed the paired genus-one factors cancel their exponentials, the product converges locally uniformly by sum |alpha|^-2<infinity, and the remaining exponential exp(A+B*z) has B=0 by the functional equation and parity r. Differentiating at real x>=1/2 with Lambda(1+x)!=0 gives
    Lambda'(1+x)/Lambda(1+x)=r/x+
       sum_pairs(1/(x-alpha)+1/(x+alpha)).
The paired derivative series converges absolutely locally away from the zeros, since its terms are O_x(|alpha|^-2). Every summand has nonnegative real part: the real parts of x-alpha and x+alpha are both nonnegative, and Re(1/w)=Re(w)/|w|^2. The quotient is real, so
    r <= x*Lambda'(1+x)/Lambda(1+x).
In particular x=1/2 is allowed whenever Lambda(3/2)!=0; no zero-free statement on the boundary beyond the actual evaluation point is required. This argument does not assume the Riemann hypothesis. For sign +1, central vanishing and an upper bound <4 imply exact analytic rank two. For example, rank two of the Mordell-Weil group already forces central vanishing by the known rank-zero theorem (Gross-Zagier-Kolyvagin, or Coates-Wiles for these CM curves). This is an elementary Hadamard consequence, not a claim of novelty.

## 2. Executed independent upper-bound certificates for D=138 and 154

Both E_D:y^2=x^3-D^2*x have exact algebraic rank two by the explicit point and Monsky certificates in ab18c634. Both D are even squarefree, D=2 mod 8, hence sign +1 and N=16D^2. Central vanishing follows from the rank-zero theorem, independently of BSD.

Set c=pi/(2D) and f(i*y/sqrt(N))=sum a_n exp(-c*n*y). The Mellin transform and functional equation give at s=3/2:
    Lambda(3/2)=integral_1^infinity f(i*y/sqrt(N))*(sqrt(y)+1/sqrt(y)) dy,
    Lambda'(3/2)=integral_1^infinity f(i*y/sqrt(N))*(sqrt(y)-1/sqrt(y))*log(y) dy.
No numerical derivative or central Taylor coefficient is used. Compute a_n exactly by prime point counts and the good-prime recurrence, with local factors 1 at the additive bad primes. As in 4febbe72, Hasse and multiplicativity give |a_n|<=d(n)*sqrt(n)<=2n uniformly, including the omitted coefficients.

The two nonnegative weights above are increasing for y>=1 and both <=2*y^2. The first increases since its derivative is (y-1)/(2*y^(3/2)); for the second both factors are nonnegative increasing. In the compact integral we use interval arithmetic with scale 10^24, on 32 cells per dyadic interval; as before, the separate positive and negative truncated Fourier sums are decreasing and can be bounded using both endpoints. Multiplication with each weight uses sign-sensitive endpoint bounds. Square roots use integer floor square root of the rational scaled radicand with a one-unit upper enclosure, reciprocals are rounded outward. Log, exponential and pi intervals use the earlier exact series methods. In particular no floating point sqrt is used for the integration weights.

Take K=2048, Y=4096, and B=88 or 99 respectively so c>1/B. For either integral, the omitted Fourier contribution is bounded by
    4*sum_(n>K) n*integral_1^infinity y^2 exp(-c*n*y) dy
    <=4*(B+2*B^2/(K+1)+2*B^3/(K+1)^2)*(B+1)*exp(-(K+1)/B).
The final compact-domain tail of the truncated sum, for y>=Y, is bounded by
    16*(B*Y^2+2*B^2*Y+2*B^3)*exp(-Y/B),
using sum 2n*q^n <=8q for q<=1/2. Bound each exponential by (2/5)^floor(t), as e>5/2, and add both tail allowances with outward rounding. These bound the omitted Fourier series on the entire domain and the truncated y-tail separately.

Executed BigInt interval results in units 10^(-24):

    D=138, N=304704:
    Lambda = [559454382176646795698143375,615203071301409073351014950]
    Lambda' = [3249256235269900167859428535,3468871365352131815579477065]
    (1/2)*Lambda'/Lambda <= 3100227181933880553937343 / 10^24

    D=154, N=379456:
    Lambda = [468810999485434044980316207,537684387368985510069231701]
    Lambda' = [2948285695909327073345814551,3213634500101512659905636034]
    (1/2)*Lambda'/Lambda <= 3427430780878425469921537 / 10^24

Both denominator lower bounds are positive and numerator upper bounds <8 times the denominator lower bounds. The exact analytic ranks of both curves are therefore two, without assuming GRH. There are 384 integration cells per curve, 4096 Fourier coefficients in total (2048 each). The square at ab18c634 now has three vertices (210,138,154) with independent complex certificates in these stages; we do not claim a new complex certificate for D=2530. These finite verifications illustrate a different criterion, not a proof of the general rank-two converse.

## 3. Fixed positive logarithmic-derivative tests cannot resolve the large-tower offset

Let F_n/F be the anticyclotomic Z_p-extension layers from 81398d52, with F imaginary quadratic, p split, and M=p^n, degree d_n=2M over Q. Assume the completed abelian base-change L-function has the standard analytic properties from its finite Artin product. Write A_n for its analytic rank. For fixed real x>1/2, define the upper bound
    U_n(x)=x*Lambda'_n(1+x)/Lambda_n(1+x).
The completed function has conductor factor C_n^(s/2) with C_n=|disc(F_n)|^2 Norm(conductor of E/F_n), and archimedean factors (2*pi)^(-d_n*s) Gamma(s)^d_n up to constant factors independent of s. Thus
    U_n(x)/d_n = x*( (log C_n)/(2*d_n) - log(2*pi)
                       + psi(1+x) + (L'_n/L_n)(1+x)/d_n).
The Euler term is bounded uniformly in n for fixed x>1/2. Indeed the local inverse roots have absolute values <=sqrt(Norm(v)), by Hasse at good reduction and the bad local factors. Summing the absolute Euler logarithmic derivative above a rational prime ell is at most
    2*d_n*log(ell)/(ell^(x+1/2)-1),
because each residue degree f contributes f*log(ell)/(ell^(f*(x+1/2))-1) and sum_(v|ell) f_v<=d_n. The sum over ell converges absolutely, bounded by the corresponding sum over integers with exponent >1.

The root discriminant of these fields is unbounded, in fact its logarithm grows at least linearly in n. Here is a direct local proof. The tower is abelian and unramified away from p, as it is contained in the ring class tower (see e.g. Anticyclotomic Iwasawa's Main Conjecture for Hilbert modular forms, Comment. Math. Helv. 87 (2012), pp.309-310, https://ems.press/content/serial-article-files/43284 ). At least one prime v|p has nonzero inertia in Gamma=Z_p; otherwise the entire abelian extension is unramified everywhere, contradicting finiteness of the ideal class group. Nonzero closed subgroups of Z_p are open, so inertia at this v is p^a Z_p for some fixed a. Since p is split, F_v=Q_p. For n>a a character of exact order p^n restricts to inertia with order p^(n-a). The conductor exponent at v of that character is >= n-a+1, because the p-primary part of Z_p^*/(1+p^m Z_p) has order p^(m-1) for m>=1. The conductor-discriminant formula in this finite abelian extension gives
    log Norm_F/Q(disc(F_n/F)) >= phi(p^n)*(n-a+1)*log(p).
Using the absolute discriminant tower formula and d_n=2p^n, we get
    log |disc(F_n)|/d_n >= (log |disc(F)|)/2
                          +(1-1/p)*(n-a+1)*log(p)/2.
Consequently U_n(x)/d_n tends to +infinity for every fixed x>1/2. The bound is eventually much larger than the needed p^n+3, whose ratio to d_n tends to 1/2. This is a rigorous obstruction to that particular fixed evaluation point strategy on growing layers, not a universal bound on all possible tests. We make no claim at the limiting x=1/2 uniformly in n, for n-dependent x approaching the boundary, or for optimized multi-point zero tests. In particular we do not assert that every explicit-formula method requires GRH.

Even subtracting each nontrivial character's known minimal central order cannot remove this obstruction by itself: that only subtracts M-1, which is O(d_n), whereas U_n(x)/d_n diverges. If all the nontrivial completed twist factors are subtracted exactly at the logarithmic derivative level, the identity is additive under the Artin product; the remaining test is simply the test on the base completed L-function (up to nonzero constant normalization factors). It gains no new base information from the tower. This does not preclude new arithmetic estimates on the base factor itself.

## 4. Handoff and limits

- Proved unconditional Hadamard bound from the standard strip and functional equation, and a fixed-x conductor-growth obstruction to using it in arbitrarily high anticyclotomic layers.
- Executed independent exact interval certificates for D=138 and 154; both analytic ranks are two by the rank-zero theorem, sign, and strict upper bound. Added rank-two-hadamard-bound-check.mjs.
- Source statements on the normalized elliptic functional equation, existing GRH-based zero-sum method, and ring class tower ramification consulted; no full literature proof audit or formal proof checker.
- The full repository suite was not run. No actual anticyclotomic tower L-values or Heegner classes computed, no general upper bound of A_n<=p^n+3, no complex/p-adic quotient comparison, no general BSD proof or priority claim.
- Research decision: stop trying to force the base derivative via growth of the tower alone. It leaves an unknown constant offset and fixed positive logarithmic-derivative bounds degrade with the conductor. The next genuinely distinct task is an effective rank-sensitive bound on the base analytic order for the target family, or a new archimedean reciprocity law; adding more finite examples is not a solution.
