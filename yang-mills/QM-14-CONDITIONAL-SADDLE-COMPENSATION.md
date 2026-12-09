# QM-14 — exact conditional SU(2) saddle compensation and failure of the unsigned curvature budget

Baseline 71241e67dc9bb55211feac7838d23750ec71e0a0, 2026-12-10. Follow QM-13. Test the proposed exponential moment using a solvable ACTUAL one-link conditional Wilson measure and the gradient flow with all other links frozen. The distinction between this restricted flow and the full four-dimensional Wilson flow is essential. No claim about the full-flow moment or continuum mass gap follows without another argument.

## 1. Exact conditional subsystem

Fix every link except a link e to identity in a four-dimensional periodic lattice of side lengths at least four. The six incident plaquettes have real part Re q for the free quaternion q in SU(2), up to inversion. The conditional action in QM-12 normalization is S(q)=6(1-Re q), up to a constant. Its exact conditional Wilson law is mu_beta(dq)=exp(kappa Re q) Haar(dq)/Z_kappa with kappa=6 beta. This is the continuous positive-density version of the conditional law even at the deterministic exterior, not a claim that the identity exterior has positive Gibbs probability. In the following dynamics the exterior is HELD FIXED: the full Wilson flow generally moves those links too.

Write q=(cos theta,sin theta n), n a unit vector in R^3, with round S^3 metric. The restricted gradient flow solves theta_dot=-6 sin theta, n_dot=0. For w=cot(theta/2) and u=6s, the map is w_s=exp(u)w_0, with poles understood by continuity. Set t=exp(-u). Stereographic conformality, or the polar metric dtheta^2+sin^2(theta) dn^2, gives all three singular values of the derivative equal to
    m_s(w)=t(1+w^2)/(t^2+w^2).                        (1)
At the antipodal saddle w=0 the derivative is exp(6s). At the minimum w=infinity it is exp(-6s).

## 2. Actual derivative second moment and rare-saddle compensation

Normalized Haar radial density in w is (16/pi) w^2/(1+w^2)^3 dw. Consequently
    E_Haar m_s^2 = (16/pi)t^2 integral_0^infty w^2/[(1+w^2)(w^2+t^2)^2] dw
                 = 4t/(1+t)^2.                       (2)
For example, derive the integral by differentiating integral_0^infty w^2/[(w^2+1)(w^2+t^2)] dw = pi/[2(1+t)] with respect to t. The resulting formula also holds at t=1 by continuity. The derivative operator norm is m_s, not a sum over three tangent directions.

Since exp(-kappa)<=Z_kappa<=exp(kappa), the conditional density relative to Haar lies in [exp(-2kappa),exp(2kappa)]. Thus the true second moment satisfies
    exp(-12 beta) 4t/(1+t)^2 <= E_mu_beta ||D Phi_s^restricted||^2
                      <= exp(12 beta) 4t/(1+t)^2 <=4 exp(12 beta-6s).     (3)
In particular with beta(a)=O(log(1/a)) and dimensionless s=T/a^2 for fixed T>0, the actual second moment tends to zero faster than any power of a. This statement concerns the restricted dynamics only, but the initial density is the exact conditional Wilson density. The large derivative on a small cap is outweighed by its three-dimensional Haar volume. No perturbation expansion is used.

## 3. Failure of the positive budget in the SAME subsystem

Specialize the QM-13 local nonnegative potential to this one moving link. The tangent weight is identically one in the restricted system, so its unsigned budget is
    K(s,w)=4 integral_0^s sum_(p incident e)|U_p(v)-1| dv
          =48 integral_0^s [1+w^2 exp(12v)]^(-1/2) dv.    (4)
This is exactly the QM-13 positive-budget expression for the restricted flow, not its signed log-norm identity. Let A_s={0<=w<=t}. On this cap w exp(6v)<=1 for v<=s. Using 1-(1+x)^(-1/2)<=x/2 gives
    48s-K(s,w) <=24 w^2 integral_0^s exp(12v) dv
               =2w^2(exp(12s)-1)<=2.
The Haar cap probability is at least (16/pi) integral_0^t w^2/8 dw = (2/(3pi))t^3 for t<=1. Therefore
    mu_beta(A_s) >= (2/(3pi)) exp(-18s-12 beta).
It follows rigorously that
    E_mu_beta exp(2K) >= (2/(3pi)) exp(78s-12 beta-4).    (5)
Along the same s=T/a^2 and logarithmic beta(a), this lower diverges faster than any inverse power of a, even though (3) tends to zero. This disproves a uniform unsigned-budget exponential moment for the one-link conditional class of flows. The inequality is already false before having to control distant-link propagation.

The signed log-norm identity is qualitatively different: in the one-link model Hess S=6 cos(theta) I_3, so log m_s=-6 integral_0^s cos(theta_v) dv. The exact negative-Hessian growth rate at the saddle is 6, whereas the QM-13 unsigned bound counts 48. The unsigned estimate discards stable intervals and overestimates the local growth even near the saddle. The cap-volume exponent is 18, exceeding the true squared growth exponent 12 but not the budget exponent 96. This accounts for (3) versus (5). The actual exponential derivative second moment is not lower-bounded by the positive budget.

## 4. Decision and remaining target

A proof that relies on a uniform bound of the QM-13 unsigned curvature moment solely via local conditional Wilson inequalities cannot treat all frozen-exterior subsystems: (5) is a counterexample to that proposed uniform input. This is NOT a disproof of the moment for the full coupled Wilson flow on the full Gibbs measure, because freezing the exterior changes the dynamics. It is also not a disproof of probabilistic locality of bounded flowed observables or of the physical mass gap. In the full problem the unstable-mode multiplicities, escape rates and conditional environment are different and require independent analysis.

Do not pursue a stronger unsigned-moment estimate merely by tuning constants. The useful object would be a signed annealed derivative or bounded-observable conditional innovation estimate, retaining genuine cancellation, but this would still be a locality result, not a collective spectral lower bound. Recommend returning the main proof effort to the QM-8 finite-box block inequality: study the joint conditional block subspaces via their principal angles, and seek an actual non-Abelian estimate on the slowly varying interior modes. Keep the flow route as a secondary tool only if it provides an input to that coercivity estimate. No new continuum gate closure. The good-fibre gap, BP, IR, SSC and historical continuum gates remain open.

Prior-art audit: Martin Luescher, Properties and uses of the Wilson flow in lattice QCD, JHEP 08 (2010) 071, DOI 10.1007/JHEP08(2010)071, publisher abstract and bibliography inspected in this turn. Gradient flow of the height function on a sphere, stereographic dilations, elementary Haar radial integration and density comparisons are standard. Candidate technical negative contribution is the precise comparison (3)-(5) for the QM-13 proposed budget under the exact frozen-exterior Wilson conditional law. The literature search was preliminary and does not establish novelty or priority.

Diagnostics: qm14-test.py actually executed in Python/NumPy/SciPy in this turn, 180/180 PASS: 63 conformal factor, 9 exact Haar second moment quadratures, 9 cap lower, 54 tilted second moment bounds, 45 budget lower checks. The first implementation of the quadrature failed at u=12 because it did not resolve the narrow saddle cap; replaced by log-coordinate integration, reran successfully. These are exact-formula and numerical integral controls, not full Wilson flow simulations or rigorous numerical certificates. Full repository suite not run. Archive candidate negative result separately without increasing continuum proof progress.
