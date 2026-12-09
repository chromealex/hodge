# BP-03 — physical Fisher metric, exact orbit-stratum ranks and singularity obstruction

Baseline 9e85610521efb3f055d18a882be4fd77ae41df08, 2026-12-09. Follow BP-03-TRANSFER-FISHER-METRIC-DIVERGENCE.md. Test whether removing pure gauge directions yields an independently controlled collective adaptive diffusion. The exact physical score has a smaller covariance than the raw score. We determine its rank on all orbit strata for the actual finite SU(2) Wilson transfer and show why the previous uniform raw ellipticity does not transfer to the physical score metric. We obtain a stronger pointwise physical gradient comparison but NOT its collective Poincare inequality. No BP completion or mass gap.

## 1. Physical score instead of the raw temporal score

Use the preceding note's actual stationary raw temporal-gauge pair, beta>0, on a connected periodic spatial lattice of periods at least four. Let M=(SU(2))^m, G the full vertex gauge group, q:M->M/G the orbit observation, and pi=psi^2 Haar the actual stationary slice measure. The raw conditional transition at x has density proportional to h(y) exp(beta sum_e x_e dot y_e), where h=b psi is smooth strictly positive and gauge invariant at finite cutoff. Write D(x)=(C h)(x) for the integral of the numerator; C is the product central convolution with exp(beta sum_e x_e dot y_e). All quantities in this note are finite-cutoff first.

For u in T_x M the centered raw score is
    s_u(x,Y)=beta sum_e u_e dot (Y_e-E[Y_e|X=x]).
Its variance is C_beta(x)[u,u] from the preceding note. Introduce the observed score
    s_phys,u(x,q(Y))=E[s_u(x,Y)|X=x,q(Y)]
and the bilinear covariance F_beta(x)[u,v]=E[s_phys,u s_phys,v|X=x].
The orbit law is invariant under gauge transformations of x, because the raw conditional law is simultaneously gauge equivariant and q(Y) is unchanged by them. More explicitly the pushforward transition has density relative to the pushforward of product Haar proportional to
    h(y) integral_G exp(beta sum_e x_e dot (g y)_e) dg / D(x),
with any representative y. It is smooth positive in x at fixed cutoff. Differentiating this integral identifies its logarithmic derivative with s_phys,u. Thus F_beta is its exact Fisher information tensor, not a choice of quotient coordinates.

The law of total covariance gives
    C_beta(x)[u,u]-F_beta(x)[u,u]
        = E[Var(s_u(x,Y)|X=x,q(Y))|X=x] >=0.          (1)
In particular F_beta<=C_beta as quadratic forms. F_beta annihilates the tangent space to the gauge orbit. The difference in (1) can also remove nongauge directions, as proved below. The raw score's pointwise ellipticity lower cannot be applied to F_beta. These are standard observed/complete score identities, used here with the actual physical projection.

## 2. Kernel characterization by finite representation inversion

For each x and u, F_beta(x)[u,u]=0 if and only if d(Pf)(x)[u]=0 for every physical f in L2(pi). The forward implication is conditional covariance differentiation. Conversely, the observed score is a bounded function of the orbit at fixed x and finite lattice, and one may use that function itself as a test f; the orbit transition has a strictly positive bounded density relative to the stationary orbit marginal. The conditional covariance then equals its variance.

We prove the stronger characterization
    ker F_beta(x) = intersection of ker d p(x)
                       over invariant coordinate polynomials p.       (2)
For this purpose C is strictly positive on every finite Peter-Weyl component: on one SU(2) factor its central eigenvalue in the irreducible representation of dimension n is a positive common normalization times I_n(beta)/I_1(beta), as in BP-03-BARE-HOLONOMY-CONDITIONAL-MIXING.md. These eigenvalues are positive for beta>0 by the positive Bessel power series. On the finite product their products are positive. Restrictions of coordinate polynomials have finite Peter-Weyl expansions (fundamental tensor powers). C commutes with the spatial gauge group, since each factor commutes with both translations. Thus for an invariant polynomial p, C^(-1)p exists in the same finite representation span and is invariant. The physical test f=(C^(-1)p)/h is smooth and in L2(pi), and the actual Markov formula gives Pf=p/D. If u is in ker F_beta, take p=1 to conclude dD[u]=0; then take all p to conclude dp[u]=0. For the converse it is enough to identify the common invariant polynomial differential kernel explicitly, as in section 3, and show that every smooth invariant function has differential zero on that kernel. No uniform bound on C^(-1), h or D is asserted; this is a pointwise kernel proof only.

## 3. Exact ranks, including reducible configurations

Choose a deterministic spanning tree of the connected spatial lattice and a root. Tree gauge fixing is a smooth change of variables: record the transports from the root to each non-root vertex, and the b=m-|vertices|+1 non-tree based loop holonomies. This is a diffeomorphism of the raw product group with SU(2)^(|vertices|-1) times SU(2)^b, with inverse given by the tree transports and the non-tree holonomies. The physical variables are the simultaneous-conjugation orbits of the b based quaternions q_i=(t_i,v_i). For SU(2), conjugation rotates all imaginary vectors v_i in R^3 by the same SO(3) rotation. The following invariant functions are coordinate polynomials on the original raw links:
    t_i,   v_i dot v_j,   det(v_i,v_j,v_k).
Inversions and path products are polynomial on unit quaternions. Every smooth invariant function in the raw links is independent of the tree transports and is a smooth simultaneously conjugation-invariant function of the q_i. This reduces the differential calculation to the b spheres.

Case A: at least two v_i,v_j are linearly independent. Form the smooth local oriented orthonormal frame from v_i, the normalized component of v_j perpendicular to v_i, and their cross product. The components of every v_k in this frame are smooth functions of the scalar parts, dot products and triple determinants: lengths are determined by 1-t_i^2; the first two components use the dot products, and the third uses the triple determinant divided by the nonzero frame normalizer. If all polynomial differentials vanish along a tangent, then the scalar parts and these frame components have zero derivatives. Only a common infinitesimal rotation of the frame remains, precisely a simultaneous conjugation tangent. Conversely all invariants annihilate such tangents. The remaining gauge tree variables are also vertical. Thus the kernel in (2) is exactly the raw orbit tangent and
    rank F_beta(x)=3b-3.                            (3)
This is the principal orbit stratum. It has full product Haar and pi measure for b>=2, since having all imaginary vectors collinear is a lower-dimensional event. The spatial lattice in this note has b>=2.

Case B: all v_i lie on one axis n and at least one is nonzero. The stabilizer contains all rotations about n. At this configuration the differential of every smooth invariant function vanishes on the transverse two-dimensional variations of each v_i (average the tangent over that stabilizer). The remaining tangent along the common-axis circle is one-dimensional per quaternion, including those equal to +/-I. Parameterize it by q_i=(cos theta_i,sin theta_i n). If sin theta_i !=0, dt_i determines dtheta_i. If sin theta_i=0, choose j with sin theta_j!=0; the differential of v_i dot v_j determines dtheta_i because cos theta_i=+/-1 and the term involving dv_j vanishes. Hence the displayed polynomials detect all b axial tangent components and no transverse ones. The rank in this case is exactly
    rank F_beta(x)=b.                               (4)
The common kernel includes the conjugation orbit and additional transverse directions. These transverse directions are not to be identified with pure gauge at this singular stratum.

Case C: all q_i are central (+/-I). The stabilizer is the entire SU(2) conjugation group; every tangent on the b spheres is a copy of the adjoint three-dimensional representation. Averaging over the stabilizer annihilates all those tangent vectors. Thus every invariant differential vanishes and
    F_beta(x)=0.                                   (5)
This includes the identity link configuration and any flat connection with all based loop holonomies central. General flat connections with noncentral commuting holonomies are in case B, not case C.

The preceding three calculations show that vanishing of the polynomial differentials implies vanishing of every smooth invariant differential, completing the converse of (2) via smoothness of Pf. They do not assume the orbit space is a smooth manifold at reducible points. All ranks are for the observed physical score on the raw tangent space (tree directions already contribute zero). No gauge fixing is used to change the measure or to estimate its Jacobian.

## 4. Stronger physical gradient form and a pointwise comparison obstruction

For invariant f and every tangent u, conditional differentiation gives
    d(Pf)[u]=E[(f(Y)-Pf(x)) s_phys,u(x,q(Y))|X=x].
Hence |d(Pf)[u]|^2<=Var(f(Y)|X=x) F_beta(x)[u,u]. This holds also for complex functions by the Hermitian pairing and the corresponding real/imaginary energy sum. The gradient of Pf belongs to the range of F_beta by section 2. Let F_beta^+ denote the Moore-Penrose inverse with zero on its kernel. The pointwise dual inequality, obtained by optimizing over u, is
    <grad Pf,F_beta^+ grad Pf> <= Var(f(Y)|X=x).
For any covector in the range of F_beta, the inverse quadratic form of F_beta is at least that of C_beta, since F_beta<=C_beta and the dual form is the supremum of 2<grad,u>-metric[u,u]. Thus
    E_C(Pf) <= integral <grad Pf,F_beta^+ grad Pf> d pi <= A(f).     (6)
The integral is meaningful for Pf even if F_beta^+ is unbounded on approach to singular strata. On invariant smooth functions the gradient annihilates the kernel at each x. No selfadjoint realization, form-domain characterization or uniform lower of the new possibly singular form is assumed. The low-band estimate follows as before by inverting P on P>=tau, with upper (tau^(-2)-1)||f||^2. The improvement in (6) is pointwise exact on physical output scores; it is not a collective lower.

There is also a strict obstruction to bounding the two metrics by comparable pointwise constants. The raw C_beta has the positive lower kappa_beta from the preceding note, whereas F_beta is smooth and zero at an all-central configuration x0. Principal configurations approach x0, and F_beta tends to zero there in operator norm by smoothness. At each such principal x choose a raw unit vector orthogonal to the gauge orbit tangent, possible since 3b-3>0. Its C_beta cost is >=kappa_beta while its F_beta cost tends to zero. Consequently no finite constant K (even depending on the fixed lattice and beta) can bound C_beta[u,u]<=K F_beta[u,u] on ALL principal horizontal directions. By smoothness and positivity of the finite-cutoff density, the failure also holds for essential-uniform bounds. This is not a failure of the desired physical Poincare inequality: inverse metrics become large, not small, near the singular configurations. Neither can one replace F_beta by a uniformly elliptic quotient metric simply because the raw metric is uniformly elliptic.

## 5. Decision

Gauge-orbit geometry gives an exact rank classification and sharper physical score form but no uniform collective coercivity. The ranks are properties of the compact group action and of strict positivity of all finite representation coefficients, not a quantitative lower for a mass. The singular strata need not carry significant probability, and pointwise degeneration is not an argument for or against the actual transfer gap. The next acceptance target remains a collective lower for physical variance in the adaptive form, or another independent infrared estimate. In particular do not continue refining finite-cutoff rank or ellipticity without a physical-scale variance bound. The previous ordinary/adaptive diffusion criteria remain conditional. No BP-03 completion, historical continuum gate closure or Yang-Mills mass gap.

Prior art: the observed-score conditional expectation and missing information decomposition are classical Fisher/Louis identities (see L. Mao, Missing Data: Foundations and Methods, section 2.5, https://lmaowisc.github.io/missing_data/chapter-2.html, indexed excerpt inspected). Tree gauge fixing, the simultaneous SO(3) invariants and finite Peter-Weyl inversion are standard constructions. Candidate technical increment is the exact observed Fisher kernel/rank classification for the actual physical Wilson conditional law, the stronger physical inequality (6), and the noncomparability of the raw and physical pointwise metrics. No claim of originality of the standard tools, exhaustive priority audit or independent review.

Diagnostics actually run in Python/NumPy in this turn: 300 Jacobian rank checks of scalar, Gram and triple-product invariant polynomials on products of b=2,3,5,8,12 unit quaternions, at generic, common-axis and central configurations, 20 seeded draws each. Every computed rank matched (3)-(5); minimum nonzero sampled singular value 0.0026575097 (not a uniform bound). 150 seeded finite conditional-score controls checked (1) and the pseudoinverse dual variance inequality; maximum decomposition error 6.66e-16, minimum numerical slack -8.22e-15, consistent with floating-point rounding and the 1e-9 test tolerance. These checks verify control algebra, not the actual Wilson Fisher matrix or its spectrum. No executable files changed or full repository suite run. Archive candidate derivation in ORIGINAL-PROOFS.md without incrementing the proof-progress counter.
