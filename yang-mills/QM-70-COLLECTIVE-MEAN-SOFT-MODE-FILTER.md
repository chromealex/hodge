# QM-70 — collective mean soft-mode filter and exact Gaussian boundary remainder

Baseline 176a330876f65e22edaf894bfdf0e421ff26a612, 2026-12-10, continuation of QM-69. This stage audits whether suppressing the regularized boundary mean remainder is sufficient for the mass problem. It proves an exact projected force relation and flat conditional-mean Jacobian for the actual compact Wilson slab, and computes the full QM-67/69 covariance split in the declared transverse quadratic Wilson comparison. The Gaussian comparison is massless even in its global-color singlet sector despite uniform boundary remainder control. No comparison of interacting and Gaussian spectra is assumed or proved.

## 1. Actual compact Wilson projected force identity

Use the finite fixed-initial-slice future slab mu_(m,U) of QM-69, m>=2, V=U_1, W=U_2. Let L_m be its nonnegative weighted scalar Laplacian, Q_eta=(eta/(L_m+eta))^(1/2), F_b=sum_l b_l dot V_l for a fixed real ambient coefficient vector b. Define a_l=h_sp,l(V_outside_l)+U_l+W_l, where h_sp is the sum of the four spatial staples. Since each S^3 coordinate has round Laplacian -3 times itself,

    L_m F_b=3 F_b-beta sum_l b_l dot P_(V_l) a_l.

Here P_q is the orthogonal projection onto the tangent at q. The gradient of F_b has norm <=||b||, independent of spatial size. By spectral calculus eta lambda^2/(lambda+eta)<=eta lambda for lambda>=0,

    ||Q_eta [3 F_b-beta sum_l b_l dot P_(V_l) a_l]||^2
       <=eta integral |grad F_b|^2 dmu <=eta ||b||^2.         (1)

The source in brackets is centered since it is L_m F_b. The same bound with s in place of eta holds for the projection onto (0,s] of L_m. This is an exact collective weak relation between the boundary score and the true local spatial/temporal force on slow conditional diffusion modes. It applies at every fixed U, so b may be chosen as the physical gradient at that U. It does NOT control either term separately, nor show that the slow conditional diffusion modes correspond to transfer eigenstates. In particular it does not bound N_eta of QM-69 by itself.

## 2. Exact linearization of the compact conditional mean

Consider an interior free slice t having both temporal neighbors. On a spatial cubic torus let d_1 be the ordinary oriented lattice curl from imaginary quaternion link coefficients to oriented plaquette coefficients at the identity configuration. The adjoint uses counting measure and the Euclidean color metric. Write U_(t,l)(epsilon)=exp(epsilon b_(t,l)), with fixed imaginary quaternion coefficients, including the boundary perturbations if the boundary is varied. At the all-identity configuration the four spatial staples sum to 4, and the Hessian of S=sum_p Re U_p equals -d_1^* d_1, by the second derivative of the plaquette product. Equivalently differentiate the exact link gradient P_(U_l) h_sp,l:

    derivative h_sp,l = 4 b_(t,l)-(d_1^* d_1 b_t)_l.

Indeed at identity h_sp=4 and the derivative of the tangent projection subtracts 4 b_(t,l). The first derivative of the real component of each staple is zero. The local field a_(t,l)=h_sp,l+U_(t-1,l)+U_(t+1,l) is 6 at the all-identity configuration, so the normalized mean orientation n=a/|a| satisfies the exact derivative

    delta n_t=(4 b_t-d_1^*d_1 b_t+b_(t-1)+b_(t+1))/6
             = b_t-[(d_1^*d_1)b_t+2b_t-b_(t-1)-b_(t+1)]/6.   (2)

The full conditional mean is r(beta |a|) n, where r is the tilted S^3 mean of QM-69. Its derivative is r(6 beta) delta n_t, since the norm has zero first derivative at identity. Dividing by the nonzero mean magnitude removes this factor. Thus interpreting the factor r(6 beta)<1 as contraction of the physical orientation would be incorrect.

For a nonzero spatial Fourier momentum k on the torus the curl-adjoint-curl symbol on the transverse subspace is q(k)=4 sum_i sin^2(k_i/2). On a bulk temporal Fourier mode of frequency theta, the linearized normalized conditional-mean multiplier is

    1-[q(k)+4 sin^2(theta/2)]/6.

This Fourier statement refers to the translation-invariant interior stencil, not to the full slab endpoint conditions or a Markov operator on physical states. For a static transverse perturbation with k=(2 pi/n,0,0), polarization in direction 2, the multiplier tends to one as n grows. The statement concerns the flat tangent quotient; at the central flat configuration, gradients of smooth gauge-invariant scalar functions can vanish. It must not be interpreted as a nonzero physical invariant gradient there. The global color-singlet comparison in section 4 addresses this linearized color issue.

## 3. Exact Gaussian boundary covariance and residual-mean comparison

Use the declared transverse quadratic comparison obtained by retaining the quadratic Wilson action, discarding gauge longitudinal modes and the spatial zero modes. This is a separate noncompact Gaussian model, not a proved approximation of the true interacting vacuum along beta(a). For a real spatial transverse normalized mode with q=q(k)>0, and a single color, the scalar action in the future half-line with boundary x_0=0 is

    (beta/2) sum_(t>=1) [q x_t^2+(x_t-x_(t-1))^2].

It can be constructed as the limit of finite Dirichlet chains x_0=x_(m+1)=0. Its precision is beta A_q, with A_q the half-line Jacobi matrix diag(2+q), offdiag(-1). At q>0 the covariance is beta^(-1) A_q^(-1); q=0 formulas for the boundary variance below are limits as q decreases to zero, not a normalizable stationary unpinned oscillator. The sine spectral measure at the first site is (2/pi) sin^2(theta) dtheta on [0,pi] with eigenvalue s=q+2-2 cos(theta). This follows by the unitary discrete sine transform, or the finite Dirichlet sine basis and Riemann sums.

Let g(q)=2/[2+q+sqrt(q(q+4))], so g(0)=1. The Schur complement of the first row gives g(q)=1/(2+q-g(q)); the root in (0,1] is the displayed expression. Equivalently g(q)=integral s^(-1) d rho(theta). The half-line first-site variance is g(q)/beta <=1/beta, uniformly in volume and even as q tends to zero.

For a finite Gaussian probability of precision beta A_q the weighted scalar Laplacian acts on centered linear observables by beta A_q. Applying the QM-67 scalar spectral split to x_1 and passing to the sine limit yields exactly, with delta=eta/beta,

    Sigma_G(q)=g(q)/beta,
    R_G,eta(q)=g(q+delta)/beta,
    B_G,eta(q)=[g(q)-g(q+delta)]/beta.                        (3)

Since the integral for the difference has multiplier delta/[s(s+delta)] decreasing in q, the difference is at most its q=0 value,

    B_G,eta(q)<= [sqrt(delta(delta+4))-delta]/(2 beta)
                 <= sqrt(eta)/beta^(3/2).                    (4)

The last inequality follows by squaring sqrt(delta(delta+4))<=delta+2 sqrt(delta). The bound is uniform for all q>=0 and eta>0 and has the same square-root exponent as the vertical estimate QM-68, but in this comparison it holds for every transverse direction. No inference of (4) for the actual Wilson posterior is made.

To audit QM-69's residual specifically, use the local link conditional innovation of the full quadratic link action (before restricting its source to a transverse Fourier mode). The precision diagonal at each interior link is 6 beta, four spatial plaquette incidences and two temporal neighbors. Hence its conditional mean at each link is x_i-(A x)_i/6, where A is the full dimensionless quadratic precision and the other coordinates, including the initial slice, are held fixed. This is the ordinary Gaussian conditional-mean formula. Define these linear combinations first in the local quadratic expression and then restrict them to a nonzero transverse mode; we do NOT condition a single coordinate in the already transverse-constrained Gaussian measure, where this conditional-mean formula need not hold. For a transverse boundary coefficient, the projected local residual and innovation observables become

    M_G=x_1-(A_q x)_1/6,   Z_G=(A_q x)_1/6.

In the quadratic comparison their low-frequency squared norms are respectively

    N_G,eta=(1/beta) integral (1-s/6)^2 delta/[s(s+delta)] d rho,
    I_G,eta=(1/beta) integral (s/6)^2 delta/[s(s+delta)] d rho
            <=delta/(36 beta)=eta/(36 beta^2).

Thus the same beta^(-2) innovation scale as QM-69 is present without any mass mechanism. Since the spatial cubic q is in [0,12] and s in [0,16], |-1/3+s/36|<=1/3. Subtract the B_G expression to obtain

    |N_G,eta-B_G,eta|<= (delta/(3 beta)) integral 1/(s+delta) d rho
                       <=eta/(3 beta^2).                    (5)

In the q=0 limit and delta decreasing to zero, B_G,eta is asymptotic to sqrt(delta)/beta, while the error in (5) is smaller by a factor O(sqrt(delta)). In particular N_G,eta/B_G,eta tends to one in that order of limits (and for q=o(delta) by the same formula). The local innovation is suppressed, but the residual mean retains essentially the entire low-frequency boundary variance. This is an explicit filter for the QM-69 mechanism, not a counterexample to the interacting conditional-mean bound.

## 4. Exact cancellation in the Gaussian vacuum Bochner budget and singlet soft mode

For q>0 set r=g(q)=exp(-omega), omega=arcosh(1+q/2)=2 asinh(sqrt(q)/2). The stationary Gaussian chain for this oscillator has conditional mean r x and conditional variance r/beta, because completing the quadratic precision or solving its recurrence gives the decaying root r. Its stationary variance is

    v=r/[beta(1-r^2)]=1/[beta sqrt(q(q+4))].

The stationary measure is normalizable for q>0. The Gaussian vacuum log density has curvature -1/v. In the analogue of the QM-65 vacuum identity, the positive spatial and temporal curvature contribution is beta(q+2), while the posterior-covariance subtraction is 2 beta^2 Sigma_G(q)=2 beta r. Their difference is EXACTLY

    beta(q+2)-2 beta r=beta sqrt(q(q+4)).

The Euclidean Gaussian Ricci term is zero and there is no compact-group Hessian floor; this is not a substitution for the actual SU(2) Bochner identity. It shows quantitatively why boundedness of the entire boundary covariance is too weak: its leading order cancels the leading positive term at low momentum. A proof for actual Wilson must establish a strict interacting margin or use a different physical criterion.

Take three independent color copies X_a, a=1,2,3, for this real transverse spatial mode. The scalar f=sum_a X_a^2-3v is centered and nonzero and invariant under global adjoint color SO(3). The Gaussian transfer Markov operator satisfies K f=r^2 f by the conditional means and variances, since 3r/beta=3v(1-r^2). Its corresponding dimensionless transfer energy is 2 omega, and the weighted Gaussian vacuum Laplacian has eigenvalue 2/v=2 beta sqrt(q(q+4)) on f. For k=(2 pi/n,0,0), omega<=2 pi/n and

    E_singlet <=4 pi/(a n).

Hence even the global-color singlet sector is gapless in a physical infinite-volume limit a n -> infinity, despite (3)-(5). The comparison uses the linearized local gauge quotient and global singlets, not full nonlinear SU(2) gauge invariance. The analogous lattice free-field dispersion and singlet soft-mode benchmark are classical and already used in QM-32/36 and BP-03-GAUSSIAN-COLLECTIVE-FILTER. The new use here is the explicit QM-67/69 boundary regularized/innovation/mean covariance filter and exact curvature cancellation.

## 5. Decision, prior art, tests

The current local innovation and boundary covariance program cannot be treated as evidence of a mass gap merely because each boundary contribution is uniformly bounded, localized or has a small regularized remainder. Such properties coexist with the explicit Gaussian soft singlet. The actual compact Wilson Jacobian (2) also retains the free transverse long-wavelength stencil, so a proof needs genuinely nonlinear dynamics, not just another derivative of that conditional mean at flat configurations. This does not show that the nonlinear terms fail to generate mass. No BP, IR, SSC or continuum gate is closed.

Next acceptance target: pivot from splitting N_eta into more local pieces to a quantitative interacting-vs-free infrared criterion. For example, prove a strict renormalized original-measure physical block-variance contraction exceeding the Gaussian benchmark at fixed physical scales, or an equivalent non-Abelian correction to the positive-minus-negative curvature budget with a uniform lower margin. The exact force relation (1) is available if used to prove a new interacting estimate, but cannot supply that margin alone. Do not assume the comparison to Gaussian theory is uniformly valid at the infrared scale.

Prior art: DeGrand and DeTar, Lattice Methods for Quantum Chromodynamics, section 12.2, equations (12.12)-(12.17), classical quadratic Wilson curl and color-diagonal propagator (indexed excerpt inspected, https://www.maths.tcd.ie/~ngarron/doc/books/%5BThomas_Degrand%2C_Carleton_DeTar%5D_Lattice_Methods_f%28BookFi.org%29.pdf#page=254). The inverse-precision covariance of the discrete Gaussian free field is standard; see Adame-Carrillo, Conformal Field Theory at the Lattice Level: Discrete Complex Analysis and Virasoro Structure (indexed GFF section inspected, https://pmc.ncbi.nlm.nih.gov/articles/PMC9474555/). The Schur complement, sine transform, Gaussian conditional means and oscillator spectrum are classical. Candidate incremental material is their explicit application to the QM-67/69 residual-mean program with exact compact-slab projected force and normalized-mean Jacobian, and the boundary covariance/Bochner cancellation obstruction. No exhaustive novelty audit or independent review.

qm70-test.mjs: 39250 deterministic checks PASS in isolated JS runtime, including 140 Gaussian spectral quadrature cases, finite Dirichlet continued fractions, exact quaternion staple linearization and normalized-mean Jacobian finite differences on spatial tori n=4,5,8, and transverse Fourier/soft-mode arithmetic. Maximum scaled numerical residual 9.22e-15 (rounded upward). The quaternion finite-difference checks use a separate absolute tolerance. These controls are NOT simulations of the interacting Wilson vacuum, a verification of its physical spectrum, or the full repository suite.

Changed files: this proof/handoff, ORIGINAL-PROOFS.md append, README.md roadmap, qm70-test.mjs. Reproduce with node yang-mills/qm70-test.mjs.
