# HODGE — stages 149–150: normalized Bezout operators and exponential denominator bounds

Base: de80c6bb7a3bdbf1f74100316332efd48c2023a2 (stage 148).

Scope. Exploit the normalizing factor in the Rodrigues integral to control the Bezout polynomials in the integer-valued binomial basis, including the first five parameter coefficients. This gives all-orders exponential denominator bounds before differential reduction. These are not bounds for the final evaluated integer linear forms, and do not give their independence or sufficiently small integer-normalized errors.

## 1. Stage 149: cancellation at the interpolation nodes

Retain A_n(v), D_n(v), N_n(v,e), U_n(v,e), V_n(v,e) from stage 148, where

    A_n(v)=prod_(i=0)^(n-1) prod_(l=1)^5(v+i+l/6),
    D_n(v)=prod_(i=1)^n(v+i)^5,
    N_n(v,e)=prod_(i=0)^(n-1)(v+e-i)^5,
    N_n=U_n A_n+V_n D_n, deg_v U_n,V_n <5n.

The Rodrigues normalization is c_n=C_n/6^(6n) with C_n=(6n)!/(n!)^6, as the five complementary parameters 1-l/6 are a permutation of the original five. Write d_m=lcm(1,...,m). The normalized polynomial c_n U_n is the unique Hermite interpolation polynomial of degree <5n agreeing to order four at each v=-k, 1<=k<=n, with the rational function F(v,e)=c_n N_n(v,e)/A_n(v). This follows by reducing the Bezout identity modulo (v+k)^5. The denominator A_n is nonzero at these nodes.

A cancellation of the factorials gives the exact value

    F(-k,0)=(-1)^(n-k) binom(6n,6k)/binom(n,k) * binom(k+n-1,n)^5.

Indeed the absolute value of A_n(-k) is

    (6k)! (6(n-k))! / (6^(6n) k! (n-k)!),

obtained by taking the negative and positive integer-sixth factors separately and omitting the multiples of six. Its sign is (-1)^(5k). The absolute value of N_n(-k,0) is ((k+n-1)!/(k-1)!)^5 and its sign is (-1)^(5n). Substituting c_n and simplifying proves the formula, including k=n. The denominator of this rational value divides d_n: for any binomial coefficient binom(n,k), the factorial valuation formula gives v_p(binomial)<=floor(log_p n) (each summand is zero or one). This also proves binom(n,k) divides d_n. No approximation or prime-distribution theorem is required.

Let h=v+k. Divide F(-k+h,e) by F(-k,0) to get a product of linear factors 1+(h+e)/(-k-i) in the numerator, with multiplicity five, and inverse linear factors 1+h/(i-k+l/6) in the denominator. The inverse Taylor expansions have coefficients with denominators dividing the corresponding powers of d_(6n), because every nonzero integer k+i, or 6(i-k)+l, has absolute value at most 6n. The factor 6 in the latter reciprocal introduces no extra denominator. Therefore

    d_(6n)^(1+r+j) [h^r e^j] F(-k+h,e) in Z.

This is a weight bound: each degree r+j costs at most that power of the lcm, in addition to the one factor from the value at the node. We only need 0<=r,j<=4. All expansions are formal in h,e around a nonzero denominator.

## 2. Stage 150: integer-valued Hermite interpolation

Use the Lagrange cardinal polynomial

    L_k(v)=prod_(i!=k,1<=i<=n) (v+i)/(i-k)
          =(-1)^(k-1) binom(v+k-1,k-1) binom(v+n,n-k).

It is integer-valued on every integer v, including negative integers, and has L_k(-k)=1 and L_k(-i)=0 at the other nodes. Its local expansion at -k is prod_(i!=k)(1+h/(i-k)); consequently the coefficient of h^r in its inverse fifth power at that node has denominator dividing d_n^r.

The normalized Hermite polynomial can be written exactly as

    c_n U_n(v,e) = sum_(k=1)^n L_k(v)^5
        * sum_(r=0)^4 (v+k)^r [h^r](F(-k+h,e)/L_k(-k+h)^5).

This has degree <=5(n-1)+4=5n-1 and agrees with F at all nodes through order four, proving equality by uniqueness. The coefficient of e^j in the scalar multiplying (v+k)^r has denominator dividing d_(6n)^(1+r+j), using the preceding two weight bounds and convolution.

Now replace v by m-e for an arbitrary integer m. By Vandermonde's identity,

    binom(m+a-e,b)=sum_(i=0)^b binom(m+a,b-i) binom(-e,i).

For i>=1, binom(-e,i)=(-1)^i (e/i) prod_(h=1)^(i-1)(1+e/h). Thus its e^j coefficient has denominator dividing d_b^j; the other binomial factors are integers. The identity is polynomial and holds for negative m+a as well. This gives the bound d_n^j for the e^j coefficient of L_k(m-e)^5. The polynomial (m+k-e)^r has integral coefficients. Combining the weights and r<=4 gives

    d_(6n)^(5+j) [e^j](c_n U_n(m-e,e)) in Z

for all integer m, and in particular 0<=j<=4.

Write tilde U_n(m,e)=c_n U_n(m-e,e), tilde V_n(m,e)=c_n V_n(m-e,e), treating m as a polynomial variable. Every e^j coefficient is a polynomial in m of degree at most 5n-1. By Newton interpolation its coordinates in binom(m,r), 0<=r<5n, are the successive forward differences at zero. These differences are integer linear combinations of its values at the first 5n nonnegative integers. The same denominator bound therefore holds for the Newton coefficients of tilde U. In particular d_(6n)^9 clears the entire operator modulo e^5 in this basis. This is not a bound for coefficients in ordinary monomials; expanding binomial polynomials may introduce factorials.

## 3. Bound the companion operator V in the same basis

The identity defining V gives, at integers m=0,...,5n-1,

    tilde V_n(m,e)=c_n N_n(m-e,e)/D_n(m-e)
                    -tilde U_n(m,e) A_n(m-e)/D_n(m-e).

For the first summand N_n(m-e,e) is independent of e. At m<n it is identically zero. Otherwise the value at e=0 equals

    c_n [binom(m,n)/binom(m+n,n)]^5.

Its denominator divides 6^(6n) d_(6n)^5, since c_n=C_n/6^(6n) and m+n<=6n. Expanding D_n(m-e)^(-1) relative to its value at zero adds at most d_(6n)^j for e^j. For the second summand the unperturbed quotient of moment factors is exactly

    A_n(m)/D_n(m) = C_(m+n)/(6^(6n) C_m).

Here C_0=1. The factorial-valuation bound proved at stage 145 implies C_m divides d_(6m)^5, including m=0 with d_0=1. Relative Taylor expansion of A_n(m-e)/D_n(m-e) multiplies the constant by products of linear and inverse linear factors with denominators dividing d_(36n) per degree: all positive numerator integers 6(m+i)+l are at most 36n, and the denominator integers m+i+1 are at most 6n. Thus the e^j coefficient of this quotient has denominator dividing 6^(6n) d_(36n)^(5+j). Combining this with the bound for tilde U by convolution gives

    6^(6n) d_(36n)^(10+j) [e^j]tilde V_n(m,e) in Z

at all the required interpolation integers. Taking forward differences yields the same bound in the Newton basis, hence 6^(6n) d_(36n)^14 clears tilde V modulo e^5.

Both bounds are exponential in n: the elementary bound d_m<=8^m used in stage 142 suffices. They are conservative upper bounds, not asserted sharp. They prove genuine factorial cancellation at the operator level. The exact coefficient formula at the nodes is the source of the improvement; merely expanding the Euclidean algorithm in the usual power basis does not exhibit this cancellation.

## 4. Why this is not yet a small-integer-linear-form estimate

The differential identity of stage 148 can now be written with normalized operators tilde U_n(theta_x,e) and tilde V_n(theta_x,e). In the binomial basis binom(theta_x,r) equals x^r/r! times the r-th ordinary derivative, as follows by acting on monomials (or by the product rule). These operators are applied to S and its shifted, truncated tail. Passing to the fixed 25 period jets requires reduction of derivatives of orders up to 5n-1 in the differential equation, as well as derivatives of the rational correction. The factorial denominators of the divided derivatives and the denominators at the chosen rational ordinary point must be controlled separately. In addition, the present bounds say nothing about the absolute values of the integer numerators or the linear independence of evaluated rows. Even the conservative exponential constants before reduction are far too large to combine directly with the stage-148 analytic bound (x/4)^n.

Therefore there is no justified integer-normalized smallness, no infinite sequence of full-rank evaluated integer rows, and no implication for independence of the Wronskian triple. It would be invalid to identify the Newton denominator bound with a bound on the final rational coefficients of the 26-value system. The normalized operator estimate is an intermediate result. A further improvement would require arithmetic cancellation in the divided-derivative reduction and quantitatively much stronger bounds, together with a separate independence mechanism. We do not extrapolate the finite data to supply any of these.

## 5. Verification

The exact script audit/stage150-bezout-denominators.mjs constructs the earlier Bezout polynomials over Q, expands modulo e^5, checks the normalized values at the negative interpolation nodes, evaluates at the nonnegative nodes, computes the forward differences, checks the degree-dependent denominator divisibility and reconstructs the polynomials at additional integer arguments. Executed in the JS tool runtime: PASS, 405 counted comparisons for n=1,2,3 (plus structural assertions).

The observed minimal common denominators of the Newton coefficients through e^4 have decimal digit counts:

| n | normalized U | normalized V |
|---:|---:|---:|
| 1 | 5 | 7 |
| 2 | 15 | 21 |
| 3 | 27 | 38 |

These are exact finite denominator counts, not heights of the evaluated linear forms. The all-order proof is given in sections 1–3, not derived from this table. No historical full regression or CI run, no numerical period evaluation, no independent referee review. The previous period and Hodge identifications remain dependencies. Neither ordinary invariant Hodge rank is determined; both remain 0 or 1. The general Hodge conjecture remains open.

Reproduce:

    node audit/stage150-bezout-denominators.mjs

Research decision: further work must address the actual arithmetic reduction and evaluated rank, or obtain a new pointwise theorem. Merely extending the finite Newton table will not settle irrationality.
