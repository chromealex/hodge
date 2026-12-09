# Magnetic twisted fibre flow: exact reducibility threshold and a nonlinear diffusive basin

Baseline 4e61ccf7a8b1e4cafb3ed90adf904bcd05ed7f76, 2026-12-09.
This follows FROZEN-COVARIANT-DIFFUSION.md. Instead of retaining the diverging ultraviolet pinning of the frozen fine connection, we investigate the actual evolution of the compact part of a connection. We prove an exact classical energy threshold for reducibility on a magnetically twisted two-dimensional lattice fibre, a uniform physical-scale covariant coercivity estimate below that threshold, and an exact nonlinear exponential relaxation theorem for fibre-only Wilson gradient flow. The results are deterministic and nonperturbative, with a separate original-Wilson probability estimate showing that the raw ensemble does NOT start in this basin at logarithmic tuning. We do not prove entry into the basin at bounded physical flow time, the quantum mass gap, or any of the six historical independent gates.

## 1. Setup and the topological holonomy estimate

On the compact two-dimensional torus (Z/NZ)^2, N>=4, take periodic SU(2) links U_1(x), U_2(x), x=(i,j). Use the magnetic plaquette sign sigma_p=-1 at the corner p=(N-1,N-1) and +1 elsewhere, so the product of signs on the fibre is -1. This is the plaquette-sign convention of the fixed-N preprint inspected in TWISTED-COMPACTIFICATION-INVESTIGATION.md. It also describes the spatial compact fibres of the original three-dimensional slice when the remaining spatial direction is an ordinary base direction. The normalized plaquette holonomy is

    Q(x) = sigma_x U_1(x) U_2(x+e_1) U_1(x+e_2)^(-1) U_2(x)^(-1).

Use the unit-quaternion norm and the round S^3 metric; write d_x=1-Re Q(x), alpha_x=arccos(Re Q(x)) in [0,pi], n=N^2, and S=sum_x d_x. No beta factor is included in S or its gradient-flow normalization.

Let W_1(o),W_2(o) be the two positive fundamental winding products based at any site o. Cutting the torus into its lifted N-by-N square gives the exact boundary identity: the commutator

    C(o)=W_1(o) W_2(o) W_1(o)^(-1) W_2(o)^(-1)

is a product of the n elementary plaquette holonomies, each conjugated by an appropriate path from the root (equivalently, one can orient the square oppositely and invert the boundary product). One way to establish this identity is to grow the square by one face at a time: insert its boundary at the shared oriented edge, cancel the opposite shared edges, and conjugate the new face to the fixed base by the preceding boundary path. The row-by-row ordering of the square yields the full oriented outer boundary after all interior edges cancel. On the periodic lift its four sides are exactly the two winding products and their inverses. Correcting every face by the central sign multiplies this product by -1, independently of the ordering and transports. The round group distance dist is bi-invariant and dist(I,Q(x))=alpha_x. Triangle inequality therefore gives, at every root,

    dist(C(o),-I) <= sum_x alpha_x.                     (1)

This uses the total magnetic flux, not a local linearization or a near-flat gauge.

Define the threshold

    S_*(N)=n [1-cos(pi/n)].

For any fixed 0<theta<1, suppose S<=theta S_*(N). Since N>=4, S_*<pi^2/(2n)<1, so every alpha_x lies in [0,pi/2). On this interval 1-cos is convex. Jensen's inequality, and convexity of arcsin on [0,1] with arcsin(0)=0, give

    sum_x alpha_x <= n arccos(1-S/n)
      <= 2n arcsin(sqrt(theta) sin(pi/(2n)))
      <= pi sqrt(theta).                               (2)

The same Jensen argument at theta=1 holds when S<=S_*. Thus below S_* the winding commutator cannot be the identity. More quantitatively (1)-(2) imply

    dist(I,C(o)) >= pi (1-sqrt(theta)).

All estimates hold at every site o without requiring both winding products to be near specified fixed axes in an arbitrary gauge.

## 2. Uniform auxiliary covariant gap and exact sharp threshold for a kernel

Let L_U be the adjoint connection Laplacian on the compact fibre, with form on imaginary quaternion site fields psi

    <psi,L_U psi> = sum_(x,i=1,2) |psi(x)-Ad_(U_i(x)) psi(x+e_i)|^2.

Under vertex gauges it is orthogonally conjugate. Write W_i(o)=a_i+v_i with imaginary v_i. For SU(2) quaternion multiplication,

    Re C(o)=1-2 |v_1 cross v_2|^2.

For example, C+I=(W_1 W_2+W_2 W_1) W_1^(-1) W_2^(-1), and the difference of the two products is twice their imaginary cross product. Combining the commutator scalar identity with (1)-(2) gives

    D=|v_1 cross v_2|^2 >= cos^2(pi sqrt(theta)/2).

For every imaginary z, |(Ad_W-I)z|^2=4|Im W cross z|^2. The smallest eigenvalue of the sum of these two cross-product quadratic forms before multiplying by 4 equals the smaller eigenvalue of the two-vector Gram matrix, with determinant D and trace T=|v_1|^2+|v_2|^2<=2. It is (T-sqrt(T^2-4D))/2, which is decreasing in T at fixed D, hence at least 1-sqrt(1-D). Consequently, defining

    gamma(theta)=4[1-sin(pi sqrt(theta)/2)] > 0,

we have at every root

    sum_(i=1,2) |(Ad_(W_i(o))-I) psi(o)|^2
                         >= gamma(theta) |psi(o)|^2.   (3)

Telescoping the covariant differences around each length-N winding and applying Cauchy-Schwarz bounds the corresponding left term by N times the residual-square sum on its loop. Sum over all roots of the fibre. Each direction-i link is counted in exactly N winding loops in direction i. Thus

    <psi,L_U psi> >= gamma(theta)/N^2 ||psi||^2.         (4)

There is no volume or gauge-chart constant other than N^2. For a three-dimensional spatial lattice with these compact fibres, if every fibre has S<=theta S_*(N), summing (4) over the base and adding the nonnegative base-direction energies proves the same lower for the full spatial adjoint Laplacian. This is an auxiliary classical connection operator, not the physical transfer Hamiltonian.

The threshold S_* has an exact variational meaning: it is the minimum S among fibre configurations with a nonzero covariantly constant adjoint vector, i.e. ker L_U nontrivial. Indeed such a vector has constant nonzero norm by parallel transport and both winding holonomies fix its direction at the root. The stabilizer in SU(2) of a nonzero imaginary quaternion under conjugation is its common U(1) subgroup; the two winding holonomies then commute. Consequently C=I, and (1) requires sum alpha_x>=pi, which is impossible for S<S_* by (2).

The bound is attained. Put vartheta=pi/N^2, fix a unit imaginary quaternion J, and take

    U_1(i,j)=exp(vartheta j J),
    U_2(i,j)=I for j<N-1,
    U_2(i,N-1)=exp(-vartheta N i J).

For j<N-1 the raw plaquette is exp(-vartheta J). On the last row the same holds away from the corner by cancellation of the two wrapping U_2 values. At the corner it is exp(vartheta(N^2-1)J)=-exp(-vartheta J). Thus every corrected plaquette equals exp(-vartheta J), and S=S_*. All links commute with J, so the constant adjoint site field J belongs to ker L_U. Hence exactly

    inf { S(U): ker L_U is nontrivial } = S_*(N).       (5)

The infimum is a minimum, explicitly attained above. In particular S_*(N)~pi^2/(2 N^2). This is a sharp reducibility threshold in the stated normalized action, not an energy threshold for the quantum gauge-field Hilbert space.

## 3. Exact nonlinear fibre-only gradient relaxation

Consider the round product-metric negative gradient flow of S on this two-dimensional fibre. It is a smooth complete flow at every finite N. This is a different operation from evolving the full three-dimensional spatial Wilson action: it omits the mixed plaquettes with the base direction. It can be applied independently to all spatial compact fibres as a slice-local gauge-equivariant preprocessing step.

Let F(x)=Im Q(x). We now identify the exact nonlinear gradient in left multiplication coordinates. For a unit imaginary tangent X, varying U_i(x) by exp(tX) U_i(x), the two incident face derivatives of S have opposite signs after parallel transport to x. Explicitly,

    grad_1 S(x)=F(x)-Ad_(U_2(x-e_2)^(-1)) F(x-e_2),
    grad_2 S(x)=Ad_(U_1(x-e_1)^(-1)) F(x-e_1)-F(x).

To check the first formula, the face based at x starts with U_1(x), while the face based at x-e_2 has the inverse U_1(x)^(-1) followed by U_2(x-e_2)^(-1). Cyclic permutation of its scalar trace transports its corrected plaquette by U_2(x-e_2)^(-1); the derivative of the inverse has the opposite sign. The second formula follows by using the inverse U_2(x) in the face at x and the positive U_2(x) in the face at x-e_1. Central signs do not affect the transport identity. Reindexing the two sums and using adjoint isometry proves the exact identity

    ||grad S||^2 = <F,L_U F>.                           (6)

It holds at every configuration, without an expansion in the coupling, the plaquette angles, or the flow time. The elementary covariant plaquette-force identity is standard; the point here is its combination with the flux-dependent estimate (4).

If S(0)<=theta S_*(N), action dissipation S'=-||grad S||^2 makes that entire sublevel invariant for the fibre-only flow. At every later time use (4),(6) and

    ||F||^2=sum_x d_x(2-d_x) >= (2-S(0)) S.

In particular 2-S(0)>=1. This gives the uniform nonlinear estimate

    S(s) <= S(0) exp[-gamma(theta) s/N^2],  s>=0.       (7)

Every trajectory in the stated sublevel converges to a corrected-flat connection, not just to an arbitrary critical point. Indeed at positive action, (4),(6) give ||grad S||>=sqrt(gamma(theta) S)/N. Integrate along the action-decreasing trajectory:

    int_s^infinity ||grad S(U(t))|| dt
        <= 2 N sqrt(S(s)/gamma(theta)).

If it hits zero action earlier it remains there; otherwise the same inequality follows by substitution of dS/dt=-||grad S||^2 and taking the limit. The total remaining path length is finite, so the trajectory is Cauchy in the compact product metric and its limit has zero action by (7). The distance to the limit is at most this remaining length. On each closed sublevel with theta<1 the convergence is uniform in initial configuration at fixed N; the limiting map is continuous there and gauge equivariant by uniqueness of the finite-time flow. It fixes the flat set, and the flow extended to infinite time is a deformation retraction of this sublevel onto the corrected-flat set.

The commuting field that attains (5) has F(x)=-sin(vartheta) J everywhere, so grad S=0 by (6) (or the explicit derivatives). It remains stationary at the threshold. In particular exponential relaxation of every field with S<=S_* is false. Extending the same connection identically along the spatial base and taking identity base links makes every mixed plaquette trivial; it is also a stationary configuration of the full corrected spatial Wilson flow. It has a covariantly constant color direction. This exact example does not show that the stationary field is a stable minimum, or that its neighborhood has nonnegligible probability after physical flow time.

At spacing a, compact physical size L=aN and physical diffusion time sigma=a^2 s, (7) reads S(s)/S(0)<=exp[-gamma(theta) sigma/L^2]. Thus the relaxation rate in the basin is a fixed physical-scale statement, uniform in refinement at fixed L; it does not rely on the divergent frozen ultraviolet inverse scale of FROZEN-COVARIANT-DIFFUSION.md.

## 4. Simultaneous evolving color field

For any evolving connection U(s), define the auxiliary adjoint heat propagation by

    d psi/ds=-L_(U(s)) psi.

It is a finite-dimensional time-dependent linear differential equation. Since each L is nonnegative, the norm is nonincreasing without assuming that operators at different times commute. Suppose on a measurable set G of times in [0,T] every compact fibre of the spatial configuration satisfies the above sublevel condition. Use (4) at those times, and the trivial nonnegative form elsewhere. The exact differential norm identity yields

    ||psi(T)|| <= exp[-gamma(theta) |G|/N^2] ||psi(0)||. (8)

This includes independent compact fibre relaxation when all fibres start below threshold, in which case G=[0,T]. For full spatial Wilson gradient flow, the separate fibre actions need not be monotone because of the mixed plaquettes. We do not replace that full flow by independent fibres in a statement about its evolution. Nor do we prove a lower bound on |G| for it. Equation (8) concerns the colored auxiliary field only and is an upper on its norm, not a relative observation estimate or a lower on the spectrum of the gauge-field quantum Hamiltonian.

## 5. Actual original Wilson ensemble: raw basin entry is not available

To assess whether the basin condition is an input we already have, use the actual stationary finite spatial Wilson slice and restored neighboring slices as in FROZEN-COVARIANT-DIFFUSION.md, with the magnetic signs. Fix one compact fibre. Select all positive direction-1 links at i=0,...,N-1 and rows j=0,2,...,2(floor(N/2)-1). Distinct selected rows have periodic separation at least two, and distinct links on a single row are collinear. No two selected links share an original spatial or temporal plaquette; no link selected in this one fibre has a selected opposite link in a mixed face. Select their based (1,2) plaquettes, each of which contains exactly its own private link. There are m=N floor(N/2)>=N^2/3 such faces.

Given every other link in the restored three-slice path, their corrected plaquette variables are independent orthogonal transforms of tilted-Haar variables, fields bounded by 6 beta. The inherited elementary cap estimate of Stage164 and FROZEN-COVARIANT-DIFFUSION.md bounds the normalized density by D_beta=16(1+6 beta)^(3/2), uniformly in the exterior. A Haar chord cap of radius h<=1/2 has probability <=h^3.

If the raw fibre lies in S<=theta S_*, at least ceil(m/2) of the selected faces have defects <=2 theta S_*/m<=3 pi^2/N^4. Their corrected chord radii are <=sqrt(6) pi/N^2<=1/2 for N>=4. Put

    u=min(1,D_beta (sqrt(6) pi/N^2)^3).

The union bound over subsets of selected faces, followed by averaging over the exterior, proves

    Pr_mu(S<=theta S_* | X_1)
        <= min(1,2^m u^ceil(m/2)),                      (9)

where X_1 denotes the neighboring physical orbit. This is conditional on the actual stationary path, not a free or independent-plaquette model of the full fibre. The original beta=O(log N) sequence makes u=O((1+log N)^(3/2)/N^6), so the probability is at most exp[-c N^2 log N] for all sufficiently large N and some c>0. The same bound transfers to the weight of normalized states in a physical transfer band [r,1] with the inherited rare-event compression, at an additional factor 1/r capped at one.

Equation (9) is a statement about the RAW original ensemble. It is not a bound for the preimage of this sublevel under a long fibre-only or full Wilson flow. The exact decrease proved in (7) starts once the trajectory is below threshold; it provides no estimate of the time to get there from rough raw data. The previous all-field force dissipation estimates control integrals of the action gradient, not passage below S_*. The exact stationary configuration at S_* demonstrates why a deterministic implication from small force and small absolute action to entry is invalid. No assertion about its actual probabilistic relevance is made.

A useful next result would require, for example, a uniform original-measure bound on failing to reach a sublevel S<=theta S_* by some time s of order N^2, as well as controlled physical-state retention and a collective effective-law estimate. Neither is proved. Even the rate in (8) is proportional to L^-2 and cannot by itself yield a positive limit as the compact directions are decompactified.

## 6. Review, diagnostics and research decision

Related literature: T. Misumi, Glueball bound state and mass gap at weak coupling in SU(2) lattice gauge theory on R^2 x T^2 with 't Hooft flux, arXiv:2612.00849v1, https://arxiv.org/abs/2612.00849 (fixed-N scope; previously examined in this project). The covariant plaquette-force formulas are standard, e.g. A. Ramos and S. Sint, Symanzik improvement of the gradient flow in lattice gauge theories, Eur. Phys. J. C 76, 15 (2016), https://doi.org/10.1140/epjc/s10052-015-3831-9. Classical parabolic energy-gap/deformation-retraction results are studied by A. Dayaprema and A. Waldron, Parabolic Gap Theorems for the Yang-Mills Energy, 2026, https://doi.org/10.1007/s11040-026-09549-z. We inspected the public descriptions/excerpts, not their complete proofs; the latter work concerns different continuum geometries. We did not establish priority for the precise lattice threshold and its application here.

Direct finite arithmetic diagnostics in the JS execution environment (not a Wilson integration): the explicit attaining field was checked at N=4,5,8,17, with maximal corrected-plaquette chord error below 5e-16 and action discrepancy below 3e-15. The two left-gradient formulas and (6) were checked at one deterministic noncommuting N=5 configuration: maximum central finite-difference derivative discrepancy below 2e-10 at step 1e-5, and discrepancy of the two squared-gradient expressions below 3e-14. These floating-point consistency checks are not independent mathematical proof verification, a full test suite, or a numerical mass measurement.

The candidate substantive contribution here is the sharp classical threshold (5) and the uniform nonlinear basin estimate (7), with proof using exact magnetic holonomy and covariant gradients. It addresses relaxation inside a basin without assuming a globally small coordinate chart, but the original ensemble is initially outside that basin with overwhelming probability. We have not proved entry at the physical scale or any uniform bound on the actual interacting quantum spectrum. No new numbered milestone, certified originality, independent correctness review, or closed historical continuum obligation. The strict infrared inequality on the reconstructed theory remains open.
