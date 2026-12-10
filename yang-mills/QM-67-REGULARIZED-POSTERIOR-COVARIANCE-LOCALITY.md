# QM-67 — regularized posterior covariance locality and the remaining collective modes

Baseline e24ffd5cec9c93dafd5dde6f1b239b97059d6477, 2026-12-10, continuation of QM-66. Actual finite spatial-cutoff isotropic Wilson SU(2) transfer, periodic cubic spatial torus n>=4. Proves an arbitrary-beta positive decomposition of the actual one-sided posterior covariance into a regularized, spatially local part with volume-independent operator norm and a positive remainder. The latter is a weighted low-frequency contribution of the future-slab diffusion; it is NOT controlled at weak coupling. No physical mass gap or continuum gate is proved.

## 1. Restore the actual local future slab

Fix the initial spatial configuration U=U_0. For m>=1 let mu_(m,U) be the probability on free slices U_1,...,U_m with density proportional to product_(t=0)^(m-1) T(U_t,U_(t+1)). The last boundary is free. The normalized Wilson transfer has the notation of QM-64: P=T/lambda0, unique positive normalized Omega, and K(U,dV)=P(U,V)Omega(V)/Omega(U)dV. Up to constants the slab log density ell is the sum of beta S on interior free slices, beta S/2 at the free endpoint, and beta U_t dot U_(t+1) for consecutive slices. The fixed U_0 contributes only a linear field to the first free slice; no derivatives in U_0 are taken.

The first free slice law is proportional to T(U,V)(P^(m-1)1)(V)dV. At fixed finite spatial cutoff, P^(m-1)1 tends in Haar L^2 to <Omega,1> Omega by compact positive transfer spectral calculus. Boundedness of the fixed-U kernel and positivity of the normalization give L^1 convergence of the marginal for every U to K(U,.). This limit uses no uniform temporal mixing rate. Let Sigma_m(U) be the full ambient covariance matrix of the first free slice V=U_1, and Sigma(U) the actual posterior covariance. Then Sigma_m(U)->Sigma(U) entrywise for every U, by boundedness of the coordinate observables.

## 2. Positive decomposition from the weighted Hodge Laplacian

On the compact connected slab product of round S^3 factors, with its smooth positive density exp(ell), let L_m=-Delta-grad ell dot grad denote the nonnegative scalar weighted Laplacian, and A_m=d d_mu^*+d_mu^* d the weighted Hodge Laplacian on one-forms, with the adjoint taken in L^2(mu_(m,U)). Equivalently under the metric identification with vector fields,

    A_m=nabla_mu^* nabla + Ric - Hess ell.

It is self-adjoint and nonnegative by the first expression, even when Ric-Hess ell has negative directions. Use its closed elliptic realization. The identity A_m d=d L_m follows from d^2=0 and the weighted adjoint definitions. The product is simply connected with first de Rham cohomology zero; in particular no harmonic one-forms survive. In fact only the exact-form subspace is needed below.

For an arbitrary real ambient coefficient vector b=(b_l in R^4) on the first free slice put F_b(V)=sum_l b_l dot V_l, F_b^0=F_b-E_mu F_b, and D_m b=grad F_b, a vector field on the slab. The linear map D_m has operator norm at most one since each spherical gradient is the orthogonal tangent projection of b_l and all other slices have zero gradient. For eta>0 define finite-dimensional matrices by their quadratic forms,

    b^T R_(eta,m)(U) c = <D_m b,(A_m+eta)^(-1) D_m c>_mu,
    b^T B_(eta,m)(U) c = eta <F_b^0,(L_m+eta)^(-1)F_c^0>_mu.

The elliptic spectral theorem and the intertwining identity give

    <D_m b,(A_m+eta)^(-1)D_m c>
      = <F_b^0,L_m(L_m+eta)^(-1)F_c^0>.

Indeed for each nonconstant normalized scalar eigenfunction of eigenvalue lambda>0, its differential divided by sqrt(lambda) is an orthonormal exact-form eigenvector of A_m with eigenvalue lambda. Expand the two smooth centered functions in the scalar basis. This is the regularized Helffer-Sjostrand representation. Adding the two multipliers lambda/(lambda+eta) and eta/(lambda+eta) yields exactly

    Sigma_m = R_(eta,m)+B_(eta,m),
    0<=R_(eta,m)<=eta^(-1) I,   0<=B_(eta,m)<=Sigma_m.       (1)

The first upper uses ||D_m||<=1 and A_m>=0. All orders are quadratic-form orders on finite ambient coefficient space, not entrywise inequalities. No assumption of positive Bakry-Emery curvature is needed.

For a fixed b the remainder has the exact scalar spectral description

    b^T B_(eta,m) b = integral eta/(lambda+eta) d mu_(F_b^0)(lambda).

Here mu_(F_b^0) is the spectral measure of L_m in F_b^0. For any s>0 this yields the upper

    b^T B_(eta,m)b <= ||1_(0,s](L_m)F_b^0||^2
                         + eta/(s+eta) Var_mu(F_b).

Thus a uniform estimate on this remainder requires control of a spectrally weighted collective component of the local future-slab diffusion. A large eta can make the regularized part small while increasing the remainder. The scalar diffusion spectrum is NOT the physical Wilson Hamiltonian spectrum.

## 3. Uniform spatial locality of the regularized part

Use the graph whose vertices are free link variables indexed by (time, spatial link). Distinct vertices are adjacent when they share a spatial plaquette on one slice or are equal spatial links on adjacent free slices. There are at most 12 spatial incidences and two temporal incidences per vertex (counting multiplicity if necessary). The product connection preserves the individual tangent summands. In the block decomposition of A_m over link-index components, the weighted rough Laplacian and Ricci are block diagonal, even though their coefficients depend on all link variables. Only the mixed blocks of -Hess ell connect distinct components. Each spatial mixed Hessian for a shared plaquette has norm at most beta by quaternion multiplication's multilinearity and norm multiplicativity, and each temporal mixed Hessian has norm at most beta by the Euclidean inner product. The row and column sums of off-diagonal block norm bounds are therefore at most 14 beta, uniformly in m,U,n. The endpoint half weights only improve this bound.

Let d(l,j) be graph distance in the spatial link graph (adjacency by common spatial plaquette). For two nonempty spatial sets I,J of first-slice links let d(I,J) be their minimum distance. On the full free slab, multiply each tangent component at (t,l) by w_l=exp(alpha dist(l,J)), constant in the configuration and in time. This defines a bounded invertible diagonal operator W at each finite cutoff; adjacent components have log weights differing by at most alpha. It commutes with the diagonal differential blocks. The difference E=W A_m W^(-1)-A_m is a bounded off-diagonal multiplication operator, with

    ||E||<=14 beta (exp(alpha)-1)

by the block Schur bound. The conjugation preserves the operator domain because W is constant on each tangent-index component and the off-diagonal part is bounded. Take

    alpha=log(1+eta/(28 beta)).

Then ||E||<=eta/2, and the inverse of A_m+eta+E has norm <=2/eta by the Neumann inverse around A_m+eta, whose inverse norm is <=1/eta. As this inverse equals W(A_m+eta)^(-1)W^(-1), the block from J to I on the first slice of the regularized resolvent has norm <=(2/eta)exp(-alpha d(I,J)). The gradients D_m are contractions supported on the same components as b, so

    ||(R_(eta,m))_(I,J)|| <= (2/eta) exp(-alpha d(I,J)).     (2)

This holds even for sets with arbitrarily many links, with no factor of their cardinality. In particular it holds for each pair l,j. The distance is a lattice distance, not a physical distance. This is locality of a REGULARIZED covariance contribution, not exponential decay of the full conditional or vacuum covariance. In the strong-coupling regime of QM-64 one can also take advantage of the uniform positive curvature bound; here eta>0 provides the resolvent bound at arbitrary beta without that assumption.

## 4. Actual stationary posterior limit and mixed Bochner budget

For each fixed spatial cutoff, beta, eta, the finite matrices R_(eta,m)(U) are measurable in U (smooth positive parameter-dependent elliptic problems at finite m, or use smooth-basis variational approximation). Their entries are uniformly bounded by 1/eta. Take a weak-* convergent subsequence in the finite product of L^infinity(nu) spaces; this is possible sequentially since the predual L^1(nu) is separable. Write R_eta for a measurable representative of its limit and B_eta=Sigma-R_eta. Sigma_m converges also weak-* because each entry is uniformly bounded by the bounded quaternion coordinates. The positivity, norm and block bounds in (1)-(2) are closed convex finite-dimensional conditions and pass to the weak-* limit (test the inequalities on measurable subsets and countable dense constant vector pairs). They hold simultaneously for almost every U, for all spatial sets at that finite cutoff. A gauge-equivariant representative may be obtained by averaging over the compact gauge group; the constraints are invariant under the orthogonal endpoint action. No uniqueness or convergence rate of the decomposition is asserted. The limit establishes an actual vacuum-posterior decomposition

    Sigma=R_eta+B_eta,  R_eta>=0, B_eta>=0,
    ||R_eta||<=1/eta,  ||(R_eta)_(I,J)||<=2 exp(-alpha d(I,J))/eta.  (3)

The decomposition exists for each eta and cutoff; no simultaneous choice or spectral convergence of L_m as m->infinity is claimed.

Let p=grad f, with f smooth real invariant as in QM-66, and D(f)=integral |p|^2 dnu. Because (3) is a pointwise operator bound, it applies to the actual configuration-dependent gradient, not merely fixed test coefficients. For any PSD matrix R with norm <=1/eta, its mixed quadratic form (diagonal link blocks deleted) is at most |p|^2/eta since the diagonal contribution is nonnegative. Likewise the mixed form for B_eta is at most p^T B_eta p. Hence

    C_mix(f) <= eta^(-1) D(f)+ integral p^T B_eta p dnu.       (4)

Insert this in QM-66's exact identity to obtain

    ||L_nu f||^2 >= sum_l ||L_l f||^2 + H_mix(f) - beta S_mix(f)
                    -(2 beta^2/eta) D(f)
                    -2 beta^2 integral p^T B_eta p dnu.      (5)

For complex f apply the real result to real and imaginary parts. For instance eta=4 beta gives a regularized mixed-covariance loss <=(beta/2)D and alpha=log(8/7), both volume independent. More generally one can reduce this part's loss to any fixed epsilon beta D by taking eta>=2 beta/epsilon, at the cost of retaining a larger remainder. This is not a proof of net compensation: the unknown term can be large, and the spatial mixed Hessian also remains. The eta=4 beta choice is a demonstration of the separation, not an optimized physical scale. Along the inherited beta(a) trajectory, a fixed lattice decay length corresponds to shrinking physical distances; no continuum clustering follows.

In the known regime beta<1/10, the uniform slab gap kappa=2-20 beta of QM-64 implies the optional stronger remainder bound B_(eta,m)<=eta/[kappa(kappa+eta)] I by the exact-form spectral representation and ||D_m||<=1. It passes to the limit. No analogous uniform bound is derived at large beta.

## 5. Prior art, tests, and decision

Weighted Hodge/Helffer-Sjostrand covariance formulas and conjugated-resolvent exponential off-diagonal bounds are standard techniques. See V. Bach and J. S. Moller, Correlation at low temperature: I. Exponential decay, J. Funct. Anal. 203 (2003), 93–148 (publisher abstract inspected, https://www.sciencedirect.com/science/article/pii/S0022123603000466), and H. Shen, R. Zhu and X. Zhu, A stochastic analysis approach to lattice Yang-Mills at strong coupling, Commun. Math. Phys. 400 (2023), 805–851, https://arxiv.org/abs/2204.12737 (abstract inspected). Strong-coupling exponential decay is established in the literature and is not claimed new. The candidate incremental application here is the arbitrary-beta positive regularized covariance split for the actual stationary Wilson posterior, obtained by restoring the local future slab, with a set-to-set locality estimate and its direct insertion into the QM-66 mixed-only gradient budget. No exhaustive novelty audit or independent review.

qm67-test.mjs: 122024 deterministic controls PASS in isolated JS runtime, including 100 finite positive sparse matrix resolvent models at varied beta, eta and sizes, positive remainder and mixed-form inequalities, and four-slice Wilson link-incidence checks on n=4,5,8. Maximum scaled numerical residual 1.06e-13 (rounded upward). These tests are matrix/geometry controls only; they do not solve the interacting Wilson slab diffusion, simulate its vacuum, or independently certify the analytic proof. Full repository suite not run.

Changed files: this proof/handoff, ORIGINAL-PROOFS.md append, README.md roadmap, qm67-test.mjs. Reproduce auxiliary controls with node yang-mills/qm67-test.mjs.

Next acceptance target: bound the remainder in (5) on true physical gradients using specific non-Abelian Wilson dynamics, not an assumed uniform gap of the restored future slab. The spectral formula identifies which conditional diffusion modes would have to be suppressed; merely adding larger eta or proving locality of the regularized term cannot solve the mass problem. No BP, IR, SSC or continuum gate is closed.
