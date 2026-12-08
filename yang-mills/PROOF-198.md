# Stage 198 — uniform local gauge-charge decoupling in the exact raw and latent transfers

Scope: actual finite periodic spatial SU(2) Wilson theory with spatial periods >=4, beta>0 (beta=0 trivial independent pair), stationary ordinary temporal-gauge transfer and Gaussian bond augmentation of Stages183,191. Separate the nonphysical local gauge-charged sectors from the physical gauge-invariant sector by an explicit spatial-volume-independent transfer bound. Use the actual interacting vacuum, not the isolated kinetic approximation. Obtain collective representation damping on any independent set of vertices and transfer the result to the exact latent Markov chain. No gauge-invariant physical spectral gap is proved. Independent analytic review required.

## 1. Conditional orbit-pair factorization at independent vertices

Write X=(SU(2))^M for raw spatial links, P_raw for the actual positive ground-state normalized raw transfer on L2(mu), mu=h² Haar. Its stationary pair has joint density proportional to
    b(U)b(V) exp(beta sum_e Re(U_e V_e^-1)), b=w h.
Both b and mu are invariant under every spatial vertex gauge, not just under a simultaneous global color conjugation. The pair is invariant under the simultaneous vertex action on U,V.

Let A be a nonempty independent set of vertices of the spatial lattice graph: no edge has both endpoints in A. The local gauge group G_A is the product of independent SU(2) factors at these vertices. Its action on X is free: if it fixes all incident links of a vertex in A, then its gauge value there is identity, since the other endpoints are outside A and at identity gauge. Choose a positive outgoing edge from every selected vertex. These distinct edges have other endpoints outside A. Every field has a unique representative with these selected edges equal to I, by applying the inverse of each chosen edge value as its local gauge. Thus write U=g.u and V=k.v with u,v in this section and g,k in G_A. Product link Haar disintegrates exactly as product Haar dg times a section measure, by conditioning on the chosen links and rotating the remaining incident links. The same holds for V. Since mu is invariant, the one-slice gauge coordinates are Haar independent of the quotient coordinates. No smooth global section of the FULL vertex gauge quotient is asserted or needed.

Fix the two section configurations u,v in the stationary pair. Every nonincident edge term is independent of g,k. For an edge directed from x in A to y outside A, its contribution is Re(g_x u_e v_e^-1 k_x^-1)=Re(k_x^-1 g_x u_e v_e^-1). For an incoming edge the expression is Re(u_e g_x^-1 k_x v_e^-1), likewise linear in the relative quaternion g_x^-1 k_x after cyclic permutation and possible conjugation. Every incident edge supplies a unit quaternion coefficient. Because A is independent each edge depends on at most ONE relative gauge variable. The invariant weights b(u)b(v) do not depend on g,k. Hence the exact conditional joint law of their gauge coordinates factors across A:
    product_(x in A) [dg_x dk_x exp(H_x dot (g_x^-1 k_x))/z(|H_x|)],
where H_x is a real quaternion with |H_x|<=6 beta, the sum of six scaled unit coefficients. The convention for the dot product includes conjugation of the coefficient if needed. The normalizer z(H) is the Haar one-link tilt partition function. For each x the two marginals of this pair are uniform Haar by left/right invariance. Consequently the marginal laws of u,v in the quotient pair are exactly their original one-slice quotient marginals after integrating the other section variable; no assumption on correlations of u,v is made.

This is a factorization of local RELATIVE GAUGE ORIENTATIONS at fixed orbit pair, not a factorization of the interacting spatial field itself. It is valid uniformly in all values of the quotient coordinates and in beta.

## 2. Exact one-vertex and simultaneous charge-sector damping

For fixed H of magnitude s, the transition from g to k in the conditional pair is right multiplication by a quaternion with density proportional to exp(H dot z). This kernel is the central tilt exp(s Re z) followed or preceded by a fixed unitary group translation, since any real unit quaternion coefficient can be rotated into I by group multiplication. Thus its singular values on the Haar Peter-Weyl component of label n (representation dimension n+1) are exactly the central convolution eigenvalues
    r_n(s)=I_(n+1)(s)/I_1(s), n>=0
with the continuous s=0 convention r_0=1,r_n=0 for n>=1. We use Stage24's established one-link bound, whose elementary integration-by-parts proof gives
    r_n(s)<=exp[-n(n+2)/(2s+2n+1)]
and r_n(s)<=r_1(s)<=1/(1+3/(2s)) for n>=1, s>0.
The monotone-in-n upper and ratio inequality follow by the positive Bessel ratio product of Stage24; no new monotonicity in s need be assumed. Since s<=6 beta, the conditional centered norm is at most
    theta_beta=4 beta/(1+4 beta),
and on the label-n component the norm is at most exp[-D_n(beta)], where
    D_n(beta)=n(n+2)/(12 beta+2n+1).
At beta=0 all nonconstant gauge modes vanish under this conditional channel. Unit translations preserve every Peter-Weyl component, so the estimate does not depend on the orientation of H.

On L2(mu), the local vertex gauge representation is unitary; let R_x be its Haar averaging projection and R_{x,n} its Peter-Weyl isotypic projection. Different vertex actions commute, including when vertices share an edge (left and right multiplication commute). They all commute with P_raw by simultaneous gauge invariance of the stationary pair. In the above section coordinates the local action of the selected vertices is left translation on g. Thus a function in a specified local label subspace restricts for almost every section point to the corresponding Haar isotypic subspace of the gauge coordinates. This follows directly by applying the group projection to the section disintegration and extends by L2 continuity. The isotypic projections are orthogonal; no choice of magnetic quantum number or basis is required.

For functions f,g in the joint label sector {n_x:x in A}, condition on u,v. The operator between their Haar orientation functions is a tensor product of the kernels above. Its restricted norm is <=exp[-sum_(x in A) D_(n_x)(beta)]. Integrating the conditional bilinear estimate over the section pair and applying Cauchy-Schwarz, with the original quotient marginals from section1, proves
    |<f,P_raw g>| <= exp[-sum_(x in A) D_(n_x)(beta)] ||f|| ||g||.
This is the actual interacting transfer estimate. For a single vertex and functions in ker R_x, the same argument with the full centered Haar norm gives the sharper simple bound
    ||P_raw|ker R_x|| <= theta_beta.                    (1)
The use of common quotient marginals is essential; a pointwise tilt bound at just one fixed endpoint would not by itself prove (1).

Let Pi=product_x R_x be the full physical gauge projection. Since these are commuting orthogonal projections, their joint decomposition into ranges and kernels is orthogonal, and every summand of ker Pi has at least one x with R_x=0. The summands reduce P_raw. Equation (1) therefore gives, with NO vertex-count factor,
    ||P_raw|ker Pi|| <= theta_beta,
    I-P_raw >= [1/(1+4 beta)] I on ker Pi.               (2)
This is a bound for the nonphysical gauge-charged subspace only. The physical restriction is Pi L2(mu), where (2) asserts nothing beyond positivity. In particular physical center-odd winding observables are still invariant under all local vertex gauge transformations and are NOT removed by (2).

The simultaneous label decomposition over all vertices is the ordinary compact product-group isotypic decomposition (some sectors can be absent, for example because of the ineffective global center). On any nonempty sector with labels n_x, choose a proper vertex coloring with at most seven colors by the maximum degree six. Each color is independent. Since all D_n are nonnegative, one color carries at least one seventh of their sum; a single selected vertex can also be used. The exact interacting sector norm then satisfies
    ||P_raw|sector|| <= exp[-max(max_x D_(n_x), (1/7) sum_x D_(n_x))].       (3)
On an even spatial torus the graph is bipartite, so 1/7 can be replaced by 1/2 there. We use the universal seven-color constant in the implementation. This bound applies to gauge representation labels at VERTICES, not to the kinetic representation label of each link in Stage24. No bound on a nonconstant gauge-invariant spin network follows by inserting its edge labels into (3).

## 3. Exact latent charge decoupling and low-frequency correlations

The actual stationary Gaussian bond process Xi_t of Stage191 is Markov: given Xi_t, the raw and observation half paths to its left and right are conditionally independent by the exact likelihood factorization. The conditional law of Xi_(t+1) given Xi_t factors through X_(t+1). Hence its reversible stationary transition on L2(nu) is
    Q=J J*,
with J:L2(mu)->L2(nu), Jf=E[f(X_t)|Xi_t], using reflection to identify the two neighboring single-bond channels. The original raw transfer is P_raw=J*J as in Stage183. These statements hold on the entire raw and latent spaces before restriction. Conditional expectation and its adjoint intertwine the simultaneous spatial vertex gauge actions, so each local Haar projection and each isotypic projection is respected. On any corresponding sector the restricted operators are again the Gram pair J*J and JJ*, whose norms are equal to the squared norm of the restricted J. Therefore (1)-(3) hold with Q on the corresponding latent charged sectors as well; additional kernel directions of Q cannot worsen the upper. No gauge fixing or truncation of the latent variable is needed.

For any centered latent observable g in ker Pi_latent, stationarity and positivity give
    0<= E[conj(g(Xi_0)) g(Xi_l)] = <g,Q^|l| g>
         <= theta_beta^|l| ||g||².
The corresponding raw bound holds for gauge-charged slice observables. For the bilateral stationary susceptibility, summing the absolutely convergent bounds gives
    sum_(l in Z) <g,Q^|l| g> <= [(1+theta_beta)/(1-theta_beta)] ||g||²
                            = (1+8 beta)||g||².          (4)
The same bound controls the absolute value of the Fourier spectral density at ANY temporal frequency, including zero, by the triangle inequality. These bounds are independent of spatial volume, and are actual charged-sector low-frequency estimates, not statements about a guessed quadratic Hessian. They are for centered charged functions; their mean is automatically zero. Equation (4) is not a bound for invariant functions of the Gaussian fields.

If a is the time spacing, all nonphysical charged raw transfer energies -log(r)/a are at least
    [-log theta_beta]/a >= 1/[a(1+4 beta)].
At beta=0 those nonconstant eigenvalues are zero, with the infinite energy convention. In particular a raw spectral band with aE<1/(1+4 beta) is contained EXACTLY in the physical invariant sector, because the charged subspace is reducing and its norm is bounded by (2). The same statement holds on the latent side using Q. Along any trajectory with a beta->0 these excluded energies diverge in physical units; this includes Stage17's hypothetical UV scaling IF independently established. We do not derive that scaling.

## 4. Honest consequence for the research program

The high temporal frequency comparison of Stage197 could not distinguish nonphysical low-frequency gauge rotations from actual gauge-invariant excitations. Equations (2)-(4) now remove the entire nonphysical local charge sector uniformly in spatial volume and prove that any near-unit eigenvalue on the physically relevant scale must be gauge invariant. This is stronger than an upper on local nonphysical fluctuation probability, and does not rely on any weak-coupling bound for the full interacting vacuum.

However the gauge-invariant sector is precisely the sector where the original physical problem lives. The proof does not give a new lower for that sector, including the center-even neutral physical excitations, and does not establish a uniform physical mass gap. In particular the conditional maximal correlations of the relative gauge coordinates cannot be used to control the unresolved quotient-pair distribution of u,v; those correlations were conditioned upon, not estimated. The physically relevant next target is a collective contraction on the exact gauge-invariant quotient kernel (or its latent equivalent), not further refinement of the charged estimate. No independent Stage169 finite-physical-time contraction, Stage183 collective weighted Poincare inequality, Stage196 full augmented gap, physical scale relation, continuum existence/reconstruction, all-group extension, novelty claim or formal proof verification is obtained. All six Stage153 continuum gates remain open. Independent analytic review required, including the inherited Stage24 representation bounds.

## 5. Implementation

continuum-gauge-charge-decoupling.mjs computes exact rational conservative bounds using theta_beta and D_n, including strict physical band exclusion and the universal seven-color sector exponent. Geometry diagnostics verify independent vertex coloring and a weighted color selection on even and odd periodic extents. A finite orbit-pair model checks the conditional Haar-marginal integration principle; it is not an SU(2) spectral calculation. No actual numerical Wilson integration, continuum proof or independent analytic verification.
