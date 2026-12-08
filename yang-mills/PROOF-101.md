# Stage 101 — low-energy winding sectors invisible to bounded local observables

Scope: actual finite periodic untwisted four-dimensional SU(2) Wilson measure mu_beta, all extents L_i>=4, rate-one link heatbath H=sum_e Q_e. All beta->infinity statements take the four extents FIXED first. We use Stage84's fixed-torus partition and regular-stratum estimates and Stage41's tilted Haar Poincare bound, not an assumed Gaussian approximation. Stage98 supplies compact spectral bands below one. This is a genuine obstruction to local completeness for the stochastic generator; it is NOT a physical mass-gap counterexample, a joint continuum limit or a claim about the all-even sector. Independent mathematical review required.

## 1. Four exact center symmetries

For direction i=0,1,2,3 and coordinate k modulo L_i, let T_i,k flip every positive direction-i link whose base coordinate x_i=k, multiplying it by the central element -I. Every elementary plaquette contains either zero or two such links. Hence the Wilson action and product Haar law are preserved. The transformations commute and square to identity. Their unitaries on L2(mu_beta) commute with each conditional expectation E_e: under the product coordinate sign change, conditioning on the complement of e is transformed into conditioning on that same complement, and the transformed law is identical. They therefore commute with H, its spectral projections and P_t.

The product T_i,k T_i,k+1 equals the vertex gauge transformation with -I on the layer x_i=k+1 and I elsewhere. Thus on gauge-invariant functions T_i,k acts identically for all k in a direction. The four seam involutions (one per direction) give sixteen orthogonal reducing subspaces labeled by chi in F2^4, on which the i-th involution has eigenvalue (-1)^chi_i. Orthogonality follows from the selfadjoint involutions; the character projectors are the averages 2^-4 sum_t (-1)^(chi dot t) T_t. A constant is in the even sector only.

A gauge-invariant function supported on a link set S is even in direction i whenever some plane normal to i has no direction-i link of S. Use that plane as the seam; it leaves the function unchanged, and all planes act equally on invariant functions. In particular any support contained in a conflict-graph ball of radius R has such an omitted plane for every i with L_i>2R+1: its link base coordinates in each direction lie within a cyclic interval of at most 2R+1 positions. The same holds for any contractible Wilson loop with even seam intersection number; in particular loops of length less than min_i L_i cannot wind.

If a local summand is not gauge invariant, average it over all vertex gauges. Gauge averaging does not add any link variables to its support, preserves mu_beta and is the orthogonal projection onto invariant functions. Its inner product with any invariant vector is therefore unchanged. Consequently every invariant nontrivial-character vector is orthogonal also to arbitrary raw local sums whose summand supports omit a plane in each direction. For the invariant Stage100 class, its canonical Haar support decomposition has supports in radius-R balls, so the same conclusion applies if min_i L_i>2R+1. Common-time evolution, finite linear combinations of times, and closed linear span do not remove this orthogonality because the center sectors reduce P_t. This is exact at every finite beta and does not require the energy estimates of Stage100. Products that create winding support are not being classified as local sums.

## 2. A nontrivial character trial with flat plateaus

For each direction i choose the straight positive winding loop at a common root and let W_i=half-trace of its ordered holonomy, in [-1,1]. It is smooth, gauge invariant, depends on L_i distinct links, and is odd under T_i,k for every k, even under the other three directions. The four chosen loops use disjoint link sets (directions differ). At any central flat orbit all W_i equal +-1, with signs determined by the four holonomies.

Use the odd C1 function on [-1,1]

    h(x)= -1                    for x<=-1/2,
          3x-4x^3               for |x|<=1/2,
          1                     for x>=1/2.

The values and first derivatives agree at the breakpoints; |h|<=1, |h'|<=3, and h'=0 outside |x|<1/2. For a nonempty character mask chi let

    F_chi(U)=prod_(i:chi_i=1) h(W_i(U)),
    A_chi={some active i has |W_i|<1/2},
    q_chi=mu_beta(A_chi),   n_chi=sum_(active i) L_i.

The trial lies in the chi sector and is centered exactly by seam symmetry. It is not zero, since it is +-1 on a neighborhood of the identity field and mu_beta has full support. On A_chi^c, |F_chi|=1; hence Var_mu(F_chi)>=1-q_chi. A unit tangent derivative of the half trace of a loop in a link traversed exactly once has norm <=1: multiplication by fixed unit quaternions is orthogonal on R^4 and the real coordinate functional has norm one. By the disjoint loop supports, for e on loop i,

    |grad_e F_chi|^2 <= 9 1_(|W_i|<1/2) <= 9 1_Achi.

For other e the gradient is zero. Smooth approximations can be used in the one-link Poincare inequality; the C1 function itself is in the required form domain by approximation on the compact smooth manifold.

## 3. An actual finite-beta Rayleigh upper from two event probabilities

Write R_e for the norm of the six-staple sum of e, 0<=R_e<=6. Conditional on the exterior the field length is beta R_e. Stage41 gives for the actual Wilson conditional law

    Var_e(F_chi) <= E_e |grad_e F_chi|^2 / max(3,beta R_e-3).

The coefficient is exterior measurable. Let p be any certified common upper on mu_beta(R_e<3) for the active loop links, and q any upper on q_chi. Put lambda_g=max(3,3 beta-3). Splitting R_e>=3 from R_e<3, then using the gradient bound,

    E_mu Var_e(F_chi) <= 9 (q/lambda_g + p/3).

The unconditional coefficient 1/3 also gives 9 q/3. Summing only active loop links yields

    E(F_chi) <= 9 n_chi min(q/3, q/lambda_g+p/3).
    Rayleigh(F_chi) <= 9 n_chi min(q/3, q/lambda_g+p/3)/(1-q),    q<1.

Independently, H has only n_chi nonzero link energy terms on this trial, each <=||F_chi||_2^2, so the quotient is <=n_chi. The code clips by this last bound and declines the ratio certificate at q=1. The probability inputs are not inferred from desired spectral values. At Stage85's beta/shape conditions one may use its actual p<=min(1,6 exp[-(7 beta/64-24 B_ent)_+]); section4 instead obtains a fixed-volume asymptotic directly from the partition lower. This is a stochastic variational UPPER, not a physical spectral lower.

## 4. Fixed-volume decay of the two probabilities

The untwisted action is S=sum_faces(1-half-trace U_p)>=0. Use the actual Stage84 estimates at fixed extents:

    Z_def >= c_L beta^(-a_L) log beta,
    a_L=(9 V-3)/2,

for all sufficiently large beta, and the unnormalized integral outside a sufficiently small fixed neighborhood of all central flat gauge orbits is O_L(beta^(-a_L)). To recall why the latter holds: choose central charts with compactly contained smaller open neighborhoods, then the remaining flat minimum set is compact and regular; finite tubular charts with positive normal Hessian give the Gaussian upper of exponent a_L. Outside the union of neighborhoods of all minima the action has a strictly positive minimum, yielding an exponential upper. This argument works for any sufficiently small fixed central neighborhood; no uniformity of chart sizes or Hessians in L is assumed.

All W_i are continuous and take only +-1 on the central flat set. Choose the fixed central neighborhood small enough that every |W_i|>1/2 on it. Then A_chi is outside that neighborhood. Dividing the actual regular/complement integral upper by the partition lower proves, simultaneously for all fifteen masks,

    q_chi <= q_all = O_L(1/log beta).

Next R_e<3 implies sum of the six incident defects =6-q_e dot A_e >=6-R_e>3 for EVERY value of q_e. (Here q_e is the unit link quaternion, not the event probability.) Therefore S>3 on that event and the unnormalized integral there is <=exp(-3 beta), since product Haar is normalized. It follows uniformly over the finitely many links at this fixed L that

    mu_beta(R_e<3) <= p_L = O_L(beta^a_L exp(-3 beta)/log beta).

These are estimates for the actual four-dimensional untwisted probability, not for the spatial ground-state slice measure. Insert them into section3. Since n_chi is fixed, lambda_g grows linearly and 1-q_all tends to one,

    inf spec(H|chi) <= Rayleigh(F_chi)
                     = O_L(1/(beta log beta)),  chi!=0.

The constants are allowed to depend on L, not beta. This is an upper; no matching lower, tunneling exponent or asymptotic coefficient is obtained. The flat valleys connecting central signs were not assumed to be separated by a positive action barrier.

## 5. Spectral consequence and exact limitation of the local strategy

For sufficiently large beta at each fixed torus the Rayleigh upper for every chi!=0 is strictly below one (indeed below any fixed positive a<1). The spectrum of H on the full invariant space in [0,a] is finite-dimensional by Stage98, which remains valid after restricting to a reducing center sector. The variational bound therefore supplies an actual eigenvalue in each nontrivial sector, rather than only a statement about trial vectors. These eigenvalues are positive: for fixed beta the Wilson density is bounded above and below relative to product Haar; if every Q_e F is zero then F is independent of every coordinate almost everywhere under Haar, and the commuting Haar coordinate averages imply it is a constant. Nontrivial sectors contain no constants. There are thus at least fifteen mutually orthogonal invariant positive-eigenvalue vectors with eigenvalues bounded above by O_L(1/(beta log beta)) as beta->infinity at fixed L.

For any fixed local radius R and a fixed torus large enough that min_i L_i>2R+1, the fifteen vectors are exactly orthogonal to the entire local-sum space described in section1 and its evolutions. They are also energy-orthogonal, since H preserves sectors. In particular a positive lower on the energy complement of that space which stays bounded away from zero as beta grows at fixed such L is FALSE. No bounded-degree improvement of Stage100 alone can eliminate these sectors. This is stronger than the kinematic incompleteness of curvature-only observables in Stage58: here the actual four-dimensional heatbath has low-lying states in every invisible sector, with a proved fixed-volume upper relying on Stage84.

It does NOT exclude a lower that decays at a useful beta-dependent rate; no estimates uniform in L were derived. Nor does it say the center-even complement is empty or gapped. Center-odd winding observables are nonlocal around a periodic direction, and the heatbath update-time spectrum is not the physical transfer spectrum. The finite-box order of limits cannot establish or refute the continuum Yang-Mills mass gap. In particular no implication about confinement, infinite-volume local vacuum excitations or all-even physical spectrum is claimed.

Next: explicitly separate the center-even complement from winding sectors and develop bounds using physical transfer or collective estimates suitable for the joint scale limit. If targeting the heatbath route, set a beta-dependent necessary target compatible with this variational obstruction; a uniform O(1) lower at fixed L is impossible for all sectors. Disconnected center-even supports remain a separate unresolved issue.

## 6. Implementation and review

winding-complement.mjs implements the exact rational Rayleigh budget for SUPPLIED certified q,p, the plateau function, all sixteen character orthogonality checks, and periodic four-dimensional plaquette/plane/winding geometry. The CLI does not estimate the unknown constants in the Stage84 asymptotic; q and p are external certified probability uppers, not outputs of a fitted model. The fixed-volume proof above is analytic and uses prior repository lemmas subject to independent review. The tests verify finite algebra and arithmetic, not Wilson spectral diagonalization or independent verification of Stage84. No novelty or formal verification claim.
