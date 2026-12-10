# QM-57 — regularized holonomy commutator frame and physical-low-band degeneracy tails

Baseline 354561bd2231c877c0dcb7021e2ab0ec3f97c171, 2026-12-10, continuation of QM-56. Actual finite-cutoff stationary Wilson SU(2) vacuum, periodic cubic spatial lattice n>=4. This stage combines an explicitly noncommutative, gauge-equivariant tangent frame with the earlier QM-9 tilted Haar estimate and QM-56 fixed-boundary transfer smoothing. No mass gap or continuum gate is proved.

## 1. Two opposite based plaquettes and their bracket

For l=(x,i) take the two perpendicular coordinate directions j<k, and the based oriented loops P_l with steps (+j,+k,-j,-k), Q_l with steps (-j,-k,+j,+k). Their four independent link factors are disjoint from each other and from l for n>=4. Let u_l=Im P_l, v_l=Im Q_l. Each has norm <=1 and transforms under Ad of the gauge element at x. For an individual l define fields A_l U_l=u_l U_l, B_l U_l=v_l U_l, with all other components zero. Their coefficients are independent of U_l, and div_Haar A_l=div_Haar B_l=0. With [A,B]f=A(Bf)-B(Af), their commutator on the link is (v_l u_l-u_l v_l)U_l=-2(u_l cross v_l)U_l. This sign is due to the left multiplication convention. Its magnitude is the Lie-algebra commutator magnitude; the corresponding Lie-algebra bracket vanishes in U(1).

For deterministic delta>0 use the regularized commutator direction

    w_l=(u_l cross v_l)/sqrt(S_l+delta^2),   S_l=|u_l|^2+|v_l|^2.

It is smooth, gauge covariant, and independent of U_l. For any deterministic real c, define X_c U_l=c_l w_l U_l. Its Haar divergence is zero, so it satisfies the QM-56 divergence condition. Individual fields based on u_l and v_l separately have the QM-55 degree and curvature bounds.

## 2. Exact frame eigenvalue and regularization loss

Set sigma_delta=|u cross v|^2/(S+delta^2), and sigma_0=|u cross v|^2/S for S>0, zero for S=0. For every z in R^3,

    (u dot z)^2+(v dot z)^2+(w dot z)^2 >= sigma_delta |z|^2.

Indeed on span(u,v) the smaller eigenvalue of uu^T+vv^T equals (S-sqrt(S^2-4|u cross v|^2))/2, at least |u cross v|^2/S when S>0 and u,v independent. In the perpendicular direction ww^T has eigenvalue sigma_delta. Degenerate cases give the trivial inequality with zero RHS. In the independent case sigma_delta is exactly the smallest eigenvalue of the whole frame matrix. Also |u cross v|^2<=S^2/4, so

    0<=sigma_0-sigma_delta<=delta^2/4.

Thus at any configuration with sigma_delta,l>0 for all links, the individual fields span the product tangent space. On invariant smooth functions the vertical derivatives vanish, and the orthogonal projections of these directions span the horizontal space. This is a pointwise spanning statement, not an assertion that the fields themselves are horizontal or that the quotient is globally smooth.

## 3. Uniform derivative and collective covariance bound

For r=sqrt(|u|^2+|v|^2+delta^2), a directional derivative of w satisfies

    dw=(du cross v+u cross dv)/r
         -(u cross v)(u dot du+v dot dv)/r^3.

Using |u|,|v|<=r and |u cross v|<=r^2/2 gives |dw|<=2(|du|+|dv|), uniformly in delta>0, and |w|<=1. Each of the two loops has four factors; a link lies in at most 24 dependency-list entries, by translation invariance and counting three directions and eight factor positions. Put C=sum c_l^2. The acceleration bound follows by the same incidence argument as QM-55:

    sum_l |X_c^2 U_l| <= C+2 sum_l sum_(j in D_l) |c_l c_j|
                       <= [1+2(8+24)/2]C=33 C.

For S_sp=sum_p Re U_p, product differentiation gives |X_c^2 S_sp|<=4*33 C+12 C=144 C. QM-56 with R=B+2D=210 C gives

    K v_X <= 210 C/beta pointwise,
    integral v_X |psi|^2 dU <= (70/beta)(1+exp(2a Lambda)) C,

for every normalized physical low-band state psi=Omega g with energies in [0,Lambda]. Here v_X is the conditional score variance (XU)^T Sigma(XU), not the vector v_l. Both estimates hold for arbitrarily extended deterministic c, with no dependence on delta or spatial volume. The vacuum bound from QM-55's general weighted integration by parts is 105 C/beta. The original u and v families retain the sharper QM-56 constant 22. These are integrated covariance uppers, not lower dissipation estimates.

## 4. Degeneracy tail in the actual physical low band

Use the stationary three-slice law (W,U,V) whose density is proportional to A(W) exp(beta W dot U) exp(beta S_sp(U)) exp(beta U dot V) A(V), with A=M Omega. Given W,V and all midpoint links except any one link, its exact tilt relative to Haar is exp(h dot q)/Z with |h|<=6 beta. No bound on vacuum derivatives enters. Select one private link from each of the disjoint P_l,Q_l. Conditional on W,V, every other midpoint link and the private link of P_l, its holonomy u_l is fixed and Q_l is a left/right rotated or inverted tilted Haar quaternion with field norm <=6 beta. Reverse the roles for the other ordering. No independence of private links is needed.

Inherit the QM-9 two-dimensional projection estimate (also used in QM-18 and QM-48): for any tilted S^3 Haar law with |h|<=6 beta and any real two-plane E,

    Pr(|proj_E q|<=r)<=min(1,C2(1+6 beta)r^2),
    C2=3 pi^3 exp(1/2)/2.

On |u|>=|v| with |u|>0, sigma_0>=|proj_(u perpendicular in Im H) v|^2/2. If sigma_0<=t, the squared projection of Q_l onto that two-plane is <=2t. Dropping the ordering event after conditioning, this branch has probability <=2 C2(1+6 beta)t. Exchange the roles on the other branch. The excluded simultaneous zero event has probability zero by absolute continuity of a private link law. Integrate the conditional bounds, including W, while keeping the last slice V fixed. Reversibility identifies the resulting law of U|V as K(V,dU). Thus for every V and fixed l,

    K 1_{sigma_0,l<=t}(V) <= min(1,4 C2(1+6 beta)t),
    K 1_{sigma_delta,l<=t}(V) <= min(1,4 C2(1+6 beta)(t+delta^2/4)).

For g=Kk, conditional Jensen gives |g|^2<=K|k|^2. Stationarity and reversibility imply for every measurable bad event E,

    integral 1_E |g|^2 dnu <= integral (K 1_E) |k|^2 dnu.

Taking k=K^{-1}g on the physical band yields

    integral 1_{sigma_0,l<=t}|psi|^2 dU
      <= min(1,4 C2(1+6 beta) exp(2a Lambda)t).

The corresponding regularized tail is bounded by the same expression with t+delta^2/4 replacing t. This is uniform in spatial volume and link, for normalized states; the event of any bad link is NOT bounded independently of volume by this argument. At finite cutoff a finite union of the exact-zero events is null, so the regularized frame is nondegenerate almost everywhere for every physical low-band state and the vacuum.

As a corollary, for 0<p<1 and A_beta=4 C2(1+6 beta)exp(2a Lambda), the layer-cake identity gives

    integral sigma_0,l^{-p} |psi|^2 dU <= A_beta^p/(1-p).

Indeed split the tail integral for sigma_0^{-p} at A_beta^p, then integrate A_beta t^{-1/p} above that value. No first inverse moment is asserted. The estimate does not control inverse frame eigenvalues weighted by derivatives of arbitrary physical states.

For fixed Lambda and beta>=1, a threshold t=o(1/beta) excludes almost no frame directions at a given link in the sense that the bad-state norm tends to zero (take delta^2=o(1/beta) as well). At the physically natural scale t comparable to 1/beta the bound gives a constant only, and the frame may become arbitrarily weak as beta increases. For example aligned holonomies make sigma_delta exactly zero. There is no deterministic uniform ellipticity, no volume-uniform global inverse, and no spectral gap from this local spanning mechanism.

## 5. Prior art, tests, handoff

The quaternion commutator, Lie bracket generation, Haar link derivatives and Gram matrix diagonalization are standard. See Xue, Hsien and Wu, Plaquette average and Schwinger-Dyson equation of a Wilson loop in SU(2) lattice gauge theory, Phys. Rev. D 36 (1987) 3203, DOI 10.1103/PhysRevD.36.3203 (publisher abstract inspected), and Chatterjee et al., Exact Lattice Identities and Continuum-Limit Dyson-Schwinger Equations for Yang-Mills Theory, arXiv:2608.05415 (abstract inspected). The two-plane tail is inherited from QM-9, not claimed new. The candidate incremental result is the regularized commutator frame with delta-independent collective covariance estimates and low-band frame-degeneracy tails obtained by fixed-opposite-slice smoothing. No exhaustive novelty search or independent review.

qm57-test.mjs: 50583 deterministic controls PASS in isolated JS runtime, 8000 quaternion/vector cases including near-collinear examples, 75 lattice configurations on n=4,5,6. Tests cover bracket sign, frame bound, regularization loss, derivative bound, finite differences, adjoint covariance, own-link independence, disjoint supports, incidence and collective acceleration/action curvature. Normalized cube samples are not Haar samples. The analytic tilted-Haar tail and physical spectral consequences are not numerically simulated in this test. Full repo suite not run.

Changed files: this proof/handoff, ORIGINAL-PROOFS.md append, README.md roadmap, qm57-test.mjs. Reproduce geometry controls with node yang-mills/qm57-test.mjs. No prior proof rewritten. Next: seek a weighted physical Poincare comparison exploiting this frame and control inverse degeneracy against derivative-weighted measures; distinguish from auxiliary local coercivity already established in QM-18 and QM-48–50. No BP, IR, SSC or continuum gate closure.
