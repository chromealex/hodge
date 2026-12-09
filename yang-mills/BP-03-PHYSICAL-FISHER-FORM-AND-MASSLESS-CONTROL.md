# BP-03 — closed physical Fisher form and sharp massless singlet countercontrol

Baseline abd34abd1c2b6c50ca606608117aa51ecfa55577, 2026-12-09. Follow BP-03-PHYSICAL-FISHER-RANK-AND-ORBIT-STRATA.md. Make its singular physical inverse Fisher form a legitimate closed operator at finite cutoff. Then test the proposed collective mechanism against an exactly soluble free three-color Gaussian transfer with the same global SO(3) orbit strata. Even the stronger observed-score metric has a vanishing physical-scale Poincare constant in that massless control. This is a route audit, not a proof of the interacting mass gap.

## 1. Closed singular form for the actual Wilson transfer

Use the finite SU(2) setting, pi, P, raw score metric C_beta and observed physical Fisher tensor F_beta of the preceding note. Assume beta>0 and spatial periods at least four. The principal stratum M_reg of the raw configuration manifold is open and of full pi measure. On it ker F_beta equals the gauge orbit tangent, and the rank is constant. The pseudoinverse F_beta^+ and the orthogonal projection onto its range are smooth on M_reg. At fixed cutoff C_beta is smooth positive definite on compact M and has finite largest eigenvalue bound K (no uniformity in beta or volume is asserted).

Start with the invariant smooth functions of finite energy
    E_F(f)=integral <grad f,F_beta^+ grad f> d pi.
All gradients of invariant smooth functions are orthogonal to the gauge tangent on M_reg. Values on the null complement of M_reg do not affect the integral. The domain is dense in physical L2(pi): by the previous note the range of P is smooth and satisfies
    E_F(Pf)<=||f||^2-||Pf||^2.
Moreover P is injective for beta>0. To check this, write Pf=C(hf)/D with h,D strictly positive smooth at fixed cutoff. Multiplication by h and equivalence of pi and Haar are boundedly invertible there. The product convolution C has strictly positive eigenvalues on every finite Peter-Weyl component (each coefficient is a positive modified Bessel ratio), and these components span Haar L2. Hence Pf=0 implies f=0. Selfadjointness on the physical space then gives dense range. Constants belong to the initial form domain.

The form is closable. Indeed if f_n tends to zero in L2(pi) and v_n=(F_beta^+)^(1/2) grad f_n is Cauchy in tangent L2(pi), let v be its limit. On each relatively compact open subset U of M_reg,
    grad f_n=F_beta^(1/2) v_n -> F_beta^(1/2) v
in local L2. The distributional gradient of the L2 limit zero vanishes by ordinary local integration by parts; pi is smooth strictly positive. Consequently F_beta^(1/2) v=0 on U. Each v_n lies in the range of F_beta on M_reg, so v lies there too, by applying the bounded measurable orthogonal projection onto the kernel. Thus v=0 on U. Exhaust the principal stratum and use its full measure to obtain v=0 globally. This establishes closability without assuming any regular coordinate system on the singular strata or a bounded pseudoinverse near them.

Let the closure retain the notation E_F. The dual comparison from the preceding note gives on its initial domain
    E_F(f)>=E_C(f)>=K^(-1) integral |grad f|^2 d pi.       (1)
It extends to the closure by closedness of the ordinary weighted Sobolev gradient (or by taking the Cauchy sequence in the form norm). The form is closed, nonnegative and densely defined; its associated positive selfadjoint operator L_F acts on the physical Hilbert space. At fixed cutoff its form domain embeds compactly in L2 by (1), equivalence of the smooth density with Haar and the ordinary compact-manifold Rellich theorem. Consequently its resolvent is compact. Its kernel is precisely constants, since zero energy implies zero weak gradient on the full connected raw manifold by (1). In particular lambda_F>0 at fixed cutoff, the first centered physical eigenvalue. This is a Friedrichs-form construction, not a claim that every possible singular differential-operator extension coincides with it.

The transfer inequality holds for the entire physical L2 range of P (already included in the initial domain):
    E_F(Pf)<=||f||^2-||Pf||^2.
It yields
    ||P||_centered <= (1+lambda_F)^(-1/2).
Also lambda_F>=lambda_C by (1) and the form-domain inclusion, with lambda_C the previous raw adaptive diffusion gap. The necessary new estimate remains lambda_F>=c a uniformly in volume and refinement. None of the compactness argument proves that inequality. In particular compactness at each fixed lattice is not compactness in a joint limit.

## 2. A soluble orbit-space test with the same singularity

Let x=(x_1,...,x_b) in (R^3)^b with independent standard normal vectors and stationary measure gamma. Choose 0<rho_j<1 and independent standard normal vectors z_j; the transition is
    Y_j=rho_j x_j + sqrt(1-rho_j^2) z_j.
This is the product reversible positive Gaussian Mehler transfer Q. The physical functions are those invariant under simultaneous SO(3) rotations of all b vectors. The orbit types include generic nonparallel vectors, collinear nonzero vectors and the all-zero configuration, with the same global rotation stabilizer types as in the tree-coordinate SU(2) analysis. This is a free comparison with global color symmetry, not full nonlinear local SU(2) invariance.

Write s_j^2=1-rho_j^2. The full raw Gaussian conditional score covariance is the constant tensor with blocks rho_j^2/s_j^2 I_3, by differentiating the Gaussian conditional density. The observed Fisher tensor F is the covariance of the conditional score averaged over the outgoing rotation orbit, so F<=C as before. In particular F=0 at x=0: the conditional outgoing Gaussian is rotationally invariant there, and the conditional mean of every vector Y_j given the joint rotation orbit is zero. This singularity exists with arbitrarily small or large transfer gap. We do not infer its strength from rank alone.

The range of F contains gradients of smooth invariant functions at every x. Indeed any invariant coordinate polynomial p is a finite Hermite sum, and Q has strictly positive eigenvalues on every Hermite component. Therefore Q^(-1)p exists as an invariant polynomial. The observed-score derivative identity for Q(Q^(-1)p)=p proves that ker F annihilates every invariant polynomial differential. At generic configurations the scalar products and triple products determine the vectors in a smooth frame formed by two nonparallel vectors, as in the preceding note. Their differential kernel is the rotation tangent. Thus the raw and physical inverse-metric comparisons apply to smooth invariant gradients almost everywhere (including b=1, for which the single squared radius detects the radial direction except at zero).

## 3. Sharp-order collective adaptive Poincare gap in the Gaussian singlet sector

Define lambda_F^G as the infimum of
    integral <grad f,F^+ grad f> d gamma / Var_gamma(f)
over nonconstant smooth invariant functions of finite energy. Put rho=max_j rho_j. The raw covariance comparison yields
    integral <grad f,F^+ grad f> d gamma
        >= (1-rho^2)/rho^2 integral |grad f|^2 d gamma.
The centered invariant functions have no degree-one Hermite component: their linear coefficients would have to be fixed vectors of the common SO(3) action, which has no nonzero invariant vector on each copy of R^3. The Gaussian Hermite expansion and ordinary Gaussian Dirichlet form therefore give the improved singlet Poincare lower
    integral |grad f|^2 d gamma >= 2 Var_gamma(f).
Consequently lambda_F^G >= 2(1-rho^2)/rho^2.

For the other direction take j attaining rho and f(x)=|x_j|^2-3. It is an invariant centered degree-two polynomial with Var f=6 and Qf=rho^2 f. The observed-score conditional Cauchy-Schwarz argument is valid in this Gaussian model for polynomial f (all the necessary Gaussian moments are finite). It gives pointwise
    <grad Qf,F^+ grad Qf> <= Var(f(Y)|X).
Averaging and using stationarity gives E_F(Qf)<= (1-rho^4)||f||^2. Hence f has finite energy and the Rayleigh quotient of f is at most rho^(-4)-1. Together:
    2(1-rho^2)/rho^2 <= lambda_F^G <= rho^(-4)-1.        (2)
These estimates are independent of b, and are asymptotically sharp with ratio of the two bounds (1+rho^2)/(2 rho^2) tending to one as rho increases to one. They do not use any uniform inverse Fisher ellipticity, and they control the stronger PHYSICAL observed-score metric, not merely the raw one.

The transfer centered norm on the same singlet sector is exactly rho^2: the Mehler eigenvalues on product Hermite modes are products of rho_j raised to their degrees, no degree-one component is physical, and the centered invariant squared-radius polynomial attains rho^2. Thus in this example the adaptive gap shrinks on exactly the same order as the transfer gap, rather than producing a new infrared lower.

For a concrete massless lattice control remove the zero Fourier mode, choose three independent colors of a free oscillator for each nonzero real spatial Fourier mode on a cubic periodic lattice, and normalize each oscillator's stationary Gaussian coordinate to unit variance. With spatial spacing a, side N in lattice units and physical side R=N a, take
    omega(k)=(2/a) sqrt(sum_i sin^2(pi k_i/N)),
    rho_k=exp(-a omega(k)).
The smallest positive frequency is omega_min=(2/a) sin(pi/N); the physical singlet transfer gap is 2 omega_min. Equation (2) gives
    2(exp(2a omega_min)-1) <= lambda_F^G
                               <= exp(4a omega_min)-1.       (3)
Thus lambda_F^G/a tends to 4 omega_min when a omega_min tends to zero in the relative sense, and in particular tends to zero if R tends to infinity with a bounded or decreasing. At fixed physical R the limiting coefficient is 8 pi/R, which has no positive lower uniform in R. This is an explicit massless control of the proposed uniform lambda_F/a estimate after removal of all degree-one color excitations. It does NOT identify the actual interacting Wilson transfer with this Gaussian model.

## 4. Quantitative singularity for a single color triplet

For b=1 the observed orbit is simply the outgoing radius. Fix x of length r and rho, and use mu=rho r/s with s=sqrt(1-rho^2). The observed variable Z=|Y|/s has the noncentral chi law in three dimensions. Its density at z>=0 is
    p_mu(z)=sqrt(2/pi) z^2 exp(-(z^2+mu^2)/2) sinh(mu z)/(mu z)
with continuous interpretation at mu=0. The score for mu is
    t_mu(z)=z [coth(mu z)-1/(mu z)]-mu.
This follows by differentiating the radial density, or integrating the conditional Gaussian angular law. The radial physical Fisher eigenvalue with respect to r is (rho/s)^2 J(mu), where J(mu)=E t_mu(Z)^2. The raw score gives J(mu)<=1. Observing Z^2 gives by conditional score covariance and its known moments E Z^2=3+mu^2, Var Z^2=6+4mu^2:
    4mu^2/(6+4mu^2) <= J(mu) <= 1.
Moreover J(mu)~(2/3) mu^2 as mu tends to zero. To justify the expansion, the angular function A(t)=coth(t)-1/t has A(t)/t->1/3 and is bounded between zero and t (differentiate the log angular moment-generating function; its second derivative is a variance of a variable in [-1,1]). Thus t_mu(z)/mu -> z^2/3-1 with absolute value <=z^2+1. For mu in a bounded neighborhood of zero the radial density is dominated by a constant times z^2 exp(-z^2/2+z), which is integrable against the resulting fourth-degree polynomial. Dominated convergence and the central chi-square moments give the asymptotic. Hence the radial Fisher eigenvalue vanishes quadratically:
    F_rad(r) ~ 2 rho^4 r^2/(3 s^4).
Its inverse is singular near the central orbit and yet (2) shows the collective physical gap can still tend to zero. The singularity strengthens the local radial penalty, but does not by itself control long wavelengths. No assumption about analogous quantitative degeneration constants on the interacting Wilson strata is made.

## 5. Research decision, prior art, diagnostics

The actual Wilson observed-score form now has a rigorous finite-cutoff operator realization and a fixed-cutoff compact resolvent. The free singlet comparison has the same global orbit-stratum structure and an exact central degeneracy, yet its physical adaptive gap is of massless order. Therefore orbit geometry and singular inverse metric alone cannot justify a uniform interacting Poincare constant. A next genuine input would be a collective Wilson-specific lower distinguishing it from (3), not a refinement of finite-cutoff rank, compactness or central singularity. No uniform lambda_F>=c a, BP-03 completion, historical continuum gate closure or Yang-Mills mass gap.

Prior art: the Gaussian Mehler/Hermite spectrum is classical; see V. I. Bogachev, Ornstein–Uhlenbeck operators and semigroups, Russian Math. Surveys 73 (2018), 191–260, DOI 10.1070/RM9812 (indexed abstract inspected). The compact-manifold Sobolev/Rellich and closed quadratic form constructions are standard. The candidate technical application is the actual singular Wilson Fisher form realization and the sharp-order comparison (2)-(3) testing its collective gap on free color-singlet modes, including the radial control. This is not a novelty claim for Gaussian chaos or the observed-score identity. No exhaustive priority audit or independent correctness review.

Diagnostics actually run in Python/SciPy in this turn: 80 numerical quadratures for J(mu) over geometrically spaced mu in [0.0001,30] checked both bounds above to tolerance 1e-10. Minimum lower-bound slack -2.58e-17 (roundoff), maximum J=.998888888889; at mu=.0001 the ratio to (2/3)mu^2 was .999999993333. Six evaluations of the analytic bounds (2) at rho=.1,.5,.9,.99,.999,.9999 checked their convergence in ratio toward one; at rho=.9999 the ratio was 1.000100015. These are scalar Gaussian controls, not Wilson simulations or numerical validation of the form closure. No executable files changed; full repository suite not run. Archive this technical/negative contribution without incrementing the proof-progress counter.
