# QM-93 — A uniformly gapped orbit metric at a physically unstable Wilson critical point

Baseline 74131abc71ba7b6ad7e5a72272a92c0882ea4b5f (QM-92).
Goal: test the proposed covariant-Laplacian infrared stiffness mechanism against the actual horizontal Wilson second variation, rather than repeat the adjoint lower bounds already established in QM-18 and FROZEN-COVARIANT-DIFFUSION.md. Result: an explicit stationary periodic SU(2) field has a bare adjoint scalar gap at least 4/3 independently of volume, but four negative horizontal Hessian directions of Rayleigh quotient -32/3 for the defect action. This is a deterministic counterexample to an unconditional Hessian-coercivity inference, not a statement about typical vacuum configurations or the quantum mass gap.

## 1. Constant tetrahedral field and exact Wilson action

On the ordinary periodic four-dimensional lattice of side N>=4 write V=N^4. Identify SU(2) with unit quaternions, and the adjoint Lie algebra with R^3 in the unit quaternion metric (no factor of 1/2 in the generators). Take the four tetrahedral unit vectors
    n_0=(1,1,1)/sqrt(3), n_1=(1,-1,-1)/sqrt(3),
    n_2=(-1,1,-1)/sqrt(3), n_3=(-1,-1,1)/sqrt(3).
They satisfy
    n_mu dot n_nu=-1/3 for mu!=nu,
    sum_mu n_mu n_mu^T=(4/3) I_3.
Set every positive link in direction mu equal to U_mu=(0,n_mu), a purely imaginary unit quaternion. No twisted boundary condition is imposed.

Use the dimensionless defect action S(U)=sum_p(1-Re U_p), with Gibbs weight exp(-beta S). For arbitrary constant direction links V_mu=(r_mu,w_mu) of unit norm, quaternion multiplication gives
    1-Re(V_mu V_nu V_mu^-1 V_nu^-1)=2 |w_mu cross w_nu|^2.
Indeed |V_mu V_nu-V_nu V_mu|^2=4|w_mu cross w_nu|^2, and multiplication by a unit quaternion preserves norm, so the left norm equals 2(1-Re of the commutator). Thus on homogeneous fields
    S/V=2 sum_(mu<nu) [|w_mu|^2 |w_nu|^2-(w_mu dot w_nu)^2].
At the tetrahedral configuration every plaquette has defect 16/9, scalar trace -7/9, and S/V=32/3.

## 2. Uniform lower bound on the scalar adjoint orbit metric

For an adjoint site field phi, define the covariant difference
    (D_U phi)_(x,mu)=phi(x)-Ad(U_mu) phi(x+hat mu).
Its squared norm is the infinitesimal gauge-orbit metric on the product link manifold, in right-trivialized tangents delta U U^-1. Ad(U_mu)=R_mu=2 n_mu n_mu^T-I, a rotation by pi. Fourier transform sites (complexification preserves the real quadratic form); the symbol of D_U*D_U is sum_mu (I-exp(i p_mu) R_mu)^*(I-exp(i p_mu) R_mu). For any complex unit color vector v, set t_mu=|n_mu^T v|^2. Then 0<=t_mu<=1 and sum t_mu=4/3. The quadratic form at momentum p is
    sum_mu [2-2 cos(p_mu)(2t_mu-1)]
        >=4 sum_mu min(t_mu,1-t_mu).
Choose integers k_mu in {0,1} closest to t_mu. The triangle inequality implies
    sum min(t_mu,1-t_mu)=sum |t_mu-k_mu|
       >= |4/3-sum k_mu| >=1/3.
Therefore
    D_U*D_U >= (4/3) I                                  (1)
on ALL adjoint site fields on every such torus, with no excluded zero mode. The bound also holds at every continuous Fourier momentum. It is not a statement about a scalar gauge-singlet Laplacian: for Abelian adjoint transport R_mu=I, constant site fields have zero energy.

## 3. Exact stationary point of the full Wilson action

The homogeneous-action derivative in the w_mu variable is
    4 sum_(nu!=mu) [|w_nu|^2 w_mu-(w_mu dot w_nu) w_nu].
At the tetrahedral field, sum_(nu!=mu) n_nu n_nu^T=(4/3) I-n_mu n_mu^T, so the derivative equals (32/3) n_mu. The real-coordinate derivative of the homogeneous expression is zero; since allowed variations on S^3 at U_mu=(0,n_mu) have imaginary component perpendicular to n_mu, the homogeneous first variation is zero for all four independent direction variations.

This is also stationarity with respect to arbitrary individual links: lattice translation invariance makes the gradient in identical tangent coordinates the same at every link of a fixed direction, and a homogeneous variation is exactly V times its individual-link first variation. Since the homogeneous variations exhaust the tangent directions at one such link and V>0, every individual-link gradient vanishes. No extremum or continuum equation is assumed. The finite lattice S is smooth, so its Hessian at this critical point is a well-defined bilinear form independent of the acceleration of a chosen variation.

## 4. Four negative horizontal directions

For each direction choose the great-circle variation
    U_mu(t_mu)=(sin t_mu, cos t_mu n_mu),
constant over sites, leaving other directions unchanged when their parameters vanish. The exact action is
    S(t)/V=(16/9) sum_(mu<nu) cos^2(t_mu) cos^2(t_nu).
At t=0 its Hessian in these four coordinates has diagonal -32/3 times V and zero off-diagonal entries. The tangent in right-trivialized coordinates delta U_mu U_mu^-1 is -n_mu for the unit variation in direction mu. For any real amplitudes v_mu, the resulting tangent X_(x,mu)=-v_mu n_mu is horizontal, meaning orthogonal to the infinitesimal local gauge directions. Indeed
    (D_U* X)(x)=sum_mu[X_(x,mu)-R_mu^T X_(x-hat mu,mu)]=0
because X is constant and R_mu fixes n_mu. Its squared product metric norm is V sum_mu v_mu^2. Thus on this four-dimensional horizontal subspace, for nonzero X,
    Hess S(X,X)/||X||^2 = -32/3,                       (2)
and for beta S the ratio is -32 beta/3 for beta>0. In particular these are physical tangent directions, not vertical gauge zero modes. At a critical point of a gauge-invariant action, the Hessian vanishes on vertical directions and their cross terms (differentiate the identity of zero vertical first derivative at a critical point); it therefore defines the second variation on the smooth local quotient up to the ineffective center. The configuration has no infinitesimal stabilizer by (1). The negative horizontal subspace proves instability and Morse index at least four on the quotient. It does not assert that the four tangent vectors are individual Hessian eigenvectors or classify the entire critical point.

Equations (1) and (2) give an explicit counterexample to any universal implication from a strictly positive bare adjoint site-Laplacian lower bound to nonnegative, let alone coercive, horizontal Wilson action Hessian. Neither an eigenvalue count nor a curvature term may be omitted by gauge projection. This is compatible with the classical continuum second-variation formula containing a signed curvature endomorphism in addition to the connection Laplacian.

## 5. Relation to the actual vacuum problem

The example has large action density (32/3), and the exact configuration is a null event in the finite-beta continuous Wilson law. It is not evidence that a typical weak-coupling configuration has negative Hessian, nor that the Gibbs average or the quantum Hamiltonian has a negative or zero gap. For each fixed finite volume, continuity yields neighborhoods of positive Haar and Wilson probability where the scalar gap remains positive and a negative second variation persists; this does not supply a useful probability lower bound uniform in volume or beta. A measure-weighted estimate could still absorb atypical fields and signed curvature contributions. A positive classical horizontal Hessian would itself also need a bridge to the quantum transfer spectrum.

QM-18 already gives high-probability adjoint coercivity and the opposite infinite-volume rare-region statement. The current result supplies an explicit obstruction even at a field where the scalar gap is uniform and stationarity/horizontality are exact. Do not spend further stages proving stronger scalar-adjoint bounds in the hope they alone control the physical spectrum.

Next target: derive an actual Wilson-law, state-weighted horizontal energy estimate that includes the signed plaquette curvature terms, and test it on the transverse massless Gaussian mode of QM-92. An estimate on ordinary Gibbs probabilities alone cannot bound the same events under arbitrary normalized low-energy physical test functions. No such state-weighted estimate or transfer bridge has been proved here. No BP, IR, SSC or continuum gate closed.

Prior art actually searched: Bourguignon, Lawson and Simons, Stability and gap phenomena for Yang-Mills fields, PNAS 76 (1979), 1550-1553, https://doi.org/10.1073/pnas.76.4.1550 (second variation formula (2.9) and abstract in indexed excerpts); lattice Wilson plaquette action and constant quaternion commutators are standard. The signed-curvature distinction is classical, not a novelty claim. Candidate incremental contribution is the specific exact four-direction tetrahedral field, explicit volume-independent bound (1), full Wilson criticality and four-dimensional negative horizontal subspace (2) in one finite-lattice counterexample. Preliminary targeted search did not establish priority; no independent correctness review.

Tests: qm93-test.mjs, 23657 deterministic auxiliary checks PASS in isolated JS runtime; maximum scaled algebraic residual 9.039e-16. Tetrahedral frame and plaquette identities, exact individual-link first derivatives for all links on N=4,5, Fourier-symbol checks at every momentum with sampled complex vectors, and radial action identity/finite-difference checks. The analytic spectral bound is uniform over all vectors; numerical sampling does not prove it. No Wilson Gibbs simulation, measured physical transfer gap or full repository suite. Reproduce: node yang-mills/qm93-test.mjs.

Changed files: this proof/handoff, qm93-test.mjs, README.md roadmap, ORIGINAL-PROOFS.md append.
