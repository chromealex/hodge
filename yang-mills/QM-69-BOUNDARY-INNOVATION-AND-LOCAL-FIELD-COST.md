# QM-69 — all-direction boundary innovation, local-field inverse cost, and residual mean

Baseline ff91e445beb7e10938596e6cfdb1e32f8238ed5d, 2026-12-10, continuation of QM-68. Actual finite-cutoff isotropic Wilson SU(2) transfer, cubic periodic spatial torus n>=4. Proves a volume- and slab-length-independent regularized low-frequency estimate for the sum of first-slice one-link conditional innovations, for arbitrary boundary coefficient vectors, including configuration-dependent physical gradients after conditioning on the initial slice. Improves the estimate on strong-local-field exteriors. The remaining conditional-mean contribution is NOT bounded by the needed collective coercivity estimate. No physical mass gap or continuum gate is proved.

## 1. Exact local conditional decomposition in the restored future slab

Fix U_0=U and use the free future-slab law mu_(m,U) of QM-67 with m>=2, write V=U_1, W=U_2. Let L_m=-div_mu grad be its scalar weighted Laplacian and Q_eta=(eta/(L_m+eta))^(1/2), eta>0. For a fixed real ambient first-slice coefficient b=(b_l in R^4), let F_b=sum_l b_l dot V_l. For each first-slice link l, E_l denotes conditional expectation given all other free variables (the initial U is fixed).

The exact local Wilson conditional law of V_l=q is the tilted unit S^3 Haar law

    mu_h(dq)=exp(h dot q) dHaar(q)/Z(h),
    h_l=beta [h_sp,l(V_outside_l)+U_l+W_l],  |h_l|<=6 beta.

The first free slice is interior for m>=2; hence its spatial coefficient is beta, not beta/2. Define n_l=h_l/|h_l| when h_l!=0 and r(H)=E_(mu_(H n)) n dot q. Rotational symmetry gives E_l V_l=r(|h_l|) n_l (zero if h_l=0). Set

    z_l=b_l dot (V_l-E_l V_l),
    Z_b=sum_l z_l,
    M_b=sum_l b_l dot E_l V_l-E_mu F_b.

Then F_b-E_mu F_b=Z_b+M_b exactly. These two sums are not asserted to be orthogonal. All dependence in E_l V_l is local in the first two free slices and the fixed boundary, but their law can contain long-range correlations.

If l,j share no spatial plaquette, z_j is measurable outside l and E_l z_l=0, so E z_l z_j=0. Each link has at most 12 spatial interaction incidences. Thus by 2|ab|<=a^2+b^2,

    ||Z_b||^2<=13 sum_l E|z_l|^2<=13 ||b||^2.

No independence of all first-slice variables is assumed.

## 2. A local inverse-divergence bound on a tilted sphere

Use the uniform tilted-S^3 Poincare constant C0=pi^2/2 proved in QM-59. For fixed h and b let z(q)=b dot (q-E_mu_h q). The conditional weighted Laplacian has kernel constants and positive gap at least 1/C0; solve L_h phi=z with centered smooth phi. With X=grad phi, -div_mu_h X=z and

    integral |X|^2 dmu_h=<z,L_h^(-1)z><=C0 Var_mu_h(b dot q)<=C0 |b|^2.

A stronger bound uses the exact local field H=|h|. For H>=1, let n=h/H, b=b_parallel n+b_perp with b_parallel scalar and b_perp perpendicular to n. Let K be the ambient skew linear map Kq=b_perp(n dot q)-n(b_perp dot q), so K n=b_perp. The spherical Killing field X_perp(q)=Kq/H has Haar divergence zero and

    -div_mu_h X_perp=b_perp dot q,
    integral |X_perp|^2 dmu_h<=|b_perp|^2/H^2.

The perpendicular mean is zero by symmetry. For the radial source b_parallel(n dot q-r(H)), put s=1-n dot q in [0,2]. Its Haar-derived tilted radial density is proportional to sqrt(s(2-s)) exp(-Hs). The normalizer is >=(2/(3e)) H^(-3/2), by integrating 0<=s<=1/H where 2-s>=1 and exp(-Hs)>=exp(-1). The unnormalized second moment numerator is <=sqrt(2) Gamma(7/2) H^(-7/2) by extending its upper integral to infinity. Therefore

    Var_mu_h(n dot q)<=E_mu_h s^2<=20/H^2,

since (3e sqrt(2)/2) Gamma(7/2)<20. Solve the radial weighted Poisson equation using C0, obtaining a vector field X_parallel with cost <=20 C0 |b_parallel|^2/H^2. The sum of the two vector fields solves the entire centered linear source. By Minkowski and Cauchy-Schwarz, its squared norm is <=(1+20 C0)|b|^2/H^2<100 |b|^2/H^2. The minimal Poisson solution has no greater cost, by weighted integration by parts against the potential, since a difference of solutions is weighted divergence-free. Thus for all h, including zero, the minimum cost is bounded by

    c(H)|b|^2,  c(H)=min(C0,100/H^2), c(0)=C0.

For 0<H<1 the second entry exceeds C0, so the first estimate suffices. This argument needs only a one-sphere Poincare theorem, not an all-slab diffusion gap. The angular identity comes from a rotation changing the field direction; it is not an assumption that the physical excitation itself is a rotation.

## 3. Collective low-frequency estimate, with no coloring loss

For each l solve the centered one-link conditional Poisson equation for z_l on the fibre V_l while freezing every other variable, and use the vector field X_l=grad_l phi_l in that link's tangent summand only. These solutions are measurable in their frozen parameters: the conditional density is smooth strictly positive, and the centered elliptic inverse can for instance be approximated by a smooth finite-basis variational solve. Only derivatives in the target link are used, so no regularity or derivative bound in the frozen exterior is required. The L^2 vector fields are uniformly integrable by section 2.

As the tangent summands for different links are pointwise orthogonal, X=sum_l X_l obeys

    ||X||_mu^2=sum_l ||X_l||_mu^2<=sum_l |b_l|^2 E_mu c(|h_l|).

Fibrewise integration by parts, followed by averaging, gives for every smooth test f on the full slab

    <Z_b,f>_mu=<X,grad f>_mu.

This identity extends to the closed gradient form domain by density. Take f=Q_eta g with arbitrary unit g in L^2(mu); the spectral theorem gives ||grad Q_eta g||^2<=eta ||g||^2. By duality,

    ||Q_eta Z_b||^2<=eta sum_l |b_l|^2 E_mu c(|h_l|)
                         <=eta C0 ||b||^2.                   (1)

The same proof with the low spectral projector 1_(0,s](L_m) gives the bound with s in place of eta. Also Q_eta is a contraction, so the estimate can be intersected with 13 ||b||^2. Neither a sum of overlapping color variance budgets nor a factor of the number of links occurs. This controls the innovation for any boundary direction, not merely the orbit generators of QM-68. It also differs from QM-60: the source here is the centered first-slice linear boundary score itself and the norm is the regularized scalar slab spectral norm.

On the good event |h_sp,l(V)|>=h0>2, the reverse triangle inequality gives |h_l|>=beta(h0-2). In (1) we may use the additional bound

    E_mu c(|h_l|)
      <=100/[beta^2(h0-2)^2]+C0 Pr_mu(|h_sp,l(V)|<h0).       (2)

The good-field term has order beta^(-2), with no dependence on the volume. There is NO claimed uniform small probability for the bad event weighted by an arbitrary physical gradient.

## 4. Residual conditional mean and the actual vacuum limit

For b tangent to the fixed U, b_l dot U_l=0. Then the uncentered contribution to M_b can be written exactly as

    sum_l [r(beta |a_l|)/|a_l|] b_l dot [h_sp,l(V)+W_l],
    a_l=h_sp,l(V)+U_l+W_l.

At a_l=0 use the continuous extension of the coefficient (r(H)/H tends to 1/4 at zero, from differentiation at Haar). This expression shows explicitly that after removing conditional innovations, the source is a local spatial staple field and the second future slice, not merely another vertical Ward current. Local dependence of this observable does NOT imply decay of its correlations.

Define the positive matrix N_(eta,m)(U) by b^T N_(eta,m)b=||Q_eta M_b||^2. In QM-67 notation b^T B_(eta,m)b=||Q_eta(F_b-E F_b)||^2. For every epsilon>0, the exact decomposition and (1) give the two quadratic-form inequalities

    B_(eta,m) <= (1+epsilon) N_(eta,m)+(1+1/epsilon) eta C_m,
    N_(eta,m) <= (1+epsilon) B_(eta,m)+(1+1/epsilon) eta C_m,

where C_m is diagonal by link, with its scalar block E_mu c(|h_l|) times the ambient identity. These follow from the Hilbert-space inequality ||x+y||^2 <= (1+epsilon)||x||^2+(1+1/epsilon)||y||^2, in either direction. They hold for all b simultaneously, including tangent directions. The corresponding sharp triangle inequality in each direction is

    |sqrt(b^T B_(eta,m)b)-sqrt(b^T N_(eta,m)b)|
       <=sqrt(eta b^T C_m b).                              (3)

The first two future slices converge in total variation at each fixed U to the stationary two-step conditional law K(U,dV)K(V,dW), by the same positive-transfer spectral convergence as QM-67 with the final free-end factor P^(m-2)1. The entries of C_m converge to C_in(U) with blocks E[c(|h_l|)|U]; they are bounded by C0. At any fixed finite spatial cutoff, the entries of N_(eta,m) are uniformly bounded in m and U (use |E_l V_l|<=1, centering and Q_eta contraction), though this crude bound can grow with the number of links. Along a further weak-* subsequence of the QM-67 construction of B_eta, N_(eta,m) has a measurable positive matrix limit N_eta. Both displayed quadratic-form inequalities pass to the limit by the same measurable-set and dense-coefficient tests. For simultaneous validity in epsilon use positive rational epsilon and continuity. Optimizing epsilon yields (3) for the limiting matrices with C_in in place of C_m (including zero cases by continuity). No unique limit or spectral convergence of L_m is asserted.

For any smooth real physical midpoint f use p(U)=grad f(U) as b in the pointwise limiting inequalities and integrate against the actual stationary nu. In particular

    integral p^T B_eta p dnu
      <=(1+epsilon) integral p^T N_eta p dnu
          +(1+1/epsilon) eta integral sum_l cbar_l(U)|p_l|^2 dnu,
    cbar_l(U)=E[c(|h_l|)|U].

The second term has volume-independent upper (1+1/epsilon) eta C0 D(f). With (2) it can be further bounded by eta times an explicit beta^(-2) contribution on good local fields plus an actual gradient-weighted bad-staple probability. Multiplication by 2 beta^2 to insert into QM-67's Bochner budget gives a local-innovation loss at most 2(1+1/epsilon) beta^2 eta C0 D(f), or a good-field loss proportional to eta D(f) plus the bad-field term. These are inequalities for the original physical gradients, not lifted approximants. Complex functions follow by summing the real and imaginary versions.

## 5. Acceptance decision

The local centered boundary fluctuation has a uniform low-frequency upper for all directions, and its inverse-divergence cost improves on strong conditional fields. But the new matrix N_eta is an uncontrolled collective conditional-mean covariance contribution; the local-field improvement does not bound it, and its cross term with the innovation must not be dropped. Moreover taking eta small enlarges the regularized part R_eta upper of QM-67. The present decomposition gives no net compensation of the QM-66 mixed budget and no lower on the physical weighted-Laplacian gap at weak coupling. It relies on compact conditional sphere geometry, with Abelian analogues; the genuinely noncommutative dynamics would have to enter in estimating the remaining spatial staple/next-slice mean correlations.

Next acceptance target: prove an actual non-Abelian quantitative bound on N_eta (or a sharper signed mixed form), using the spatial action and its relation to the next slice, with an explicit scale that survives the Bochner inequality. Alternatively change to an original-measure physical block route if this residual cannot be controlled; do not present repeated conditional decompositions as closing a continuum step. No BP, IR, SSC or continuum gate is closed.

## 6. Prior art, tests and handoff

The conditional Poisson inverse and divergence duality are standard functional analysis; QM-59 supplies the tilted-sphere Poincare inequality. The rotational mean of the von Mises-Fisher law is classical; see Rumcheva and Presnell, An Improved Test of Equality of Mean Directions for the Langevin-von Mises-Fisher Distribution, https://pmc.ncbi.nlm.nih.gov/articles/PMC5890534/ (indexed equations (1)-(2) inspected). Local Wilson conditional law and slab spectral regularization are inherited from QM-47/67. Candidate incremental result is the all-link orthogonal tangent-divergence construction for the true future-slab boundary score, explicit local-field cost min(pi^2/2,100/H^2), and its actual stationary gradient-weighted residual comparison. No exhaustive novelty audit or independent review.

qm69-test.mjs: 26605 deterministic controls PASS in isolated JS runtime, including radial flux quadrature at 12 tilts H=0 through 300, 8000 quaternion/ambient rotation cases, 20 auxiliary finite sign Gibbs rings checking nonneighbor innovation orthogonality and variance, and spectral multiplier arithmetic. Maximum scaled numerical residual 1.61e-14 (rounded upward). These tests do not solve the interacting Wilson slab diffusion, simulate the actual SU(2) vacuum, or independently certify the analytic proof. Full repository suite not run.

Changed files: this proof/handoff, ORIGINAL-PROOFS.md append, README.md roadmap, qm69-test.mjs. Reproduce auxiliary controls with node yang-mills/qm69-test.mjs.
