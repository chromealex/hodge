# QM-53 — physical low-band spacetime defect and posterior compatibility

Baseline abf5e9798f27c90920ecae82175a9d61620bab7f, 2026-12-10. Follow QM-52. We return to the exact full Wilson transfer and obtain a volume-uniform low-band spatial-average estimate on the actual temporal posterior of the vacuum. This imposes a compatibility condition on the one-link conditional mixtures, but not a worst-exterior bound or a mass-gap estimate.

## 1. Exact kernel and a one-slice vacuum normalization lower

On a periodic spatial N^3 torus N>=4 write M=3N^3 for the number of positive links (also the number of positive-orientation spatial plaquettes), and X=SU(2)^M with normalized product Haar dU. Use the unprojected temporal-gauge transfer T0 of QM-44, with kernel

    T0(U,V)=exp[-beta D(U,V)],
    D=(E_sp(U)+E_sp(V))/2 + E_t(U,V),
    E_t=sum_l (1-Re(U_l V_l^-1)).

Here E_sp is the sum of spatial plaquette deficits 1-Re U_p, with Re the normalized fundamental real trace. D is symmetric, nonnegative, bounded by 4M. The unique normalized positive vacuum Omega is gauge invariant and has eigenvalue lambda0; on physical functions T0/lambda0 is exactly P=exp(-a H_a). No gauge fixing of a physical observable is necessary; temporal gauge identifies adjacent slices, and temporal defects are invariant under simultaneous site gauge transformations of the two slices. This is the same unprojected representation as QM-44, not an assertion that the independent-slice gauge-projected kernel equals the displayed function.

For beta>=1 restrict every spatial link of both slices to geodesic distance <=1/(4 sqrt(beta)) from I in S^3. A plaquette then has distance <=1/sqrt(beta) from I by bi-invariance and the triangle inequality, hence deficit <=1/(2 beta). A temporal pair has distance <=1/(2 sqrt(beta)), hence deficit <=1/(8 beta). In particular beta D<=M (a slightly loose bound). The normalized Haar mass of each cap is >=beta^(-3/2)/(24 pi^3), using (2/pi) sin^2(theta) and sin(theta)>=2theta/pi for 0<=theta<=pi/2. If B denotes the product cap, the normalized test vector 1_B/sqrt(Haar(B)) gives

    lambda0>=Haar(B) exp(-M)>=exp[-M C_beta],
    C_beta=(3/2) log(beta)+log(24 pi^3)+1.

The test is on the unprojected space. Its top eigenvalue equals the physical top by positivity and gauge invariance of the unique vacuum, so it is legitimate even though this test vector itself need not be gauge invariant. No global ground-state approximation is made.

## 2. Transfer-tail bound for all physical low-band states

The exact stationary two-slice probability is

    pi(dU,dV)=lambda0^-1 Omega(U) T0(U,V) Omega(V) dU dV.

Let K be the ground-state transformed Markov kernel in nu=Omega^2 dU. For any f in L^2(nu), write psi=Omega f. For a symmetric event A in X times X, expand the squared difference and use exchange symmetry:

    integral_A |f(U)|^2 dpi
       = Re integral_A conjugate(f(U)) f(V) dpi
         + (1/2) integral_A |f(U)-f(V)|^2 dpi.

In particular the second term is <= <f,(I-K) f> for any real or complex f. For A_s={D>=M s}, the unnormalized restricted kernel T_s=1_A_s T0 is real symmetric and nonnegative pointwise (not necessarily positive as an operator). Its absolute kernel is <=exp(-beta M s); Schur's test with normalized Haar gives ||T_s||<=exp(-beta M s). The cross term is bounded above by ||T_s|| ||psi||^2/lambda0. Thus for normalized physical psi, with e_psi=<psi,(I-P)psi>,

    integral_A_s |f(U)|^2 dpi
       <= min(1, exp[-M(beta s-C_beta)] + e_psi).

This is a probability under the path measure reweighted only at the first slice by |f|^2, which has total mass one. Its second marginal need not equal |f|^2 nu. The symmetric event identity, not a stationarity assumption for this reweighted measure, is essential. On the physical spectral band [0,Lambda], e_psi<=1-exp(-a Lambda); for finite form energy, e_psi<=a<psi,H_a psi>. All constants are independent of spatial volume except for the improving exponential M. This result uses neither a prior mass gap nor QM-39's chessboard proof.

By integrating the tail over 0<=s<=4, bounding it by 1 up to C_beta/beta and by the displayed exponential plus e_psi above that threshold, obtain

    integral (D/M) |f(U)|^2 dpi
       <= min(4, C_beta/beta+1/(beta M)+4 e_psi) =: b_psi.

This also holds if C_beta/beta>=4 by the trivial bound. In particular at fixed physical band and beta(a)=(kappa+o(1))log(1/a), kappa=11/(3 pi^2), b_psi=O(log(beta)/beta)+O(a Lambda) uniformly in N. This is a spacetime-average estimate on actual physical states, not a pointwise good-fibre estimate.

## 3. Constraint on the exact posterior mixture factors

For each link l write q=U_l and let m_l(U)=E_pi[V_l|U] (a quaternion mean in R^4). In the one-link identity QM-52 with exterior e, the exact marginal posterior of V_l given U=(e,q) is the exponential tilt of rho_e by exp(beta q dot w). This follows by the eigenfunction equation, or by integrating the other V links in the exact pi conditional law. Thus m_l is precisely the m(q) appearing in the derivative of that identity, not an independently chosen latent variable.

Define the nonnegative posterior defect d_l(U)=1-q dot m_l(U). Since E_t<=D,

    (1/M) sum_l integral d_l(U) |psi(U)|^2 dU <= b_psi.

The same applies to the previous temporal neighbor by reversibility. In fact given U the two neighbors are independent with the same posterior; no independence across links is asserted. For the conditional covariance matrix Sigma_l(U)=Cov(V_l|U) and orthogonal projection P_q=I-qq^T in R^4,

    E[|V_l-q|^2|U]=2 d_l(U),
    tr Sigma_l=1-|m_l|^2 <= 2 d_l(U),
    |P_q m_l|^2 <= 2 d_l(U).

The covariance inequality follows by subtracting |m_l-q|^2 from the conditional second moment; the tangent inequality follows from Jensen and P_q q=0. Hence each of these nonnegative quantities has state-weighted spatial average <=2 b_psi. For any fixed eta>0, the state-weighted expected fraction of links where d_l>eta is <=b_psi/eta; likewise the joint path probability averaged over links of |V_l-U_l|^2>eta is <=2 b_psi/eta. These statements require no translation invariance of the state. They explicitly constrain the actual posterior, jointly across the whole lattice in spatial average, in the nonperturbative logarithmic regime. An abstract endpoint mixture with order-one temporal misalignment on a positive fraction of links in a bounded-energy state cannot satisfy this property.

There is also a direct spatial compatibility consequence. For a spatial plaquette p with four links, the difference between the two plaquette products U_p,V_p is bounded in quaternion Euclidean norm by the sum of the four link differences, by telescoping multiplication by unit quaternions (inversion is an isometry). Therefore |U_p-V_p|^2<=4 sum_(l in p)|U_l-V_l|^2. Every spatial link occurs in four spatial plaquettes on the periodic cubic lattice, giving

    (1/M) sum_p integral |U_p-V_p|^2 |f(U)|^2 dpi <=32 b_psi.

These identities compare actual neighboring slice configurations, not merely independently tilted one-link fibres. They are covariant in temporal gauge and do not compare untransported plaquettes in arbitrary independent gauges.

## 4. What is missing for the weighted angular gap

With the exact conditional log-density L_e of QM-52, the ambient Hessian of its smooth extension is 2 beta^2 Sigma_l. Section 3 gives its trace state-weighted spatial average <=4 beta^2 b_psi = O(beta log beta)+O(beta^2 a Lambda). This is not sufficient to dominate the spherical negative-curvature term of order beta on aligned exteriors; in particular no uniform conditional log-concavity or Poincare lower follows. Even an O(1/beta) posterior variance estimate would need control of its coefficient and directions to prove such curvature, and spatial averages cannot replace worst-fibre or energy-weighted local estimates for arbitrary test functions. No claim is made that the transverse mixture example of QM-52 is ruled out as an exceptional actual exterior or that its sign modes cannot be collective.

The proof is group-geometric and has an Abelian analogue; it is not itself a nonabelian mass mechanism. It improves compatibility information but leaves the independent collective volume problem and the marginal angular gap open. The next acceptance target should use noncommutative plaquette transport or a genuinely spatial collective estimate to convert this defect budget into an energy-relative coercivity bound, rather than keep sharpening average alignment alone. No BP, IR, SSC or continuum gate closure.

## 5. Prior art and controls

The positive Wilson transfer construction is classical: M. Luescher, Construction of a Selfadjoint, Strictly Positive Transfer Matrix for Euclidean Lattice Gauge Theories, Commun. Math. Phys. 54 (1977), 283-292, DOI 10.1007/BF01614090 (DESY abstract inspected, https://bib-pubdb1.desy.de/record/396349); M. Creutz, Gauge fixing, the transfer matrix, and confinement on a lattice, Phys. Rev. D 15 (1977), 1128, DOI 10.1103/PhysRevD.15.1128 (publisher abstract inspected). Haar cap normalization, Schur's test, reversible Dirichlet form and quaternion telescoping are standard. Candidate technical increment is the symmetric-event physical low-band reweighting inequality and its application to simultaneous Wilson temporal posterior compatibility without assuming any spectral gap. No exhaustive prior-art audit, priority claim, or independent review.

Executed 16540 deterministic JS control cases in an isolated runtime: 10000 spatial/temporal cap checks, 5000 finite symmetric path event form identities/inequalities, 1500 posterior moment inequalities, 40 threshold/scale controls. Quaternion samples are normalized cube vectors used only for algebra, not Haar sampling. These finite checks are not a simulation of the actual Wilson vacuum or an independent certificate of the analytic proof. No full repository suite run. Companion qm53-test.mjs reproduces the controls.
