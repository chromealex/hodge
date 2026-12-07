# Stages 35–36 — rational Fermat periods and finite-height exclusion

## Result and scope

The remaining invariant primitive Hodge block of the sextic Dwork fourfold has rank five and Hodge numbers (1,1,1,1,1). Stage 34 excludes potentially Tate vectors at the two special parameters z=t^6=1331/8 and 125/27 by a two-prime discriminant comparison. This stage gives an independent Betti-side calculation of the remaining real Hodge line in a specified rational basis and rigorously excludes rational lines up to a finite, very large height in that basis.

| z | Single-ratio excluded integer height | Simultaneous lattice excluded integer height |
|---|---:|---:|
| 1331/8 | 3993648499004792 | 100489833687045723131 |
| 125/27 | 5031170393343967188 | 1723726728461758485592216 |

Height here means max_i |c_i| for an integer coefficient vector in the five rational projected Fermat cycles defined below. Every rational vector has an integer multiple in this basis, and a rational line has a primitive integer representative. This height is basis-dependent; it is not an intrinsic cycle degree, norm, or a global height bound on Hodge classes.

All real and complex interval calculations, series remainder bounds, continued fractions, and lattice certificates are exact rational/integer computations. The code does not call floating-point gamma, numerical ODE integration, or numerical integer relation search. The mathematical identification of the rational basis and the analytic estimates must still be independently reviewed. There is no exclusion for all heights and no new exact rational Hodge rank. No counterexample or proof of the Hodge conjecture is claimed.

## 1. Rational periods, not merely a basis of complex solutions

Let F_t=sum_(i=1)^6 x_i^6-6t product x_i. Put zeta=exp(2*pi*i/6), eta=exp(pi*i/6), so eta^6=-1 and eta^2=zeta. Use the affine chart x_6=eta, with coordinates y_i=x_i for i=1,...,5. At t=0 let S be the oriented real simplex with y_i>=0 and sum y_i^6=1, and let g_i multiply y_i by zeta.

The singular chain

    delta = product_(i=1)^5 (1-g_i) S

is a closed integral four-cycle: each boundary face y_i=0 is fixed pointwise by g_i and is killed by 1-g_i, and the five actions commute. The maps of the chains are well defined even at the boundary, for example by parametrizing with the ordinary real simplex and taking nonnegative sixth roots. Average this closed cycle by the product-one diagonal group G and project to primitive homology by removing its ambient component. These are rational operations, defined on rational homology. Call the result delta_0. At Fermat multiply the first coordinate by zeta^j and apply it to delta_0 to obtain delta_j, j=0,...,5. These are rational primitive G-invariant cycles (the full diagonal group commutes with G). Carry the first five cycles along the specified path by the Gauss-Manin local system. We use only rational homology, not a claim that the five cycles form an integral lattice basis.

Let f_j(t) be the period of the holomorphic residue Res(Omega/F_t) paired with delta_j. Since F_t(g_1^j x)=F_(zeta^j t)(x) and the projective volume form transforms by zeta^j, the Taylor series at Fermat obey

    f_j(t) = zeta^j f_0(zeta^j t).

Here the equality holds first as a local analytic identity; continuation of each function to the target is along the same chosen path in the t-line. The group averaging and ambient primitive projection do not change these periods or their derivatives, as the residue is G-invariant and primitive throughout the family.

We compute the initial coefficients from the Dirichlet integral. For fixed n>=0, on the auxiliary affine family sum y_i^6=lambda with lambda near 1, pair the simple-pole residue with the closed cycle obtained from the positive simplex scaled by lambda^(1/6), keeping the numerator product y_i^n. Before applying the five rotation differences, the integral, up to a single orientation factor, equals

    lambda^(5(n+1)/6-1) * Gamma((n+1)/6)^5 / (6^5 Gamma(5(n+1)/6)).

Indeed substitute u_i=y_i^6 and use the standard beta integral on sum u_i=lambda. The five differences multiply this by (1-zeta^(n+1))^5. Taking n derivatives in lambda, divided by n!, computes the period of the pole-(n+1) residue at lambda=1; this is justified on the transported CLOSED cycle by the Gauss-Manin differentiation rule. It gives the denominator Gamma((5-n)/6) in place of Gamma(5(n+1)/6), and a factor 1/n!. The nth Taylor coefficient in t supplies (6 eta)^n; the projective numerator in this affine chart supplies the same fixed factor eta in all coefficients.

The gamma reflection formula, with a=(n+1)/6, gives 1/Gamma(1-a)=Gamma(a) sin(pi*a)/pi. Moreover sin(pi*a)=(zeta^(n+1)-1)/(2 i eta^(n+1)). Therefore all eta powers cancel against the chart factor and all five rotation factors combine with one additional 1-zeta^(n+1). Up to one common nonzero scalar independent of n and j, the coefficient of t^n in f_j is exactly

    zeta^(j*(n+1)) * (1-zeta^(n+1))^6 * 6^n * Gamma((n+1)/6)^6 / n!.

For n=0,...,4 the sixth-power weights are 1,-27,64,-27,1. The formula also yields zero in the n=5 residue class (interpret the reciprocal gamma by analytic continuation). For each n=0,...,4 these coefficients are nonzero before summing the cycle combination. The five-by-five matrix zeta^(j*(n+1)), with j,n=0,...,4, is a Vandermonde matrix on five distinct sixth roots; hence the five analytic solutions, and consequently the five rational cycles, are linearly independent. The invariant primitive Betti rank is five by the previous character census, so this is a rational basis. A common unknown nonzero scalar in the periods has no effect on the homogeneous vanishing equations.

As a check, the Fermat invariant rational Hodge line has coordinates (1,0,1,0,1) in this basis: the three even powers of zeta sum to zero at exponents 1 and 2, whereas at exponent 3 they sum to three. The interval tests retain this known rational line.

## 2. Differential equation and certified analytic continuation

Write theta=t*d/dt. The invariant Picard-Fuchs equation is

    theta(theta-1)(theta-2)(theta-3)(theta-4) f
        = t^6 (theta+1)^5 f.

This follows also directly from the series above: advancing n by six multiplies its coefficient by (n+1)^5/product_(k=2)^6(n+k); the coefficient at n=5 is zero. In ordinary derivatives the equation is

    (1-t^6) f^(5) = t*(f+31 t f'+90 t^2 f''+65 t^3 f'''+15 t^4 f'''').

For the special parameters choose the positive t_*=sqrt(11/2) or sqrt(5/3), and set s=t/t_*, so z=t_*^6. In s the equation has the same form with right side z*s times the corresponding bracket and left coefficient 1-z*s^6. This makes its coefficients rational and its target exactly s=1. The chosen rational path is

    0 -> i/8 -> 1+i/8 -> 1,

with steps of length 1/64 on each segment (80 steps). No claim that this path is canonical is made; transporting the rational cycles along any fixed nonsingular path yields a valid rational basis at the target, with potentially different height bounds.

### Initial interval enclosures

All real numbers are represented by closed intervals [lo,hi]/10^80, with integer lo,hi. Each operation rounds its lower endpoint down and upper endpoint up. Complex intervals are pairs of real intervals. Square roots use integer square roots and gamma constants are bounded by the exact identity

    Gamma(j/6) = 6 integral_0^infinity u^(j-1) exp(-u^6) du, j=1,...,5.

On [0,5/2] integrate the even Taylor polynomial of exp(-u^6) through order 1000 exactly with rational coefficients. Taylor's integral remainder proves that the next odd polynomial bounds the integrand below on the entire nonnegative real axis. The tail beyond R=5/2 is positive and at most exp(-R^6), because u^(j-1)<=u^5 there. Bound the latter by 2^(-floor(R^6)). The resulting gamma enclosure widths are less than 10^-72. Initial jets also use the exact radicals sqrt(3), sqrt(11/2), sqrt(5/3) with outward rounding. Independent Machin-formula bounds on pi check the gamma reflection identities in tests.

### One continuation step

At center c with complex step h write w=(s-c)/h. The equation is

    q(w) g^(5)(w) = sum_(k=0)^4 r_k(w) g^(k)(w),
    q(w)=1-z(c+h w)^6,
    r_k(w)=z C_k h^(5-k) (c+h w)^(k+1),
    C=(1,31,90,65,15).

At w=0 store the five normalized jets g^(k)(0)/k!. If g=sum a_n w^n, coefficient comparison gives

    q_0 * 5! * binomial(n+5,5) * a_(n+5)
      = sum_(k=0)^4 sum_(j<=min(k+1,n))
            r_(k,j) * k! * binomial(n-j+k,k) * a_(n-j+k)
        - sum_(1<=j<=min(6,n))
            q_j * 5! * binomial(n-j+5,5) * a_(n-j+5).

All the needed coefficients are of lower index. Compute through order N=220 using interval operations. A separate majorant ensures rigor at w=1. On the closed disk |w|<=2 use

    lower(|q_0|) - sum_(j=1)^6 upper(|q_j|)*2^j > 0.

The bounds use max of coordinate absolute lower bounds for the complex modulus from below and the L1 norm of a rectangle for an upper bound. This certifies the absence of a singular point in the disk. In the first-order system for y_k=g^(k)/k!, the first four rows have row sums k+1, and the final row has bound sum_k k! upper(|r_k|)/(24 lower(|q|)). Let M be an integer upper bound for the maximum row sum. For every step on both paths the certificate obtains M=4. The solution on the disk is bounded by

    |g(w)| <= max_k |y_k(0)| exp(2M) < max_k |y_k(0)| 2^(4M).

This follows by integrating the system on radial segments and the elementary norm inequality (Gronwall); the coefficients are holomorphic on a neighborhood of the closed disk. Cauchy's estimate bounds |a_n| by this value times 2^(-n). Hence the tail of the k-th normalized jet at w=1, k<=4, is at most

    4 max_k |y_k(0)| 2^(4M) (N+1)^k / 2^(N+1).

Indeed binomial(n,k)<=n^k, and consecutive terms n^k/2^n have ratio at most 3/4 once n>=13. Each jet is expanded by this explicit error, then transported to the next step (the step direction ratios are units +/-i or +/-1). This accounts for propagation of all previous interval errors, not just the final-step error. The final normalized first derivative is converted back to the s coordinate. The proof uses only integer interval operations and the stated analytic inequalities.

## 3. Real Hodge kernel and single-ratio certificate

By the stage-34 period criterion, a real primitive invariant class is of Hodge type (2,2) precisely if its pairing with the holomorphic period and its first derivative vanishes; reality gives the conjugate equations. The resulting real matrix has four rows, namely Re f, Im f, Re f', Im f', and five columns for the rational cycle basis.

Its signed four-by-four minors give a cofactor vector spanning the real kernel, provided some minor is nonzero. The interval determinant calculation certifies such a minor, choosing index zero on both special fibers. Dividing by that minor gives enclosing intervals for the projective ratios r_i=c_i/c_0. These are enclosures, not asserted exact decimal values. The code emits their rational endpoints and the chosen pivot.

A nonzero rational kernel vector can be scaled to an integer vector c. The pivot c_0 cannot vanish, so if max |c_i|<=H, every r_i must have reduced denominator <=H. For a closed interval with rational endpoints, the minimum denominator is computed by a continued-fraction recursion: reflect a negative interval, handle intervals containing zero, then take the smallest integer if one lies in the positive interval. Otherwise subtract the common floor k and invert the interval, reversing endpoints. In positive intervals the returned fraction minimizes both numerator and denominator: in the integer base case this is immediate; on undoing the inversion p'/q' goes to (k p'+q')/p', preserving both minima by induction. This handles closed endpoints exactly.

On the first fiber the strongest single-ratio minimum denominator is 3993648499004793, and on the second it is 5031170393343967189. The corresponding bounds are one less than these integers.

## 4. Simultaneous lattice certificate

For two of the ratio intervals choose an integer T and rounded integer approximations A_i to T*r_i, with certified errors e_i=max(|A_i-T*lo_i|,|A_i-T*hi_i|). For any integer kernel vector with pivot q=c_0 and the two other entries p_1,p_2, the vector

    (q, A_1 q - T p_1, A_2 q - T p_2)

is nonzero and belongs to the integer lattice with row basis (1,A_1,A_2),(0,T,0),(0,0,T). Its squared Euclidean norm is at most H^2(1+e_1^2+e_2^2). Run exact rational LLL to find a more useful basis, but do not assume the reduced basis is optimal. Verify the unimodular transform (determinant +/-1) and the row-basis identity directly. For any basis b_j with Gram-Schmidt vectors b_j^*, every nonzero lattice vector has squared norm at least min_j ||b_j^*||^2: take the last nonzero integer coefficient in its basis expansion and project orthogonally to the span of earlier basis vectors.

Thus the exact strict inequality

    H^2(1+e_1^2+e_2^2) < min_j ||b_j^*||^2

is a valid exclusion certificate independent of any heuristic LLL performance. All Gram-Schmidt operations are rational. The implementation searches six pairs and a small range of powers of ten around the interval widths; this search is only for a stronger bound, not a completeness assumption. The emitted certificate includes the two indices, T, the rounded integers, rational errors, reduced integer basis, unimodular transform, and squared Gram-Schmidt norms.

For both fibers the selected pair of indices is (3,4), with T=10^31 and 10^37 respectively. The resulting excluded heights are exactly 100489833687045723131 and 1723726728461758485592216. The code computes the largest integer satisfying the displayed strict inequality for the selected certificate. These numbers improve the single-ratio exclusions without exhaustive integer-vector enumeration. The test suite verifies that a known rational pair with common denominator seven is not excluded at height seven.

## 5. Absolute Hodge audit: what stage 34 implies and what it does not

For an absolute Hodge class in the full adelic sense on a variety over a number field, its l-adic realization has finite Galois orbit: at a fixed complex embedding every conjugate is rational Betti Hodge, so the orbit lies in a countable set; continuity makes the orbit compact and the Galois group acts transitively on it. A countable compact Hausdorff homogeneous space is finite (by the Baire theorem, some point is isolated, hence all are, and compactness forces finiteness). Equivalently, the usual finite Galois action on absolute Hodge classes gives the potentially Tate property. This is the general absolute-Hodge statement, not an assertion that all Hodge classes on arbitrary smooth projective varieties are absolute.

Consequently the invariant block has no nonzero adelic absolute Hodge class at either special fiber, provided the stage-34 potentially Tate obstruction is correct. If an ordinary rational Betti Hodge class exists in this block, it cannot be absolute in this sense. It would also contradict the rational Hodge conjecture for that fiber. The distinction between adelic absolute classes and a de Rham-only absoluteness condition matters here; we have not proved the needed comparison for such a class.

Deligne's absoluteness theorem for abelian varieties does not by itself apply to this fourfold or its invariant block. The ordinary Kuga-Satake argument for Hodge structures of K3 type does not immediately extend: after the weight-four Tate twist the five orthogonal Hodge weights are -2,-1,0,1,2. For the Spin(5) spin representation the weights of the corresponding lift are (+/-2 +/-1)/2, namely -3/2,-1/2,1/2,3/2. A central shift would give four successive weights 0,1,2,3, not the two weights of H^1 of an abelian variety. This calculation only obstructs the naive direct spin-to-weight-one argument; it does not rule out more elaborate motivated or absolute correspondences. No such correspondence or general theorem applicable to this block has been established in this project.

A zero-dimensional algebraic Hodge locus at an algebraic parameter is not itself proof of absoluteness. Likewise the finite-height exclusion cannot be promoted to exclusion of all rational vectors without an independent a priori bound or an exact transcendence theorem. Further increasing precision can strengthen finite exclusions, but cannot resolve unrestricted rationality by itself.

References for this audit: J. S. Milne, The Tate conjecture over finite fields (AIM notes), section 6, https://www.jmilne.org/math/xnotes/TateAim.pdf ; F. Charles and C. Schnell, Notes on absolute Hodge classes, https://arxiv.org/abs/1101.3647 ; C. Voisin, Hodge loci and absolute Hodge classes, https://arxiv.org/abs/math/0605766 . No theorem about general Betti Hodge classes being potentially Tate is invoked. The previous stage-34 proof and the stage-32 geometry still require expert review.

## Reproduce

    python3 invariant_periods.py
    python3 -m unittest discover -s tests -p test_invariant_periods.py -v

The new calculation uses only Python's standard library. The explicit heights and rational basis are part of the mathematical certificate, not evidence that the final Hodge rank has been determined.
