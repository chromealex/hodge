# QM-54 — low-band tangential posterior covariance and exact gauge-orbit Ward identity

Baseline 1a23fafd34761b5d6ef53d4a44161c236147fea1, 2026-12-10. Follow QM-53. This is a finite-cutoff result for the actual stationary Wilson vacuum. It improves the previous logarithmic spatial-average bound to an O(1/beta) state-weighted tangential covariance bound for EACH link, and gives a collective gauge-orbit covariance identity with a sparse vertex kernel. It does not establish a lower bound on the physical horizontal sector or a mass gap.

## 1. Exact posterior score and spherical trace

Use the positive unprojected temporal-gauge Wilson transfer T0=M C M of QM-44/53, normalized positive vacuum Omega, eigenvalue lambda0, and nu=Omega^2 times normalized product Haar. In this document write W_sp for the spatial half weight M to avoid confusing it with the number of links. Set A=W_sp Omega. The stationary Markov operator K is unitarily equivalent to T0/lambda0 via f->Omega f. On invariant functions it corresponds to exp(-a H_a).

For U in the product of S^3, its neighboring-slice posterior has density proportional to A(V) exp(beta sum_l U_l dot V_l) relative to product Haar. This follows directly by cancellation of the W_sp(U) factor in the eigenfunction equation. Write m_l=E[V_l|U], Sigma_l=Cov(V_l|U), P_l=I-U_l U_l^T, t_l=tr(P_l Sigma_l P_l). Write h_l for the sum of the four spatial staples at l. These fields are in the common quaternion endpoint convention, |h_l|<=4.

With L=log(Omega^2), differentiating the exact one-link square-density identity of QM-52 gives

    grad_l L = beta P_l (h_l+2 m_l),
    Delta_l L = 2 beta^2 t_l -3 beta U_l dot(h_l+2 m_l).

Here the gradient and Laplacian use the round unit S^3 metric; Delta_l is the nonpositive Laplace-Beltrami operator in the usual quadratic-form convention. For an ambient smooth extension F, the spherical trace of its Hessian is tr(P_l Hess F P_l)-3 U_l dot grad F. This follows by evaluating the second derivative along three orthonormal great circles. The covariance identity follows by differentiating the log of the positive Laplace transform. All differentiations are justified on the compact finite product; the eigenfunction equation gives a smooth strictly positive Omega. Constants normalizing the one-link conditional density do not depend on U_l.

For any k in L^2(nu), Kk is smooth at finite cutoff (kernel smooth and positive, compact domain, differentiating the numerator and denominator). For real or complex k,

    grad_l Kk = beta E[(k(V)-Kk(U)) P_l (V_l-m_l(U)) | U],
    |grad_l Kk|^2 <= beta^2 t_l Var(k(V)|U) <= beta^2 Var(k(V)|U).

Conditional variance of complex functions is the mean squared modulus. The second inequality uses t_l<=1 because V_l has unit norm. Integration under stationarity gives

    integral |grad_l Kk|^2 dnu <= beta^2 (||k||_nu^2-||Kk||_nu^2).

Crucially this holds for every link with no factor equal to the spatial volume. It is an upper on each gradient, not on their sum without a link-count factor.

## 2. State-weighted integration by parts removes the logarithm

For any smooth complex g, integration by parts against nu in the variable U_l alone gives the exact identity

    integral |g|^2 Delta_l L dnu
      = integral |grad_l g|^2 dnu
        - integral |grad_l g+g grad_l L|^2 dnu.

Indeed expand the square and use the divergence theorem on the closed S^3. In particular no uniform control of derivatives of the unknown vacuum is assumed. Combining with section 1,

    2 beta^2 integral |g|^2 t_l dnu
      + integral |grad_l g+g grad_l L|^2 dnu
       = 3 beta integral |g|^2 U_l dot(h_l+2 m_l) dnu
         + integral |grad_l g|^2 dnu
       <= 18 beta ||g||_nu^2 + integral |grad_l g|^2 dnu.

For a normalized physical state psi=Omega g in the band [0,Lambda] of H_a, set k=K^(-1)g on this band. It exists by spectral calculus, is invariant, and ||k||^2<=exp(2a Lambda), while ||Kk||^2=1. The gradient estimate above therefore yields, for EVERY link l,

    integral t_l |psi|^2 dU <= 9/beta + (exp(2a Lambda)-1)/2.

This can of course be intersected with the trivial upper 1. At Lambda=0 it gives a vacuum bound, with an additional nonnegative Fisher term available in the exact identity. For fixed Lambda on the inherited logarithmic trajectory beta=(11/(3 pi^2)+o(1))log(1/a), the bound is O(1/beta)+O(a Lambda), uniformly in N. The corresponding state-weighted tangential Hessian trace 2 beta^2 t_l is at most 18 beta+beta^2(exp(2a Lambda)-1). This improves QM-53's O(beta log beta) estimate for the tangential component, and removes spatial averaging for that component. It does not assert O(1/beta) control of the radial covariance, the full operator norm of the collective covariance, or pointwise uniformity over exteriors. The constant 18 is insufficient by itself to dominate the spherical drift curvature, and an integrated trace bound cannot imply pointwise negative Hessian.

For the event t_l>eta>0, the state norm on the event is <=[9/beta+(exp(2a Lambda)-1)/2]/eta. This is another fixed-link, not simultaneous-all-links, exclusion. It does not bound the same event weighted by arbitrary gradients of other state functions.

## 3. Exact collective gauge Ward identities

Work at fixed U. For a field of imaginary quaternions xi_x on spatial vertices define a skew-adjoint linear operator B_xi on the ambient product R^(4M) by

    (B_xi U)_l = xi_x U_l - U_l xi_y,   l=(x,y).

This generates the simultaneous spatial site gauge action exp(t xi_x) U_l exp(-t xi_y). Denote its orbit tangent by b_xi=B_xi U, and use the Euclidean product inner product. Define Sigma(U) to be the FULL conditional covariance matrix of V given U, including off-diagonal link blocks, and m=E[V|U]. Put F(U)=integral A(V) exp(beta U dot V) dV. Gauge invariance of A and Haar gives F(g U)=F(U) even on the ambient product space, since the gauge action is orthogonal. Its log gradient and Hessian there equal beta m and beta^2 Sigma. Differentiating once and twice along the orbit,

    m dot b_xi = 0,
    beta b_xi^T Sigma b_xi = -m dot B_xi^2 U.

Polarize the second equation for arbitrary xi,eta to obtain

    beta b_xi^T Sigma b_eta
      = - (1/2) m dot (B_xi B_eta+B_eta B_xi) U.

This includes collective correlations across arbitrarily many links. It can equivalently be obtained by integration by parts in the conditional V law: its gauge-orbit score is beta U dot B_xi V, and this score is centered. It is an exact Ward identity (symmetry-derived integration-by-parts identity), not an assertion that the full posterior covariance is local.

Define G_U:xi->b_xi. Then beta G_U^T Sigma G_U is a symmetric positive semidefinite vertex operator with only diagonal and nearest-neighbor blocks. If xi and eta are supported at distinct nonadjacent vertices their B operators have disjoint link support, and the block vanishes exactly. At vertex x, for single-site xi,eta,

    beta b_xi^T Sigma b_eta
       = (xi_x dot eta_x) sum_(l incident x) U_l dot m_l.

For neighboring sites x,y connected by one oriented link U_l from x to y, the mixed block bilinear form is

    beta b_xi^T Sigma b_eta = m_l dot (xi_x U_l eta_y).

The reverse edge is handled by the corresponding endpoint convention. The sign follows from the minus sign of the right action in B_xi. These formulas are in the real Euclidean quaternion metric, with no factor of 1/2 in the imaginary quaternion generators. In particular at m=U the off-diagonal block is -xi_x dot Ad_(U_l) eta_y. In this reference case the entire vertex operator is the orbit metric G_U^T G_U, whose quadratic form is sum_l |xi_x-Ad_(U_l)xi_y|^2. The actual covariance vertex operator is therefore a posterior-weighted analog of the adjoint covariant Laplacian. This does not identify Sigma with an inverse of that Laplacian.

More generally, skew-adjointness gives

    |beta b_xi^T Sigma b_eta - b_xi dot b_eta|
      <= sum_(l=(x,y)) (|xi_x|+|xi_y|)(|eta_x|+|eta_y|) |m_l-U_l|.

The bound follows by estimating the norm of the symmetrized product of two linear maps on each link. QM-53 bounds the state-weighted spatial average of |m_l-U_l|^2 by 2 b_psi in that paper's notation. This error budget is useful for predetermined bounded test fields but does not supply a uniform relative estimate against the orbit metric, which can be small along nearly parallel transported fields.

## 4. Physical horizontality and the remaining barrier

For an invariant k, the numerator defining Kk is gauge invariant as a function of U as well as the denominator. The derivative along the orbit is therefore zero. In posterior language,

    E[(k(V)-Kk(U)) (b_xi dot (V-m)) | U]=0

for every gauge field xi (also holds for complex k). Thus the collective score for a physical function is orthogonal to the gauge-orbit score directions in the covariance geometry. Equivalently grad Kk is orthogonal to the orbit tangents in the product Riemannian metric. This is exact at finite cutoff. It does not require the gauge-orbit Gram matrix to be invertible; stabilizers can occur. The sparse identity in section 3 supplies detailed longitudinal information, not a physical transverse covariance lower or inverse.

The main missing estimate is now explicit: a collective physical-horizontal bound (for example a suitable volume-uniform vacuum Poincare comparison and a transfer form controlling it) that exploits genuine noncommutative plaquette transport, rather than only local tangential traces or gauge symmetry. The Ward calculation has an Abelian analogue; the adjoint transport is nontrivial in SU(2), but the identity alone does not distinguish a massive phase from a massless one. It cannot close the physical gap or the continuum/volume spectral bridge. No BP, IR, SSC or continuum gate closure.

## 5. Prior art and controls

Posterior mean and covariance as derivatives of a log Laplace transform are standard exponential-family identities; see B. Efron, Tweedie's Formula and Selection Bias, JASA 106 (2011), 1602-1614, https://pmc.ncbi.nlm.nih.gov/articles/PMC3325056/ (indexed equations 2.3-2.5 inspected). Haar integration by parts and symmetry Ward/Schwinger-Dyson identities are classical in lattice gauge theory; see A. Chatterjee et al., Exact Lattice Identities and Continuum-Limit Dyson-Schwinger Equations for Yang-Mills Theory, arXiv:2608.05415 (abstract inspected, https://arxiv.org/abs/2608.05415). No external gap theorem is used. The specific state-weighted linkwise tangential covariance estimate with a physical spectral-band inverse and the collective posterior gauge-orbit block formula are candidate incremental applications in this repository. No exhaustive novelty audit, priority claim, or independent review.

Executed 40616 deterministic JS control cases in an isolated runtime: 420 spherical weighted integration-by-parts, trace identity and upper-bound quadrature checks on a one-dimensional axial mixture, 140 conditional-score inequalities, 40000 quaternion orbit metric/skew-adjoint/mixed-block/error-budget algebra checks, 8 one-link Haar radial Ward identity quadratures, and 48 scaling checks. The axial mixture is an auxiliary diagnostic, not a simulated interacting Wilson vacuum. The random quaternion samples for algebra are normalized cube vectors, not Haar samples. The tests do not independently certify the analytical inequalities, full Wilson spectrum or continuum theory. Companion qm54-test.mjs reproduces the controls. Full repository suite not run.
