# HODGE — stages 223–224: localization, confluent Laguerre limits, and finite original normality certificates

Base: 6b6c6a066c39cb3c185f05523b1f2ce25efd7e49 (stage 222).

Scope. The global three-base-weight Chebyshev theorem does not automatically imply a global AT property after multiplying by arbitrary powers of u. Instead exploit the all-fixed-degree local endpoint structure of stage 216 by polynomially modifying the actual common measure. Prove normality and simple interior roots of every fixed prefix for sufficiently large integer localization order N; determine the limiting scaled polynomial explicitly. Separately certify original and modified rational moment determinants for a finite set of degrees by reduction modulo a prime. These are new analytic and exact finite results, NOT a proof of arbitrary-degree normality of the original measure, a global AT theorem for higher weights, arithmetic smallness or the required period nonvanishing. The earlier exact scalar normalization, signed-measure and endpoint comparison of stages 208,214,216,218 remain dependencies; no new external theorem about special values is used.

## 1. Stage 223: a localization compatible with rational moments

Use the positive measure nu and relative signed weights w0=1,w1,w2 of stage 216:

    R_j(x) = integral_0^1 w_j(u)/(1-x*u) d nu(u).

For every integer N>=0 set d nu_N=(1-u)^N d nu. This measure is positive and has full open-interval support. If r_(k,j)=[x^k]R_j, then the modified signed moments are exactly rational:

    M_(N,k,j)=integral u^k*w_j(u) d nu_N
              =sum_(l=0)^N (-1)^l binom(N,l) r_(k+l,j).

We fix the degree rather than take N and the degree to infinity together. Enumerate the weights in the order (k,j), k=0,1,..., j=0,1,2. A prefix of m weights uses k=0,...,K, with multiplicities d_k in {1,2,3}, every full block having d_k=3 and the last possibly shorter; sum d_k=m. Thus each block contains the j=0,...,d_k-1 functions. In particular m=3n is the diagonal multi-index (n,n,n).

The moment matrix of size m has row i=0,...,m-1 and column (k,j):

    A_(N,m)[i,(k,j)] = M_(N,i+k,j).

Its nonzero determinant is equivalent to existence of a unique monic degree-m polynomial Q_(N,m) satisfying the m corresponding orthogonality equations, by the linear system for its lower coefficients. Rationality of the moments implies rationality of the coefficients whenever this matrix is invertible. No assumption of positivity of w1 or w2 is made.

## 2. Scaled moment limits with logarithmic centering

Use the proven endpoint asymptotics of stage 216. For u=exp(-v) tending to zero,

    d nu(u)/du ~ c*u^(alpha-1), alpha=3/4, c>0,
    w1(u)=v+a+O((1+v)*u^(1/6)),
    w2(u)=v^2/2+a*v+b+O((1+v)^2*u^(1/6)).

Here a,b,c are fixed real constants (not assumed algebraic). Put delta=b-a^2/2 and t_N=log N+a for N>=1. In every complete or partial block of columns perform the determinant-one triangular change

    W_(N,0)=1,
    W_(N,1)=w1-t_N,
    W_(N,2)=w2-t_N*w1+t_N^2/2-delta.

The last formula is used only when the block includes w2. At u=y/N with fixed y>0, the three new weights converge respectively to 1, -log y, (log y)^2/2. In particular the apparent growing log N terms are removed before taking the limit.

For each fixed pair of nonnegative indices i,k and each j=0,1,2,

    N^(i+k+alpha)/c * integral u^(i+k)*W_(N,j)(u)*(1-u)^N d nu(u)
      -> integral_0^infty y^(i+k+alpha-1) * (-log y)^j/j! * e^(-y) dy
       = (-1)^j/j! * Gamma^(j)(i+k+alpha).

Here and below convergence is for N through positive integers. To justify dominated convergence carefully, fix a sufficiently small eta>0 for the endpoint asymptotics. On u<eta the density is bounded by a fixed multiple of u^(alpha-1). Under y=Nu the new weights are their limiting log polynomials plus an error bounded by

    C*(1+log N+|log y|)^2 * (y/N)^(1/6)

for j<=2; the j=1 bound is weaker than necessary but sufficient. The factor N^(-1/6)*(1+log N)^2 is bounded on N>=1. Thus on y<N*eta there is an integrable dominating function equal to a constant times

    y^(i+k+alpha-1) * (1+y^(1/6)) * (1+|log y|)^2 * e^(-y),

using (1-y/N)^N<=e^(-y). The bound is integrable at zero since alpha>0 and at infinity by exponential decay. The contribution from u>=eta is at most a fixed power of N and log N times (1-eta)^N, times finite absolute weight integrals, which tends to zero. The latter integrals are finite by stage 216 (including the endpoint u=1). This proves the claimed limits also for row i=m, which will be needed for the orthogonality equations. Differentiating the gamma integral for the last equality is legitimate by the same integrable logarithmic-power bounds.

## 3. Exact limiting determinant and eventual normality for every prefix

Set lambda_k=k+alpha, let J=sum_k d_k(d_k-1)/2, and put

    D_m = det [ (-1)^j/j! Gamma^(j)(i+lambda_k) ]_(i,(k,j)),

with the indicated prefix order and i=0,...,m-1. There is a closed form:

    D_m = (-1)^J * prod_k Gamma(lambda_k)^d_k
                      * prod_(k<l) (lambda_l-lambda_k)^(d_k*d_l).

Proof. Write Gamma(i+s)=Gamma(s)*(s)_i, with (s)_0=1 and (s)_i the monic rising factorial polynomial of degree i. Factor the signs (-1)^j out of derivative columns. The product rule for divided derivatives expresses the columns within each block as a triangular transformation of the divided derivative columns of (s)_i at lambda_k. Every diagonal entry of this transformation is Gamma(lambda_k), giving its d_k-th power in the determinant. Changing the monic polynomial row basis (s)_i to s^i has determinant one. The remaining matrix is a confluent Vandermonde for increasing distinct nodes lambda_k, with successive derivatives divided by j!. Its determinant is exactly the product of differences displayed above: this follows by coalescing ordinary Vandermonde nodes within each cluster after division by the intra-cluster Vandermonde factors. Equivalently nonvanishing follows immediately because a polynomial of degree <m whose indicated derivative jets vanish is divisible by prod_k(s-lambda_k)^d_k of degree m. This also establishes the normalization of the determinant, without any use of approximate gamma constants.

The row/column scaling in section 2 and its determinant-one centering give the all-order fixed-prefix asymptotic

    det A_(N,m) ~ c^m * N^(-E_m) * D_m,
    E_m = m*alpha + m*(m-1)/2 + sum_k k*d_k.

In particular for EVERY fixed m there exists N_m such that the rational matrix is nonsingular for EVERY integer N>=N_m. On a diagonal m=3n the exponent simplifies to

    E_(3n)=6n^2-3n/4,

and D_(3n) has sign (-1)^n. This is a theorem for arbitrary fixed degree, not extrapolation from finite moment tables. It does not produce an effective threshold N_m, a uniform threshold for all m, or a statement at N=0. It proves normality of the modified measures' type-II moment problem; it is not a global higher-degree AT theorem for the original weights.

## 4. Stage 224: explicit limiting polynomial and all its zeros

Let Q_(N,m) be the unique monic polynomial for the prefix, defined for sufficiently large N. Set

    P_(N,m)(y)=N^m*Q_(N,m)(y/N).

This is monic of degree m. The transformed orthogonality system of section 2, including its row i=m, has the nonsingular limiting coefficient matrix of section 3. Hence by ordinary continuity of inversion of finite matrices, P_(N,m) converges coefficientwise to the unique monic polynomial P_m(y) of degree m satisfying

    integral_0^infty P_m(y) y^(k+alpha-1) (-log y)^j/j! e^(-y) dy=0
                       for all columns (k,j) in the prefix.

There is an explicit algebraic solution. If P_m(y)=sum_(i=0)^m c_i*y^i, its Mellin integral equals

    integral_0^infty P_m(y) y^(s-1)e^(-y) dy
       = Gamma(s) * F_m(s),  F_m(s)=sum_i c_i*(s)_i, Re(s)>0.

The above orthogonality is precisely the vanishing of the first d_k derivatives of this Mellin integral at s=lambda_k, starting with derivative zero. Because Gamma is analytic and nonzero there, this is equivalent to a zero of F_m of multiplicity at least d_k. The polynomial F_m is monic of degree m, so

    sum_(i=0)^m c_i*(s)_i = prod_k (s-lambda_k)^d_k.

This is an exact formula for all coefficients of P_m via change to the monic rising factorial basis, using only rational numbers. For example for the first diagonal,

    P_3(y)=y^3-(21/4)y^2+(79/16)y-27/64,

because its rising factorial transform is (s-3/4)^3. More generally the diagonal transform is prod_(k=0)^(n-1)(s-k-3/4)^3.

All m zeros of P_m are simple and positive. To prove this without assuming a positivity theorem for the signed weights, in the variable t=log y the ordered limiting weight functions y^k*(-log y)^j/j! are exp(k*t)*(-t)^j/j!. All their ordered prefix Wronskians are nonzero: center t at the evaluation point by determinant-one triangular operations within a block, then extract exp(k*t) from its columns and the signs (-1)^j. The remaining determinant is the confluent Vandermonde at the distinct numbers k (with divided derivatives). The same division/Rolle argument as stage 216 shows that any nonzero combination of a prefix of r functions has at most r-1 zeros counted with multiplicity on the entire real t-line. In particular it holds on y>0 under the change of coordinate. If P_m has k<m sign changes on y>0, a nonzero combination of the first k+1 limiting weights can be chosen to vanish at the k sign-change points, by the existence of a kernel of k homogeneous constraints. All these zeros must be simple and there are no others by the zero count. Choose the combination's sign to match P_m. The integral of their product against the positive measure y^(alpha-1)e^(-y) dy is strictly nonzero, contradicting orthogonality. Integrability follows from the same gamma bounds. Thus there are m sign changes, and the degree is m, so all roots are distinct and in (0,infinity).

By coefficient convergence, take disjoint bounded positive intervals containing the m limiting roots, with opposite signs at their endpoints. For all sufficiently large N the corresponding signs of P_(N,m) agree, so it has a real root in every one of these intervals. Since its degree is m, these roots are simple and exhaust its roots. Dividing by N puts every root of Q_(N,m) in (0,1) for sufficiently large N, and the scaled roots converge to the limiting positive roots. Again N may depend on the fixed prefix. No statement about roots of every original unmodified moment polynomial follows from a nonzero determinant alone.

## 5. Relation to the original period values

The localization uses a polynomial, not a replacement of the actual integration interval by a truncated one. Its transforms are explicitly related to the originals. Define

    R_j^(N)(x)=integral (1-u)^N*w_j(u)/(1-x*u) d nu(u).

At x!=0 off the cut put z=1/x. By polynomial divided differences,

    R_j^(N)(x)=(1-z)^N R_j(x)
                 +z*sum_(l=0)^(N-1) (1-z)^l M_(N-1-l,0,j).

For N=0 the sum is empty. The proof uses ((1-u)^N-(1-z)^N)/(z-u)=sum_(l=0)^(N-1)(1-u)^(N-1-l)(1-z)^l; all the moments in the correction are rational. The formula extends to x=0 by cancellation, as seen directly from the integral. At both marked rational x it is an invertible affine relation over Q, since z!=1 and the scalar (1-z)^N is nonzero. Thus these modified values are arithmetically related to the actual period values, unlike integration over an arbitrarily shortened support, which would introduce unknown integrals. This does not mean that sizes of integer linear forms or primitive denominators are preserved by the transform.

In fact the normal modified polynomials supply simultaneous type-II rational approximants. Write z=1/x and for each j put

    p_j(z)=integral (Q_(N,m)(z)-Q_(N,m)(u))/(z-u) * w_j(u) d nu_N(u).

The p_j are rational polynomials of degree at most m-1. If n_j is the number of powers k included for weight j in the prefix, the exact difference identity gives

    R_j^(N)(x)-z*p_j(z)/Q_(N,m)(z)
       = z/Q_(N,m)(z) * integral Q_(N,m)(u)*w_j(u)/(z-u) d nu_N(u)
       = O(x^(m+n_j)) at zero.

The vanishing follows by expanding the kernel and using the first n_j orthogonality equations, not by a positivity assumption on the signed remainders. There are no poles at the two real marked arguments once all roots of Q are in (0,1). We do not assert that every component has exactly that error order or that these rational approximants yield small primitive integer forms. The factor (1-z)^N and rational corrections must be taken into account in any arithmetic estimate. The fixed-degree, N-to-infinity limit supplies no estimate for joint growth of m and N. The earlier actual three-series period relation still includes logarithms and pi.

## 6. Exact finite certificates for the original and modified matrices

Compute the original rational moments by the fourth-order Frobenius recurrence modulo e^3:

    (n-e)^4 c_n(e) =
      -A(n-1-e)c_(n-1)(e)-B(n-2-e)c_(n-2)(e),

with the rational Yang coefficients of stage 208. The new audit works in F_p, p=1000000007, whose primality is checked by trial division. The fixed coefficients have denominators dividing products of powers of 2 and 3, and the integer recurrence factors n used in the audit are at most 48, so all rational coefficients computed have p-integral denominators. The reductions thus agree with reduction of the exact rational moments, by induction. A determinant nonzero modulo p is a rigorous certificate that the original rational determinant is nonzero, not a numerical rank estimate.

For N=0,1,4,16 all prefixes m=1,...,24 have nonzero determinants. The following entries are the eight diagonal determinant residues (n=1,...,8), in the row/column order of section 1.

| N | Maximum consecutive prefix certified | Diagonal residues modulo p |
|---:|---:|---|
| 0 | 24 | 448685613, 335296551, 389960597, 986211748, 198669930, 8446274, 334810919, 914967384 |
| 1 | 24 | 610781537, 450918111, 260984185, 311824422, 52867013, 323715628, 918737375, 10881650 |
| 4 | 24 | 401758870, 947094327, 266438536, 132916480, 977605489, 448707960, 701281493, 331856796 |
| 16 | 24 | 259534954, 414417794, 103706378, 500009393, 807384305, 593897211, 96166981, 352732901 |

In particular the unmodified moment system N=0 is certified normal for all eight diagonal multi-indices and intervening prefixes (the three balanced types in the given order). This does not prove the normality for m>24 or all other orderings of the multi-index. These modular tests do not certify the signs of those determinants or the locations of the original unmodified roots. The all-degree limiting polynomial theorem in sections 2–4 is separate from these finite certificates.

## 7. Verification and limitations

Run node audit/stage224-spin-localized-normality.mjs. Executed the exact modular audit in the JS tool runtime: PASS, 555 counted checks. It independently reduces the canonical parameter recurrence, checks the prime, evaluates 96 actual rational-moment determinant witnesses by modular elimination, and verifies the rising-factorial transform and the confluent determinant for every prefix through degree 24, including the displayed cubic. The determinant asymptotic, eventual normality and scaled root convergence are all-fixed-degree analytic proofs, not claims inferred from modular data. No effective threshold for N_m or joint-degree arithmetic estimate is derived. Earlier scalar normalization and signed-measure asymptotics are dependencies and were not independently rebuilt.

The original global higher-degree Chebyshev/AT problem remains open. The constructive localization is an alternative normality mechanism for transforms algebraically related to the original values; it is not a proof of original all-degree normality or useful reduced denominator estimates. No special-value degree lower bound for W at either marked point, no ordinary invariant Hodge rank improvement (both remain 0 or 1), no proof or counterexample of the Hodge conjecture, no historical full regression, CI run or independent expert review. No priority claim. Further work needs an effective joint scaling estimate and control of the primitive evaluated rational forms or a genuinely different arithmetic argument, rather than solely more fixed-degree normality checks.

Files: this handoff, the exact modular audit, and README summary.
