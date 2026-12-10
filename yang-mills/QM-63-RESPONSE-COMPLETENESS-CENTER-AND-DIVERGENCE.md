# QM-63 — exact response-completeness obstructions and weighted divergence cost

Baseline 11db97e505bf95be2aabf43761cc3e27598dd757, 2026-12-10, continuation of QM-62. Actual finite-cutoff isotropic Wilson SU(2) transfer on a periodic spatial cubic torus n>=4, beta>0. This stage proves two exact obstructions to completeness of the QM-62 deformation responses and identifies the optimal cost of extending to general infinitesimal flows. It does NOT prove that a missing sector has small energy, or establish a physical mass gap or continuum gate.

## 1. Center selection rule for contractible holonomy fields

For each coordinate direction i define the center transformation Z_i on one slice by multiplying by -1 every positive i-link with base coordinate x_i=n-1, leaving all other links unchanged. These three commuting involutions preserve product Haar and the round product metric. Every elementary spatial plaquette intersects each seam an even number of times, so S(Z_i U)=S(U). Simultaneously transforming U,V preserves U dot V and therefore T(Z_i U,Z_i V)=T(U,V). The induced pullbacks are commuting self-adjoint unitaries on Haar space, commuting with P=T/lambda0. They commute with the physical gauge action since -1 is central, and the unique normalized positive vacuum Omega is invariant under each. Thus the gauge-invariant finite-torus Hilbert space decomposes into eight orthogonal center-character sectors, each preserved by P and H_a=-log P/a.

A winding loop in direction i intersects its seam once and the other seams zero times. Its real trace W_i is gauge invariant and odd under Z_i, even under the other two. Products over a subset of directions realize each character; they are nonzero functions (for example all equal to one at the identity configuration). Hence all eight sectors are nonempty. This concerns the full finite-torus invariant Hilbert space, not a claim that every charged sector survives as a finite-energy sector of an infinite-volume vacuum representation.

For a QM-55 perpendicular elementary plaquette field X, the imaginary generator is unchanged under Z_i. The component XU_l transforms by the same link sign as U_l. Thus X commutes with the pullback by Z_i. The same holds for the two-plaquette commutator fields of QM-57 and the transported contractible loop fields of QM-58 (connector and inverse connector center factors cancel). It follows that d_X=X Omega, the conditional mean response (I-P)d_X, and the effective force

    F_X=(I-P)(I+P)^(-1)d_X

are all center-neutral. Consequently for every psi in a nontrivial center-character sector,

    <psi,F_X>=<psi,d_X>=0.

Any time translates, spectral projections, or linear combinations of these vectors remain center-neutral. This is an exact selection rule even for arbitrarily many such local contractible witnesses. It does not imply that charged excitations have low energy: controlling their energy (or rigorously excluding them from the required continuum vacuum sector) is a separate task. Even restricting to the neutral sector does not establish completeness, as the next section shows.

## 2. A second obstruction even for all Haar-divergence-free equivariant fields

On the entire finite product of SU(2) let X be any smooth real tangent field with div_Haar X=0, not necessarily local, and suppose it preserves physical invariants. By integration by parts,

    <1,X Omega>_Haar=0,   <Omega,X Omega>_Haar=0.

More generally integral b(Omega) X Omega dU=integral X B(Omega) dU=0, for any smooth real b with antiderivative B. Thus all these vacuum derivatives miss the functions of Omega in Haar space.

We verify that Omega is not constant for the actual Wilson weight at beta>0. Write M=exp(beta S/2), C the positive temporal convolution kernel (constant factors irrelevant). Since each single-link Haar convolution has constant row integral, C 1=kappa 1. If Omega were constant, T1=lambda0 1 would give C M=lambda0/M. Put m=integral M dU. Then

    0 <= <M-m,C(M-m)> = lambda0 [1-m integral (1/M)dU] <0,

a contradiction. The equality uses self-adjointness and the constant row integral, or directly C(M-m) and integral(M-m)=0. The strict inequality follows from Cauchy-Schwarz for nonconstant positive M. The spatial plaquette sum S is nonconstant (all identity versus flipping one link, which changes four plaquette traces for n>=4). Positivity of C follows from the nonnegative tensor-power expansion of exp(beta U dot V), as in QM-61.

Consequently the neutral invariant vector

    h=1-<Omega,1> Omega

is nonzero, vacuum-orthogonal, and orthogonal to every d_X. On the vacuum-orthogonal physical space P is compact positive and has norm strictly less than 1 at each fixed finite cutoff by strict positivity of its kernel and uniqueness of the top eigenvalue. No uniform bound on that norm is invoked. Let A=(I-P)(I+P)^(-1); its restriction to this space is boundedly invertible at this fixed cutoff. Define eta=A^(-1)h. This is a nonzero centered physical neutral vector and

    <eta,F_X>=<h,d_X>=0.

Hence even extending from local contractible fields to ALL Haar-divergence-free invariant-preserving fields does not make the direct linear span of effective forces dense in the centered neutral sector. This is a direct-span obstruction, not a proof of an invariant neutral subspace invisible to arbitrary P-translates: h and eta need not be eigenvectors, nor need their spectral projections be orthogonal to each individual response. In particular no obstruction inside every specified low-energy band is asserted. The stronger center-charge selection in section 1 is invariant under P.

## 3. Complete extension by half-density flows and exact inverse cost

For any smooth real tangent field X define the half-density differential operator

    D_X=X+(1/2) div_Haar X.

On smooth functions it is skew by integration by parts; unlike X alone this does not require Haar-divergence zero. If X is gauge equivariant, D_X preserves invariant functions. With nu=Omega^2 dU, the weighted divergence is div_nu X=Omega^(-2) div_Haar(Omega^2 X). The exact vacuum derivative is

    D_X Omega = (Omega/2) div_nu X.

For real smooth centered physical g in L^2(nu), define the positive weighted Laplacian L_nu=-div_nu grad by its closed gradient form on the compact connected product manifold. At each finite cutoff the density is smooth strictly positive, bounded above and below by positive constants, so the usual compact elliptic theory gives kernel constants, a strictly positive first eigenvalue and a unique smooth centered solution phi=L_nu^(-1)g. This finite-cutoff statement is not a uniform Poincare bound. Since the gauge action is isometric and preserves nu, L_nu commutes with gauge transformations, and uniqueness implies phi invariant. Thus X_*=-2 grad phi is gauge equivariant and horizontal, and satisfies div_nu X_*=2g, D_X* Omega=Omega g.

For every other field X with div_nu X=2g, integration by parts against phi gives <X-X_*,grad phi>_nu=0. Consequently

    inf_(div_nu X=2g) integral |X|^2 dnu
       = 4 <g,L_nu^(-1)g>_nu,

attained by X_*. The infimum may be restricted to smooth real gauge-equivariant fields for smooth invariant g. The same statement in complexified spaces follows by splitting real and imaginary parts; real fields suffice to span the complex space by complex linear combinations. For non-smooth L^2 sources the corresponding weak divergence identity is understood via the closed form, or approximate by smooth invariant functions.

Taking the supremum of the minimum cost over unit centered physical sources gives exactly 4/lambda_phys(L_nu), the reciprocal physical weighted Poincare constant in gap convention. The gap here is of the auxiliary vacuum-weighted Laplacian, NOT the Wilson transfer Hamiltonian.

The commutator formula for D_X replaces the edge response of QM-62 by

    J_X^hd=(X_U+X_V) log T + (div_Haar X(U)+div_Haar X(V))/2.

Indeed differentiation of the kernel on the input side and Haar integration by parts contribute the second half-divergence term with the displayed plus sign. Then [D_X,P]Omega=(I-P)D_X Omega, and the effective force defined as (I+P)^(-1)[D_X,P]Omega equals A D_X Omega. The complete extension therefore has dense response span at a fixed cutoff; in fact every smooth centered physical target can be realized. To see the latter, apply A^(-1)=(I+P)(I-P)^(-1) on the centered space; it preserves smoothness since A^(-1)=I+2P(I-P)^(-1) there and P is smoothing. Divide the resulting smooth vector by Omega and solve the weighted divergence equation above. The construction generally loses locality and uniform derivative/curvature bounds. It cannot inherit QM-62's constants without additional estimates on X and div X.

For a real unit physical eigenvector psi=Omega g of P with eigenvalue r in (0,1), realizing the effective force exactly equal to psi requires D_X Omega=(1+r)/(1-r) psi, up to a vacuum component which is zero by skewness. The optimal squared L^2(nu) field cost is therefore

    4 ((1+r)/(1-r))^2 <g,L_nu^(-1)g>
       =4 coth^2(a E/2) <g,L_nu^(-1)g>, E=-log(r)/a.

This exact cost exposes why algebraic completeness of generalized flows does not produce a mass bound. A uniform estimate would require quantitative control of the inverse Laplacian and the slow spectral multiplier, as well as derivatives needed for the action-curvature sum rule. No such estimate has been proved; it would be circular to assume it.

## 4. Decision and next acceptance target

The QM-62 family has exact charged-sector blindness and a direct-span obstruction even in the neutral sector. Do not iterate more contractible response families with a claim of full physical completeness. One can add noncontractible winding witnesses to address the selection rule, but support/derivative costs and the energies of charged states require independent control. For the neutral vacuum sector the general half-density extension reduces optimal quantitative completeness to a weighted divergence inverse, whose uniform physical Poincare estimate remains unknown.

The next acceptance target should use actual Wilson spatial dynamics in a specific sector with an explicit scale: e.g. a quantitative neutral-sector coarse Poincare bound, or an independent bound on charged winding sectors if needed for a full finite-volume statement. Mere completeness via elliptic inversion is not progress on a uniform mass gap. No BP, IR, SSC or continuum gate is closed.

## 5. Prior art, tests and handoff

The center/electric-flux sectors are classical: P. de Forcrand and L. von Smekal, 't Hooft Loops, Electric Flux Sectors and Confinement in SU(2) Yang-Mills Theory, arXiv:hep-lat/0107018 (abstract inspected, https://arxiv.org/abs/hep-lat/0107018). Weighted divergence, Poisson equations and their relation to Poincare estimates are standard; see G. Acosta, M. E. Cejas and R. G. Duran, Improved Poincare inequalities and solutions of the divergence in weighted norms, Ann. Acad. Sci. Fenn. Math. 42 (2017), 211–226 (abstract inspected, https://www.acadsci.fi/mathematica/Vol42/AcostaCejasDuran.html). Candidate technical increment is the application of both obstructions to the precise QM-62 response family and the optimal force-realization cost with the additional transfer multiplier. No exhaustive novelty audit or independent review.

qm63-test.mjs: 65765 deterministic controls PASS in isolated JS runtime, including exhaustive center seam parity for elementary and transported loops and winding paths on n=4,5,8,12, weighted circle divergence and orthogonality quadrature for 24 source/weight cases, and scalar spectral inverse checks. Maximum scaled numerical residual 1.24e-15 (rounded upward). These tests do not simulate the actual interacting vacuum, solve its high-dimensional Poisson equation or verify a uniform physical gap. Full repo suite not run.

Changed files: this proof/handoff, ORIGINAL-PROOFS.md append, README.md roadmap, qm63-test.mjs. Reproduce geometry and arithmetic controls with node yang-mills/qm63-test.mjs.
