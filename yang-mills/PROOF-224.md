# Stage 224 — quantitative joint control of the nonlinear twisted flow error

Baseline 7b3a925aff65d59d5325a9211b10b7f998635e64. Same actual four-dimensional one-bit twisted SU(2) Wilson measure and full corrected gradient flow as Stage223 on L^4, L>=3. Fix c>0 and s=c L^2. Prove an absolute scaled L1 estimate for the error between the nonlinear flowed action and a configuration-dependent quadratic heat observation, jointly as L and beta grow in an explicit ultraweak regime. This is NOT a uniform Gaussian approximation to the Gibbs law, nor the physical logarithmic scaling regime. Constants below are independent of L,beta; constants with subscript c may depend on fixed c. Independent review required.

## 1. Quantitative proximity to a twisted-flat field in a measurable gauge

Let S be the total corrected action, delta=sqrt(2S), and V=L^4. Apply the fixed tree gauge and reference wraps from Stage90 sections 1–2. In that gauge every nonwrapping link is within 3L delta of I and every wrapping link within 21 L^2 delta of its reference wrap. The wrap relations are satisfied to error epsilon=128 L^2 delta. If epsilon<=1/32, Stage90 constructs perpendicular imaginary units A,B within 2epsilon,8epsilon of the two anticommuting reference wraps; each of the other reference wraps is within 32epsilon of a permitted sign times its prescribed commuting axis (for the one-bit twist both are signs times I). Choose the sign with smaller chord distance, breaking ties deterministically. Assign these exact reference wraps and identity to all open links. By Stage83 this is a corrected-flat field m, and every raw link in tree gauge differs from its value in m by at most 33epsilon (using 21L^2 delta<=epsilon). The sum of squared chord distances over 4V links therefore has square root <=66 L^2 epsilon. Transform m back by the inverse tree gauge if desired. All choices are measurable: tree products, normalization of the two nonzero perpendicular components in the indicated small-action region, and a finite tie-broken choice of signs.

If epsilon>1/32, choose any fixed corrected-flat field instead. The full chord distance is at most 4 L^2; in this case L^2 sqrt(S)>1/(4096 sqrt(2)), so the same type of bound holds with an enlarged constant. Hence for all configurations there is a measurably selected corrected-flat m(U) with
    r(U)=||U-m(U)||_2 <= C_0 L^4 sqrt(S(U)),                (1)
where C_0=32768 is sufficient (both branches). The norm is the unweighted ambient product quaternion norm. This is not a smooth gauge section or a claim that the selected minimum is the nearest one. The argument uses the explicit geometric estimates of Stage90, which require independent review.

## 2. Uniform ambient flow bounds near any corrected-flat minimum

Use ambient coordinates in (R^4)^(4V). Extend the inverse of a unit quaternion off the sphere by its linear quaternion conjugate, and extend each staple product accordingly. The flow vector field is the polynomial
    f_e(q)=h_e(q)-(h_e(q) dot q_e) q_e,
where h_e is the sum of the six signed unit-quaternion staples when all link coordinates are unit. On the sphere this is the exact negative gradient of S. At any corrected-flat field m, all six signed staples equal m_e, so h_e(m)=6m_e and f(m)=0.

Let A=Df(m). Decompose ambient vectors into tangential and radial components at each m_e. On the tangent space A=-H, where H is the round action Hessian; this follows by differentiating the intrinsic gradient at its zero. H>=0 since m is a global minimum. A maps tangents to tangents because the vector field is tangent to the sphere product and vanishes at m. For a radial perturbation of a neighboring coordinate, differentiation of a signed staple gives a real multiple of m_e, killed by the projection I-m_e m_e^T. For a radial perturbation a_e m_e of q_e itself, differentiation of the projection applied to h_e=6m_e gives -12 a_e m_e. Thus A is block diagonal, equal to -H on tangents and -12 I on radial directions. In particular ||exp(t A)||_(2->2)<=1 for t>=0.

There is a universal finite C such that, for sphere configurations U=m+v,
    ||f(U)-A v||_2 <= C ||v||_2^2.                          (2)
For completeness this bound has no hidden dimension factor: every component polynomial f_e depends on at most 19 link coordinates (the link and its at most eighteen other-link incidences), has fixed degree and fixed coefficients from quaternion multiplication, and its second derivative is bounded by an absolute number on the product of closed unit balls in these at most 19 coordinates. Taylor's integral remainder bounds the e-component by C_1 sum_(j in N(e)) |v_j|^2. Each j occurs in at most 19 such neighborhoods, by the symmetric face incidence. Summing these component norm bounds gives the l1 sum <=19 C_1 ||v||_2^2, which also bounds the l2 norm of the component vector. The straight segment from m to U lies in the product of closed unit balls, as required. This argument also provides a universal bound on ||H|| by the first derivative row and column budgets, or directly from the four-edge curl and six-face incidences. No derivative estimate growing exponentially with flow time is used.

For v(t)=Phi_t(U)-m the variation-of-constants identity and contractivity give
    ||v(t)||_2 <= r+C int_0^t ||v(u)||_2^2 du.
If 8 C s r<=1, a continuity bootstrap gives ||v(t)||_2<=2r for all 0<=t<=s: at the first possible equality the upper is r+4 C s r^2<=3r/2. Thus
    ||v(s)-exp(s A)v(0)||_2 <=4 C s r^2.                   (3)
Let w be the tangent projection of v(0) at m. Its radial remainder has norm <=r^2/2, since m_e dot (U_e-m_e)=-|U_e-m_e|^2/2 on the sphere and the l2 norm of the squared chords is at most their sum. Therefore
    ||v(s)-exp(-s H) w||_2 <= (4 C s+1/2) r^2.             (4)
All these inequalities include gauge tangent zero modes and require no inverse Hessian or spectral normal gap.

## 3. Quadratic flowed-action comparison

Define the nonnegative quadratic proxy
    Q_s(U)=(1/2)<w,H exp(-2s H) w>,
using the measurably chosen m(U) and its tangent projection w. This is a proxy on actual input configurations, not an expectation under a Gaussian law. Gauge transformations are isometries, so changing gauges simultaneously for m and U does not affect its value. No assertion that a particular large-action fallback choice of m is gauge equivariant is needed for the L1 estimate below.

Use the exact action identity S(U)=1/2 sum_p |sigma_p U_p-I|^2 on the sphere. The signed plaquette product is a fixed-degree ambient polynomial with conjugates used for inverse links. At m its first derivative restricted to tangents is the covariant curl d1. The ambient linearization is a bounded l2 operator uniformly in volume: each face has four edges and each edge occurs in six faces. By Taylor expansion per face and the same bounded-incidence l1-to-l2 argument as (2), its remainder in the full face l2 norm is <=C_2 ||v||_2^2. At time s replace v(s) by exp(-sH)w using (4). The signed plaquette chord vector thus differs from d1 exp(-sH)w by at most C_3 (1+s) r^2 in l2. The norm of the actual chord vector is <=C_4 r by direct telescoping of the four unit factors at each face and ||v(s)||<=2r; the norm of the linear curl vector is also <=C_4 r by contractivity and the incidence bound. Taking the difference of the squared norms and using H=d1* d1 proves
    |S(Phi_s U)-Q_s(U)| <= C_5 (1+s) r^3                  (5)
whenever 8 C s r<=1. Globally, S(Phi_s U)<=S(U)<=12V, while Q_s<=||H|| r^2/2<=C_6 V using the product-sphere diameter, regardless of the choice of m. The bounds concern actual full four-dimensional flow, not physical transfer-time evolution.

## 4. Actual Wilson concentration in a joint ultraweak regime

A partition-function lower bound can be obtained without any untwisted comparison or Hessian determinant. Choose a fixed corrected-flat field (Stage82). Restrict each of the 4V raw links independently to a chord cap of radius h=(8 beta)^(-1/2) around that field for beta>=1. Stage18's Haar cap lower is h^3/8. Every corrected plaquette chord is <=4h, so beta S<=6V. Consequently
    Z_beta >= exp(-A),   A=6V+4V[log 8+(3/2) log(8 beta)].
Since normalized Haar is a probability, the actual Gibbs tail satisfies
    Pr_beta(S>=u) <= min(1,exp(A-beta u)).
In particular the good event S<=2A/beta has complement of probability <=exp(-A). No claim of independent Wilson plaquettes is made.

On the good event, (1) gives
    r<=C_0 L^4 sqrt(2A/beta)
      <= C_7 L^6 sqrt(log(8 beta)/beta).
For fixed c, s=c L^2, assume the explicit condition
    8 C s C_0 L^4 sqrt(2A/beta)<=1.                        (6)
The nonlinear comparison (5) holds on the entire good event. On its complement use the global action and proxy bounds. Combining yields
    beta E_beta |S(Phi_(cL^2) U)-Q_(cL^2)(U)|
      <= C_c L^20 [log(8 beta)]^(3/2)/sqrt(beta)
          + C_8 beta L^4 exp(-A).                         (7)
All powers follow directly: L^6 in r, L^2 in 1+s, and multiplication by beta. No hidden L dependence in C_c or C_8. For example along ANY beta_L>=L^50, condition (6) holds for all sufficiently large L, since log(8 beta)/beta decreases for beta>=1. The first term tends to zero (the function log(8 beta)^(3/2)/sqrt(beta) decreases for sufficiently large beta; its value at L^50 is O(L^-25 log(L)^(3/2))). The second term tends to zero uniformly there because A>=6V+6V log beta. Thus
    beta_L E_beta_L |F_(cL^2)-Q_(cL^2)| ->0.               (8)
The normalized G_L of Stage223 has the same vanishing scaled error when replacing F by Q, since K_L has a uniform positive lower.

This is an actual joint-limit estimate for the nonlinear FLOW error, using the full Gibbs law. It does NOT establish beta E Q -> K_infty: the law of w in the chosen coordinates is still interacting, the choice of m depends on U, and a separate uniform normalized Gibbs comparison or direct quadratic-expectation bound is required. In particular we have not justified extrapolation of the fixed-L Laplace limit of Stage223 to beta_L>=L^50.

## 5. Handoff and decision

We now have a quantitative region where replacing nonlinear flow by its linearization costs o(1) after scaling the energy by beta, with an explicit conservative sufficient power-law trajectory. This avoids an exponential-in-flow-time sensitivity bound near true minima. It falls far outside the desired physical trajectory beta of order log L: (6) then is not satisfied by the stated concentration budget. Failure of this budget is not a lower bound on the actual flow error. Improving the power 50 without a mechanism reaching physical scales is not the main objective.

The missing estimates are (i) control of the actual normalized law of the low heat modes at joint weak coupling and growing volume, and (ii) an independent physical matching theorem with fixed nonzero renormalized coupling. Neither follows from the near-flat comparison. In the next step prioritize an independent collective or multiscale estimate rather than further local Taylor constants. All six global continuum gates remain open, and no spectral mass gap or continuum theory is established. No numerical Wilson integration, test run, formal proof verification or external novelty claim. Independent review required, including the inherited Stage90 geometric bounds.
