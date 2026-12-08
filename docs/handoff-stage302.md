# HODGE — stages 301–302: exact binary radius after projective normalization and the Cayley convergence boundary

Base: fd2a22bbb3bd6c5eb4a028409f0dd5dd9b676961. Scope: test the apparent constant binary denominator of the structure-preserving Cayley truncations from stage 300. Extend the finite check, prove an all-order statement for the projectively normalized series, and distinguish bounded output denominators from convergence of the Cayley coordinates. No ordinary invariant Hodge rank determination.

## 301. The quadratic scalar does not remove the binary analytic barrier

Keep the optimal fractional-linear parameter w of stages 296–300, with c0=27/125, c1=8/1331 and the target w=1. Write G(w)=sum A_n w^n for the normalized fundamental matrix in the moving residue frame, G(0)=I. The integer transform of stage 296 gives
    A_n=(-713)^n K_n/(279375^n n!), n>=1,
    K_n=R mod 2, R=M(1), R^2=15R,
where R has only its last row nonzero, (1,-31,90,-65,15). Here and below congruences for rational numbers integral at 2 are reductions in Z_2. Both scalar bases in the displayed formula are odd. Consequently n! A_n is integral at 2 and reduces to R for every n>=1. For n=0 the coefficient is I.

In the notation of stage 300, let B(c) be the explicit rational triangular gauge, and remove the algebraic scalar by setting
    h(w)=sqrt((1-c(w))/(1-c0)), h(0)=1,
    T(w)=h(w)G(w),
    O(w)=B(c(w)) T(w) B(c0)^(-1).
The formal scalar is rational-coefficient. Direct substitution of the optimal Mobius change gives
    h(w)^2=(1+q w)/(1+tau w),
    q=713/745, tau=50623/93125,
    q-tau=38502/93125.
Both q and tau are odd 2-adic units and (q-tau)/2 is odd. The scalar differential equation is
    h'=a(w)h,
    a(w)=(q-tau)/(2(1+qw)(1+tau w)).
This coefficient is integral in Z_2[[w]], and a(w) modulo 2 is 1/(1+w)^2, whose formal derivative is zero in characteristic two.

To prove a coefficient law at every order, define b_0(w)=1 and b_(n+1)=b_n'+a b_n. These integral series satisfy h^(n)=b_n h. Reduction modulo 2 and induction give b_n=a^n mod 2: the derivative of a^n vanishes in characteristic two. In particular b_n(0)=1 mod 2. Thus n! [w^n]h is an odd 2-adic integer for EVERY n>=0. This proof does not rely on convergence of h outside its formal disk.

By the Leibniz rule,
    n! [w^n]T = sum_(j=0)^n binom(n,j) (j! A_j) ((n-j)![w^(n-j)]h).
For n>=1 the j=0 term reduces to I and the remaining terms reduce to R times (2^n-1). Therefore
    n! [w^n]T = I+R mod 2, n>=1,
with all entries integral at 2 before reduction. Since I+R is nonzero (for example its first diagonal entry is one), the least common binary denominator of the n-th projective coefficient has EXACT exponent v2(n!), not just an upper bound. This is a new all-order result for the scalar-removed matrix. In particular the 2-adic Taylor radius of T is exactly 1/2 by Legendre's formula. Its proof identifies a different leading parity matrix from the unnormalized G, not just a comparison of numerical denominators.

The rational gauge B(c(w)) and its inverse are analytic on the open binary unit disk. Indeed c(w) has only the denominator 1+tau w and (1-c(w))/(1-c0)=(1+qw)/(1+tau w); these denominators have unit constant term and no zeros for |w|_2<1. The entries of B are rational functions with powers of 1-c as denominators, and its inverse is polynomial in the strictly triangular part because it is unit triangular. Multiplication by these rational matrices, and by the invertible constant B(c0), cannot change the radius 1/2: if either T or O extended by its Taylor series to a larger disk of radius less than one, the other would too. Hence the projectively orthogonal O has EXACT binary radius 1/2. In particular removing the determinant square root does not give a series convergent at the target w=1 over Q_2.

## 302. What bounded denominators of Cayley outputs do and do not imply

The formal Cayley coordinate C=(O-I)(O+I)^(-1) has C(0)=0, is J-skew as proved in stage 300, and has some positive binary and complex convergence radius by the local inverse theorem for power series. We can now prove a strict upper bound on its binary radius, even without locating the zeros of det(O+I):
    radius_2(C)<=1/2.

Proof. Suppose C had radius greater than 1/2. Choose a smaller closed binary disk of radius strictly between 1/2 and min(radius_2(C),1), with radius in the value group of C_2 (the completed algebraic closure of Q_2). The inverse formula O=(I-C)^(-1)(I+C) defines a meromorphic matrix there. The determinant of I-C has constant term one and so is not identically zero. On the chosen closed disk its zeros are finite counting multiplicities, by the one-variable nonarchimedean Weierstrass preparation theorem (equivalently factor the convergent series on a closed disk into its distinguished polynomial and a unit). The normalized differential equation O'=Atilde(w)O has an analytic coefficient matrix throughout the open unit disk: this follows from the original connection, the above rational gauge, and the rational logarithmic derivative h'/h=a(w). The identity continues as a meromorphic identity on the disk since it holds as a formal identity near zero; multiply by the analytic denominators to see equality of Taylor series. At any proposed pole of a meromorphic solution O, the derivative has pole order one higher than the largest pole order in the matrix (in characteristic zero its leading scalar multiple is nonzero), while Atilde O has at most the original order. Thus every proposed pole is removable. By cancellation of the finite linear factors of the distinguished denominator polynomial the resulting analytic matrix is represented by its Taylor series on the closed disk. This contradicts the exact radius of O from stage 301. This uses standard one-variable nonarchimedean analytic factorization, not a numerical inference from the first 18 coefficients.

In particular the raw series sum C_n at w=1 cannot converge 2-adically, because convergence would force C_n to tend to zero and hence radius at least one. In fact limsup ||C_n||_2^(1/n)>=2. No equality for the radius of C is claimed; extra Cayley poles may make it smaller.

There is an analogous complex upper bound radius_C(C)<=1/q=745/713. If C extended analytically to a larger disk, its rational reconstruction would make O meromorphic near the image of c=0 at w=1/q. There the gauge and h have no branch (h^2 is nonzero and finite there), while the original fundamental matrix has nontrivial unipotent monodromy, as proved in stage 292. A meromorphic germ cannot have that monodromy. This is only an upper bound; it does not prove that the complex Cayley Taylor disk contains w=1.

### Extended exact output diagnostics

Continue the original rational truncated Cayley construction, C^[n](1)=sum_(j=1)^n C_j, U_n=(I-C^[n](1))^(-1)(I+C^[n](1)), X_n=B(c1)^(-1) U_n B(c0). All n=1..18 are defined and satisfy the exact projective polarization equations of stage 300. The common reduced binary denominator exponent of X_n is still 5 for every tested n, even though the input Cayley coefficient exponents grow:
| n | binary exponent of C_n denominator | binary exponent of sum C_j denominator | binary exponent of X_n denominator | total X_n denominator digits |
|---:|---:|---:|---:|---:|
| 1 | 5 | 5 | 5 | 32 |
| 2 | 5 | 3 | 5 | 53 |
| 6 | 9 | 8 | 5 | 141 |
| 10 | 13 | 12 | 5 | 230 |
| 14 | 16 | 15 | 5 | 328 |
| 18 | 21 | 20 | 5 | 420 |
This does NOT prove the exponent 5 for all n. A rational transformation can send large p-adic inputs to bounded outputs. In fact, if all sufficiently late U_n exist and converge over Q_2 to an orthogonal matrix U with det(U+I)!=0, continuity of the inverse Cayley map implies convergence of C^[n](1), contradicting the preceding theorem. Thus a binary limit, if it exists, must be on the exceptional locus det(U+I)=0. This conditional restriction does not prove that a limit exists or exclude complex convergence to the intended endpoint. The actual scalar-removed germ itself has no binary Taylor value at w=1, and we have not constructed a different p-adic analytic continuation there.

## Verification and research boundary

Run node audit/stage302-cayley-radius.mjs. Exact rational execution in the JS runtime: 1600 counted checks PASS through order 18. The script reuses the explicit normalized connection and Gram-gauge formulas of stage 300, checks the scalar ratio, all coefficient parities through the tested order, formal orthogonality and skewness, the endpoint inverse and exact projective Gram identities, and reports actual reduced denominators. The all-order parity and radius conclusions are mathematical deductions from the identities, not extrapolated tests. The observed constant output denominator is only finite evidence, and no small complex cleared residual has been constructed. No full regression, CI, independent review or fresh verification of the historical connection/monodromy inputs. No proof of the required special-value irrationality, no determination of either marked rank, and no proof or counterexample of the Hodge conjecture.

Research decision: the Cayley transform can hide the binary growth in its rational inverse but has not removed the analytic barrier. The next viable step is a convergent complex approximation (possibly local chart subdivision or rational Pade of the ten independent coordinates), together with an actual simultaneous smallness proof; preserving polarization or bounded binary denominators alone is insufficient.
