# QM-66 — diagonal Bochner elimination and conditional vacuum coercivity

Baseline 3749923d04692bc2b86c37622df02fdd65d25dec, 2026-12-10, continuation of QM-65. Actual stationary finite-cutoff isotropic Wilson SU(2) transfer, cubic periodic spatial torus n>=4. This stage eliminates the full diagonal posterior-covariance contribution from the collective Bochner problem by retaining the exact one-link conditional generators. It gives explicit one-link conditional vacuum coercivity at arbitrary beta and an integrated gradient-weighted diagonal covariance bound. It does NOT control the mixed posterior covariance or close a continuum gate.

## 1. Conditional generators and exact diagonal cancellation

Use the notation of QM-65: nu=Omega^2 dU, L=log Omega^2=beta S+2 log F+constant, F(U)=integral A(V)exp(beta U dot V)dV, A=M Omega, S=sum_p Re U_p. Let m and Sigma be the conditional mean and full covariance of V given U. For a smooth real f, let p_l=grad_l f and H_lj be the covariant Hessian blocks. Define the one-link conditional generator

    L_l f=-Delta_l f-<grad_l L,p_l>.

For fixed exterior U_outside_l this is the weighted Laplacian of the exact conditional vacuum law on S^3. In particular it is symmetric nonnegative in the full nu space and L_nu=sum_l L_l on smooth functions. Conditional Bochner on each single-link sphere, integrated over the exterior, gives

    ||L_l f||^2 = integral [||H_ll||_HS^2 +2 |p_l|^2
                             -Hess_ll L(p_l,p_l)] dnu.

Subtract the sum of these equalities from the full product Bochner identity. Define

    H_mix(f)=sum_(l!=j) integral ||H_lj||_HS^2 dnu,
    S_mix(f)=sum_(l!=j) integral Hess_lj S(p_l,p_j) dnu,
    C_mix(f)=sum_(l!=j) integral p_l^T Sigma_lj p_j dnu.

The sums are ordered; there is no extra factor two. Since distinct links are distinct product factors, the mixed Hessian of log F has no geodesic-acceleration correction, and equals beta^2 Sigma_lj on their tangents. Hence

    ||L_nu f||^2 = sum_l ||L_l f||^2 + H_mix(f)
                          - beta S_mix(f) - 2 beta^2 C_mix(f).    (1)

This is exact at all beta. In particular ALL diagonal posterior covariance and diagonal plaquette Hessian terms are absorbed into the nonnegative conditional generator squares. The mixed covariance is a signed sum; it is not itself a covariance quadratic form of a positive matrix after deleting the diagonal. No claim that it is positive or negative is needed. The identity also holds for complex f by real and imaginary decomposition. It does not assert that the conditional generators commute or that their squares add to the square of the sum.

Only links sharing a spatial plaquette contribute to S_mix. By differentiating the plaquette product once in each of two distinct link factors, its mixed Hessian has bilinear norm at most one. For each plaquette the ordered-pair absolute sum is at most 3 sum_(l in p)|p_l|^2. Every link lies in four plaquettes, so

    |S_mix(f)|<=12 D(f),   D(f)=integral sum_l |p_l|^2 dnu.

The mixed posterior term need not be local. Equation (1) is preferable to using the crude 12 beta D bound if seeking weak-coupling compensation.

## 2. Arbitrary-beta conditional vacuum Poincare bound

Fix the exterior e of link l. In the actual stationary three-slice law with neighbors W,V, the conditional law of q=U_l given e,W,V has density

    mu_B(dq)=exp(beta B dot q)/Z_beta(B) dHaar(q),
    B=h_sp(e)+W_l+V_l,  |h_sp|<=4.

This is the Wilson eigenfunction cancellation of QM-47, not an arbitrary assumed form of Omega. Integrating the actual conditional law of W,V given e represents the conditional vacuum mu_e as a mixture of the mu_B. There is no independence assumption on the mixing law. The QM-59 tilted-sphere Poincare constant pi^2/2 applies to every component. Write c0=2/pi^2.

If all component probabilities dominate delta sigma with the same probability sigma, then E_B Var_mu_B(f)>=delta Var_mu_e(f). To verify, write mu_B=delta sigma+(1-delta) q_B and use the law of total variance:

    Var_B(E_mu_B f)=(1-delta)^2 Var_B(E_q_B f)
                    <=(1-delta)^2 Var_(E_B q_B)(f)
                    <=(1-delta) Var_mu_e(f).

The statement at delta=1 follows directly. Consequently, integrating the component Poincare bounds gives

    Var_mu_e(f)<= (1/(c0 delta)) integral |grad_l f|^2 dmu_e.

Take as common reference sigma the tilted Haar with field h_sp. Because |W_l+V_l|<=2, its density ratio with each component is bounded below by exp(-4 beta) (bound numerator and ratio of normalizers separately). Thus for ALL beta>0 and every exterior,

    gap(L_l on its fibre)>=kappa0(beta)=c0 exp(-4 beta).          (2)

The constant is volume independent, but decays with beta.

A better estimate on aligned-staple exteriors follows from the actual common-cap construction of QM-47. For beta>=1 and |h_sp|>=h0>2, set n=h_sp/|h_sp|. For all temporal neighbors |B|-B dot n<=2/h0. On the geodesic cap of radius 1/beta around n, |B|-B dot q<=2/h0+6/beta. Its normalized Haar mass is >=8/(3 pi^3 beta^3) (from the sine lower bound). As Z_beta(B)<=exp(beta|B|), each mu_B dominates normalized Haar on this cap by

    delta_good=(8/(3 pi^3)) exp(-6) beta^(-3) exp(-2 beta/h0).

Therefore on the good exterior we may take the larger of kappa0 and kappa_good=c0 delta_good. For beta<1 use kappa0. Denote the resulting deterministic exterior-measurable lower bound by kappa_l(e). This is a lower bound for the actual one-link conditional vacuum diffusion, not for the lifted three-slice diffusion or a conditional variance of a future state.

The smooth positive density on every fixed fibre implies compact elliptic spectral calculus there. The conditional Poincare estimate therefore yields

    ||L_l f||^2 >= integral kappa_l(e) |p_l|^2 dnu.              (3)

Indeed on the conditional centered fibre the eigenvalues are >=kappa_l, so the square of each eigenvalue is at least kappa_l times that eigenvalue. Integrate over the exterior. No global vacuum gap is assumed.

## 3. Necessary mixed-correlation budget for a soft physical mode

Combining (1) and (3),

    ||L_nu f||^2 >= integral sum_l kappa_l(e)|p_l|^2 dnu
                   +H_mix(f)-beta S_mix(f)-2 beta^2 C_mix(f).

For any nonconstant invariant eigenfunction L_nu f=lambda f, D(f)=lambda ||f||^2. It follows that

    beta S_mix(f)+2 beta^2 C_mix(f)
       >= H_mix(f)+integral sum_l kappa_l(e)|p_l|^2 dnu-lambda D(f).   (4)

Thus a soft mode must be supported by a specific MIXED spatial/posterior budget. No single-link instability or diagonal fluctuation alone can explain it in this identity. In particular a sufficient new hypothesis would be a constant epsilon>0 such that, on the physical form core,

    beta S_mix(f)+2 beta^2 C_mix(f)
       <= H_mix(f)+(1-epsilon) integral sum_l kappa_l(e)|p_l|^2 dnu.

This would give lambda_phys(L_nu)>=epsilon kappa0. It is an unproved sufficient hypothesis, and even that weak-coupling scale would require a separate transfer comparison. Along beta~(11/(3 pi^2)) log(1/a), kappa0 decays as a^(44/(3 pi^2)+o(1)); kappa_good for fixed h0=3.9 has exponent about .1905 with logarithmic losses, but there is no estimate on the fraction of gradient energy in those good exteriors. The local gap estimates must NOT be interpreted as a global Poincare inequality or a continuum-scale bound.

## 4. Independent diagonal gradient-weighted covariance estimate

Let t_l=tr(P_l Sigma_ll P_l), P_l tangent projection. The exact QM-54 trace identity is

    Delta_l L=2 beta^2 t_l-3 beta U_l dot(h_sp+2m_l).

The scalar weighted integration by parts of QM-54 extends to the tangent vector section p_l over its link fibre: using the metric-compatible covariant derivative,

    integral |p_l|^2 Delta_l L dnu
      = integral ||nabla_l p_l||^2 dnu
        - integral ||nabla_l p_l+p_l tensor grad_l L||^2 dnu.

This follows by expanding the second square and using the product rule for |p_l|^2 on the closed S^3. In the notation p_l tensor grad_l L the derivative index is the covector index. Since |h_sp+2m_l|<=6 and nabla_l p_l=H_ll, summing gives

    2 beta^2 integral sum_l t_l |p_l|^2 dnu
      + sum_l integral ||H_ll+p_l tensor grad_l L||^2 dnu
       <=18 beta D(f)+H_diag(f),

where H_diag=sum_l integral ||H_ll||^2. Each Sigma_ll is positive semidefinite, so

    2 beta^2 integral sum_l p_l^T Sigma_ll p_l dnu
       <=18 beta D(f)+H_diag(f).                               (5)

This is an actual relative bound for the original gradient, valid for arbitrary smooth f, not just a transfer low-band function or a lifted approximant. No volume multiplier occurs. The coefficient is not small enough to close the original QM-65 inequality, and (1) gives a cleaner exact removal of this diagonal contribution. Equation (5) does not control mixed covariance or derivative-weighted plaquette defects.

## 5. Prior art, tests and acceptance target

Conditional Bochner, spectral calculus and mixture variance are classical. The tilted-sphere Poincare estimate is inherited from QM-59, the common-cap minorization from QM-47, and the score identity from QM-54. For strong-coupling lattice functional inequalities see H. Shen, R. Zhu and X. Zhu, A stochastic analysis approach to lattice Yang--Mills at strong coupling, Commun. Math. Phys. 400 (2023), 805–851, https://arxiv.org/abs/2204.12737 (abstract inspected in this turn). No novelty claimed for conditional Bochner or bounded-perturbation Poincare principles. Candidate incremental result is the exact mixed-only vacuum Bochner budget with actual one-link conditional generator coercivity and the relative diagonal covariance estimate for gradients. No exhaustive novelty audit or independent review.

qm66-test.mjs: 8164 checks PASS in isolated JS runtime, including 28 two-circle auxiliary log-density/function cases testing the mixed Bochner and weighted trace identities by periodic quadrature, 8000 finite common-component mixture variance cases, and local gap arithmetic. Maximum scaled numerical residual 2.91e-14 (rounded upward). The auxiliary posterior is a correlated sign mixture, not the interacting SU(2) Wilson vacuum. Full repository suite not run. The analytic proofs, not these controls, establish the identities on the actual Wilson vacuum.

Changed files: this proof/handoff, ORIGINAL-PROOFS.md append, README.md roadmap, qm66-test.mjs. Reproduce auxiliary controls with node yang-mills/qm66-test.mjs. Next: investigate whether the mixed spatial Hessian and posterior covariance admit an actual collective relative bound against H_mix and the conditional generator squares, using spatial locality and conditional projection geometry. Do not equate exact removal of diagonal terms with a solution of the mixed problem; derivative-weighted plaquette defects remain uncontrolled. No BP, IR, SSC or continuum gate is closed.
