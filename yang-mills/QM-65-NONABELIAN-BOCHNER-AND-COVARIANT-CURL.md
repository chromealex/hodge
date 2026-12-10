# QM-65 — non-Abelian Hessian floor and covariant-curl Bochner decomposition

Baseline 4e0e5d1271adc34e587020e85ca0cdee51b1d6af, 2026-12-10, continuation of QM-64. Actual finite-cutoff isotropic Wilson SU(2) transfer, cubic periodic spatial torus n>=4. Proves a pointwise Hessian floor for invariant functions, an integrated Bochner lower bound retaining the covariant plaquette curl, a necessary defect/covariance budget for soft weighted-Laplacian eigenfunctions, and a refined strong-coupling bound. Does NOT control the adverse budget at weak coupling or prove a continuum gate.

## 1. Gauge generators give a pointwise Hessian floor

Use the round unit quaternion metric on each link. Write p=grad f and H=Hess f as a symmetric linear operator on the product tangent space, for a real smooth gauge-invariant function f. At a fixed U let G_U map vertex imaginary quaternion fields xi to orbit tangents

    (G_U xi)_l=xi_x U_l-U_l xi_y, l=(x,y).

For single-site unit generator xi=e_alpha, denote the associated skew ambient linear operator by B_(x,alpha), acting by left multiplication on outgoing links and negative right multiplication on incoming links, zero elsewhere. The orbit tangent is B_(x,alpha) U. Differentiating the invariant identity <grad f,B U>=0 along an arbitrary tangent w gives

    <H w,B U>+<p,P_U B w>=0,

where P_U is orthogonal projection onto the product tangent space. Since B is skew in the ambient metric and H is symmetric,

    H B U=P_U B p.                                           (1)

This proof requires no regular quotient or invertible orbit Gram matrix. At stabilizers the same identity holds, including zero orbit tangents.

For each incident link with tangent p_l, summing over the three imaginary quaternion unit generators at its left endpoint gives

    sum_alpha |P_l(e_alpha p_l)|^2=2|p_l|^2.

Indeed multiplication by each e_alpha is orthogonal, and the sum of removed radial squares is sum_alpha |<e_alpha U_l,p_l>|^2=|p_l|^2 since those three vectors are an orthonormal tangent basis. The identical argument for right multiplication uses U_l e_alpha. Summing both endpoints of every link in (1),

    ||H G_U||_HS^2=4 |p|^2.                                  (2)

The lattice has six incident links per vertex; the pointwise inequality

    ||G_U xi||^2<=2 sum_(l=(x,y)) (|xi_x|^2+|xi_y|^2)
                  =12 ||xi||^2

gives ||G_U||_op^2<=12. Since ||H G_U||_HS^2<=||G_U||_op^2 ||H||_HS^2, we obtain the volume-independent non-Abelian floor

    ||Hess f||_HS^2 >= (1/3)|grad f|^2.                      (3)

For complex f apply the identity to the real and imaginary parts and sum the squares. This is purely geometric, holds for all beta and any gauge-invariant density, and does not assume a spectral gap. In the U(1) analogue there is just one tangent generator and all of its action on a tangent is radial, so the positive term in (2) is zero. This supplies a non-Abelian geometric contribution, not a sufficient mass mechanism.

## 2. Wilson plaquette Hessian with covariant curl and local defect

For a fixed tangent b=(b_l U_l) with b_l imaginary quaternion, write the oriented factors of a plaquette as Q_1,...,Q_4, with Q_j a positive link or its inverse. Under the product geodesic U_l(t)=exp(t b_l) U_l, each factor can be written exp(t d_j) Q_j, with d_j=b_l for a positive link and d_j=-Ad_(U_l^-1) b_l for an inverse link. Let

    a_j=Ad_(Q_1 ... Q_(j-1)) d_j,
    curl_p(b)=sum_j a_j,
    B_p=sum_(j<k) a_j cross a_k.

Then the full plaquette along the geodesic is exactly prod_j exp(t a_j) U_p. The quaternion multiplication identity for imaginary factors gives

    Hess Re U_p(b,b)
      = -Re(U_p) |curl_p(b)|^2 -2 Im(U_p) dot B_p.           (4)

The curl and all a_j are in the frame at the chosen plaquette base. Their norm expressions and real scalar contraction are gauge invariant. Define D_p=1-Re U_p and e_p=4D_p+3|Im U_p|. By |sum a_j|^2<=4 sum |a_j|^2 and 2 sum_(j<k)|a_j||a_k|<=3 sum |a_j|^2,

    Hess Re U_p(b,b) <= -|curl_p(b)|^2
                         + e_p sum_(l in p)|b_l|^2.         (5)

This retains the positive curl contribution to negative Hess S rather than replacing it by a constant times all gradient energy. At a flat plaquette U_p=1 it reduces to the exact negative squared covariant curl. The commutator term in (4) has no U(1) counterpart. No smallness assumption is used in (5).

## 3. Exact vacuum Bochner identity and necessary soft-mode budget

Use nu=Omega^2 dU, L=log Omega^2=beta S+2 log F+constant, posterior mean m(U)=E[V|U], covariance Sigma(U), and L_nu=-div_nu grad. For p=grad f (ambient tangent), write

    D(f)=integral |p|^2 dnu,
    C(f)=integral p^T Sigma(U) p dnu,
    Q(f)=integral sum_plaquettes |curl_p(p)|^2 dnu.

Here curl_p(p) uses the left imaginary coordinates of the gradient vector; the repeated symbol p for gradient and plaquette in the sum is only notation. All three are nonnegative. Let d_l=1-U_l dot m_l>=0. The exact spherical Hessian of the log-partition term yields

    Hess L(p,p)=beta Hess S(p,p)+2 beta^2 p^T Sigma p
                     -2 beta sum_l (U_l dot m_l)|p_l|^2.

The integrated weighted Bochner identity on the closed product manifold (Ric=2) therefore reads

    ||L_nu f||^2 = integral ||Hess f||_HS^2 dnu
                   +(2+2 beta)D(f)-beta integral Hess S(p,p)dnu
                   -2 beta integral sum_l d_l |p_l|^2 dnu
                   -2 beta^2 C(f).                          (6)

Define the local nonnegative defect energy

    E_def(f)=integral sum_l [2d_l+sum_(plaquettes containing l)e_p] |p_l|^2 dnu.

Equations (3), (5), (6) imply

    ||L_nu f||^2 >= (7/3+2 beta)D(f)+beta Q(f)
                      -beta E_def(f)-2 beta^2 C(f).          (7)

This uses the actual Wilson spatial action and the exact unknown vacuum posterior, not a Gaussian approximation. For a nonconstant physical weighted-Laplacian eigenfunction L_nu f=lambda f, D(f)=lambda ||f||^2>0. Rearrangement gives the necessary budget

    E_def(f)/D(f)+2 beta C(f)/D(f)
      >= 2+Q(f)/D(f)+(7/3-lambda)/beta.                       (8)

Thus if the derivative-weighted local defects were small, a soft mode would necessarily have substantial collective posterior covariance aligned with its gradient. Conversely a uniform strict upper bound on the adverse budget in (7), with a positive margin over the curl and positive terms, would yield a physical weighted-Laplacian gap. Neither that upper nor small defect energy is proved: QM-53's state-weighted average defects are not derivative-weighted, and the L_nu eigenfunctions here are not assumed to be low-band transfer states. The covariance C(f) is the FULL conditional matrix, not a sum of independent single-link traces. It cannot be bounded using QM-56's fixed deterministic coefficient upper by substituting the configuration-dependent gradient.

## 4. Two-boundary interpretation: exact conditional variance of the generator

Let W,U,V be three consecutive stationary slices. Conditional on W,V the midpoint density has log j=beta S(U)+beta U dot(W+V)+constant in U. Let L_j=-Delta-grad j dot grad denote its conditional weighted Laplacian. Given U, W,V are independent with the same posterior K(U,.), by reversibility and the Markov property. Since grad L=beta grad S+2 beta P_U m,

    L_j f(U)=L_nu f(U)-beta p dot (W+V-2m),
    E[L_j f|U]=L_nu f,
    E|L_j f|^2=||L_nu f||^2+2 beta^2 C(f).                  (9)

Apply conditional Bochner with W,V fixed and integrate: its local Hessian and Ricci terms give precisely (6) with the covariance moved to the left as in (9). This identifies the adverse covariance as the conditional fluctuation of the true local midpoint generator, not an arbitrary additional potential. Simply applying the conditional Bochner identity and averaging does not remove that fluctuation; it reproduces the same exact equality. No comparison of conditional and marginal gaps is inferred from (9).

## 5. Refined known strong-coupling regime

In the QM-64 regime 0<beta<1/10 put kappa=2-20 beta. Its fixed-posterior Poincare bound gives p^T Sigma(U) p<=|p|^2/kappa for any fixed U and tangent p, by applying Poincare to the linear function of V with this fixed coefficient. Thus C(f)<=D(f)/kappa even for the variable gradient in this regime. Use |Hess S|<=16 times the metric, |U_l dot m_l|<=1, and (3) directly in (6). It follows that

    ||L_nu f||^2 >= [7/3-18 beta-2 beta^2/kappa] D(f).

Combining with the known QM-64 lower bound and applying to the physical eigenfunctions gives

    lambda_phys(L_nu)>=lambda_* :=
       max(kappa,7/3-18 beta-2 beta^2/kappa).

QM-64's posterior smoothing inequality and this improved physical vacuum gap yield, for centered invariant f,

    lambda_* ||Kf||^2 <= (beta^2/kappa)(||f||^2-||Kf||^2),

so gap(H_a)>=(1/(2a)) log(1+kappa lambda_*/beta^2). At beta=.09, lambda_*=.632333... compared to the old .2. This is a refinement of a bound in a known strong-coupling regime, not a new continuum or strong-coupling mass-gap theorem. The fixed-posterior Poincare bound from QM-64 is still needed; the non-Abelian floor by itself does not extend its beta range.

## 6. Prior art, tests and acceptance target

The Bochner identity, Killing-field differentiation and Lie-algebra Casimir geometry are standard. Preliminary search inspected the abstract of H. Shen, R. Zhu and X. Zhu, A stochastic analysis approach to lattice Yang--Mills at strong coupling, arXiv:2204.12737, https://arxiv.org/abs/2204.12737 (Commun. Math. Phys. 400, 805--851, 2023), which already proves strong-coupling functional inequalities and mass gap. General horizontal/vertical submersion identities are classical; the search did not establish the novelty of the explicit lattice Hessian constant. The candidate incremental results are the exact orbit-generator contraction (2), its volume-independent Hessian floor, and the actual-vacuum integrated curl/defect/covariance decomposition (7)-(9). No exhaustive novelty audit or independent review.

qm65-test.mjs: 170014 deterministic geometry and arithmetic controls PASS in an isolated JS runtime, including 6000 quaternion plaquette directional Hessian cases, 1000 full 12x12 single-plaquette Hessian and orbit-generator checks, and scalar strong-coupling comparison. Maximum scaled numerical residual 4.22e-15. These controls are NOT simulations of the interacting vacuum, a numerical verification of a collective covariance estimate, or the full repository suite.

Changed files: this proof/handoff, ORIGINAL-PROOFS.md append, README.md roadmap, qm65-test.mjs. Reproduce geometry controls with node yang-mills/qm65-test.mjs. Next acceptance target: control the conditional midpoint generator fluctuation (9) in a physical gradient sector relative to the positive curl/geometry budget, with explicit scale dependence. An integrated defect bound on such gradients is a separate obligation. Do not iterate pointwise curvature improvements or assert the adverse terms cancel without a proof. No BP, IR, SSC or continuum gate is closed.
