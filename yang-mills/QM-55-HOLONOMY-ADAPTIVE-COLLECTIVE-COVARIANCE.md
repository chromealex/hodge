# QM-55 — holonomy-adaptive collective posterior covariance

Baseline 1212afd6bd4bf988ad857a26110acbc9c6f50b30, 2026-12-10, continuation of QM-54. Finite spatial cubic torus of side n>=3, SU(2) unit quaternions, one independent positively oriented link per edge. Use the actual Wilson stationary vacuum and temporal posterior of QM-54. This stage proves a volume-uniform vacuum covariance bound for a family of configuration-dependent gauge-equivariant directions, some genuinely affecting physical Wilson loops. It does not prove a uniform physical spectral gap.

## 1. Gauge-equivariant divergence-free fields

Write U_l for the link from x in direction i. Let Q_l(U) be the positively oriented plaquette based at x in the two perpendicular coordinate directions (ascending order). It does not contain l. Let xi_l=Im Q_l, a purely imaginary quaternion with norm <=1. For a fixed real coefficient vector c define a smooth vector field X=X_c by

    X U_l = c_l xi_l(U) U_l.

Q_l transforms by conjugation at x, so X is gauge equivariant. Each component is a left multiplication generator with coefficient independent of its own link, hence has zero Haar divergence in that variable. Summing gives div_Haar X=0. Consequently its complete flow preserves product Haar. Coefficients c are deterministic, not functions of U. Gauge equivariance is not the same as pointwise horizontality.

This field is not necessarily a gauge-orbit direction: at l=(0,0-direction), take all links identity except U_y(0)=exp(theta i_quaternion), U_x(e_z)=exp(phi i_quaternion); set c_l=1 and other c=0. Then Q_l=exp(theta i_quaternion), and the real trace of the xz plaquette at 0 has derivative sin(theta) sin(phi), nonzero for generic angles. All gauge-orbit directions annihilate that trace. Thus the family includes nonzero directions on the quotient. This example uses a commuting configuration, so the argument is not itself a specifically non-Abelian gap mechanism.

## 2. Bounded incidence yields a collective curvature estimate

Put C=sum_l c_l^2. The dependency list D_l of Q_l has four links and any link occurs in at most 12 such lists (three possible orientations of l and four factor positions, with at most one basepoint for each). Norms of quaternion products are multiplicative, and conjugation is linear, so

    |X U_l| <= |c_l|,
    |X xi_l| <= sum_(j in D_l) |c_j|,
    |X^2 U_l| <= c_l^2 + |c_l| sum_(j in D_l)|c_j|.

Use 2|c_l c_j| <= c_l^2+c_j^2 and the degree bounds:

    sum_l |X^2 U_l| <= (1+(4+12)/2) C = 9 C.

Let S=sum_p Re U_p be the spatial Wilson plaquette sum, counted once per unoriented plaquette. Differentiate a product of four factors twice, including inverse links via quaternion conjugation. Each plaquette contributes at most sum_(l in p)|X^2 U_l| + 2 sum_(l<j in p)|c_l c_j|, which is at most sum_(l in p)|X^2 U_l|+3 sum_(l in p)c_l^2. Each link belongs to four plaquettes, hence

    |X^2 S| <= 48 C.

These constants do not depend on n, beta, the vacuum, or c.

## 3. Exact collective weighted covariance estimate

Let nu=Omega^2 dU, L=log Omega^2, A=W_sp Omega, F(U)=integral A(V) exp(beta U dot V) dV. The eigenfunction identity gives L=beta S+2 log F+constant in the QM-54 normalization. Write m(U)=E[V|U], Sigma(U)=Cov(V|U). Define the gauge-invariant conditional score variance

    v_X(U)=Var((XU) dot V | U)=(XU)^T Sigma(U) (XU).

The derivative along the actual vector field, including its acceleration, is

    X^2 log F = beta^2 v_X + beta m dot X^2 U.

All differentiation is legitimate on a compact finite product with smooth positive vacuum and kernel. Since each |m_l|<=1, section 2 gives the pointwise lower bound

    X^2 L >= 2 beta^2 v_X - 66 beta C.

For any smooth complex g, use div_Haar X=0 and integrate X(|g|^2 XL exp L). Expanding the square proves the exact identity

    integral |g|^2 X^2 L dnu
       = ||Xg||_nu^2 - ||Xg+g XL||_nu^2.

Combining yields

    integral |g|^2 v_X dnu
      + ||Xg+g XL||_nu^2/(2 beta^2)
      <= 33 C ||g||_nu^2/beta + ||Xg||_nu^2/(2 beta^2).

In particular for the normalized vacuum g=1,

    integral v_X dnu <= 33 C/beta.

This is a collective operator upper bound: if B_l(U) is the ambient tangent supported at l with entry xi_l U_l, the positive matrix H with entries integral B_l^T Sigma B_j dnu satisfies H <= (33/beta) I, with no spatial-volume factor. This is stronger than summing per-link QM-54 bounds for this adaptive field family. The covariance scalar is gauge invariant and no cancellation of gauge-variant colors is assumed. The estimate is on the integrated matrix H, not on Sigma(U) pointwise.

## 4. Physical low-band extension and its exact limitation

For a normalized state psi=Omega g in the physical spectral band [0,Lambda] take k=K^{-1}g on that band. Along X the score derivative gives

    Xg = beta Cov(k(V),(XU) dot V | U).

For complex k use covariance with a real second argument and the complex variance norm. Since |(XU) dot V|<=sum |c_l|, stationarity and conditional Cauchy-Schwarz imply

    ||Xg||_nu^2 <= beta^2 ||c||_1^2 (exp(2a Lambda)-1).

Thus

    integral v_X |psi|^2 dU <= 33 ||c||_2^2/beta
                                 + ||c||_1^2 (exp(2a Lambda)-1)/2.

For coefficients supported on s links this is <= ||c||_2^2 [33/beta+s(expm1(2a Lambda))/2]. On the inherited logarithmic beta trajectory, for fixed s and Lambda it tends to zero; for a growing support s=o(1/a) it also tends to zero after division by ||c||_2^2. For Lambda=0 the uniform vacuum theorem applies to arbitrarily extended c. There is NO uniform all-support low-band estimate at positive Lambda from this argument: the l1 term can grow with the volume. Nor does an upper covariance estimate give a lower physical Poincare bound.

The fields may vanish on flat or center configurations and do not supply a uniformly spanning horizontal frame. One cannot insert coefficients c(U) chosen from a physical gradient without additional divergence and derivative terms. This is the next concrete obstruction: control the differentiated state term uniformly for extended adaptive physical directions, and obtain a physical frame or replacement without losing the continuum scale. No BP, IR, SSC or continuum gate is closed.

## 5. Prior art, tests and handoff

Haar left derivatives and lattice Schwinger-Dyson identities are standard; see A. Chatterjee et al., Exact Lattice Identities and Continuum-Limit Dyson-Schwinger Equations for Yang-Mills Theory, arXiv:2608.05415 (abstract inspected, https://arxiv.org/abs/2608.05415). Gauge-equivariant loop derivatives and log-partition covariance identities are standard ingredients. The candidate incremental result is the explicit bounded-incidence, holonomy-adaptive, divergence-free field construction combined with the actual Wilson vacuum posterior and its weighted covariance estimate. No exhaustive novelty search, priority claim, or independent review. The mechanism also admits Abelian analogues; do not identify it with a non-Abelian mass mechanism.

qm55-test.mjs: 1552 checks PASS in isolated JS runtime, including own-link independence and dependency degrees on n=3,4,5, 180 deterministic random configurations, acceleration and action curvature bounds, gauge covariance, finite-difference checks and a nonzero physical Wilson-loop derivative. Normalized cube samples are not Haar draws. These tests are geometry/algebra controls, not simulations of the interacting vacuum, independent verification of the proof, or a full repository run.

Changed files: this proof/handoff, ORIGINAL-PROOFS.md (append), README.md (roadmap), qm55-test.mjs. No prior proof rewritten. Reproduce with node yang-mills/qm55-test.mjs. Next: seek a volume-uniform low-band derivative estimate or a countermodel showing the need for additional dynamical input; study a nondegenerate physical frame rather than merely repeating local trace bounds.
