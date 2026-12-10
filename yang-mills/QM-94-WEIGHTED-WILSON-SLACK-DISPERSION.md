# QM-94 — State- and derivative-weighted local Wilson slack; the remaining staple dispersion

Baseline a90af23a0e729991338c6cba64c2306413149ff3 (QM-93).
Result: an exterior-uniform quadratic-form bound on the conditional Wilson action slack, with explicit constants independent of beta and volume, including arbitrary state weights and squared physical gradients. This removes one part of the derivative-weighted plaquette-defect problem for the full periodic Euclidean Wilson law. The nonnegative staple dispersion remains uncontrolled. It is not a vacuum-slice posterior covariance bound or a mass-gap proof.

## 1. Conditional decomposition

Use ordinary finite periodic four-dimensional SU(2) Wilson law mu_beta with action S=sum_p d_p, d_p=1-Re U_p, beta>=0, side N>=4, and round unit S^3 metric on links. Given all links except e, write b=U_e and B_1,...,B_6 for the six unit staples in the convention Re U_p=dot(b,B_i), with the Euclidean quaternion inner product. The conditional law is rho(b) dg proportional to exp(beta dot(b,A)), A=sum B_i. Define
    D_e=sum_(p incident to e) d_p,
    sigma_e=6-|A|,
    delta_e=|A|-dot(b,A).
Then
    D_e=sigma_e+delta_e,
    (6+|A|) sigma_e=sum_(i<j)|B_i-B_j|^2.              (1)
Both summands are nonnegative; sigma_e is independent of b, and is gauge invariant. The second identity follows by expanding the squared pair differences, since all B_i have norm one. The slack delta_e measures deviation from the conditional maximizer; the dispersion sigma_e is the conditional minimum of D_e. The decomposition is exact, with no small-field assumption.

## 2. Uniform weighted slack on the tilted sphere

Let rho_kappa be the normalized measure proportional to exp(kappa s) dg on S^3 with s the projection on any unit axis, kappa>=0. The spherical identities are |grad s|^2=1-s^2, Delta s=-3s (Delta=div grad). For every real smooth f, weighted integration by parts gives
    kappa integral (1-s^2) f^2 d rho
      = integral [3s f^2-2 f grad s dot grad f] d rho.    (2)
In addition, with u=sqrt(rho) f, the exact ground-state transformation gives
    integral |grad f|^2 d rho
      = integral [|grad u|^2+W_kappa(s) u^2] dg,
    W_kappa(s)=kappa^2(1-s^2)/4-3 kappa s/2.            (3)
This follows by expanding grad f=sqrt(rho)^-1(grad u-kappa u grad s/2) and integrating the cross term on the closed sphere. It is a standard scalar Witten potential identity.

If kappa>=6 and -1<=s<=1/2, then
    W_kappa(s)>=(3/4) kappa (1-s).
For s<1 this is equivalent, after dividing by kappa(1-s), to kappa(1+s)/4-3s/[2(1-s)]>=3/4. The left side is nondecreasing in kappa; at kappa=6 it equals (3/2)(1-s^2/(1-s)), at least 3/4 because 2s^2+s-1<=0 on [-1,1/2]. This includes s=-1 by direct evaluation.

Choose the Lipschitz angle t(s)=pi min(1/2,max(0,s)), eta=cos t, chi=sin t. Then eta=0 on s>=1/2, chi=0 on s<=0, eta^2+chi^2=1, and |grad eta|^2+|grad chi|^2<=pi^2. For eta f, (3) and its support give
    kappa integral (1-s)(eta f)^2 d rho
       <= (4/3) integral |grad(eta f)|^2 d rho.
For g=chi f, supported on s>=0, use 1-s<=1-s^2, then (2), |grad s|<=1 and 2|g||grad g|<=g^2+|grad g|^2:
    kappa integral (1-s)g^2 d rho
       <= 4 integral g^2 d rho+integral |grad g|^2 d rho.
Adding and using the exact localization identity
    |grad(eta f)|^2+|grad(chi f)|^2
       =|grad f|^2+(|grad eta|^2+|grad chi|^2)f^2
proves
    kappa integral (1-s)f^2 d rho
       <= C0 integral f^2 d rho+C1 integral |grad f|^2 d rho,
    C0=4+4 pi^2/3, C1=4/3.                             (4)
For kappa<6 the left side is <=12 integral f^2, already below C0. Approximation extends the identities and inequality to H1, including the Lipschitz cutoffs and complex weights (apply to real and imaginary parts). No global log-Sobolev inequality, defect moment, or lower bound on |A| is required.

## 3. Actual Wilson state-weighted and derivative-weighted estimates

In the conditional law of section 1 use kappa=beta |A| and s=dot(b,A)/|A| when A!=0; if A=0 then delta_e=0 and the assertion is trivial. Applying (4) fibrewise and integrating the exterior gives, for any scalar test h in the linkwise weighted Sobolev space,
    beta E_mu[delta_e |h|^2]
       <= C0 E_mu |h|^2+C1 E_mu |grad_e h|^2.           (5)
This holds for the actual normalized full Euclidean measure, not just for h=1 or for bounded weights. In particular for normalized h and small single-link differential energy, the state-weighted action slack is O(1/beta). It does not imply the same for D_e unless the dispersion is also controlled.

For smooth real gauge-invariant F, set p_e=grad_e F, H_ee=Hess_(e,e) F. The metric Kato inequality |grad_e |p_e||^2<=||H_ee||_HS^2 holds weakly, for example by differentiating sqrt(|p_e|^2+epsilon^2) and taking epsilon to zero. Apply (5) with h=|p_e| (a gauge-invariant scalar) and sum over all links. Define
    G=E_mu sum_e |p_e|^2,
    Hdiag=E_mu sum_e ||H_ee||_HS^2,
    T=beta E_mu sum_e sigma_e |p_e|^2,
    W=beta E_mu sum_e D_e |p_e|^2.
Then
    W <= T+C0 G+(4/3) Hdiag.                          (6)
All constants are volume-independent. This controls the derivative-weighted conditional fluctuation part of the plaquette defect budget, leaving the derivative-weighted minimum defect T as a collective unknown. The inequality concerns full 4D Euclidean Wilson law; it is not automatically valid for the stationary spatial vacuum marginal, whose conditional density includes the unknown posterior factor.

## 4. Exact signed-curvature bookkeeping and limitation

In the round product metric let L=-Delta+beta grad S dot grad be the nonnegative weighted Laplacian on mu_beta. Weighted Bochner on the compact product gives
    ||LF||^2 = E_mu ||Hess F||_HS^2+2G+beta E_mu Hess S(p,p).
Here Ric=2 on each unit S^3. The exact plaquette Hessian formula of QM-65 holds also in 4D: for a tangent p, let a_1,...,a_4 be its oriented imaginary link tangents transported to the base of a plaquette P, curl_P=sum a_i, and B_P=sum_(i<j) a_i cross a_j. Then
    Hess d_P(p,p)=Re(U_P)|curl_P|^2+2 Im(U_P) dot B_P.
By |curl_P|^2<=4 sum_(e in P)|p_e|^2 and 2|B_P|<=3 sum_(e in P)|p_e|^2,
    Hess d_P(p,p)>=|curl_P|^2-(4d_P+3|Im U_P|)sum_(e in P)|p_e|^2.
Since |Im U_P|<=sqrt(2d_P) and each link touches six faces, Cauchy-Schwarz in the incident faces and then in links and configurations yields
    beta E_mu sum_e |p_e|^2 sum_(P incident to e)(4d_P+3|Im U_P|)
       <= 4W+3 sqrt(12 beta W G).
Writing H=E_mu ||Hess F||_HS^2 and Q=E_mu sum_P |curl_P|^2, we obtain the actual integrated bound
    ||LF||^2 >= H+2G+beta Q-4W-3 sqrt(12 beta W G).     (7)
Equations (6)-(7) explicitly separate the part controlled by one-link fluctuation energy from the dispersion and the unsigned square-root curvature cost. Substituting (6) does NOT prove a positive coefficient of G or H: the constants in front of Hdiag are not absorbable by this argument, T is unbounded on the required scale, and sqrt(beta W G) may dominate. A proof must retain more of the signed curl/commutator cancellation and control the collective dispersion. In the Gaussian Abelian limit the soft curvature mode in QM-92 remains an obstruction to an inference solely from conditional local fluctuation estimates. The local estimate (4) itself is not a confinement mechanism.

## 5. Exact exterior obstruction to discarding dispersion

For a fixed link e=(x,mu), its six staples each contain one distinct parallel mu-link at x+hat nu or x-hat nu for nu!=mu, and two perpendicular edges. N>=4 makes these six parallel links distinct and different from e. Assign all exterior links identity except three of those six parallel links, assigned minus identity. Each staple is then independently plus or minus identity according to its private parallel edge (inverse orientation does not change the sign). With three of each,
    A=0, sigma_e=6, delta_e=0, D_e=6
for EVERY value of b. Thus no uniform exterior upper bound sigma_e=O(1/beta) or even o(1) follows from (4)-(5), not even with h=1. The conditional link law is exactly Haar at all beta. This is a legitimate fixed exterior, not a typical weak-coupling field; it is not a lower bound on the dispersion in the actual marginal or on its derivative-weighted expectation. Its purpose is to show that any remaining dispersion control must use the collective law or the structure of the tested states, rather than a worst-exterior estimate on the same link.

## 6. Decision, provenance, tests

QM-94 obtains a uniform state-weighted conditional slack form inequality on the actual full periodic measure, and transfers it to physical gradient weights through the local Hessian. It does not prove the missing integrated horizontal coercivity. A further improvement must control T on gradients and signed curvature cancellation, or obtain a directly physical transfer estimate; improving the conditional slack constants alone does not close the problem. A vacuum-slice estimate would additionally need to handle the posterior covariance term of QM-65. No BP, IR, SSC or continuum gate closed.

Prior art actually searched: Gattringer and Lang, Quantum Chromodynamics on the Lattice (Springer 2010), section 4.3.1, indexed excerpt (exact indexed book URL below); standard staple conditional law. Colbois, El Soufi and Savo, Eigenvalues of the Laplacian on a manifold with density, arXiv:1310.1490, indexed introduction of https://iris.uniroma1.it/bitstream/11573/1151743/1/Colbois-El%20Soufi-Savo.pdf, standard scalar Witten transform. Gattringer-Lang indexed book: https://nzdr.ru/data/media/biblio/P/PQft/PQcd/Gattringer%20C.%2C%20Lang%20C.B.%20Quantum%20Chromodynamics%20on%20the%20Lattice..%20An%20Introductory%20Presentation%20%28LNP0788%2C%20Springer%2C%202009%29%28ISBN%203642018491%29%28O%29%28351s%29_PQcd_.pdf . Weighted integration by parts, ground-state transform, localization and Kato inequalities are standard. Candidate incremental result is the explicit uniform (4), its derivative-weighted Wilson slack consequence (6), and identification of the precise uncontrolled dispersion in (7). Search preliminary and nonexhaustive; no novelty or independent correctness claim.

Tests: qm94-test.mjs, 120446 deterministic auxiliary checks PASS in isolated JS runtime; maximum scaled numerical residual 3.467e-12 (quadrature tolerance 2e-9). Checks include south-potential bound, localization identity, radial weighted integration by parts and ground-state transform for a range of tilts and test weights, staple dispersion identities, curvature budget and private parallel-link geometry. The proof of (4) is analytic, not inferred from quadrature. No actual Wilson Gibbs simulation, measured physical transfer gap or full repository suite. Reproduce: node yang-mills/qm94-test.mjs.

Changed files: this proof/handoff, qm94-test.mjs, README.md roadmap, ORIGINAL-PROOFS.md append.
