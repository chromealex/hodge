# QM-72 — Exact collective relative-frame orbit and flat-seam locking

Baseline fa5cf996abb1eab2e6f49d8ec14661b914b298bc (QM-71).
Continuation of the nonperturbative physical-block investigation. This is a finite-volume conditional result and two obstructions to a pure relative-conjugation route, not a proof of the neutral mass gap.

## 1. Gauge-covariant relative-frame orbit in the original measure

Use a finite connected periodic SU(2) lattice, normalized Haar reference, Wilson weight exp(beta sum_p Re U_p), Re = half trace. Choose a deterministic rooted spanning tree T. If H_v is the tree transport from the root to vertex v, put W_e=H_s U_e H_t^{-1} for an edge from s to t. Tree W_e=1; with tree links fixed, non-tree W_e are independent Haar under the reference. Under original gauge transformations all W_e conjugate by the root gauge transformation. Plaquette traces agree with the corresponding W words. This is ordinary maximal-tree gauge in an unfixed coordinate description.

Select a deterministic subset F of non-tree edges, with all other W fixed in the following group action. Define C_g by W_e -> g W_e g^{-1} for e in F, and leave all other W and the tree links unchanged. This induces a change of only F original links. In U(1) it is the identity. In SU(2) the action factors through SO(3), and its family of orbits and the Wilson-weighted orbit conditional law are equivariant under root conjugation. The reference product Haar conditional on tree data is invariant under C_g. Its conditional law on an orbit is the pushforward of Haar on SO(3), also when the stabilizer is nontrivial. One justification is to average each bounded test over the compact group: the average is orbit-invariant and has the defining conditional-expectation identity against every orbit-invariant test. Tilting by the Wilson density gives the corresponding weighted orbit expectation.

Assume that in each mixed plaquette cyclic word, after deleting tree identities, the selected factors occupy one contiguous cyclic run (the remaining factors occupy the complementary run). For example it suffices to have at most one run before deleting identities. The word can then be cyclically written g A_p g^{-1} B_p, with A_p the original selected product and B_p the remaining product, including inverses with their original ordering. Unmixed plaquette traces do not change. Write A_p=(a0_p,a_p), B_p=(b0_p,b_p) in quaternion coordinates. The mixed trace is

    Re(g A_p g^{-1} B_p)=a0_p b0_p-b_p dot R_g a_p.

Hence with R=R_g the exact conditional law on the rotation parameter, pushed onto the orbit, is matrix Fisher:

    nu(dR)=Z_M^{-1} exp(tr(M^T R)) dR,   M=-beta sum_p b_p a_p^T.       (1)

Here dR is Haar probability. The choice of orbit representative changes the parameter coordinates and M consistently, not the conditional law on actual configurations. No independent angular approximation or replacement of the actual vacuum measure is made; the argument is for the finite Euclidean Wilson law.

Let P_F^orb denote the resulting conditional expectation on the invariant sigma-field (including frozen tree links and all exterior links). It is an orthogonal projection in L2(mu). For any original resampling block B containing F,

    E_mu Var(f | orbit invariants) <= E_mu Var(f | outside B).         (2)

Indeed the orbit invariant sigma-field contains outside-B data, including any needed tree data outside B, and this is just nested conditional variance. Thus the collective angular refresh is an admissible lower piece of the original block Dirichlet form, without an exponential density-comparison loss. This does not give a reverse comparison. The conditional kernel is gauge covariant; (2) applies in particular to gauge-invariant functions.

## 2. Uniform exponential slack for all collective Fisher fibres

Let H(R)=tr(M^T R), H*=max H, D=H*-H. Via the unit-quaternion covering, H is a homogeneous real quadratic form q^T K q on S^3, since each entry of R(q) is quadratic there. K can be chosen symmetric. Diagonalize by an orthogonal transformation of R^4 and choose a unit top eigenvector e0. Writing q=cos(theta)e0+sin(theta)u, u in S^2 orthogonal to e0, we may restrict to the hemisphere theta in [0,pi/2] because all densities in question are even. Normalized uniform measure there is proportional to sin^2(theta) dtheta du. Then

    D(theta,u)=sin^2(theta) sum_{j=1}^3 (lambda0-lambdaj) u_j^2 >=0.

This also holds for repeated top eigenvalues. Define Z(s)=integral_Haar exp(-s D) for s>=0. Map theta to theta/2 on the hemisphere. For 0<=theta<=pi/2,

    D(theta/2,u)<=D(theta,u)/2,
    (1/2)sin^2(theta/2)>=sin^2(theta)/8.

The first follows from sin(theta)=2 sin(theta/2) cos(theta/2) and cos^2(theta/2)>=1/2; the second from sin(theta)<=2 sin(theta/2). The map has image the cap theta<=pi/4. Restricting the Z(1) integral to that image and changing variables therefore gives

    Z(1)>= Z(1/2)/8.

Consequently, for the actual conditional law (1),

    E_nu exp(D/2)<=8,
    P_nu(D>=s)<=8 exp(-s/2), E_nu D<=2 log 8.                       (3)

The last bound uses Jensen. All constants are independent of M, beta, volume and the number of mixed plaquettes. Since the assertion holds on every orbit, integrating conditional laws gives the same exponential moment for the observable action slack relative to the optimal rotation of the current configuration along that orbit. This is a genuine normalized original-law estimate, not just an unnormalized free-energy bound.

If lambda0-lambda1=Delta>0 is the gap to the second largest eigenvalue, theta is the projective angular distance to the unique maximizing quaternion line. Therefore

    P_nu(theta>=epsilon)<=min(1,8 exp(-Delta sin^2(epsilon)/2))       (4)

for 0<=epsilon<=pi/2. The corresponding SO(3) relative rotation angle is 2 theta. A large Fisher spectral splitting causes concentration rather than uniform finite-angle mixing. When Delta=0 no such single-axis concentration conclusion follows.

## 3. Exact flat Wilson seam exhibits collective locking

For a four-dimensional periodic n^4 lattice, n>=3, choose a spanning tree avoiding all wraparound direction-0 links (the graph after their removal is connected). Let all links be identity except those from x0=n-1 to x0=0, which equal h=cos(phi)+u sin(phi) for a fixed unit imaginary quaternion u and 0<phi<pi. All plaquettes are identity: the connection is flat, with nontrivial direction-0 torus holonomy. It is already in the chosen tree gauge.

Select F as the wraparound direction-0 links with 0<=x1<m, 1<=m<n, all x2,x3. Each direction-(0,1) plaquette that crosses one of the two x1 boundaries of F has precisely one selected seam factor and one unselected seam factor with opposite orientation. There are exactly L=2 n^2 such plaquettes. All other plaquettes stay identity under C_g. With X=u dot R_g u, each mixed plaquette trace equals cos^2(phi)+sin^2(phi) X. Thus the entire action cost relative to the flat configuration equals

    kappa(1-X), kappa=beta L sin^2(phi).

The orbit is a sphere of axes, and under Haar rotation X is uniform on [-1,1]. Its exact Wilson-weighted density for kappa>0 is kappa exp(kappa X)/(2 sinh kappa). For 0<=delta<=2,

    P(1-X>=delta)
      = exp(-kappa delta)(1-exp(-kappa(2-delta)))/(1-exp(-2 kappa))
      <= exp(-kappa delta).                                      (5)

Also E X=coth(kappa)-1/kappa and Var(X)=1/kappa^2-csch^2(kappa), from differentiating the finite normalizer. Both follow by elementary integration. For phi=pi/2 the squared mixed plaquette trace is X^2, which is invariant under every link center sign and under the physical gauge group. In particular P(X^2<=1-delta)<=exp(-kappa(1-sqrt(1-delta))) for 0<=delta<=1, since that event implies X<=sqrt(1-delta). This gives an explicit neutral probe affected by the orbit but whose finite-angle motion is exponentially unlikely in the locked fibre.

Along n a fixed and beta bounded below (in particular logarithmic tuning), kappa grows at least as n^2 for fixed phi. Hence no uniform positive Haar minorization of these conditional rotation laws can hold even on arbitrarily small microscopic-plaquette-defect configurations. For each fixed finite n,beta and each threshold away from endpoints, the angular event probability is continuous in the representative data: the matrix Fisher density is continuous on the compact rotation group and the normalization positive. For example keep u replaced by the normalized imaginary axis of one selected noncentral chord at the representative, which is continuous in a neighborhood. Thus the obstruction to a fixed universal lower bound is not removed by discarding only the exact flat configuration; neighborhoods have positive Wilson probability at finite beta. This is a worst-fibre argument, not a lower bound on their probability along the scaling sequence. The example uses a wrapping seam in a periodic volume of fixed physical size, not a contractible fixed block in an arbitrarily large volume. It refutes universal arbitrary-fibre/geometry statements only, not a typical localized-block claim.

## 4. Exact radial invariant obstruction and decision

For a fixed spanning tree, any selection F, even overlapping families of F and arbitrary products of their relative-conjugation updates, leaves every individual chord conjugacy class invariant. In particular, if e is a non-tree edge, f_e=(Re W_e)^2 is a bounded physical gauge-invariant function, also invariant under all link center signs (including tree signs). Its variance under the finite Wilson law is strictly positive, because the law has strictly positive density relative to product Haar in the tree coordinates and the function is nonconstant. But every orbital conditional variance in this family is exactly zero on f_e. Hence no sum or averaging of these pure relative-conjugation forms with one fixed tree can have an all-function Poincare gap even at a fixed cutoff. This is not a statement about updates that change tree coordinates or conjugacy classes, or about the full original block form.

The positive conclusion is (3), a dimension-fixed uniform action-slack bound for genuine collective angular Wilson orbits; it measures the cost of the relative orientation, not a positive collective infrared margin. Equations (5) and the radial invariant obstruct unconditional Haar-like rotation and pure angular completeness. They do not show the actual Wilson theory is gapless.

Next acceptance target: include conjugacy-class-changing relative moves and/or independently chosen trees in contractible physical blocks, with an actual original-law quantitative comparison for neutral probes, not simply a formal orbit generation argument. A meaningful criterion must control the conditional fibre residual for all physical low-band states, including class observables, and exclude worst-fibre locking using state-weighted (rather than arbitrary-exterior) estimates at fixed physical scales. Do not count center twist insensitivity or action slack as a substitute for mixing. No BP, IR, SSC or continuum gate closed.

## 5. Prior art, tests and handoff

The maximal-tree gauge and ordinary Haar disintegration are standard. Matrix Fisher and quaternion Bingham equivalence is classical: Bingham, Chang and Richards, J. Multivariate Analysis 41 (1992), 314–337, https://doi.org/10.1016/0047-259X(92)90072-N (indexed abstract); the indexed derivation in the continuous interdomain orientation article https://users.cs.duke.edu/~brd/papers/cdio/jmb18-MS-and-SI.pdf also records the signed-singular-value/quaternion parameterization. Grabenstein and Pinn, Phys. Rev. D 50 (1994), 6998, https://doi.org/10.1103/PhysRevD.50.6998, explicitly address kinematical problems in four-dimensional nonlocal SU(2) multigrid updates (indexed abstract); this is closely related prior art, not a claim that the general locking phenomenon is new. The candidate incremental derivation is the explicit Wilson orbit reduction (1), uniform normalized slack (3) by projective cap contraction, exact flat-seam neutral concentration (5), and fixed-tree radial obstruction in this precise family. No exhaustive novelty audit or independent correctness review.

qm72-test.mjs: 470412 deterministic auxiliary checks PASS in isolated JS runtime, including quaternion mixed traces, cap contraction, 18 bounded-parameter Bingham quadratures, every plaquette of periodic n=3,4,5,8 seam controls with several widths and rotations, and stable rank-one tails. Maximum scaled numerical residual 3.52e-13 (rounded upward). These do not simulate the true interacting Wilson vacuum, estimate typical locking probabilities, or independently certify the proofs. Full repository suite not run.

Changed files: this proof/handoff, qm72-test.mjs, README.md roadmap, ORIGINAL-PROOFS.md append. Reproduce: node yang-mills/qm72-test.mjs.
