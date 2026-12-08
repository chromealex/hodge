# Stage 213 — weak-curvature Abelian critical classification and a local central-flux instability test

Scope: actual spatial SU(2) Wilson action S=sum_p(1-Re U_p), product round metric, periodic three-dimensional lattice with each spatial period >=4. First prove an all-field necessary condition for a positive semidefinite Hessian and exclude every nonflat configuration whose plaquette holonomies are central. Separately classify critical fields that are gauge-equivalent to a common U(1) subgroup and whose principal plaquette angles are strictly inside (-pi/3,pi/3). Derive a quantitative curl/force comparison in that chamber, including a classical diffusive decay estimate conditional on remaining in the chamber. No classification of general non-Abelian critical points, statistical smoothing theorem or physical gap. Independent analytic review required.

## 1. An all-field local negative direction

Fix one elementary spatial plaquette p. On its four distinct links choose tangent vectors of norm one, and zero tangents on all other links, so that their four transported imaginary quaternion insertions at the end of the ordered plaquette product all equal the same unit imaginary quaternion J. This is possible independently on each of the four links by the unitary adjoint transports and orientation signs of Stage52. Along the product geodesic, the plaquette holonomy is consequently U_p exp(4t J), and its defect second derivative is 16 s_p, s_p=Re U_p. There is no commutator term for this choice. Each other plaquette q sharing a link with p shares exactly ONE link on this periodic geometry (periods at least four); it has defect second derivative s_q because its one moving link is a unit-speed round geodesic and the scalar trace is linear in that quaternion or its conjugate. There are twelve such distinct q, as each of four links has three other incident spatial plaquettes. All other faces are fixed. The total tangent squared norm is four. Thus
    lambda_min(Hess S(U)) <= [16 s_p + sum_(q shares link with p, q!=p) s_q]/4
                          <= 4 s_p + 3.                    (1)
This is intrinsic at every field, not just critical fields; the tangent may depend on the background. In particular any field with nonnegative Hessian must have s_p>=-3/4 at every p and satisfy the stronger twelve-neighbor inequality. If a plaquette is -I then the Hessian has a negative eigenvalue <=-1, independently of the volume. When all plaquettes are central (+/-I), all first derivatives vanish because an imaginary insertion into a central holonomy has zero real part. Therefore a critical central-plaquette field is second-order nonnegative if and only if all plaquettes are +I. The converse follows from nonnegativity of the action and S=0. This argument does not require the raw links themselves to be central. It covers center-valued curvature configurations with possible arbitrary holonomies, and excludes their nonflat members as candidates for stable gradient-flow limits.

In particular Stage212, at each fixed finite lattice and beta, implies almost-sure avoidance of all nonflat central-curvature critical points as limits of the original Wilson initial fields. It also implies vanishing terminal probability for the event min_p s_p(Phi_t U)<=-7/8: (1) gives lambda_min<=-1/2 there. This is a fixed-lattice conclusion, not a rate at growing volume or fixed physical diffusion time.

## 2. Abelian plaquette cochains and quantized periods

Suppose a field can be transformed by vertex gauges so all links belong to one common subgroup exp(J A), J a fixed unit imaginary quaternion. Work in that gauge, with oriented plaquette holonomies exp(J theta_p) and principal real angles theta_p in (-pi,pi]. Use the ordinary real cochain differential d_1 from oriented links to plaquettes, and d_2 from plaquettes to cubes. The angles are a real two-cochain with the indicated orientations.

Assume |theta_p|<pi/3 on every spatial face. The Abelian cube Bianchi identity is the product of six oriented plaquettes equal to I, so d_2 theta is a multiple of 2pi on each cube. Its absolute value is strictly less than six times pi/3=2pi. Hence d_2 theta=0 as a REAL cochain. The sum of theta over any coordinate two-torus in directions i,j is 2pi n_ij with integer n_ij, because the product of all its plaquette holonomies telescopes to I. Closedness makes n_ij independent of the third-coordinate location, by summing the real cube identity in the slab between adjacent such tori. Define the constant oriented two-cochain bar_theta with components
    bar_theta_ij=2pi n_ij/(L_i L_j).
Each component equals the spatial mean of the corresponding theta and therefore also lies strictly inside (-pi/3,pi/3).

The difference theta-bar_theta is closed and has zero mean in every orientation. It is an exact real two-cochain d_1 A for some real periodic one-cochain A. Here is a quantitative version without choosing any nonlinear gauge. In Fourier coordinates on the periodic cubic complex, let k be a discrete momentum, and z_i=exp(2pi i k_i/L_i)-1. With cochains stored at base vertices, the coboundary on this mode is wedge multiplication by z. Its adjoint is contraction by conjugate z. The elementary exterior algebra identity
    d d* + d* d = |z|² I
holds on all degrees; it follows by expanding wedge and contraction on the coordinate exterior basis. For every nonzero mode of a closed two-cochain b, take A=d_1* b/|z|², giving d_1 A=b and ||A||²=||b||²/|z|² on that mode. The zero mode of b=theta-bar_theta vanishes. The reality condition on Fourier coefficients is preserved by these real cochain operators. With L=max L_i and sin(pi/L_i)>=2/L_i by concavity of sine on [0,pi/2], every nonzero mode satisfies |z|²>=16/L². Parseval yields a real primitive with
    ||A|| <= (L/4) ||theta-bar_theta||.                    (2)
This is only the ordinary Abelian cochain statement; it is not an assertion about a non-Abelian logarithm or a globally smooth gauge section.

## 3. Exact classification in the convex Abelian chamber

The first variation along Abelian link angles is d_1* sin(theta), where sine is applied componentwise. In a common commuting gauge, all transverse quaternion directions have zero first variation: an imaginary insertion perpendicular to J has zero scalar part when multiplied by any subgroup holonomy. Thus a field of this type is a critical point of the FULL SU(2) action exactly when d_1* sin(theta)=0.

For theta and bar_theta in the chamber, the derivative of sine is >=1/2 along the intervening segment. The constant cochain sin(bar_theta) has zero adjoint coboundary. Using (2),
    (1/2)||theta-bar_theta||²
       <= <theta-bar_theta,sin(theta)-sin(bar_theta)>
        = <A,d_1* sin(theta)>
       <= (L/4)||theta-bar_theta|| ||d_1* sin(theta)||.
Consequently
    ||theta-bar_theta|| <= (L/2)||grad S(U)||.             (3)
The norm of the full gradient equals the Abelian one in this gauge, since the transverse components vanish. In particular stationarity forces theta=bar_theta, and conversely constant commuting plaquette angles give stationarity. This classifies the plaquette curvature of every critical field in this chamber. It does NOT identify the fields up to gauge from these angles alone: global Wilson holonomies remain, and different representatives in a flux sector may exist.

If all three n_ij=0, every critical field in this class is flat (all elementary holonomies I). For nonzero integers the only possible critical curvatures in this class are uniform quantized fluxes. The full SU(2) Hessian at those fields need not be nonnegative: Stage210 establishes a negative direction for its particular pure xy flux with specified holonomies. Neither the classification of curvature nor convexity in the Abelian variables proves stability in the transverse SU(2) variables. Other constant flux orientations, holonomies and genuinely non-Abelian critical points remain unclassified.

## 4. A conditional diffusive action estimate

The full spatial gradient flow preserves the common subgroup if the initial links lie in it: the preceding transverse gradient identity and ODE uniqueness prove this (equivariance also follows under common conjugation). Suppose its principal plaquette angles remain in the stated chamber on [0,t]. Continuity and quantization keep n_ij, and hence bar_theta, constant there. Define F=S(theta)-S(bar_theta), with S(bar_theta)=sum_p(1-cos bar_theta_p). Taylor expansion with integral remainder and sum_p of the linear term sin(bar_theta_p)(theta_p-bar_theta_p)=0 in each orientation give
    (1/4)||theta-bar_theta||² <= F <= (1/2)||theta-bar_theta||².
By (3) and exact action dissipation,
    dF/dt=-||grad S||² <= -(8/L²)F.
Thus
    F(t)<=F(0) exp(-8t/L²)                                (4)
throughout that interval. This is a classical estimate at a diffusive time, uniform in the aspect ratios except for L. It is conditional on chamber membership, not a proof of entry into the chamber from a rough Wilson configuration. For zero flux and S(0)<1/2 in the subgroup, chamber membership holds for all times by action monotonicity and continuity: a face reaching |theta|=pi/3 would already cost 1/2. This gives one explicit sufficient invariant small-total-action domain. It is not typicality at weak coupling on a growing lattice, and the common subgroup itself has Haar measure zero before taking its gauge saturation.

## 5. Research status

This stage provides a volume-free local instability criterion outside the small-angle regime, and an exact curvature classification plus a quantitative force estimate in a restricted commuting chamber. It does not show that the long-flow limit of a general Wilson field is in that chamber, does not exclude stable non-Abelian nonflat fields, and does not give a rate for entering the chamber or a probability bound for general physical-scale flow. The previous Stage212 almost-sure second-order criticality is at fixed lattice; one must not take its infinite smoothing-time limit in place of t proportional to a^-2. No quantum spectral estimate follows from (4). The central missing problem remains a uniform actual collective contraction at finite physical separation, with a scale defined independently of that contraction. All six global continuum gates remain open. No novelty or formal proof verification claim. Independent review required.

## 6. Diagnostics

continuum-rg-abelian-critical-classification.mjs checks the exact local signed Hessian trial on a finite center-link field, shared-face incidence at several periodic shapes, exact real curl/adjoint arithmetic, and rational constants of (2)-(4). The code does not classify general critical points, simulate Wilson samples, compute actual spectra, or independently verify the analytic proofs.
