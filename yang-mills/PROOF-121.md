# Stage 121 — compact global quantum model: quartic localization and center-sector splitting

Scope: an explicitly defined AUXILIARY Schrödinger operator on SU(2)^3 with round product kinetic energy and the EXACT cubic-torus global spatial commutator potential of Stage117 at Q=I. Unlike Stage64's noncompact model this includes all eight central points and all center sectors. The compact model is NOT identified with the original Wilson transfer, nor with its exact effective Hamiltonian after integrating curvature. We prove a nonperturbative confinement inequality, a fixed-sector spectral scaling limit to the Stage64 model, and a quantitative upper on the center-sector vacuum splitting using the actual compact-model ground state. No four-dimensional mass gap or continuum construction. Independent analytic review required.

## 1. Operator and symmetries

Write q_i in S^3, x_i=Im q_i in R^3, r_i=|x_i|, i=0,1,2. On normalized product Haar define the closed nonnegative round-gradient form of

    H_t=-sum_i Delta_(S^3,i) + t W,
    W=sum_(i<j)|x_i cross x_j|^2, t>0.

The Laplacian convention is the round unit sphere, negative semidefinite. On a cubic spatial lattice of side L the exact Stage117 conditional global potential at selected Q=I is S_global=2 L W. For an auxiliary kinetic coefficient b>0 and action coefficient lambda>0, the model b(-sum Delta)+lambda S_global equals b H_t at t=2 L lambda/b. This is a definition, not an actual induced kinetic coefficient. In particular no restriction of physical wavefunctions to the measure-zero Q=I family is made.

The compact elliptic operator has discrete spectrum, positivity-improving heat kernel, and a unique positive normalized ground state phi_t with energy E0(t); these follow by the compact-manifold heat kernel and bounded continuous real potential (or elliptic maximum principle). The simultaneous conjugation by SU(2) and the three independent antipodal flips q_i -> -q_i commute with H_t. The ground state is invariant under all of them. Work either on the full product or its simultaneous-conjugation singlet space. The parity characters chi in {0,1}^3 define reducing subspaces of each. Let E_(j,chi)(t) be ordered eigenvalues in a given singlet parity sector, counted from j=0 with multiplicity. Distinguish E0=E_(0,0) from E_(0,chi) for chi!=0.

## 2. A spherical uncertainty inequality, with explicit constants

Fix a unit imaginary direction and on S^3 let w be the squared sum of the two perpendicular imaginary coordinates. Then 0<=w<=1,

    |grad w|^2=4w(1-w),    Delta w=4-8w.

Indeed for each ambient coordinate x_a on the unit S^3, Delta x_a=-3 x_a and grad x_a dot grad x_b=delta_ab-x_a x_b. For k>=0 and a smooth complex f, expand the nonnegative square norm of grad f+(k/2) f grad w and integrate by parts on the compact sphere. It gives

    integral (|grad f|^2+k^2 w |f|^2)
      >= integral [ (k/2) Delta w + k^2 w - (k^2/4)|grad w|^2 ] |f|^2
       = integral [2k-4+(k w-2)^2] |f|^2
      >= (2k-4)||f||^2.

The last lower is deliberately allowed to be negative for small k. The inequality extends by form closure. For fixed q_i and the variable q_j choose the perpendicular directions to x_i (any axis if x_i=0), so |x_i cross x_j|^2=r_i^2 w. Apply the spherical inequality to the ordered-pair operator (1/4)(-Delta_j)+(t/2)|x_i cross x_j|^2, with k=sqrt(2t) r_i. Its lower is (sqrt(2t)/2) r_i-1. Sum the six ordered pairs, exactly using half of the total kinetic energy and all of the potential. Hence on the whole compact model,

    H_t >= -(1/2) sum_i Delta_i + sqrt(2t) sum_i r_i -6.       (1)

This is the compact analogue of Stage64's linear confinement, now forcing localization around EIGHT points rather than one noncompact origin. It is not a bound after subtracting the vacuum energy of the full Wilson theory.

An explicit ground upper for t>=64 follows by taking all three q_i in their positive-scalar charts q=(sqrt(1-|x|^2),x), |x|<=R=t^-1/6<=1/2. Use the product of radial trial functions (1-|x|^2/R^2)_+ and zero extension elsewhere. The round gradient form in these coordinates uses inverse metric I-xx^T<=I; normalized Haar density is (2 pi^2)^-1 (1-|x|^2)^-1/2, between the constant and twice it. The radial Euclidean denominator integral after scaling is int_0^1 (1-r^2)^2 r^2 dr=8/105 and the derivative numerator int_0^1 4r^4 dr=4/5. Thus each kinetic quotient is <=21/R^2, and t W<=3t R^4 on the support. The product trial yields

    0<=E0(t)<=66 t^(1/3).                                  (2)

The trial need not be parity invariant; the unique full ground is invariant, so (2) also bounds the even singlet vacuum.

## 3. Fixed-parity compact-to-noncompact spectral limit

Let H0=-Delta_(R^9)+W(X) be exactly the Stage64 noncompact polynomial model, W(X)=sum |X_i cross X_j|^2. It has compact resolvent by Stage64's uncertainty inequality and compact form embedding. Let e_j be its ordered simultaneous-rotation singlet eigenvalues with multiplicity, e_1>e_0. We prove for EVERY fixed j and every chi,

    lim_(t->infty) t^-1/3 E_(j,chi)(t)=e_j.                  (3)

Here the parity label acts by exchanging central charts, not by imposing inversion parity in X.

For the upper, use any finite-dimensional compactly supported smooth singlet trial subspace for H0 approaching its first j+1 form levels. Such trial spaces exist by form density and compact-group rotation averaging (radial cutoffs and convolution can be chosen rotation invariant). On one chart with all scalar coordinates positive set x_i=t^-1/6 X_i and map each trial function with the appropriate common L2 normalization. For t sufficiently large the supports lie within the disjoint central chart. Copy to the other seven charts by the antipodal flips and multiply each copy by its character sign; disjoint supports give eight equal norm and energy contributions. The resulting vectors have parity chi and are singlets. The scaled kinetic coefficient I-t^-1/3 X_i X_i^T and Haar density factors (1-t^-1/3 |X_i|^2)^-1/2 converge uniformly to the flat metric and constant on the fixed support. The scaled potential is EXACTLY W(X), since it is quartic in the imaginary coordinates. All Rayleigh forms converge uniformly on the fixed trial subspace. Min-max then gives the upper limit <=e_j.

For the lower, choose a fixed smooth partition of unity in squared cutoffs, with eight disjoint central chart cutoffs supported at r_i<1/2 for all i and equal to one for r_i<1/4 for all i in their respective sign chart, and an exterior cutoff. Choose them invariant under simultaneous conjugation and permuted by antipodal flips, with bounded gradient sums. Such cutoffs can be made from smooth functions of the squared radial coordinates and scalar-sign charts, and the remaining squared complement using a smooth angle cutoff. On the exterior support at least one r_i>=1/4. By (1), every unit vector with energy <=C t^(1/3) has

    integral sum_i (t^(1/6) r_i) |f|^2 <= (C+6t^-1/3)/sqrt(2).

Consequently its mass outside the regions with all rescaled radii bounded by R is <= (C+6t^-1/3)/(sqrt(2) R). In particular mass lost to the exterior cutoff goes to zero at fixed chart size. This holds for arbitrary vectors in the first j+1 spectral subspace, whose energy bound follows from the upper just proved. The IMS identity (expand gradients and use sum chi_l^2=1) says the sum of all localized energies equals the original energy plus at most a fixed constant times the norm squared. Discarding the nonnegative exterior energy gives the sum of the eight central energies <= original energy+O(1). The eight energies and norms of each parity eigenvector are equal by symmetry.

Select a sequence approaching the lower limit of t^-1/3 E_(j,chi), and an orthonormal basis of the first j+1 eigenvectors. Rescale their positive central chart cutoffs and multiply by sqrt(8) (also by the common chart normalization) so their limiting norms are one. On fixed rescaled balls the metric and density are uniformly comparable to Euclidean and their scaled energies give bounded H1 norms; extend by zero outside the chart. The tightness estimate above gives uniform tail control. Local Rellich compactness and a diagonal subsequence therefore yield strong L2 convergence of the rescaled vectors (one can either absorb the smooth Haar density into the rescaling, or use convergence on compact sets and the same tail bound). Orthogonality is preserved: antipodal symmetry gives exactly one eighth of each retained inner product in the positive chart, and the exterior norms vanish. The limits are rotation singlets by invariance of the coordinates, cutoffs and measure. For each fixed linear combination the weak lower semicontinuity of the gradient form on compact balls, exact quartic scaling, uniform local coefficient convergence and nonnegativity give limiting H0 energy <= liminf of its scaled central energy. Exhaust the balls by monotone convergence. IMS and the symmetry bound above show this energy is <= the chosen lower limit of t^-1/3 E_(j,chi) times its squared norm. Apply min-max to the resulting j+1 dimensional orthonormal limit space, yielding e_j no larger than that lower limit. This proves (3). All steps are at fixed nine-dimensional compact or Euclidean model dimension, not uniform in a number of additional curvature variables.

In particular the even singlet excitation gap of this auxiliary model satisfies

    (E_(1,0)(t)-E0(t))/t^(1/3) -> e_1-e_0>0.

Thus the nonlinear commutator potential genuinely produces a local quantum excitation scale in the compact global model. But (3) also shows that the lowest eigenvalues of all eight parity sectors agree at leading order. A bound on the neutral excitation gap alone cannot control the full gap. The next section gives a much sharper upper on that splitting without subtracting an arbitrary vacuum approximation.

## 4. Quantitative localization of the true compact vacuum and small odd splittings

Set z=t^(1/6). For z>=288, (2) implies 6+E0(t)<=z^3/4=sqrt(t)/4: indeed 6+66 z^2<=72 z^2<=z^3/4. On functions supported in r_i>=1/2, (1) consequently gives

    <u,(H_t-E0)u> >= (sqrt(t)/4)||u||^2.

For any real Lipschitz cutoff eta the exact ground-state multiplication identity is

    <eta phi_t,(H_t-E0)eta phi_t>=int |grad eta|^2 phi_t^2.

This follows by testing the weak ground equation against eta^2 phi_t and expanding; compactness and smoothness justify approximation by smooth cutoffs. The identity uses the actual E0 of the defined model.

Let n=floor(t^(1/4)/16)>=1. On r_i, use n consecutive linear transition cutoffs between levels 1/2+j/(4n), j=0,...,n. Each vanishes below the previous level and equals one above the next, with weak round gradient <=4n since r_i is 1-Lipschitz. Apply the last two displays to each cutoff. The mass above the next level is at most (64 n^2/sqrt(t)) times the mass above the previous one, at most 1/4 times it by the definition of n. Iteration gives, for each direction,

    int_{r_i>=3/4} phi_t^2 <= 4^-n = delta_t.               (4)

No claim about the exact tunneling asymptotic is needed.

For a nonzero character chi with k=|chi|, set eta_chi=prod_(chi_i=1) clip(2 Re q_i), clip(s)=max(-1,min(1,s)). This is a simultaneous-conjugation invariant Lipschitz function with the chosen character. Its product with phi_t belongs to that singlet sector and is orthogonal to the vacuum. Away from the union of r_i>=3/4 over the active directions, the squared product is one, so its squared norm >=1-k delta_t. In fact the derivative is supported in |Re q_i|<=1/2, which implies r_i>=sqrt(3)/2>3/4. The product gradient squared is the sum of the individual direction squared derivatives, each <=4 times this indicator. By the exact vacuum multiplication identity and Rayleigh-Ritz,

    0<=E_(0,chi)(t)-E0(t)<= 4 k delta_t/(1-k delta_t)       (5)

when the denominator is positive (as it is at the stated threshold). In particular even with the true non-Abelian global potential, this auxiliary compact Hamiltonian has a full singlet gap tending to ZERO in the unscaled dimensionless H_t units, whereas its centered even-sector excitation gap grows as t^(1/3). This is a rigorous distinction between local fluctuation confinement and global center-sector splitting within the stipulated model. It does NOT give an upper on the original Yang-Mills physical gap: the physical kinetic operator and curvature-integrated effective potential may alter the splitting, and the prefactor b can scale. No numerical value of e_j has been assumed.

## 5. Remaining obligations

The exact Stage117 potential is a useful starting point, but simply quantizing it with a round metric or claiming a positive reduced local gap would miss the compact center sectors. The present result does not derive any vacuum subtraction, kinetic metric, or effective action from the original full lattice transfer. A genuine physical proof must control integrating the broad fluctuating curvature field, the induced collective kinetic/measure terms and center-sector energies, or use a completely different actual-transfer mechanism. The full theory may have additional effects that invalidate the auxiliary small-splitting picture; the result is not a counterexample to the Clay conjecture. No nonperturbative running scale, continuum construction or positive physical mass gap. Independent analytic review required; no novelty or formal verification claim.

## 6. Implementation

compact-global-quantum.mjs implements the exact rational spherical square-completion identity, radial trial coefficient, conservative large-t localization and parity-splitting budgets. The floor fourth-root is computed by integer inequalities; the probability exponent is materialized conservatively up to 4096 bits and the uncapped exponent is recorded. Tests check finite arithmetic only, not the spectral convergence argument or actual Wilson quantum energies. The proof of (3) is analytic min-max and compactness, not numerical extrapolation.
