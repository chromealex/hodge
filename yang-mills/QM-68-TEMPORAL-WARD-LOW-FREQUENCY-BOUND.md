# QM-68 — temporal Ward orthogonality and low-frequency boundary gauge score

Baseline 06e6f98cdfbe1245d34973600c8dd6e59b7487f1, 2026-12-10, continuation of QM-67. Actual finite-cutoff isotropic Wilson SU(2) transfer. This proves an arbitrary-beta, volume-independent bound on the regularized covariance remainder along boundary gauge-orbit generators, without a gap for the future-slab diffusion. It does NOT control the physical horizontal remainder that occurs in the Bochner problem.

## 1. Exact temporal Ward currents in the restored future slab

Fix the initial spatial configuration U_0=U and use the free future slab probability mu_(m,U) of QM-67. Let ell be its log density relative to product Haar. Fix imaginary quaternion site generators xi_x, write C=sum_x |xi_x|^2, and use the skew-adjoint ambient block operator B=B_xi defined by

    (B Q)_l=xi_x Q_l-Q_l xi_y, l=(x,y).

For every slice configuration Q, BQ is its gauge-orbit tangent G_Q xi. The elementary degree estimate gives |BQ|^2<=12 C. Also |B^2 Q| summed over link norms is <=sum_(l=(x,y)) (|xi_x|+|xi_y|)^2<=12 C. These estimates do not require a bound on the orbit metric inverse.

For t=0,...,m-1 define the real edge current

    J_t=U_t dot B U_(t+1).

Consider the vector field X_t that applies B to every free slice from t+1 through m and is zero on all earlier free slices. This field is Haar-divergence-free; it leaves every spatial plaquette action invariant. Temporal dot products with both endpoints transformed are unchanged by skewness of B, and those with neither endpoint transformed are also unchanged. Thus

    X_t ell=beta J_t.

On the compact slab, integration by parts gives E[X_t h]=-beta E[h J_t] for every smooth h. In particular E J_t=0. For s!=t, X_t J_s=0: either both arguments are transformed by the same generator B, which commutes with itself, or neither is transformed. Hence

    E[J_t J_s]=0 (s!=t),
    beta E[J_t^2]=-E[U_t dot B^2 U_(t+1)]<=12 C.

These are exact conditional-on-U identities at every finite m, not decay assumptions. They are Ward identities for a spatial gauge rotation applied to a temporal tail, not assertions about time correlations of arbitrary physical observables. For different site fields xi,zeta the same off-time covariance is zero: when both endpoints are transformed, the derivative of J_s(zeta) is the edge current of the commutator [B_zeta,B_xi], which has zero expectation by the same tail identity. The other cases are unchanged. The fixed first slice is never varied.

In addition E[J_t h]=0 whenever h is invariant under gauge rotations of every future slice separately, by X_t h=0. This does not imply orthogonality to every eigenfunction of the auxiliary diffusion: that diffusion with the fixed temporal couplings need not preserve this separate-invariance subspace.

## 2. Temporal ramp and regularized low-frequency estimate

Write L_m for the scalar weighted Laplacian of the slab. Put Q_eta=(eta/(L_m+eta))^(1/2), a bounded contraction on its scalar L^2 space. Choose an integer L>=1 with m>=L+1. Define weights w_0=0, w_t=(L+1-t)/L for 1<=t<=L, and w_t=0 for t>=L+1. The smooth vector field X acts on free slice t by w_t B U_t. Again its Haar divergence is zero, every spatial action is invariant, and the temporal derivative is

    X ell=beta (J_0-L^(-1) sum_(t=1)^L J_t).

Pointwise |X|^2<=12 C L. For any smooth real h the integration-by-parts identity E[h X ell]=-E[X dot grad h] gives a dual bound on the resolvent-smoothed score:

    ||Q_eta X ell|| <= sqrt(eta) ||X||_(L^2(mu)).

Indeed Q_eta maps into the gradient form domain, and ||grad Q_eta h||^2=<h,eta L_m/(L_m+eta) h><=eta ||h||^2. The integration-by-parts identity extends to that domain by density. Take a supremum over unit h, using self-adjointness of Q_eta. This uses no lower spectral bound on L_m.

The temporal orthogonality gives ||L^(-1) sum_(t=1)^L J_t||^2<=12 C/(beta L). Hence

    ||Q_eta J_0|| <= sqrt(12 C) [sqrt(eta L)/beta+1/sqrt(beta L)].

In the notation of QM-67 the boundary coefficient b=G_U xi=BU gives F_b(V)=(BU) dot U_1=-J_0, already centered. Therefore the exact finite-slab remainder satisfies

    b^T B_(eta,m)(U) b=||Q_eta J_0||^2
       <=12 C [sqrt(eta L)/beta+1/sqrt(beta L)]^2.          (1)

For 0<eta<=beta choose L=ceil(sqrt(beta/eta)), so sqrt(beta/eta)<=L<=2 sqrt(beta/eta). Applying (x+y)^2<=2(x^2+y^2) to (1) gives

    (G_U xi)^T B_(eta,m)(U)(G_U xi)
       <=72 C sqrt(eta)/beta^(3/2).                        (2)

The elementary bound <=12 C/beta also holds for all eta, from Q_eta contraction and the variance identity. Take the smaller of these two estimates for eta<=beta. The same ramp argument bounds the low spectral projector 1_(0,s](L_m) applied to J_0: replace Q_eta by that projector, for which the gradient norm upper is sqrt(s) and the L^2 norm is <=1. In particular its squared norm is <=72 C sqrt(s)/beta^(3/2) for 0<s<=beta. This statement concerns the finite-slab diffusion only, not a spectral projector of the physical transfer Hamiltonian.

## 3. Pass to the actual vacuum posterior

For each eta and finite spatial cutoff, take the subsequential weak-* limits R_eta,B_eta of QM-67 along m tending to infinity. The finite-slab coefficient matrix inequality (2) is

    G_U^T B_(eta,m)(U) G_U <= [72 sqrt(eta)/beta^(3/2)] I.

The entries of G_U are bounded continuous functions of U at the fixed spatial cutoff. Multiplication by these entries preserves weak-* convergence (test against integrable scalar functions). The positive semidefinite order passes to the limit by testing measurable sets and a countable dense set of constant real xi. Since the chosen ramp length is fixed when eta,beta are fixed, the finite initial range m<L+1 is irrelevant. Therefore for almost every U the same bound holds for every xi, simultaneously. It holds for every limiting decomposition constructed as in QM-67, without a rate of convergence in m or uniqueness of the decomposition. Gauge averaging a representative preserves this inequality by covariance of the orbit map.

The bound is relative to the vertex generator norm C, NOT to |G_U xi|^2. The latter can be arbitrarily small or zero near stabilizers and no uniform inverse orbit metric is established. It would be invalid to insert a minimum-norm generator for an arbitrary unit orbit tangent and drop the corresponding inverse metric cost.

## 4. Limits and research decision

The result isolates a class of low-frequency gauge scores which are controlled even if the full future-slab scalar diffusion has soft modes. The estimate uses temporal tail rotations, the exact Ward identities and the absence of a gauge-breaking spatial term. The same mechanism has an Abelian analogue; it is not itself a non-Abelian mass mechanism. It improves on the direct static Ward upper for this regularized remainder as eta/beta tends to zero, not for the full covariance at fixed eta. In QM-67 the regularized part has norm upper 1/eta; taking eta very small makes that upper worse. No joint choice of eta here closes the mixed Bochner budget.

For an invariant midpoint function f, its gradient is horizontal, i.e. G_U^T grad f=0. The bound just proved on G_U^T B_eta G_U therefore gives NO upper on grad f dot B_eta grad f. Positive semidefiniteness can control cross terms by Cauchy-Schwarz, but does not bound the horizontal block from the vertical block. A matrix with zero vertical block and arbitrary positive horizontal block is an elementary counterexample to such an inference. The actual horizontal remainder and mixed spatial Hessian in QM-67/66 remain unbounded in the required weak-coupling relative sense.

Next acceptance target: stop treating vertical suppression as evidence for a physical gap. A horizontal score has to be represented by variations which change the spatial action; the exact spatial invariance exploited in the temporal tail identity is then lost. Seek an independent actual Wilson estimate on horizontal low-mode overlap, or return to an original-measure physical block Poincare comparison. No BP, IR, SSC or continuum gate is closed.

## 5. Prior art, tests and handoff

Ward/Schwinger-Dyson identities from measure-preserving changes of variables are classical; see Scholarpedia, Lattice gauge theories, Identities, equation (13), https://www.scholarpedia.org/article/Lattice_gauge_theories (inspected in this turn). The resolvent spectral representation is inherited from QM-67. Candidate incremental application: exact off-time orthogonality of temporal-tail gauge currents in the fixed-boundary Wilson slab, and the ramp-based square-root regularization estimate surviving the stationary posterior limit. No claim of priority for Ward identities, no exhaustive novelty audit or independent review.

qm68-test.mjs: 33180 deterministic controls PASS in isolated JS runtime, including periodic quadrature for 24 auxiliary circle-chain cases, 8000 quaternion generator cases, ramp optimization and spectral multiplier arithmetic. Maximum scaled numerical residual 3.47e-14 (rounded upward). The circle chain is a separate auxiliary model, not an interacting SU(2) slab, and no interacting scalar diffusion spectrum was computed. Full repository suite not run.

Changed files: this proof/handoff, ORIGINAL-PROOFS.md append, README.md roadmap, qm68-test.mjs. Reproduce auxiliary controls with node yang-mills/qm68-test.mjs.
