# Stage 103 — physical transfer suppression of long bare holonomy observables

Scope: actual finite periodic spatial SU(2) Wilson theory with extents >=4, beta>=0, positive normalized PHYSICAL transfer P in stationary L2(mu) as in Stages25,27,35. Use the exact restored three-slice law and conditional color form of Stage73, and one-link representation damping of Stages04,24. This is a uniform (in surrounding volume and exterior) estimate of the physical low-band overlap of functions of one long bare loop holonomy. It is not a full spectral gap, confinement, or a continuum construction. Independent analytic review required.

## 1. Conditional convolution of the exact one-link laws

Let C be a closed oriented spatial path and W_C the ordered product of its links and inverses at the central slice V_0. Choose a set F of m>=1 links that occur exactly once in the path (either orientation), with no two sharing a spatial plaquette. Reveal the two full neighboring spatial slices V_-1,V_1, all intervening temporal links, and the central spatial links outside F; call this environment Z_F as in Stage73. Under the ACTUAL stationary three-slice measure, the conditional free link laws are independent tilted Haar with densities

    k_(h_e)(q)= exp(h_e dot q)/Z(h_e),   |h_e|<=6 beta.

The factorization follows because each affected spatial plaquette contains only one free link and each adjacent temporal plaquette has its other spatial link in a fixed slice; the vacuum factors are at the two fixed endpoints. This is not a factorization of the stationary single-slice marginal. The conditional field directions and magnitudes may be arbitrary and correlated across environments.

For H=|h_e|>0 identify the mode a_e=h_e/H with a unit quaternion. Write q=a_e X. Then h_e dot q=H s(X), where s is the real quaternion coordinate. Thus X has the central density k_H=exp(H s)/Z(H) relative to Haar. At H=0 choose any mode, with k_0=1. The law of X inverse is also k_H. The path product with its fixed intervening links and the mode factors is a product of deterministic group elements and independent central variables (or their inverses). Central probability measures commute under convolution with point masses: conjugation invariance proves delta_a*k_H=k_H*delta_a. Consequently, conditional on Z_F, the actual W_C law is a left translate of the convolution of the m central k_(H_e). The translation depends on the environment, but the sup norm of its density difference from one is unchanged.

This result includes straight winding loops: in direction i the L_i links with the other two coordinates fixed share no spatial plaquette, since the two opposite direction-i links of any such face differ in a perpendicular coordinate. All L_i can therefore be selected. For any closed path using distinct unoriented links, the spatial conflict graph degree <=12 (Stage73), so greedily color its link set with at most thirteen colors and select a largest class of size >=ceil(length/13). Repeated-link paths may use any certified conflict-independent subset of once-traversed links, but repeated occurrences cannot be counted as independent convolution factors. The loop holonomy transforms by conjugation at its base. In what follows functions of W_C are class functions, so the slice observables are physical; the density estimate itself holds in any chosen gauge and is conjugation covariant.

## 2. A length-dependent Haar density bound, all exterior values

Use normalized Haar on SU(2), Peter-Weyl labels n>=0 with dimension d_n=n+1. Stages04,24 give the character expansion

    k_H(g)=sum_(n>=0) d_n r_n(H) chi_n(g),
    r_n(H)=I_(n+1)(H)/I_1(H),  r_0=1,

with r_n(0)=0 for n>=1. For H>0 the coefficients are positive and

    r_n(H)<= exp[-n(n+2)/(2H+2n+1)].

For 0<=H<=6 beta and n>=1,

    n(n+2)/(12 beta+2n+1) >= n/(4 beta+2).

Indeed (n+2)(4 beta+2)-(12 beta+2n+1)=4 beta(n-1)+3>=0. Schur orthogonality diagonalizes the convolution: the product density has coefficients d_n prod_e r_n(H_e). This holds for arbitrary unequal field strengths. Put x=m/(4 beta+2), q=exp(-x). Since |chi_n|<=n+1, the absolute uniform series bound for the translated convolution density rho_Z is

    sup_g |rho_Z(g)-1|
       <= sum_(n>=1) (n+1)^2 q^n
       = (1+q)/(1-q)^3 - 1 = epsilon.                       (1)

The sum follows by twice differentiating the geometric series and is finite for all q<1. The character series is absolutely uniformly convergent by this same bound; uniqueness of Fourier coefficients identifies it with the convolution density. At beta=0 the exact epsilon is zero. No estimated distribution of the fields h_e is used; (1) is uniform in all environments and full surrounding volume. For beta>0 it gives a small epsilon as m/(4 beta+2) grows, and no smallness for short loops. Averaging over Z_F gives the same density bound for the actual stationary law of W_C. This uses the stationary three-slice law, not the four-dimensional fixed-circumference probabilities of Stages101–102.

## 3. Physical transfer overlap for ALL functions of the bare loop

Suppose epsilon<1. For a real or complex square-integrable class function f of W_C, write f_H for its Haar mean and v_H=Var_Haar(f)=int |f-f_H|^2 dHaar. Haar and the actual marginal are equivalent with density in [1-epsilon,1+epsilon], so their L2 domains agree and

    (1-epsilon) v_H <= Var_mu(f(W_C)) <= (1+epsilon) v_H.     (2)

This follows by taking infimum over complex or real constants of the integrated square. Set g=f(W_C)-E_mu f(W_C). Using (1) and Cauchy-Schwarz, for each environment,

    |E[f(W_C)-f_H | Z_F]| <= epsilon sqrt(v_H).

Centering this conditional mean by its actual expectation decreases its squared L2 norm, so

    ||E[g|Z_F]||_2^2 <= epsilon^2 v_H.

The environment contains the full neighboring spatial slice V_1. By the tower property and conditional L2 contraction,

    ||P g||_2^2 = ||E[g(V_0)|V_1]||_2^2
                 <= ||E[g(V_0)|Z_F]||_2^2
                 <= epsilon^2/(1-epsilon) ||g||_2^2.         (3)

The first equality uses the exact reversible physical stationary path (Stage35), not a Markov assumption for the holonomy coordinate. Alternatively Stage73's B_F<=I-P^2 and the conditional density lower give E Var(g|Z_F)>=(1-epsilon) v_H; combining with (2) yields ||P g||_2^2 <= [2 epsilon/(1+epsilon)] ||g||_2^2. Use the better bound

    v=min(1, epsilon^2/(1-epsilon), 2 epsilon/(1+epsilon)).
    ||P g||_2^2 <= v ||g||_2^2.                               (4)

At epsilon>=1 return only the trivial norm bound. The sharper quadratic order at small epsilon in (3) follows from conditional expectation rather than just conditional variance. All estimates extend from bounded class functions to L2 by truncation, using (2) and the uniform conditional density comparison. The bound holds on the entire closed centered holonomy-only space, including arbitrary functions of the squared fundamental trace (neutral) or odd functions of the trace. There is no degree cutoff and no number-of-basis-functions factor.

Let E_r be the spectral projection of the ACTUAL P onto [r,1], 0<r<=1, including the vacuum. Spectral calculus gives P^2>=r^2 E_r. Since g is centered,

    ||E_r g||_2^2 <= min(1,v/r^2) ||g||_2^2.                 (5)

This is a genuine bound on spectral WEIGHT, not an inference from the Rayleigh quotient of an observable alone. Equivalently, if Pi_C is the orthogonal conditional projection onto the centered physical holonomy-only subspace, then ||E_r Pi_C||^2=||Pi_C E_r||^2<=min(1,v/r^2). The projections need not commute with P. Every unit centered low-energy vector has at most this squared norm in the holonomy-only subspace. For the physical dimensionless deficit of a centered holonomy observable, I-P>=(I-P^2)/2 gives the elementary lower (1-v)/2 times its squared norm (also 1-sqrt(v) by Cauchy-Schwarz). At integer time k>=1, ||P^k g||<=||P g||; no claim of v^k is made since P need not preserve holonomy-only functions. Similarly (5) does not say all physical low-energy vectors vanish.

## 4. Conditional physical-scale consequence and limitations

For physical time spacing a>0, the band H_phys=-log(P)/a<=E corresponds to r=exp(-aE). Consider a sequence with a->0, beta possibly growing, bounded E, and selected loop lengths m with m/(4 beta+2)->infinity. Then (1) gives epsilon->0, and (5) proves that the projection of EVERY centered function of that bare holonomy onto the bounded physical energy band tends to zero in relative L2 norm, uniformly over such functions and surrounding volumes.

For example, for a straight winding loop around a spatial direction of physical length R=L_i a bounded away from zero, the hypothesis follows from a(1+beta)->0. It is compatible with Stage17's UNPROVED asymptotically free scale law a comparable to beta^(51/121) exp[-(3 pi^2/11) beta]; the theorem does not prove that law or fix the physical scale. More generally it only needs the length condition just stated. The neutral slow stochastic modes of Stage102 involved a different operator, a fixed finite FOUR-torus and beta->infinity at fixed winding length. No conflict with that result occurs. The new statement concerns bare holonomies at growing length in lattice units and the actual physical transfer; it does not apply to a renormalized or flowed observable involving additional link variables (a scalar rescaling of the same single-loop function does not change the normalized bound). It does not show that physical winding or neutral low-energy states are absent: these can depend on correlated extended fields or on functions of many loops. For example, a small projection onto each of many spaces does not bound the projection onto their span without a stable combined estimate. No assumption that the holonomy coordinate itself is Markov or that products of conditional means determine higher correlations has been used.

This is a concrete change in direction from the stochastic heatbath approach. A remaining target is to extend the conditional convolution and spectral projection control to families of loops and to suitable dressed/coarse observables, with a stable full-space spectral comparison; or obtain the physical gap directly through the retained-posterior form of Stage80. The full physical low-energy spectrum, scale law and continuum existence/nontriviality remain open.

## 5. Exact implementation and review

physical-holonomy-overlap.mjs computes conservative dyadic versions of (1)–(5) using q<=2^-floor(m/(4 beta+2)), valid since exp(1)>2; huge exponents are capped downward to 4096 for materialization (only weakens the bound). At beta=0 return exact Haar. It checks the damping comparison, exact series sum, finite periodic straight-loop conflict geometry, greedy independent subset size and arithmetic spectral budgets. The code accepts a supplied rational lower r on the desired spectral band threshold (using a smaller r only weakens (5)). Tests are arithmetic and geometry, not numerical Wilson spectra or independent proof verification. No novelty or formal verification claim.
