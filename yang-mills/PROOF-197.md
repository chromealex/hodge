# Stage 197 — exact latent alternating-mode elimination and conditional high-temporal-frequency coercivity

Scope: actual finite periodic spatial SU(2) Wilson theory with spatial periods >=4, beta>=0, ordinary temporal-gauge cyclic auxiliary Wilson probability with even time circumference N>=4, or finite windows of the actual stationary temporal-gauge path of Stage191. Integrate the original raw fields exactly, identify an extensive exact Gaussian null sector of the observation coupling, and prove a collective conditional diffusion lower and a relative information-loss inequality for a deterministic near-alternating temporal band on a prescribed spatial link set. The constants are independent of time-window length and surrounding spatial volume at fixed set size and bandwidth parameter. No lower on the complete latent dynamics or physical mass gap. Independent analytic review required.

## 1. Exact latent marginal and signed time-incidence geometry

Let X_t be the raw spatial slices. In the cyclic law t is modulo N; in a stationary open window with N bonds t=0,...,N. In the latter the endpoint ground-state factors are those of Stage191. Let B be the real linear time-incidence map from raw ambient coordinates to bond ambient coordinates,
    (B X)_t=X_t+X_(t+1).
It acts identically on every spatial quaternion coordinate. The exact augmentation on all bonds is Xi=sqrt(beta) B X+G, with G independent standard ambient Gaussian. As in Stage191 the Gaussian likelihood cancels every original temporal dot-product interaction. Thus conditional on Xi the entire finite collection of original slices is independent, with slice laws proportional to
    w_t(U) exp(sqrt(beta) (B^T Xi)_t dot U) Haar(dU).
Here w_t=w^2 at all interior/cyclic slices (the original spatial Wilson weight), and w_t=b=w h at the two stationary open endpoints. The endpoint prior is positive on the compact slice. Define Z_t(z)=int w_t(U) exp(z dot U) Haar(dU). The exact latent Lebesgue density is proportional to
    exp(-|Xi|²/2) prod_t Z_t(sqrt(beta) (B^T Xi)_t).
No independence of links within a slice and no guessed vacuum law is used.

Writing C_t(Xi)=Cov(X_t|Xi), the Hessian of its negative log density Phi is exactly
    Hess Phi=I-beta B diag_t(C_t) B^T.                  (1)
Each C_t is the full interacting spatial covariance, positive semidefinite. This follows by differentiation of the normalized compact-slice integrals; the block diagonality across time comes from exact conditional independence, not from small coupling. In particular for every deterministic ambient vector v, with support in a fixed set F of m spatial links at all times,
    v^T B diag(C_t) B^T v <= m |B^T v|².
Indeed on these spatial coordinates |X_(t,F)|²=m pointwise, so the covariance of any one real linear functional is at most m times its coefficient's squared norm. There is no factor equal to the full spatial volume when F is prescribed. There can be a factor m, because no spatial covariance bound independent of m has been proved.

In an even cyclic window the kernel of B^T is exactly the alternating sector Xi_t=(-1)^t z, z any spatial ambient vector: B^T Xi=0 iff Xi_(t-1)+Xi_t=0 at every t. The orthogonal projection of Xi onto this sector equals that of G, independent of X and of the orthogonal complement of Xi, by Gaussian orthogonality. Therefore this entire sector (dimension 4M for M spatial links) is exactly an independent standard Gaussian in orthonormal coordinates. It can be integrated out with ZERO information loss about the original path, at every beta and volume. For odd cycles this kernel is zero; for an open window it is zero because the endpoint rows of B^T do not cancel. We do not identify the open alternating direction with an exact null.

## 2. Uniform conditional convexity in a prescribed temporal subspace

Let S be a deterministic linear subspace of the bond ambient coordinates supported on F, and assume
    |B^T v|²<=s² |v|² for every v in S,
    kappa=beta m s²<1.
One may also adjoin the full cyclic kernel of B^T on all remaining spatial coordinates: this extra orthogonal summand does not enter the estimate or the covariance term. Write Xi_S and Xi_perp for the two orthogonal projections. At any fixed Xi_perp the exact conditional law of Xi_S is a smooth positive density on the Euclidean subspace S. Equation (1) gives the pointwise Hessian bound
    Hess_S Phi >= (1-kappa) I_S.                       (2)
This is a deterministic statement for EVERY fixed exterior, including arbitrarily large external fields, not just for typical configurations. It does not impose a cap on any raw or latent variable. The density has Gaussian tails up to an exponential-linear factor at each finite geometry because all raw slice coordinates are bounded. The standard strongly log-concave Poincare inequality on Euclidean space therefore yields, with gradient in S,
    Var(G0|Xi_perp) <= (1-kappa)^-1 E[|grad_S G0|²|Xi_perp].  (3)
For example it follows from the integrated Bochner identity for the reversible diffusion, ||L u||²>= (1-kappa) E|grad u|² on a smooth core, and spectral calculus; strong convexity and the smooth bounded-perturbation-of-quadratic potential ensure the usual closed diffusion realization, with constants as its only zero-energy functions. Equivalently use the Brascamp-Lieb variance inequality. This is a lower for conditional diffusion on S, not the full latent marginal diffusion.

For an even cyclic window, the eigenvalues of BB^T on a scalar time mode exp(2 pi i k t/N) are 2+2 cos(2 pi k/N). The real span of modes k=N/2+j, |j|<=J<N/2, has maximum eigenvalue
    s²=4 sin²(pi J/N) <=64 J²/N²,
using sin x<=x for x>=0 and pi<4. With all four coordinates on m prescribed links the real dimension is 4m(2J+1). The exact alternating subspace is the j=0 component. For an open window of N bonds, BB^T is tridiagonal with diagonal 2 and adjacent off-diagonal 1. The sine eigenvectors have eigenvalues 2+2 cos(pi k/(N+1)), k=1,...,N. The J smallest correspond to k=N+1-l for l=1,...,J, and
    s²<=4 sin²(pi J/[2(N+1)]) <=16 J²/(N+1)².
The real dimension is 4mJ (J=0 means no modes removed). In either case one can choose J as the largest integer within the allowed range satisfying beta m times the displayed rational upper <=1/2. For beta=0 all directions are Gaussian independent of X, and one may use the stated band or the whole space. These sufficient bandwidths grow linearly in N at fixed beta,m, and the conditional diffusion lower is >=1/2 for all such bands. The proof does not obtain a fixed bandwidth independent of m when m grows without bound.

## 3. Relative information loss for eliminating the whole band

Let f be any complex or real square-integrable function of the original raw window/path, g(Xi)=E[f(X)|Xi], and define
    D_full=E Var(f(X)|Xi),
    D_ret=E Var(f(X)|Xi_perp).
No eigenfunction or locality restriction is imposed on f. Differentiating the normalized posterior integral in a direction v in S gives
    d_v g=sqrt(beta) Cov(f, (B^T v) dot X |Xi).
Since the conditional slices are independent, the variance of the score equals the sum of slice covariances. The estimate of section1 and the definition of S give, by covariance Cauchy-Schwarz,
    |grad_S g|² <= kappa Var(f(X)|Xi).                 (4)
For complex f apply the estimate to real and imaginary parts and sum. Initially use bounded f; for general L2, truncation and the closed conditional gradient form extend the integrated inequalities. Equivalently at each finite Xi the conditional density relative to the original raw path law is bounded locally in Xi, by positivity and compactness, so differentiation is justified for L2 functions. If the full cyclic kernel is adjoined to S, its derivative is identically zero and the same bound holds.

By (3)-(4) and the orthogonal projection variance identity,
    D_ret-D_full
       = E Var(g(Xi)|Xi_perp)
       <= kappa/(1-kappa) D_full,
    D_full <= D_ret <= D_full/(1-kappa).               (5)
This is an actual all-function relative observation loss for erasing a number of correlated time modes proportional to the time extent, with constant independent of their count. The proof uses the actual latent marginal, not a Gaussian approximation, and includes arbitrary superpositions and rare-state concentration. At kappa=0 the loss vanishes exactly. This is stronger than merely controlling the unconditional probability of those modes; it is a conditional-variance comparison. It is not a collective mixing bound on the retained marginal. It applies for deterministic spatial support and temporal subspace as specified, not a field-dependent choice based on Xi.

For a physical slice observable f(X_t) in an actual stationary open window containing both adjacent bonds at t, Stage191 identifies the full posterior with the two-sided posterior and proves
    D_full <= <f,(I-P)(I+P)^-1 f>.
Therefore the same relative removal estimate holds with this actual physical deficit on the right, and for normalized states in the physical band H_phys<=E,
    D_ret-D_full <= [kappa/(1-kappa)] tanh(aE/2)
                   <= [kappa/(1-kappa)] aE/2.
At fixed kappa<=1/2, this tends to zero as aE->0, uniformly in window length and surrounding spatial volume at prescribed spatial support. The cyclic version of (5) holds directly in the auxiliary cyclic law; the physical stationary bound just displayed is made in the stationary open window so no cyclic-to-infinite or spatial limit interchange is needed. The map is equivariant under the simultaneous spatial vertex gauge action and center seam transformations if the temporal subspace is applied equally to all four quaternion coordinates of the chosen links, as for the bands above. No relation between the numerical simulation-time diffusion gap and the physical Hamiltonian has been assumed.

## 4. Obstruction at low temporal frequency and remaining collective problem

The global Hessian (1) is not uniformly positive at weak coupling. At Xi=0 the conditional law of each raw slice is gauge invariant (including the endpoint prior), with mean zero in each link. For distinct unordered endpoint pairs, a vertex center gauge flipping one link but not the other makes the cross covariance zero. Independent endpoint gauge rotations give each single-link covariance I_4/4 because each quaternion has unit norm. Thus C_t(0)=I/(4) exactly and
    Hess Phi(0)=I-(beta/4) BB^T.
On the cyclic time-constant sector BB^T has eigenvalue 4, so the Hessian equals (1-beta) I there, negative for beta>1. This is an exact obstruction to a naive global log-concavity proof of the latent marginal; it does not assert a physical instability or a nonconstant invariant function with vanishing physical energy. In the open case the largest eigenvalue approaches 4 with increasing N. The curvature at the origin need not describe typical weak-coupling configurations.

Equations (2)-(5) address high temporal frequencies near the alternating null, whereas the physical mass-gap question concerns collective LOW physical energies and their long temporal correlations. It would be invalid to conclude a lower on the full latent diffusion or rate-one heatbath gap from conditional convexity on these subspaces. Even eliminating the entire independent cyclic kernel leaves low-frequency interacting modes. Applying (5) repeatedly over all spatial links does not preserve the original conditional product structure after each elimination; and summing a separate bound for each link introduces an extensive factor. A collective spatial estimate for the actual covariance or a different long-time mechanism is still required. No independent Stage196 augmented collective gap, Stage169 finite-physical-time contraction, Stage183 weighted Poincare estimate, independent scale relation, continuum existence/reconstruction, all-group extension, novelty claim or formal proof verification is obtained. All six Stage153 global gates remain open. Next target the low-frequency sector of the actual latent law, not further removal of independent Gaussian directions. Independent analytic review required.

## 5. Implementation

continuum-latent-temporal-modes.mjs computes exact rational safe bandwidths using pi<4, integer square roots and kappa<=1/2. Reports the conditional diffusion lower and relative observation-loss upper, not an actual full latent spectrum. Diagnostics check the finite time-incidence matrices and exact alternating kernel/boundary residual, rational bandwidth budgets, and a finite posterior variance identity. No numerical Wilson integration, actual physical spectral evaluation or independent proof verification.
