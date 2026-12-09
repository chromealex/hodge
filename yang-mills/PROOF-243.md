# Stage 243 — restricted anchor multiplication obstruction and massless Maxwell control

Baseline acd50ffd40def5e4955b7ae238f6833ec19a8c6e. Actual isotropic SU(2) stationary physical Wilson transfer P, spatial periods divisible by four, beta>=8, with the three private plaquette links and rescaled neutral ordered-loop anchor D_beta of Stages241–242. Prove a quantitative obstruction to approximating any sufficiently low-band physical state by the anchor times an exterior-measurable coefficient, even after vacuum subtraction. Then give an exact massless noncompact free Maxwell control showing why the abstract combination of high-energy anchor, dense weighted family and well-conditioned band division alone does not imply a gap. The latter uses an auxiliary determinant of independent fast physical modes, NOT an Abelian holonomy order difference. No continuum mass gap or scientific novelty claim.

## 1. Band-weighted control of the conditional anchor moments

Use the restored stationary window [-1,1]. Let Z reveal everything except the three private central spatial links of Stage241; conditional on Z the three based plaquette quaternions A,B,C are independent tilted Haar with field magnitudes <=6 beta. Write d_i=1-s(A_i) for their three defects, m_i(Z)=E[d_i|Z], and D=D_beta=(1+6 beta)^(3/2)[s(ABC)-s(ACB)]. All conditional statements refer to the actual Wilson law. The full physical orbits X_1 and X_-1 of the two neighboring slices are Z-measurable.

Suppose B_ent<=B0 with B_ent the stationary entropy of Stage61. Let E_r=1_[r,1](P), and f be a unit vector in its range. Set f_t=f(X_t) and q=<f,(I-P)f><=1-r. For the result below assume beta(1-r)<=1. At beta>=8 this implies -log r<=1. Stage61's actual band exponential moment for each specified spatial plaquette and B=1 implies, by Jensen,
    E[d_i |f_0|^2] <= C1/beta,
    C1=(64/7)(12 B0+2).
The spectral band parameter used here is the dimensionless -log r, not an assumed physical energy scale. The exact temporal increment is E|f_1-f_0|^2=2q. Using d_i<=2 and |f_1|^2<=2|f_0|^2+2|f_1-f_0|^2 yields
    E[m_i(Z)|f_1|^2]=E[d_i |f_1|^2]
       <= 2 C1/beta+8q <= (2 C1+8)/beta.                (1)
The first equality uses measurability of f_1 in Z. These inequalities also hold for the vacuum f=1, with q=0.

Choose the fixed constant K=12(2 C1+8) and the good exterior G={m_i<=K/beta for all three i}. Weighted Markov and the union bound yield
    E[1_(G^c)|f_1|^2] <=1/4,   Pr(G^c)<=1/4.             (2)
No independence of exterior fields and no excited-state density comparison with the vacuum is needed. The probability bound for the vacuum is obtained by the same calculation with f=1.

Assume additionally beta>=2K. If a transformed tilted field has direction n with scalar component n_0<1/2, then its conditional expected defect is >1/2 (its mean is r(H)n with 0<=r(H)<=1). Hence on G all three transformed field directions have scalar component >=1/2; when H=0 choose the identity as direction. The Stage241 imaginary covariance bound gives, for the unscaled d=s(ABC)-s(ACB),
    Var(d|Z)>=24/(4800 beta)^3.
The deterministic scalar triple product upper d^2<=32 d_1 d_2 d_3 and the exact conditional independence give
    E[d^2|Z]<=32 m_1 m_2 m_3<=32 K^3/beta^3.
Multiplication by the SAME scale factor for d and its variance cancels in their ratio. Therefore on G,
    Var(D|Z)/E[D^2|Z] >= c0,
    c0=3/(4*4800^3*K^3)>0.                              (3)
This is a relative conditional variance estimate, not the unconditional Rayleigh estimate for a single anchor of Stage241. Its proof uses actual band-weighted typical exteriors, not an arbitrary-boundary variance claim. Conditional second moments of D are strictly positive at every exterior by the full-support tilted laws.

## 2. A restricted multiplication space cannot retain a low-band state

Allow g to be ANY complex Z-measurable coefficient with Dg square integrable on the actual restored path. This includes coefficients depending on both neighboring slices, not just central exterior links; it is deliberately more generous than the exterior trace-polynomial ansatz. For an arbitrary complex Z-measurable target v, conditional least squares gives
    E[|v-Dg|^2|Z] >= |v|^2 Var(D|Z)/E[D^2|Z].
Indeed D is real; minimizing the quadratic over the complex scalar g at fixed Z gives the minimizer g=v E[D|Z]/E[D^2|Z]. This argument retains the signed mean and does not replace D by its absolute value.

For a centered physical unit band vector f and arbitrary complex constant c, apply this with v=f_1-c. By centering, E|f_1-c|^2=1+|c|^2. From (2) and |f_1-c|^2<=2|f_1|^2+2|c|^2,
    E[1_G |f_1-c|^2] >= (1+|c|^2)/2.
Consequently by (3)
    ||f_1-(Dg+c)||_path >= sqrt(c0/2)*sqrt(1+|c|^2).
Use ||f_0-f_1||=sqrt(2q) to obtain the independent all-band estimate
    inf_(g Z-measurable, c constant) ||f_0-Dg-c||_path
       >= [sqrt(c0/2)-sqrt(2(1-r))]_+.                 (4)
For 1-r<=c0/16 the squared error is at least c0/8. All constants are independent of spatial volume and beta under the stated assumptions. If the centered band is empty this assertion is vacuous. For a proposed continuum trajectory with bounded B_ent and beta a E->0, r=exp(-aE) satisfies the hypotheses eventually, but the trajectory itself has NOT been proved.

In particular no exterior-only multiplication of the anchor, even with arbitrary exterior dependence and neutral vacuum subtraction, can provide arbitrarily accurate representations of such low-band states. This is stronger than saying that g might cancel the local fluctuations: the quantitative division of Stage242 requires access to the private variables of the anchor if it approximates below the threshold (4). It does not exclude using several anchors, nonlinear combinations depending on those private variables, or other cancellation-preserving estimates. The full family of signed long-word differences of Stage242 allows precisely such dependence and is not contradicted by (4).

## 3. Exact massless Maxwell negative control for the abstract weighted-family route

Define a separate noncompact free Abelian lattice Maxwell model in continuous Euclidean time on a periodic spatial cubic grid of side L with lattice spacing set to one. Use the real transverse Fourier coordinates of the vector potential after quotienting additive gauge gradients, and explicitly REMOVE the harmonic zero-momentum coordinates (otherwise the free zero mode is not a normalized oscillator vacuum). The remaining finite collection of real independent oscillator modes has frequencies
    omega(k)=2 sqrt(sum_(j=1)^3 sin^2(pi k_j/L)),
    k nonzero modulo L.
This follows directly from the forward-difference curl quadratic form: on the transverse subspace at momentum k it is |z(k)|^2 times the identity with z_j=exp(2 pi i k_j/L)-1. Real sine/cosine transverse modes furnish the corresponding real oscillator coordinates. The transverse coordinates at nonzero momentum are gauge invariant under the additive gauge transformations; equivalently they can be recovered linearly from the curl by inverting its nonzero multiplier. This is a free Maxwell control with specified zero-mode removal, NOT the compact U(1) Wilson model or a construction of interacting Yang-Mills.

Each mode has Hamiltonian (p^2+omega^2 x^2)/2; subtract its vacuum energy omega/2. Rescale its configuration coordinate to have unit variance in the normalized Gaussian vacuum law. The exact stationary time-t transfer is the Gaussian Mehler channel on that coordinate, with correlation exp(-t omega). For example this follows from ground-state conjugating the oscillator generator to omega(d^2/dz^2-z d/dz), or directly using the Gaussian channel z' = exp(-t omega) z+sqrt(1-exp(-2t omega)) G. Tensorization gives the full physical free transfer; a normalized linear coordinate of the smallest nonzero frequency is an eigenfunction of eigenvalue exp(-t omega_min), omega_min=2 sin(pi/L). In particular at fixed t>0 the exterior-square norm equals exp(-t omega_min) and tends to one as L->infinity. This is the massless thermodynamic limit. It does not use a conjectured Yang-Mills trajectory.

For sufficiently large L choose nine distinct independent real transverse oscillator coordinates with frequencies in [1,4], distinct from the chosen smallest-frequency coordinate S. Such choices exist because there are a growing number of nonzero momenta with one component in [L/4,L/2], and two transverse polarizations; one can take nine different real modes. Group their standardized Gaussian coordinates into three independent R^3 vectors u,v,w and form the real auxiliary anchor D_M=det(u,v,w). It is a gauge-invariant polynomial in physical Fourier modes. It is not a commutator of Abelian holonomies (which would vanish). It has mean zero and variance 6 by independent Gaussian second moments and contraction with the Levi-Civita tensor. All its monomials use exactly one coordinate from each of three different groups; their centered coordinate factors have frequency >=1. They are orthogonal products of oscillator eigenfunctions, so
    <D_M,(I-P_t)D_M>/||D_M||^2 >= 1-exp(-3t)>0.           (5)
This holds uniformly in L. The variable D_M is nonzero almost surely. Even though D_M is unbounded, multiplication by it of bounded functions is dense in the full Gaussian L2 space: approximate an arbitrary f by D_M [1_(|D_M|>tau) 1_(|f|<=M) f/D_M] and take tau down to zero and M up to infinity. Thus a fast anchor with a dense weighted family coexists with the slow Maxwell eigenfunction S.

For the analogue of Stage242's quantitative division, D_M has an all-exterior natural-scale small-ball bound GIVEN THE OTHER OSCILLATOR MODES. In the stationary law those other modes are independent. More strongly, condition on the complete previous and next slices of the fast coordinates at times -t,+t, as well as all other modes. Independent Gaussian bridge formulas give independent central fast coordinates with arbitrary means and variances (1-r_i^2)/(1+r_i^2), r_i=exp(-t omega_i), which are >=v_t=(1-exp(-2t))/(1+exp(-2t))>0. The covariance of each projected k-plane of a fast R^3 vector is >=v_t I_k. Its Gaussian density is at most (2 pi v_t)^(-k/2) for arbitrary means. Hence for k=1,2 its projected small-ball probability is <=min(1,C_t epsilon^k) with finite C_t depending only on t. The inverse first moment of every 2-plane radius is uniformly bounded by splitting its tail integral at sqrt(C_t), exactly as in Stage242. The determinant factorization into |u|, the 2-plane projection of v perpendicular to u, and the 1-plane projection of w then proves
    Pr(|D_M|<=tau | exterior) <= min(1,C'_t tau).
No bound on the conditional means is needed. The same compression proof as Stage242 therefore gives a uniform band division error <=min(1,C'_t tau/r) for every fixed spectral band [r,1] of this Maxwell transfer. For the explicit slow mode S independent of D_M the division is particularly transparent:
    g_tau=1_(|D_M|>tau) S/D_M,
    ||g_tau||<=tau^(-1),    ||S-D_M g_tau||^2=Pr(|D_M|<=tau)->0,
and its Rayleigh deficit satisfies
    <D_M g_tau,(I-P_t)D_M g_tau> / ||D_M g_tau||^2
       -> 1-exp(-t omega_min)   as tau->0 at fixed L,
by boundedness of I-P_t and norm convergence. Then let L grow. The vacuum subtraction is unnecessary for this product since S is centered and independent. Thus no uniform positive lower on all weighted-anchor Rayleigh quotients follows from a high-energy anchor, nondegeneracy and quantitative division.

This control does not reproduce the SU(2)-specific trace multiplication identity or prove an obstruction to every genuinely non-Abelian proof. It shows that the abstract spectral inference from the properties established in Stages241–242 would fail, even on a gauge-invariant massless free model where all operators can be computed exactly. An additional estimate using the actual SU(2) interaction and coupled coefficient/anchor dependence is essential.

## 4. Decision and handoff

The new actual Wilson result is (4), a band-uniform restricted multiplication obstruction using conditional variance at true low-band-weighted boundaries, without assuming that light states exist. It rules out a particular attempted independent route: treating the non-Abelian anchor as a locally refreshed factor times an arbitrary exterior coefficient and then trying to extend the resulting control by density. The exact Maxwell negative control separately proves insufficiency of the abstract dense-anchor and division mechanism. Do not iterate individual anchor bounds or claim that all commutator-weighted states inherit (5) or Stage241's Rayleigh deficit.

Return to the signed exterior-square kernel of Stage240 and seek an actual collective estimate that retains cancellations between anchor and coefficient dependencies; alternatively stop that particular route if no independent mechanism is found. All six global continuum gates remain open. No numerical Wilson integration, numerical tests, formal verification, independent proof review or scientific novelty claim. Inherited Stage61/241 analytic inputs require review.
