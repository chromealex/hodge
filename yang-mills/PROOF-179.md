# Stage 179 — coplanar conditional stars and an actual noncoplanar four-link barrier

Scope: actual full unfixed finite four-dimensional periodic SU(2) Wilson law, all periods >=4, beta>=0. Extend Stage178's polynomial conditional gap to a class of star-shaped blocks, then exhibit an admissible exterior of a four-link star for which the single-link conditional heatbath sum has an exponentially small gap. This is a fixed-block all-exterior obstruction, not an upper bound on the unconditioned physical transfer or on the exact retained stochastic gap. Independent analytic review required.

## 1. Conditional stars with a coplanar collection of fields

Choose a free central link q and m leaves v_1,...,v_m, 1<=m<=6, each sharing exactly one original plaquette with q. Suppose leaves share no plaquette with each other, and no plaquette contains more than two free links. Fix every other raw link. Distinct incident faces provide the following exact conditional law relative to product Haar, after an orthogonal change of each leaf quaternion:
    pi(q,v) proportional to exp(beta W(q,v)),
    W=A dot q + sum_(i=1)^m (B_i dot v_i + q dot v_i),
    |A|<=6-m, |B_i|<=5.
This follows as in Stage178 from the linear staple terms and an orthogonal bilinear form on the unique shared plaquette. The rotations absorb its orthogonal matrix into B_i. All assertions concern the actual conditional density at fixed exterior. Given q the leaves are independent. If the star conditions do not hold we do not assert this representation.

Suppose the real span of A,B_1,...,B_m has dimension <=2, and include it in a real two-plane. The q marginal is exactly proportional to exp(beta A dot q) prod_i z(beta |B_i+q|). By Stage178, writing u for the projection onto that plane, its log density on the uniform Haar disk is
    G(u)=beta A dot u+sum_i log F(beta²[1+|B_i|²+2B_i dot u]).
Stage178 proves that log F is concave, with derivative in [0,1/8]. Hence G is concave on the disk and Lipschitz with constant
    K=(6-m) beta+(5m/4) beta².
The orthogonal circle fiber is uniform. The exact weighted disk comparison and angular decomposition of Stage178 give the true marginal round-sphere Poincare inequality with constant C=800(1+K).

For the conditional expectation channel T f(q)=E[f(v_1,...,v_m)|q], differentiation in unit tangent w gives
    D_w T f=beta Cov(f, sum_i w dot v_i | q).
The conditional score variance is <=m because the leaves are independent at fixed q and each |w dot v_i|<=1. Thus |grad T f|²<=m beta² Var(f|q). Apply the q marginal Poincare bound and variance decomposition, extending from smooth tests by L2 density. The actual maximal correlation between q and the whole leaf tuple satisfies
    rho²<= C m beta²/(1+C m beta²).
The sum of the two block conditional projection deficits has gap >=1-rho by the two-range argument of Stage178. Given q, the leaf law is a product, so its whole-leaf conditional variance is bounded by the sum of leaf single-site conditional variances, by product variance tensorization. Therefore the RATE-ONE sum of all m+1 original single-site conditional deficits has gap at least
    gamma_coplanar >=1/[2(1+C m beta²)].                    (1)
This is a genuine polynomial all-function lower for the stated coplanar star, independent of the surrounding lattice. It is not a result for a generic exterior: coplanarity is an extra restriction on the effective fields, automatic for m=1, not for m>=2. We now show that an unrestricted extension fails already at m=3.

## 2. Realizable noncoplanar four-link exterior

Use x-directed links based on one fixed x plane, and let y denote the other three base coordinates (two spatial coordinates and Euclidean time, if x is spatial). Choose the central free x-link at y=0 and three free parallel leaves at y=e_i, i=1,2,3. Set all transverse-direction links to I. All six incident plaquette traces for an x-link are now the dot products with its six nearest transverse x-neighbors, since the two transverse factors of each face are I. The leaves share no face, but each shares exactly one with the center. For this construction take all periods >=4, so the neighbor sets listed below have the asserted distinct coordinates even at seams.

Fix the three shared diagonal x-links at e_i+e_j, i<j, equal to I. For leaf i its remaining three noncentral exterior neighbors are at 2e_i and e_i-e_j for j!=i; these three positions are private to that leaf, and none is a negative neighbor of the center. Choose their unit quaternion values to sum to (3/4) J_i-2 I, where J_1,J_2,J_3 are an orthonormal imaginary-quaternion basis. Such a sum is possible because its length is sqrt(73)/4<3. For completeness any vector of length R<=3 in R^4 is a sum of three unit vectors: take one vector along its direction (arbitrary when R=0), and two symmetric vectors with projection (R-1)/2 along that direction and canceling perpendicular parts. Choose the three negative neighbors of the center at -e_i to sum to -(3/5) sum_i J_i, whose length is 3 sqrt(3)/5<3. All other frozen x-links may be set I. This specifies actual exterior SU(2) links, not abstract unconstrained staple fields.

The true conditional log weight has the star form of section1 with m=3,
    B_i=(3/4) J_i,  A=-(3/5) sum_i J_i.
These fields span three dimensions; the remaining direction is the real quaternion axis. The construction is allowed by every original plaquette factor, including those not meeting any free link (they are constants in the conditional density). It also works in a sufficiently large restored stationary finite window with the four free links in its interior, by the same original conditional formula, but we need only the finite cyclic version.

## 3. Exact two wells and action separation

Write q=x I+sum_i u_i J_i with x²+|u|²=1. Maximizing over the leaves at fixed q gives
    W(q,v)<=g(u)=sum_i [sqrt(25/16+(3/2)u_i)-(3/5)u_i].
The scalar function on [-1,1] in brackets has derivative zero at zero. Its second derivative equals -(9/16)/(25/16+(3/2)u)^(3/2), which is at most -36/343 (the denominator is at most (7/4)^3). Consequently
    g(u)<=15/4-(18/343)|u|²<=15/4-|u|²/20.
The exact maximum is 15/4, attained only at u=0, q=+I or -I, and all leaves v_i=(q+B_i)/|q+B_i|=+-(4/5)I+(3/5)J_i with the common sign. The joint density is invariant under simultaneous reflection of the real coordinates of q and all v_i, since A and B_i are imaginary and all dot products are unchanged. This is an exact two-well conditional law on the actual four free SU(2) links.

Let H(v)=A+sum_i v_i be the unscaled center conditional field. Its real part is H_0=sum_i Re v_i. At either maximum H_0=+-(12/5), matching the sign of q's real part. Define D={x H_0<=0}, including zero values. We prove that W<=15/4-1/64 on D.

If |x|<=1/2, then |u|²>=3/4, and the previous bound gives loss >=3/80>1/64. Otherwise all optimal leaves v_i^*=(q+B_i)/|q+B_i| have real part of the sign of x with magnitude >=(1/2)/(7/4)=2/7. If x H_0<=0, at least one leaf has real part of the opposite sign or zero, so |v_i-v_i^*|>=2/7. Its loss compared to the optimal leaf is exactly
    |q+B_i| (1-v_i dot v_i^*) = |q+B_i| |v_i-v_i^*|²/2
                             >=(1/2)(2/7)^2/2=1/49.
Here |q+B_i|>=|x|>1/2. All other losses are nonnegative. This proves the claimed uniform separation on D; it does not rely on an approximation near a minimum.

## 4. Exponentially small conditional heatbath gap

Write Z for the normalized-Haar partition integral of the free four links, with the frozen-factor constants removed. Each free raw link belongs to six original faces. In a product of chord caps of radius h=1/3072 around either specified maximizing configuration, the sum W of the affected traces differs from its maximum by at most 24 h=1/128, by replacing factors one at a time (unit quaternion multiplication is an isometry). Each cap has Haar probability >=h³/8 by Stage18. Consequently
    Z >= (h³/8)^4 exp(beta(15/4-1/128)).
The preceding bound on D gives
    pi(D) <= (8/h³)^4 exp(-beta/128).                     (2)
This uses a small product neighborhood only for the denominator and an all-field energy separation for the numerator; no assertion about actual probability of the specified exterior in the unconstrained measure is made.

Use f(q)=sign(Re q), with any convention at zero. The equator has zero probability because the conditional measure is smooth and positive. Reflection symmetry gives E_pi f=0 and Var_pi f=1. Every leaf single-site conditional variance of f vanishes. For the center update, predict f by sign(H_0(v)), using any value +/-1 at zero. Its squared prediction error is bounded by 4 1_D. By conditional variance minimization,
    gamma_star <= E_pi Var(f|all leaves)
               <= 4 pi(D)
               <= 4(8/h³)^4 exp(-beta/128).             (3)
This is a true stochastic Rayleigh upper on the sum of rate-one single-link conditional deficits. It also holds for the space of tests obtained by restricting globally gauge-invariant observables to this fixed exterior: choose the loop starting with the center x-link, follow transverse links at its target to the diagonal e_1+e_2, return via the inverse frozen diagonal x-link (I), and return to the center base by transverse links. Its half trace equals Re q for every free configuration at the given exterior. The sign of this trace is a global invariant observable and restricts exactly to f. No gauge-dependent test is needed for this conditional upper. We do not assert a global neutral-sector upper for the original unrestricted law, or a full stochastic gap upper obtained by concentrating a test on this exterior without paying the cost of changing the exterior.

For every fixed C>0 and power p>=0, the upper (3) is smaller than C beta^-p for all sufficiently large beta. Thus an unrestricted all-exterior polynomial LOWER for even this four-link block is impossible. The polynomial two-link result of Stage178 is consistent with this example. The exact center and leaf interaction graph is a tree, so tree geometry alone cannot prevent an energy barrier with multiple external field directions. This is stronger than observing that a three-dimensional projected Haar density loses log concavity: the actual obstruction is a conditional spectral upper in the original Wilson model.

## 5. Research decision

Equation (1) is a real extension of the two-link theorem to coplanar stars. Equation (3) proves that a naive extension to arbitrary exterior stars cannot work, even before spatial volume grows. A uniform local polynomial lower for every block/exterior is therefore the wrong next target. A useful next result would need to control the contribution of the adverse environments to the ACTUAL collective energy, or choose updates that move those exterior fields jointly. In particular a small probability of the exterior cannot simply be substituted for an energy-weighted estimate for arbitrary L2 states (Stages96–100). The present construction provides no actual rarity estimate for those environments, or comparison to the full retained heatbath gamma of Stage176. It gives no independent weak-coupling bound uniform in spatial volume, no physical scale theorem or continuum reconstruction. All global Stage153 gates remain open. No novelty or formal verification claim. Independent analytic review required.

## 6. Implementation

continuum-star-polynomial-obstruction.mjs computes exact rational coplanar star bounds, verifies the periodic geometry of the actual four-link exterior and the algebraic norm and energy budgets, and gives a conservative dyadic upper for (3): since h^-1<2^12, 4(8/h³)^4<=2^158 and exp(-beta/128)<=2^-floor(beta/128). The exponent is kept symbolic when large. The program does not integrate Wilson fields or independently verify the analytic bounds. Its upper is for the prescribed conditional star only, not for a physical spectrum.
