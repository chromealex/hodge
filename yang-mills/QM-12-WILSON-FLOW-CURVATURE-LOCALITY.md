# QM-12 — curvature-budget locality of the nonlinear Wilson flow

Baseline 3f81b36758bb00a0b5659b3514933593c2ff7267, 2026-12-10. Follow QM-11. We obtain a volume-independent deterministic tangent propagation estimate for the actual nonlinear lattice gradient flow and a conditional-variance application. This is not a uniform probabilistic smoothing estimate or a lower bound on the physical gap.

## 1. Normalization and Hessian

On a periodic four-dimensional lattice with each side at least four, use the product round unit-S^3 metric on SU(2) links, unit quaternions, and S(U)=sum_p (1-Re U_p)=1/2 sum_p |U_p-1|^2, one orientation per plaquette. Define the flow Phi_s by dot U=-grad S(U), s dimensionless. Other Wilson-flow conventions rescale s by a constant. Smoothness and compactness imply a globally defined diffeomorphism at any finite s, and gauge equivariance follows from the isometric gauge action. Along each flow line S decreases by dS/ds=-|grad S|^2.

For tangent v=(v_e), compute the Hessian along the product geodesic U_e(theta)=U_e exp(theta v_e) with v_e imaginary (left translation convention). For an oriented plaquette product P(theta), including possible inverse factors, each factor has first derivative norm |v_e| and second derivative norm |v_e|^2 at theta=0. Multiplication by unit quaternions is orthogonal. The product rule implies
    |P''| <= (sum_(e in p) |v_e|)^2 <=4 sum_(e in p)|v_e|^2.
The plaquette Hessian is exactly |P'|^2+<P-1,P''>. Therefore
    Hess S[v,v] >= -4 sum_e |v_e|^2 sum_(p incident e)|U_p-1|
                 >= -24 K |v|^2,  K=max_p |U_p-1|.        (1)
The second bound uses six plaquettes per fine link. The curvature-sensitive first bound is also useful before taking the maximum. All norms are real Euclidean quaternion or product tangent norms.

For different links e,f a mixed Hessian block of one plaquette has operator norm <=1: differentiate -Re P once in each link, each contributes one imaginary factor, and bound the real part by product norms. Let N_ef count common plaquettes. Then ||H_ef||<=N_ef (e!=f) and sum_(f!=e) N_ef<=18 (six plaquettes, three other edges apiece). Nonadjacent blocks vanish. These bounds are in orthonormal tangent frames, not coordinate Hessians with Christoffel terms discarded.

## 2. Weighted tangent evolution and spatial locality

Let A,B be nonempty sets of links at graph distance R in the graph connecting two links whenever they share a plaquette. Let J_s=D Phi_s(U). Parallel transport along each link's flow curve identifies the tangent spaces isometrically with the initial ones, preserving the link decomposition. In these frames the linearized gradient flow is
    dJ_s/ds=-H(s) J_s, H(s)=Hess S(Phi_s U), J_0=I.
This follows by commuting the covariant derivatives of the flow variation, using the torsion-free Levi-Civita connection.

Put d_e=dist(e,A), W_e=exp(lambda d_e) I_3, lambda>=0. For adjacent e,f, |d_e-d_f|<=1. The symmetric part of W H W^-1 has ef block cosh(lambda(d_e-d_f)) H_ef; diagonal is unchanged. The symmetric block row-sum bound from section 1 implies that its difference from H has norm <=18(cosh(lambda)-1). Hence
    sym(W H(s) W^-1) >= -[24 K(s)+18(cosh(lambda)-1)] I.
The differential norm inequality for W J_s v and Gronwall yield
    ||W J_s W^-1|| <= exp(24 integral_0^s K(u)du+18s(cosh(lambda)-1)).
Since W=I on A and W^-1<=exp(-lambda R) on B,
    ||1_B J_s 1_A|| <= exp[-lambda R+18s(cosh(lambda)-1)+24 integral_0^s K(u)du]. (2)
There is no volume or number-of-links prefactor in this operator norm. A and B may overlap (R=0). Disconnected graph components can be treated separately. The bound is pathwise for every initial configuration, and the curvature term is computed along that configuration's actual flow. For s>0 choose lambda=asinh(R/(18s)) to minimize the spatial part. On a continuum scaling s=t/a^2, R a -> r_phys, with fixed t>0, the optimized spatial exponent tends to -r_phys^2/(36t), because R/s->0. This gives a diffusive length scale PROVIDED the curvature budget is controlled; it is not an unconditional physical Gaussian locality theorem.

## 3. Application to actual Wilson block conditional variances

Let mu be the finite Wilson measure and F a C^1 observable depending on final-time links in B only, with global gradient norm <=L_F in the product metric. Put F_s=F composed with Phi_s. For any update set A, draw U and U' as two independent conditional samples of the links in A given the same exterior. Join them by a constant-speed product of shortest link geodesics U(theta), keeping all other links fixed; choose a measurable geodesic at antipodes. Write d_A(U,U') for the product distance and
    C_s(theta)=integral_0^s max_p |(Phi_u U(theta))_p-1| du.
Chain rule, (2), and Cauchy-Schwarz in theta imply
    |F_s(U)-F_s(U')|^2
      <= L_F^2 d_A(U,U')^2 exp[-2 lambda R+36s(cosh(lambda)-1)]
         integral_0^1 exp(48 C_s(theta)) dtheta.
The exact two-independent-copy conditional variance identity therefore gives
    E_mu Var_A F_s
      <= (L_F^2/2) exp[-2 lambda R+36s(cosh(lambda)-1)]
         E_pair[d_A^2 integral_0^1 exp(48 C_s(theta)) dtheta].        (3)
For bounded F one may cap the squared difference by 4||F||_infty^2 before averaging. This is for the actual conditional Wilson sampling, not Gaussian replacement. With A the complement of an input neighbourhood, (3) bounds the L2 approximation of F_s by its conditional expectation on that neighbourhood. With A a block update it bounds ||P_A F_s||^2; for normalized f of block energy h=<f,Hf> and A among its blocks, |<f,P_A F_s>|<=sqrt(h)||P_A F_s||. These are upper estimates and do not imply a lower on h. To make (3) useful at fixed physical flow time one needs bounds on the curvature exponential moment along RESAMPLING INTERPOLATIONS (and the distance/observable normalization factors); a moment estimate along a single typical Wilson configuration alone is not sufficient. There is no proof of those bounds here. The trivial K<=2 gives exp(96s) inside (3), useless at s=t/a^2.

## 4. Exact instability obstruction and massless control

On an even-sided periodic lattice the central configuration U_i(x)=(-1)^(sum_(j<i)x_j) has every positively oriented elementary plaquette equal to -1. Every plaquette is stationary to first order since P' is imaginary at a central product. The configuration is thus a fixed point of the actual flow. Expanding in three imaginary link colors, at any central configuration the Hessian is d^T diag(Re U_p) d independently in each color, where d is the linear oriented plaquette incidence operator: expand the product to second order, and use Re(XY)=-X dot Y for imaginary X,Y. At the all-negative configuration H=-d^T d in each color. Any eigenmode of d^T d with eigenvalue k>0 is amplified by exp(ks) in the flow derivative. These are nonzero-curvature variations, not pure infinitesimal gauge modes. Thus no configuration-uniform nonexpansive flow estimate or curvature-free diffusive norm bound on the whole tangent space is possible. The configuration has large Wilson action; its existence alone does not disprove a probabilistic estimate under the Gibbs measure or an estimate restricted to suitable good configurations.

Moreover free massless transverse modes under the linearized flow get multiplied by exp(-t |p|^2). Their normalized Euclidean-time correlation is unchanged because this factor cancels from numerator and variance. The same cancellation holds for a centered color-singlet squared norm of an independent Gaussian vector mode, whose correlation is the square of the one-mode correlation. Taking spatial momenta p->0 still gives decay rates tending to zero. This uses a spatial heat flow on a time slice, avoiding an identification of a full Euclidean-time smearing with a transfer-local observable. It is an exact massless control, not a proof of Gaussian behavior of the interacting Wilson continuum. At finite cutoff a full configuration flow is invertible, so merely rewriting the full Hilbert space via its pushforward measure and conjugating the original update operators preserves the spectrum exactly.

## 5. Decision and next step

We have a deterministic, volume-independent curvature-sensitive tangent bound (1)-(2), and an explicit conditional variance/low-energy overlap bridge (3). The desired local interacting BP gap is not proved. Flow smoothing cannot substitute for a genuinely interacting collective lower estimate. A sharp next target is to replace the global maximum in (1) by a weighted space-time curvature budget and control its exponential moment under actual Wilson resampling, or prove that this target is impossible on logarithmic tuning and identify a different probabilistic coercivity mechanism. The physical transfer interpretation requires separate control of time smearing if a four-dimensional flow is used. QM-8 good-fibre gap, BP, IR, SSC and historical continuum gates remain open.

Prior art actually consulted: Luescher, Properties and uses of the Wilson flow in lattice QCD, arXiv:1006.4518, DOI 10.1007/JHEP08(2010)071 (abstract); Suzuki et al., Lattice energy-momentum tensor from the Yang-Mills gradient flow—inclusion of fermion fields, DOI 10.1093/ptep/ptu070 (section 3 indexed text, diffusion and nonlinear terms); Bauer–Hua–Yau, Sharp Davies-Gaffney-Grigor'yan lemma on graphs (abstract/introduction indexed text). Gradient flow, weighted exponential conjugation and conditional variance identities are standard. Candidate technical contribution is their combination with the explicit SU(2) curvature-dependent Hessian and row bounds, the actual nonlinear tangent estimate, and its conditional Wilson resampling form. No exhaustive novelty audit or independent correctness review.

Actually executed qm12-test.py in the container with Python/NumPy/SciPy: 434 checks PASS (160 random SU(2) plaquette Hessian identities and bounds, 240 weighted Hessian/semigroup bounds on 2D central-sign incidence controls, 4 exact all-negative central saddle growth checks, 30 normalized Gaussian linear/quadratic mode controls). These are finite analytic/numerical sanity checks, not a simulation of four-dimensional Wilson flow or a proof of the continuum gap. Full repository suite not run. Archive candidate result without incrementing continuum proof progress.
