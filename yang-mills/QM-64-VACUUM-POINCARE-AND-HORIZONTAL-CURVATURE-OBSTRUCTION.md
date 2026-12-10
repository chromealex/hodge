# QM-64 — vacuum Poincare at strong coupling and an exact horizontal curvature obstruction

Baseline 1d411f276d2c9e613e2b468049707880590975e2, 2026-12-10, continuation of QM-63. Actual isotropic finite-cutoff Wilson SU(2) transfer, cubic periodic spatial torus n>=4 (even n for section 4). This stage proves an explicit uniform strong-coupling bound for the actual vacuum-weighted Laplacian and a quantitative transfer-gap comparison. It also proves that the direct positive Bakry-Emery curvature strategy fails on physical-gradient directions at sufficiently large beta. No weak-coupling or continuum gap is proved.

## 1. Uniform curvature of a finite temporal-gauge slab

Use unit round S^3 for each positive spatial link, normalized product Haar, and T(U,V)=M(U) C(U,V) M(V), M=exp(beta S/2), S=sum of real spatial plaquette traces, C=exp(beta U dot V). Constant factors do not affect normalized measures or the ground-state normalized transfer. The Ricci tensor of each unit S^3 equals 2 times the metric, hence the same is true on its Riemannian products.

Use an open chain of slices U_0,...,U_m with density proportional to product_(t=0)^(m-1) T(U_t,U_(t+1)). The logarithm of the density is the sum of beta S on interior slices, beta S/2 on endpoints, and beta U_t dot U_(t+1) on neighboring pairs. A fixed endpoint may also be imposed, with all tangent components there taken to be zero.

For a product geodesic with left imaginary generators b_l, a plaquette product is a product of four quaternion factors (possibly inverted). Its second derivative in real part has magnitude at most (sum_(l in p)|b_l|)^2 <=4 sum_(l in p)|b_l|^2, by the product rule and unit quaternion norm. Each spatial link occurs in four spatial plaquettes, so |Hess S(b,b)|<=16 sum_l |b_l|^2. For a temporal inner product between two unit quaternions with geodesic velocities of norms |b|,|d|, the absolute second derivative is at most (|b|+|d|)^2<=2(|b|^2+|d|^2). Each link variable belongs to at most two temporal pairs. Thus the log-density Hessian on the entire slab satisfies

    Hess log density <=20 beta times the product metric.

The Bakry-Emery tensor is therefore >=kappa times the metric, where kappa=2-20 beta. For 0<beta<1/10 the standard Bakry-Emery Poincare criterion on a compact connected Riemannian manifold gives Var(f)<=kappa^(-1) integral |grad f|^2. This bound is independent of slab length, spatial volume, and any fixed endpoint values. The conditional measures here are on the remaining spatial link variables in temporal gauge; no gauge projection of independent time slices is asserted.

## 2. Passing to the actual vacuum and posterior

Let P=T/lambda0, with normalized strictly positive vacuum Omega. At fixed finite spatial cutoff, P is compact positive and has a unique positive top eigenvector. The elementary spectral convergence P^m 1 -> <Omega,1> Omega holds in L^2 Haar. The midpoint marginal of a free slab of length 2m has density (P^m 1)^2/||P^m 1||^2, hence converges in L^1 to nu=Omega^2 dU. Apply the slab Poincare inequality to a smooth function of the midpoint alone and pass to the limit (both function and gradient are bounded at fixed cutoff). This proves

    Var_nu(f)<=kappa^(-1) integral |grad f|^2 dnu,
    gap(L_nu)>=kappa,

where L_nu=-div_nu grad is the weighted Laplacian of QM-63. The inequality holds on all functions and thus on the invariant physical sector, with the same explicit constant for all spatial sizes. Closure extends it from smooth functions to the form domain. In particular the minimum divergence realization cost of a centered unit source in QM-63 is at most 4/kappa in this regime.

Similarly fix the first slice U in a future slab of length m+1. Its first free slice V has density proportional to T(U,V)(P^m 1)(V). At fixed U, this converges in L^1 to the posterior K(U,dV)=P(U,V)Omega(V)/Omega(U)dV, using the boundedness of the smooth kernel at fixed spatial cutoff and the spectral convergence above. The same marginal Poincare inequality thus holds for K(U,.) with constant kappa^(-1), for EVERY U. No assumption of independence in the limiting posterior is made.

## 3. Direct transfer-gap comparison from the two marginal inequalities

For a fixed U and a tangent vector b at U, consider the linear ambient function V -> b dot V. Its Riemannian gradient has norm <=|b| since orthogonal projection to the tangent spaces cannot increase length. Consequently the posterior Poincare inequality gives Var(b dot V|U)<=|b|^2/kappa.

The exact derivative of Kf is beta times its tangent score covariance, as in QM-54. For real f, conditional Cauchy-Schwarz in an arbitrary unit tangent direction, followed by the supremum over directions, yields

    |grad Kf(U)|^2 <= (beta^2/kappa) Var(f(V)|U).

For complex f apply the estimate to real and imaginary parts and sum. Integration against nu gives

    integral |grad Kf|^2 dnu
       <=(beta^2/kappa)(||f||^2-||Kf||^2).

Since stationarity preserves centering, for centered f the vacuum Poincare inequality supplies kappa ||Kf||^2 <= integral |grad Kf|^2 dnu. Combining, without a volume factor,

    ||Kf||^2 <= beta^2/(kappa^2+beta^2) ||f||^2.

On the centered physical invariant sector, K is unitarily equivalent to exp(-a H_a). Therefore

    gap(H_a)>= (1/(2a)) log(1+(kappa/beta)^2), 0<beta<1/10.

This is an explicit strong-coupling lattice estimate, not the first strong-coupling mass-gap theorem. The Bakry-Emery functional inequality approach is known in lattice gauge theory (see Shen-Zhu-Zhu). The stated bound uses unit-round-S^3 metric and beta multiplying the normalized real quaternion trace. It should not be compared numerically to their beta without translating their action and metric conventions. The bound gives no control at the inherited logarithmic beta(a) trajectory where beta tends to infinity.

## 4. Exact obstruction to global positive curvature in a physical direction

The log vacuum density has the exact identity from QM-54

    L=log Omega^2=beta S+2 log F+constant,
    F(U)=integral A(V) exp(beta U dot V)dV, A=M Omega.

The ambient log F Hessian is beta^2 times a positive semidefinite covariance. For a product unit tangent b and its geodesic acceleration, each link acceleration is -|b_l|^2 U_l. Since |E[V_l|U]|<=1, the round product Hessian satisfies the lower bound

    Hess L(b,b)>=beta Hess S(b,b)-2 beta |b|^2.

This bound is valid for the actual unknown vacuum, without any mixing assumption.

On an even torus define center signs s_i(x)=(-1)^(sum_(j<i) x_j), i=0,1,2. Every oriented elementary plaquette of this center configuration has holonomy -1; the signs are periodic because n is even. Set epsilon(x)=(-1)^(x_0+x_1+x_2), A=(1,-1,0) and b_i(x)=epsilon(x) A_i times a fixed unit imaginary quaternion e. Let U_i(x;theta)=s_i(x) exp(theta b_i(x)). The links are in one commuting color subgroup times center signs. This path is a product geodesic, and its unnormalized tangent has constant squared norm C=2 n^3. Its divergence at each vertex, in the chosen commuting color, is zero because sum_i A_i=0. Thus the path tangent is orthogonal to the gauge-orbit directions, including at configurations with stabilizers. No smooth global quotient is needed.

For a plaquette in the i,j plane based at x, its scalar curl is 2 epsilon(x)(A_i-A_j), and its real trace is minus the cosine of theta times this curl. Consequently for the unit path tangent d,

    Hess S(d,d)=8 cos(4 theta)+4 cos(2 theta).

For small positive theta, d is a genuine physical-gradient direction, not merely formally orthogonal to a singular gauge orbit. Indeed varying any individual link in a color perpendicular to e yields zero first derivative of the real plaquette traces; all factors lie in the same commuting subgroup. In direction e the derivative of the plaquette sum is the discrete curl-adjoint applied to sin(theta curl b). Summing the two incident plaquettes in each transverse direction gives

    grad S=2[sin(4 theta)+sin(2 theta)] times the path tangent,

where the tangent is the unnormalized derivative with respect to theta. The coefficient is nonzero at small positive theta. The scalar S is smooth and gauge invariant on the full product.

Thus the actual Bakry-Emery curvature in the physical direction d obeys

    (Ric-Hess L)(d,d)
       <=2-beta[8 cos(4 theta)+4 cos(2 theta)-2].

For every beta>1/5 choose theta>0 sufficiently small so the right-hand side is negative. The inequality is strict at a nonzero invariant-gradient direction and therefore persists for that gradient direction in an open neighborhood by continuity; the actual vacuum measure has positive density there. This is a true physical-direction obstruction to the pointwise positive Bakry-Emery tensor criterion, not a proof of a negative integrated curvature average or of vanishing spectral gap. In particular the unfavorable configurations can be rare and the Hessian-squared term in the integrated Bochner identity could compensate the local curvature loss.

## 5. Prior art and acceptance target

The Bakry-Emery criterion is classical. Relevant prior art: H. Shen, R. Zhu and X. Zhu, A stochastic analysis approach to lattice Yang-Mills at strong coupling, arXiv:2204.12737 (abstract inspected, https://arxiv.org/abs/2204.12737), proves uniform functional inequalities and mass gap at strong coupling. Do not claim novelty for strong-coupling coercivity. The potential incremental contribution here is the explicit finite-slab-to-vacuum and fixed-posterior comparison in the normalization of QM-63, and the frustrated center configuration yielding negative curvature along an actual invariant-gradient direction of the vacuum log density, without knowing Omega explicitly. The latter is not a new general curvature obstruction theorem. No exhaustive novelty audit or independent review.

Next acceptance target: use the integrated physical Bochner identity, not pointwise global curvature, and control the adverse vacuum posterior covariance term on the gradients of low eigenfunctions of L_nu. Such an estimate must be uniform in volume at the logarithmic weak-coupling trajectory. It cannot be inferred merely from the strong-coupling inequalities or the existence of frustrated configurations. The physical transfer comparison in section 3 also depends on posterior Poincare, which would need an independent weak-coupling argument. No BP, IR, SSC or continuum gate is closed.

qm64-test.mjs: 31135 deterministic controls PASS in isolated JS runtime, including 8000 quaternion plaquette/temporal Hessian tests, center-frustrated seam and curl geometry on even n=4,6,8, the exact invariant-gradient direction and scalar strong-coupling comparison. Maximum scaled numerical residual 2.94e-14 (rounded upward). These are algebra/geometry controls, not simulations of the interacting vacuum or independent verification of the full analytic bound. Full repository suite not run.

Changed files: this proof/handoff, ORIGINAL-PROOFS.md append, README.md roadmap, qm64-test.mjs. Reproduce geometry controls with node yang-mills/qm64-test.mjs.
