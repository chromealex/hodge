# QM-13 — local adjoint curvature budgets under the actual Wilson measure

Baseline dec04625da458f59bc55fa7ad3f01c46b0d87646, 2026-12-10. Follow QM-12. Replace the maximum curvature by a tangent-weighted local budget, and remove off-measure resampling interpolations for separated-link updates. Also give an exact counterexample to replacing the maximum by a spatial average. No uniform probabilistic budget bound or continuum gate is proved.

## 1. Localized adjoint flow estimate

Use the product round unit-S^3 metric, action S=sum_p(1-Re U_p), flow Phi_s=gradient descent of S, and plaquette adjacency graph as in QM-12. In parallel transported orthonormal link frames let H(u)=Hess S(Phi_u U). The plaquette product differentiation in QM-12 gives
    H(u) >= -diag_e V_e(u) I_3,
    V_e(u)=4 sum_(p incident e) |U_p(u)-1|.              (1)
The sum of off-diagonal block norms in any row is <=18. All constants are in the QM-12 normalization of dimensionless flow time.

Let F be a real C^1 function of links in a nonempty output set B, with product gradient norm <=L_F. Write q=grad F(Phi_s U), supported in B. Let J(s,u) denote tangent propagation from flow time u to s, and define the reverse adjoint
    y(r)=J(s,s-r)^* q,  0<=r<=s.
Since d_r y=-H(s-r)y, y(0)=q and y(s)=grad(F composed with Phi_s)(U). Fix lambda>=0, W_e=exp(lambda dist(e,B)), z(r)=Wy(r). If q is nonzero, z never vanishes at finite times (linear ODE invertibility). Define
    pi_e(r)=|z_e(r)|^2/||z(r)||^2,
    K_lambda(U,F,s)=integral_0^s sum_e pi_e(r) V_e(s-r) dr. (2)
If q=0 put K_lambda=0. This budget is nonnegative, bounded by 48s, depends on F through its actual output tangent, and need not equal a global spatial average or maximum.

Indeed, sym(W H W^-1)-H has off-diagonal blocks [cosh(lambda(d_e-d_f))-1]H_ef and zero diagonal. Its operator norm is <=18(cosh(lambda)-1) by the symmetric block row-sum bound. For q nonzero the exact log-norm identity is
    d_r log||z|| = -<z,sym(W H(s-r) W^-1) z>/||z||^2
                 <= sum_e pi_e(r)V_e(s-r)+18(cosh(lambda)-1).
Integrate and note Wq=q. For an input set A at graph distance R from B,
    ||1_A grad(F composed with Phi_s)(U)||^2
       <= ||q||^2 exp[-2lambda R+36s(cosh(lambda)-1)+2K_lambda]. (3)
This is pathwise and has no factor proportional to the number of input or output links. It preserves the exact spatial weighting of the negative Hessian bound. Replacing K_lambda by 24 integral max_p|U_p-1| recovers QM-12. The exact signed log-norm identity above is stronger still, but its sign cannot be assumed favorable under the Wilson measure.

## 2. Known sharp one-link conditional Poincare inequality

For the single-link conditional SU(2) Wilson law proportional to exp(h dot q) Haar(dq), |h|=kappa<=6 beta, use
    Var(g) <= (1/3) integral |grad g|^2.                (4)
This inequality, uniform in kappa, is PRIOR ART: Bhattacharjee, Bhattacharya, Lockwood, Mass Gap of Four-Dimensional Lattice Yang–Mills Theory for Every Compact Simple Group, hexagon:2610.00341v4, Lemma 122, p.63 (page image inspected on 2026-12-10). Its proof uses a one-dimensional positive supersolution. For completeness reproduce the computation, without a novelty claim. Rotate the tilt axis, let theta be polar angle and b(theta)=2cot(theta)-kappa sin(theta); the angular harmonic l sector of the generator is L_l=partial_theta^2+b partial_theta-l(l+1)/sin^2(theta). For psi_c=sin(theta) exp(-c cos(theta)), direct differentiation gives
    -L_1 psi_c/psi_c
      =3+(kappa-5c)cos(theta)+(kappa c-c^2)sin^2(theta).
For c=kappa/5 this is >=3, with additional term 4 kappa^2 sin^2(theta)/25. All l>=1 have no smaller quadratic form. For a nonconstant zonal eigenfunction f with -L_0 f=alpha f, its derivative solves -(L_1-kappa cos(theta)) f'=alpha f'. Taking c=2kappa/5 gives the corresponding positive supersolution bound 3+6 kappa^2 sin^2(theta)/25. In each case the weighted ground-state transform is obtained by integration by parts with radial weight sin^2(theta) exp(kappa cos(theta)); endpoint terms vanish for smooth spherical modes (radial derivatives vanish at both poles). Thus all nonconstant eigenvalues are >=3. Compact smooth elliptic spectral theory and expansion in S^2 harmonics then yield (4). The constant is attained by a coordinate function at kappa=0. Complex functions follow componentwise.

## 3. Actual conditional variance with no off-measure interpolations

Let mu be the finite 4D Wilson measure (also valid with fixed exterior). For a set A of update links containing no two links of a common elementary plaquette, the conditional law given A^c is a product of the tilted Haar laws above. Tensorizing (4) and averaging over the exterior gives, for any smooth G,
    ||P_A G||_mu^2 = E_mu Var_A G <= (1/3) E_mu ||1_A grad G||^2,   (5)
where P_A=I-E_mu[.|A^c]. In particular for G=F composed with Phi_s, (3) implies
    ||P_A G||_mu^2 <= (1/3) exp[-2lambda R+36s(cosh(lambda)-1)]
                      E_mu[||q||^2 exp(2K_lambda)]
                   <= (L_F^2/3) exp[-2lambda R+36s(cosh(lambda)-1)]
                      E_mu exp(2K_lambda).                       (6)
All expectations are taken over the actual initial Wilson measure and its deterministic flow. No geodesic interpolation between independent resampling endpoints, no change of probability law, and no unknown conditional density factor occurs. For any A, possibly containing adjacent links, the SAME right-hand side bounds the sum of the individual single-link conditional variances sum_(e in A)||P_{e}G||^2 by (4) summed before using (3). It does not generally bound the JOINT conditional variance ||P_A G||^2 in that case; that would require additional conditional tensorization or a block diffusion Poincare estimate. Coloring alone does not justify joint variance tensorization.

There is a direct low-mode consequence for separated A. Let H_block=sum_C P_C be the actual fine Wilson block Hamiltonian and suppose its blocks cover A. Assign each link in A to exactly one covering block C, forming disjoint A_C subset C. Conditional product variance tensorization over A_C, followed by monotonicity of conditional projection errors, gives
    ||P_A f||^2 <= sum_C ||P_(A_C) f||^2 <= <f,H_block f>=h
as in QM-11. For normalized f, selfadjoint projection P_A and (6) thus give
    |<f,P_A G>| <= sqrt(h/3) exp[-lambda R+18s(cosh(lambda)-1)]
                    (E_mu[||q||^2 exp(2K_lambda)])^(1/2).           (7)
These are upper bounds for specific conditional innovations, not a lower gap bound or coverage of all slow modes.

On s=t/a^2, R a -> r_phys, choosing lambda=asinh(R/(18s)) makes the spatial exponential in (6) approach exp(-r_phys^2/(18t)); the square root in (7) has exp(-r_phys^2/(36t)). A useful physical limit requires the actual observable-dependent moment E_mu[||q||^2 exp(2K_lambda)] (including possible a-dependent normalization of F) to be controlled. We have NOT proved that moment is bounded along logarithmic coupling, or even a volume-uniform bound at fixed physical flow time. K_lambda is a functional of the evolving tangent, not an ordinary deterministic averaging of curvature.

## 4. A single central defect disproves spatial-average replacement

Consider any periodic lattice in D=4 with sides >=4, all link variables equal to 1 except a single link e0 equal to -1. Exactly the six incident plaquettes are -1; all others are +1. Every plaquette is central so its first derivative of the real trace vanishes. Hence the configuration is an exact stationary Wilson-flow point, with S=12 independent of volume. By the central Hessian identity in QM-12, in each color its Hessian is H=d^T diag(Re U_p)d with d the oriented plaquette incidence. Take a unit tangent v supported on e0 in one color. Its Rayleigh quotient is -6, so min spec(H)<=-6. The flow derivative equals exp(-sH) at the stationary point, and spectral Jensen even gives
    <v,D Phi_s v> = <v,exp(-sH)v> >= exp(6s).           (8)
This includes a genuine local return amplitude, not merely an extensive or distant norm. A negative Hessian mode is orthogonal to the pure gauge kernel, since at a stationary central configuration the Hessian is symmetric and annihilates infinitesimal gauge transformations. The average of |U_p-1| over all plaquettes is 12/N_p. At fixed physical volume N_p grows as a^-4, so its time integral up to s=t/a^2 is O(a^2) while (8) diverges as exp(6t/a^2). This refutes a configuration-uniform replacement of the maximum-curvature budget by a constant times the global spatial average, even if a bounded prefactor is allowed. It does NOT disprove an annealed estimate with the actual Wilson probabilities or a suitably localized signed budget; the central saddle has zero probability as an exact configuration. No estimate on the lifetime or Gibbs probability of its approximate neighborhoods is inferred.

## 5. Decision and novelty limits

The technical improvement is an actual Gibbs-measure conditional-variance estimate for separated reservoirs and an output-dependent tangent budget, together with the local saddle counterexample to global-average replacement. The single-link Poincare estimate is known and explicitly credited, not original. Additional prior art: Martin Luescher, Properties and uses of the Wilson flow in lattice QCD, DOI 10.1007/JHEP08(2010)071 (publisher abstract inspected); Bauer, Hua, Yau, Sharp Davies-Gaffney-Grigor'yan Lemma on Graphs, arXiv:1604.01911 (abstract inspected); the weighted log-norm method, projection and product tensorization identities are standard. Candidate original technical combination is (1)-(3), (6)-(8) in this precise setting; no exhaustive novelty audit or independent review.

Executed qm13-test.py in the working container using NumPy/SciPy: 780 checks PASS (434 explicit supersolution identities, 48 one-link quadrature controls, 288 nonautonomous weighted adjoint matrix controls, 10 actual 4D central-defect incidence Hessian checks). The weighted adjoint tests are matrix models, not nonlinear Wilson trajectories. The incidence controls are exact central configurations, not Gibbs Monte Carlo samples. The numerical checks neither certify the analytic proof nor bound the missing curvature moment. Full repository suite not run.

Next concrete direction: seek a probabilistic estimate of the signed or localized tangent budget using actual Gibbs initial data and flow dissipation, with an explicit negative test against localized saddles; alternatively abandon this flow route if the needed moment is too strong. A uniform moment alone still would not supply the local good-fibre gap, collective coercivity, or a mass-gap proof. QM-8 local gap, BP, IR, SSC and historical continuum gates remain open.
