# QM-95 — Small-curvature stationary flux obstruction and a signed color-area budget

Baseline 7155e0318540deb59e3204e47b8b21ff9d002989 (QM-94).
Result: an exact periodic embedded Abelian flux field in SU(2), with all link conditional slacks zero, violates a pointwise dispersion-versus-curl estimate even on gradients of sums of local gauge-invariant plaquette observables. The failure survives arbitrarily small plaquette defects and, by continuity, irreducible perturbations. A refined integrated Bochner budget retains the actual noncommuting color area, rather than charging the entire dispersion as unsigned curvature cost. No global derivative-weighted dispersion bound, physical transfer gap or continuum gate is obtained.

## 1. Quantized flux, exact Bianchi identity and conditional optimality

Use ordinary 4D side-N periodic lattice, N>=5, positive oriented links, round unit quaternion metric and S=sum_p(1-Re U_p). Let n be a fixed unit imaginary quaternion and choose an integer m with 1<=m<N/4, phi=2 pi m/N. Set
    U_1(x)=exp(n phi x_0), U_0(x)=U_2(x)=U_3(x)=1.
Indices run from 0 to N-1; exp(n phi N)=1 so this is strictly periodic, not a twisted field. Every (0,1)-plaquette is exp(n phi), including at the seam, and all other plaquettes are identity. All cube Bianchi relations hold exactly: all links commute, and opposite oriented flux faces cancel. In particular no approximate logarithmic Bianchi identity is used.

For e in directions 0 or 1, exactly two of the six incident plaquettes have defect d=1-cos phi. Their unit staples in the convention of QM-94 are b exp(n phi) and b exp(-n phi), in some order; the other four equal b=U_e. Thus A_e=(4+2 cos phi)b. For e in directions 2 or 3, A_e=6b. Each A_e is a strictly positive multiple of b. Hence for every link
    delta_e=|A_e|-dot(b,A_e)=0,
    sigma_e=6-|A_e|=D_e,
    sigma_e=2(1-cos phi) for e in directions 0,1,
    sigma_e=0 otherwise.                              (1)
The given link is an exact conditional maximizer for every exterior, evaluated at this one configuration. All individual-link first derivatives vanish, so it is a stationary point of the full Wilson action. It need not be a local minimum under collective non-Abelian variations. In particular the construction does not use a typical vacuum configuration or a worst-exterior field with order-one defects.

## 2. A physical gradient from local plaquette sources

Let g(x)=cos(2 pi x_0/N) and define the smooth real gauge-invariant function
    F(U)=sum_x g(x) Re U_(x,0,1).
Each summand is a local contractible plaquette observable; F is a collective Fourier source, not a winding-loop source. Let p_e be its gradient in left-imaginary coordinates, delta U_e=p_e U_e. At the field in section 1 the derivative of a plaquette trace with respect to a variation v is -sin phi times the n-component of its oriented curl, since all transports fix n. Summing the incident derivatives, the 0-link component cancels because g is independent of x_1, and
    p_(x,1)=f(x_0)n, f(x_0)=-sin phi [g(x-hat0)-g(x)],
    p_(x,mu)=0 for mu!=1.                             (2)
This is nonzero and of zero spatial mean. It is horizontal, either by differentiating gauge invariance or because its only link direction is 1 and f is independent of x_1, with transports fixing n. It is not a constant harmonic direction or a pure gauge variation.

For this fixed field use pointwise quantities G= sum_e |p_e|^2, Q=sum_p |curl_p(p)|^2, T0=sum_e sigma_e |p_e|^2. The covariant oriented curl of (2) is the ordinary forward difference of f in direction 0, times n, on the (0,1) faces; on every other face it is zero. The first Fourier mode has exact squared difference eigenvalue lambda_N=4 sin^2(pi/N). Hence
    Q=lambda_N G, T0=2(1-cos phi) G,
    T0/Q=sin^2(pi m/N)/sin^2(pi/N).                    (3)
All identities are exact for the product link metric. The normalization of F is immaterial.

For m=floor(sqrt N), along sufficiently large N, all plaquette defects tend to zero while T0/Q grows like N. More strongly put beta_N=log N, m_N=floor(N/[8(log N)^(1/4)]), for sufficiently large N. Then phi_N~pi/[4(log N)^(1/4)] and
    d_N~pi^2/[32 sqrt(log N)],
    beta_N T0/G~(pi^2/16) sqrt(log N) -> infinity,
    beta_N Q/G~4 pi^2 log N/N^2 -> 0.
Consequently no universal constants C,C' independent of N,beta can give the pointwise inequality
    beta T0 <= C G+C' beta Q                          (4)
on gauge-invariant gradients along this logarithmic trajectory, even restricting to stationary, arbitrarily small-defect backgrounds with all conditional slacks zero and exact Bianchi identities. The same examples refute T0<=C Q independently of beta. They use an embedded Abelian field, so no purely group-independent kinematic Bianchi argument can establish (4).

## 3. Signed Hessian and irreducible perturbation

For the product geodesic with tangent (2), each oriented transported tangent is collinear with n, so the color-area commutator B_p=sum_(i<j) a_i cross a_j of QM-65/QM-94 is zero at every plaquette. Thus the exact signed Wilson Hessian satisfies
    Hess S(p,p)=cos phi Q.                             (5)
One can also see (5) by replacing U_1(x) by exp(t f(x_0)n) U_1(x), which changes the (0,1) phase to phi+t[f(x_0+1)-f(x_0)]. Other plaquettes are unchanged. Despite nonzero dispersion, the physical signed Hessian is positive in this direction and of low-frequency order. This shows why treating all staple dispersion as a negative curvature term is an overestimate; (4) is not needed for positivity of this example. In particular the example does not prove a negative integrated Hessian.

For each fixed N,m the ratios in (3)-(4), with F fixed as above, and all plaquette defects vary continuously with the link field in a neighborhood (G,Q>0). The reducible example can be perturbed into an irreducible one as follows. Keep all links except U_2(0) fixed and set it to exp(eta n') for a unit imaginary n' perpendicular to n and arbitrarily small nonzero eta. The (0,1) plaquette at the origin remains exp(phi n), while the (2,3) plaquette there becomes exp(eta n'). Any covariantly constant adjoint site field must be fixed by both these holonomies at the origin. Their fixed axes are distinct (0<phi<pi/2 and take 0<eta<pi/2), so that site value and by parallel transport the entire field must be zero. Thus the scalar adjoint operator has no zero eigenvalue at the perturbed finite-volume field. No uniform positive lower bound on it is claimed. Perturbation sufficiently small for each N preserves any strict violation of (4), arbitrarily small maximum defect along the sequence, and can make every slack arbitrarily small, though exact stationarity and zero slack need not persist. This avoids reliance on exact reducibility for the pointwise no-go, but does not show a uniform adjoint gap.

At finite beta and N, Wilson density is strictly positive on the compact link manifold. Strict violations persist on open sets of positive measure, so an almost-everywhere pointwise form of (4) also fails. More generally one may multiply p=grad F by a gauge-invariant continuous cutoff supported in the gauge-invariant open violating set (use the distance to the complement in the gauge-invariant product metric). This gives an integrated counterexample to (4) if the inequality is asserted for ALL weighted horizontal fields with no derivative cost. The cutoff field need not be a gradient of a scalar, so this is NOT a counterexample to the required integrated inequality on unweighted physical gradients or with Hessian/derivative costs. No probability lower uniform in beta or N is established.

## 4. A refined integrated curvature budget for the actual Wilson law

Return to arbitrary original fields, smooth real invariant F, p=grad F, and the actual normalized full periodic Euclidean Wilson law mu_beta. As in QM-94 let G=E sum_e |p_e|^2, H=E ||Hess F||^2, Q=E sum_P |curl_P(p)|^2 and W=beta E sum_P d_P s_P, with s_P=sum_(e in P)|p_e|^2. Use beta>=0. Define two nonnegative quantities
    Q_d=E sum_P d_P |curl_P(p)|^2,
    M=E sum_P |B_P|^2/s_P,
where the last ratio is set to zero when s_P=0. The numerator B_P is the signed color area, sum of cross products of the four oriented transported tangent vectors. These definitions are gauge invariant and homogeneous of degree two in p, and 0<=M<= (9/4) E sum_P s_P=(27/2)G by the pairwise product bound of QM-94. Q_d<=4 W/beta for beta>0.

The exact Hessian formula of QM-65/QM-94 gives
    beta E Hess S(p,p)=beta(Q-Q_d)+2 beta E sum_P Im U_P dot B_P.
Use |Im U_P|^2<=2d_P and Cauchy-Schwarz, with factors sqrt(d_P s_P) and |B_P|/sqrt(s_P). This yields the actual integrated bound
    ||LF||^2 >= H+2G+beta(Q-Q_d)-2 sqrt(2 beta W M),    (6)
for L=-Delta+beta grad S dot grad (beta=0 by direct Bochner). Equation (6) improves the unsigned budget of QM-94 by retaining both the defect-weighted curl Q_d and the color area M separately; inserting the crude bounds on both recovers exactly its previous estimate H+2G+beta Q-4W-3 sqrt(12 beta W G). In particular when transported tangents are collinear M=0, as in section 3, the unsigned square-root penalty vanishes identically; the remaining defect cost multiplies curl rather than all gradient energy. This is a useful exact separation, not a proof of a positive margin: there is no control yet of M relative to H and Q in the soft interacting physical sector, nor of the derivative-weighted dispersion part of W. No assumption of cancellation of Im U_P is made. The actual vacuum slice of QM-65 has the additional posterior covariance, which (6) does not address.

## 5. Decision, provenance, tests

Stop seeking a deterministic dispersion-to-curl absorption from Bianchi alone. The flux counterexample uses local plaquette densities combined into a first Fourier mode, all exact conditional minima, and arbitrarily small plaquette defects. Its signed Hessian simultaneously illustrates the loss of throwing away color information. The next viable target is a state/derivative-weighted bound for the signed color-area term or its cancellation with mixed Hessian terms, using an actual measure estimate on the physical soft sector and eventually the vacuum posterior. The pointwise counterexample does not rule out such an integrated estimate, and no BP, IR, SSC or continuum gate is closed.

Prior art actually searched: P. Cea and L. Cosmai, Probing the nonperturbative dynamics of the SU(2) vacuum, Phys. Rev. D 60, 094506 (1999), https://doi.org/10.1103/PhysRevD.60.094506 and https://arxiv.org/abs/hep-lat/9903005 (abstract and indexed section II excerpt; the quantized constant Abelian lattice background is classical). G. G. Batrouni, Plaquette formulation and the Bianchi identity for lattice gauge theories, Nucl. Phys. B 208 (1982), 467-483, https://doi.org/10.1016/0550-3213(82)90231-0 (abstract); non-Abelian Bianchi identities and plaquette representations are classical. Candidate incremental result is the exact dispersion/curl ratio for a gauge-invariant plaquette Fourier gradient, its small-curvature and irreducible pointwise obstruction, and its application to the refined signed budget (6) in this research program. No claim that the background or general Cauchy-Schwarz method is novel. Preliminary nonexhaustive search; no independent correctness or priority review.

Tests: qm95-test.mjs, 7410470 deterministic auxiliary checks PASS in isolated JS runtime; maximum scaled numerical residual 3.728e-13. Full periodic quaternion face/staple sums, individual-link derivatives in all three color directions, source gradients, Fourier ratios and signed Hessian on four lattice sizes; random color-area algebra and logarithmic scaling checks. No Wilson Gibbs simulation, measured mass gap or full repository suite. Reproduce: node yang-mills/qm95-test.mjs.

Changed files: this proof/handoff, qm95-test.mjs, README.md roadmap, ORIGINAL-PROOFS.md append.
