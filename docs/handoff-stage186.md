# HODGE — stages 185–186: local fundamental radii and an obstruction to analytic power-Frobenius transport

Base: 3031aaae7a099f6ca442a3f38ec74210de51759b (stage 184).

Scope. Work directly with the original rank-five differential equation near the two reciprocal arithmetic parameters, at p=2 and p=3 respectively. Compute the exact local radius of a normalized fundamental matrix and use it to rule out an invertible horizontal power-Frobenius comparison on the entire indicated local disk. This is a new local analytic obstruction, not an obstruction to every possible Frobenius realization. No complex-to-p-adic comparison theorem, ordinary rational Hodge-vector exclusion or rank improvement is obtained. The differential equation is the earlier Picard-Fuchs equation; its interpretation for the fourfold depends on the earlier residue comparison.

## 1. Stage 185: local companion connection and valuations

Write

    theta = x*d/dx,
    L = theta^5 - x prod_(j=1)^5(theta+j/6),
    prod_(j=1)^5(T+j/6) = T^5 + sum_(k=0)^4 b_k T^k.

Fix x0=8/1331 at p=2 or x0=27/125 at p=3. In both cases v_p(x0)=3, with valuation normalized by v_p(p)=1. Work over a complete finite extension of Q_p when needed. Put u=x/x0=1+xi, so theta=u*d/du=u*d/dxi. The monic equation in theta is

    theta^5 f = sum_(k=0)^4 c_k(u) theta^k f,
    c_k(u)=x0*u*b_k/(1-x0*u).

The vector of the first five theta jets of a solution has companion connection theta Y=A(u)Y, with the four entries 1 immediately above the diagonal and bottom row c_0,...,c_4. The coefficients are analytic for |xi|_p<1. Since 1-x0*u is a unit with integral inverse power series on that disk, the valuation of each c_k(1) describes the coefficient lower bound throughout the disk; if its value is a unit after scaling, its reduction as a formal xi-series is a constant unit times u. Exact rational expansion of the five factors gives the valuations

| p | v_p(c_0(1)),...,v_p(c_4(1)) |
|---|---|
| 2 | (1,0,0,1,2) |
| 3 | (-1,-1,2,1,3) |

All radii in this note are in the relative coordinate xi, not the original x coordinate. The fundamental matrix is the unique formal Taylor solution of the first-order system normalized to the identity at xi=0. Its common radius means the minimum of the radii of its entries, i.e. convergence of the entire matrix. It need not equal the radius of every individual solution.

### 1.1. Binary place: exact radius 1/2

At p=2 the companion connection in ordinary derivative is Y'=M(u)Y with M=A/u, and M has integral Taylor coefficients in xi. Let D_0=I and D_(n+1)=D_n'+D_n M. Then the Taylor coefficient of the normalized fundamental matrix at degree n is D_n(1)/n!, where the argument 1 refers to u=1. All entries of D_n are integral power series in xi, since derivation preserves integral coefficients. The factorial formula v_p(n!)/n -> 1/(p-1) gives a common radius at least 1/2.

Modulo 2 the reduction of A is J+u K, where J is the matrix with ones immediately above the diagonal, and K has ones only in positions (4,1),(4,2) in zero-based indexing. Indeed the bottom-row reductions of c_k(1) are (0,1,1,0,0). This can also be obtained from the factorization of the Euler polynomial after multiplying the three half-integral factors by 2: modulo 2 the remaining factors are theta+1 and theta. Let overbars denote reduction. In characteristic two the operator on matrix-valued rows Delta(F)=F'+F M satisfies

    overline(Delta)^2(F)=F*(overline(M)'+overline(M)^2).

Here the second ordinary derivative vanishes on the characteristic-two formal series ring, and the two cross terms cancel. Thus, writing P(u)=overline(M)'+overline(M)^2,

    overline(D_(2k))(u)=P(u)^k.

At u=1 the matrix P is computed by

    P(1)=K+A(1)^2-A(1) modulo 2,

since M=A/u and theta A=u K. This is the matrix of the ordinary-derivative p-curvature for the row-operator convention just specified. In this convention the sign difference between a connection and its dual is immaterial for the present reduction. The explicit reduction is

    [0 1 1 0 0]
    [0 0 1 1 0]
    [0 0 0 1 1]
    [0 1 1 0 1]
    [0 0 1 1 0].

Its fifth power is nonzero (for example its first row is (0,0,1,0,1)). A five-dimensional matrix with zero some positive power would be nilpotent with fifth power zero. Hence every positive power of P(1) is nonzero. For every k>=1, at least one entry of D_(2k)(1) is a unit. Dividing by (2k)! gives coefficients with valuation -v_2((2k)!) in at least one entry at each of these indices. There are finitely many entries, so at least one entry has the limiting lower slope -1 along an infinite subsequence. Combined with the integral lower bound, Cauchy-Hadamard gives the exact common radius

    R_2=2^(-1).

This is a proof for all orders, not a numerical estimate of the first few Taylor coefficients.

### 1.2. Ternary place: exact radius 3^(-3/4)

At p=3 the same unscaled companion has two nonintegral bottom entries. Adjoin an element pi with pi^4=3, so v_3(pi)=1/4. Use the scaled jet vector

    Z=(f, pi theta f, pi^2 theta^2 f, pi^3 theta^3 f, pi^4 theta^4 f)^t.

Then pi theta Z=A_pi(u)Z, with the four superdiagonal ones and bottom entries pi^(5-k)c_k(u). These are integral Taylor series: for the five coefficients the integers 4*v_3(c_k(1))+5-k are (1,0,11,7,13). Only the entry with k=1 has valuation zero. Its reduction is 2*u since 3*c_1(1) reduces to 2 modulo 3. Thus modulo the maximal ideal the scaled companion has superdiagonal ones and bottom entry 2*u in column 1, all other bottom entries zero. The reduction of A_pi/u at u=1 is the matrix

    [0 1 0 0 0]
    [0 0 1 0 0]
    [0 0 0 1 0]
    [0 0 0 0 1]
    [0 2 0 0 0].

Call this matrix N. It satisfies N^5=2N!=0 over the residue field, so it is nonnilpotent.

In ordinary derivative the system is Z'=pi^(-1) M_pi Z, M_pi=A_pi/u. Define E_0=I and

    E_(n+1)=pi E_n' + E_n M_pi.

All E_n have integral Taylor coefficients in the valuation ring of the extension. Reduction modulo the maximal ideal kills the derivative term because pi has positive valuation. Consequently E_n(1) reduces to N^n. Every such matrix is nonzero, so some entry has valuation zero at each positive n. The degree-n Taylor coefficient matrix of the normalized fundamental solution is pi^(-n) E_n(1)/n!. Its entries have valuations at least -n/4-v_3(n!), and some entry has equality at every n. Cauchy-Hadamard and v_3(n!)/n -> 1/2 therefore give

    R_3=3^(-1/4-1/2)=3^(-3/4).

The constant change of jet basis from Y to Z is invertible over the finite coefficient extension. Normalized fundamental matrices in these bases are constant conjugates. An invertible constant basis change preserves the common convergence radius (the radius can decrease in neither direction). Hence this is also the exact common radius in the original theta basis, and the result is unchanged by further finite extensions with the same normalized valuation.

## 2. Stage 186: compare with the power pullback x -> x^p

Consider the same differential equation at x1=x0^p, with relative coordinate xi1=x/x1-1. Now v_p(x1)=3p. Its unscaled companion coefficients are integral on |xi1|_p<1. In fact exact rational expansion gives

| p | v_p of the five monic bottom coefficients at x1 |
|---|---|
| 2 | (4,3,3,4,5) |
| 3 | (5,5,8,7,9) |

As in section 1.1, the ordinary derivative system with integral coefficient matrix has its normalized fundamental matrix F1 converging at least on |xi1|_p<p^(-1/(p-1)). This estimate needs neither an arithmetic Frobenius matrix nor a nilpotent-curvature theorem.

The ordinary power map x -> x^p takes the relative coordinates to

    xi1=(1+xi)^p-1.

For |xi|_p<1, the binomial coefficients in intermediate degrees 1 through p-1 are divisible by p, so

    |xi1|_p <= max(p^(-1)|xi|_p, |xi|_p^p).

It follows that the pullback of F1 is analytic on the entire open disk

    |xi|_p < S_p = p^(-1/(p*(p-1))).

Indeed the p-th power term is strictly less than p^(-1/(p-1)), and the term p^(-1)|xi|_p is also strictly less than that bound for p=2,3. Notice

| p | source exact radius R_p | pullback guaranteed radius S_p |
|---|---|---|
| 2 | 2^(-1) | 2^(-1/2) |
| 3 | 3^(-3/4) | 3^(-1/6) |

In both cases S_p>R_p.

Here is the obstruction. Suppose there were an analytic horizontal isomorphism between the power-pullback connection and the original connection on the open relative disk of radius S_p about x0. By this we mean a matrix H(xi) of analytic functions on that disk, invertible at every point with analytic inverse, satisfying the gauge identity between the original and the pulled-back systems. In the direction from pullback to original, H maps horizontal solutions of the pullback to horizontal solutions of the original. If the isomorphism is given in the other direction, take its analytic inverse. Because the coefficient field of the original operator is rational, the elementary scalar pullback x->x^p here does not require any separate choice of semilinear action on the rational coefficients.

Then

    F0(xi)=H(xi) F1((1+xi)^p-1) H(0)^(-1)

would be a horizontal fundamental matrix for the original system, normalized to the identity at the center, analytic on the whole disk of radius S_p. Uniqueness of the formal solution at this ordinary point implies it is the very matrix whose common Taylor radius was computed in section 1. An analytic function on an origin-centered rigid open disk has a Taylor expansion at its center convergent on that disk (apply the power-series description of functions on each strictly smaller closed subdisk). This contradicts R_p<S_p.

Therefore no such analytic horizontal isomorphism exists on the disk of radius S_p, or on any larger analytic domain containing that entire disk on which the prescribed power pullback is defined. In particular a horizontal invertible Frobenius matrix on a full annulus around the modulus of x0, with its power pullback defined, would restrict to the prohibited disk, since every |xi|_p<1 has |x0*(1+xi)|_p=|x0|_p. This formulation concerns a Frobenius structure for this specific differential system, power lift, and domain. We do not claim that a general Frobenius lift must be this power map, or that a comparison matrix with different singularities or domains is impossible.

## 3. What the local obstruction does and does not settle

The earlier stages 180–184 established divergence of the particular origin-centered G-series presentations. The present computation is independent of those higher-cancellation calculations and concerns the local fundamental matrix at the target, not a linear combination of continued branch values. It prevents one proposed simple repair: transporting the whole differential module with a nonsingular analytic power-Frobenius matrix on the full indicated disk. It neither assigns a p-adic value to a divergent origin series nor proves nonexistence of a horizontal map on a smaller disk. In fact on a sufficiently small ordinary disk one can form horizontal isomorphisms from local fundamental matrices and arbitrary constant initial matrices; those are not a canonical arithmetic Frobenius realization.

The result also does not rule out:

- transport on another rigid analytic domain or with another Frobenius lift;
- semistable comparison, potentially good reduction or an arithmetic Frobenius on a different geometric model;
- the earlier good-prime crystalline calculations at p=5 and p=11 (stages 121–124), which concern different local conditions;
- a special-value theorem over the complex numbers.

No such replacement construction or comparison is supplied here. Even a canonical arithmetic comparison of the whole module would need an extra argument to transport an arbitrary ordinary rational Betti Hodge vector to the appropriate arithmetic Hodge tensor. The local radius computation is not a theorem asserting this transport. In particular the complex condition on the principal branch of stage 177 cannot be contradicted by the absence of the particular analytic power-Frobenius transport.

Research decision: the analytic power-Frobenius route in the specified neighborhoods of the bad primes now has a precise obstruction. Rather than increase the order of local series or assert an unavailable comparison, the next task should seek a comparison at good primes that genuinely controls the ordinary Betti line, or return to an archimedean special-value theorem. Neither ordinary invariant Hodge rank is determined (both remain 0 or 1). No general Hodge conjecture proof, counterexample or priority claim.

## 4. Verification

Run node audit/stage186-local-frobenius-radius.mjs from the repository root. The dependency-free script constructs the rational Euler polynomial, verifies the source and power-target coefficient valuations, binary reduction and nonzero fifth power of the curvature matrix, and the ternary scaled companion identity. Executed in the JS tool runtime: PASS, 13 counted checks (including integrality checks in modular reduction). The infinite radius proofs use the derivative recurrences and factorial valuations in section 1; the finite checks certify their matrix input, not a numerical extrapolation. The analytic comparison obstruction follows from the strict disk inclusion and uniqueness argument in section 2. No external specialization theorem, new complex period computations, full historical regression, CI run or independent expert review. Earlier period identification is an explicit dependency for the Hodge interpretation.

Files: this handoff, the exact companion audit and README summary.
