# Stage 237 — actual logarithmic matching of UV extremes and threshold-scheme incompatibility

Baseline 03926c47f660f9ab57006a12537cbe033be7fba8. Actual untwisted SU(2) Wilson law on isotropic periodic L^4 tori, L a multiple of four, L>=4. No physical scale relation, perturbative running law, mass-gap assumption, or Gaussian approximation is used. Prove existence of common-target matching roots for an extreme microscopic plaquette event, and two-sided logarithmic bounds on ALL roots. Then demonstrate that changing the microscopic threshold can make the assigned scales exponentially incompatible at equal bare coupling. This is an independently controlled ultraviolet matching scheme and an obstruction to interpreting it as a physical scale, NOT a proof of dimensional transmutation. Independent analytic review required.

## 1. Uniform conditional lower on a plaquette exceeding a prescribed threshold

Write d_p=1-Re U_p in [0,2]. Fix 0<u<=1/2 and put a_u=sqrt(2u)<=1 (a_u is a chord radius, NOT a physical lattice spacing). Condition on all but one link of a specified plaquette. The exact conditional law of that quaternion is tilted Haar with field h, H=|h|<=6 beta, by the six original plaquette incidences. The plaquette product is a left/right multiplication, possibly with inversion, of the free quaternion. Consequently d_p=|q-v|^2/2 for some unit v determined by the exterior. The tilt maximizer is m=h/H when H>0 and any unit m when H=0.

Construct a unit w such that |w-v|>=3 a_u/2 and |w-m|<=3 a_u/2. If m already has the first property use w=m. Otherwise extend a shortest great-circle arc from v through m until the chord from v equals 3 a_u/2; if m=v use any direction. This is possible since 3 a_u/2<=3/2<2. The shorter arc from m to w has angle no greater than the arc from v to w, so its chord has the required upper. Every q in the chord cap of radius a_u/2 about w has |q-v|>=a_u and |q-m|<=2 a_u. Apart from a null boundary, it satisfies d_p>u. On this cap the exponent h dot q is at least H-2 H a_u^2 >= H-24 beta u. The normalized tilted partition is at most exp(H). By Stage18 the Haar mass of the cap is at least (a_u/2)^3/8. Hence the actual conditional probability satisfies
    Pr(d_p>u | exterior) >= c_u exp(-24 beta u),
    c_u=(2u)^(3/2)/64.                                   (1)
The inequality is uniform in v, h and the exterior. It also holds at beta=0. It is not a typical-staple estimate. The constants are conservative; no exact rate function is asserted.

## 2. Upper on the probability of a completely good microscopic lattice

Let
    A_L(u)={max_(all original plaquettes p) d_p<=u},
    Q_L(beta;u)=Pr_beta(A_L(u)).
Choose direction-0 links with transverse base coordinates x1,x2,x3 all even and arbitrary longitudinal base x0. There are m=L^4/8 such links, with no two sharing an original elementary face: opposite parallel sides of a face differ by one in a transverse coordinate, including on the even periodic seams. For every selected link use its positively oriented (0,1) plaquette with that link as base. The selected faces are distinct and each contains exactly its own selected free link. Reveal all complementary links; the selected links have independent tilted Haar laws, with coefficients determined by the exterior and norm <=6 beta. Applying (1) on every factor and then averaging proves
    Q_L(beta;u) <= (1-c_u exp(-24 beta u))^m
                 <= exp[-m c_u exp(-24 beta u)].          (2)
No independence of all Wilson plaquettes is asserted. In particular at every bounded beta, Q_L tends to zero as L grows for each fixed u>0.

## 3. Complementary upper on the probability of any microscopic defect

Use the Stage53 actual one-face orthant bound (derived from the reflection-positive tiles and Stage18 entropy). For beta>=8 and extents divisible by four,
    Pr_beta(d_p>u) <= min(1,exp[-7 beta u/32+24 B_ent]),
    B_ent=1+(6+2/L^4) log 2+log(beta/8)/L.
Taking a union over all 6L^4 original faces,
    1-Q_L(beta;u) <= min(1,6 L^4 exp[-7 beta u/32+24 B_ent]). (3)
This invokes the inherited Stage53 analytic proof, which requires independent review. It is a bound for the actual Wilson law, not for arbitrary exterior distributions or a product measure. Neither (2) nor (3) involves a physical mass or a running-coupling hypothesis.

For every fixed L, Q_L tends to one as beta->infinity: this follows from (3) because the negative term is linear in beta while the positive beta dependence is logarithmic. The same fact also follows directly from concentration on the actual flat minima in finite volume. Q_L is continuous, indeed real analytic on the real beta axis, by bounded action and compact finite integration with the fixed measurable event. It need not be monotone: no monotonicity of the maximum-defect event in beta is proved.

## 4. Common-target logarithmic matching for every root selection

Fix eta in (0,1) independently of L and use the exact finite-volume condition
    Q_L(beta_L;u)=eta.                                    (4)
By (2) at beta=0, Q_L(0;u)<=exp(-m c_u)<eta for all sufficiently large L. By the fixed-L limit from section3, continuity proves at least one positive root for EVERY such L. All roots on the nonnegative axis are isolated (a nonconstant analytic function); existence of a first root follows since a neighborhood of zero is excluded and sufficiently large beta is excluded by (3). No uniqueness or smooth branch in L is needed.

At any root, (2) implies
    beta_L >= [log(m c_u/(-log eta))]_+/(24 u).            (5)
Consequently all root selections eventually have beta_L>=8 and diverge, and
    liminf_(L->infinity) beta_L/log L >= 1/(6 u).

At any such root, (3) and 1-eta>0 give
    (7u/32) beta_L <= 4 log L + log(6/(1-eta))
                         + 24[1+(6+2/L^4)log 2]
                         + (24/L) log(beta_L/8).          (6)
For beta_L>=8 use log(beta_L/8)<=beta_L/8. At sufficiently large L (depending only on u), the last term can be absorbed into half of the left coefficient. Thus beta_L=O_u,eta(log L), uniformly over every selection of roots. Substituting this bound back into (6) makes log(beta_L/8)/L=o(1). We obtain the joint-limit necessary bounds
    1/(6u) <= liminf beta_L/log L
       <= limsup beta_L/log L <= 128/(7u).                 (7)
These are actual finite-shape matching roots at one common, nonzero probability target, unlike the degenerate elongated twist geometry of Stage222 or the fixed-L vanishing-target limit of Stage223. The lower and upper use different analytic estimates; no equality of leading coefficients is asserted.

If one assigns a_L=R/L with a fixed reference box length R, the roots yield an independent logarithmic UV trajectory in the elementary sense of (7). This is only an assignment based on a maximum of raw microscopic defects. Establishing (7) does NOT prove that a_L is the spacing of a nontrivial continuum field theory, or the known perturbative coefficient c0=11/(3 pi^2) of Stage17. No actual numerical roots have been computed.

## 5. Quantitative failure of a universal physical normalization for this scheme

The threshold u is an arbitrary choice on a microscopic raw observable. Take two fixed values u_small,u_large in (0,1/2] with u_large/u_small>768/7 (for example u_large=1/2 and u_small=1/512). Allow even different fixed probability targets eta_small and eta_large in (0,1). For arbitrary corresponding root selections let beta_s(L) and beta_l(L) be the two couplings. From (7),
    liminf [beta_s(L)-beta_l(L)]/log L
       >= 1/(6u_small)-128/(7u_large)>0.                  (8)
The two matching prescriptions cannot be reconciled merely by changing the physical box length by a finite constant, even allowing an additive bounded change of beta. Precisely, for any sequences of compatible sizes L_s,L_l tending to infinity with log L_l/log L_s ->1 (in particular L_l/L_s bounded above and below by positive constants), the same argument gives a strictly positive liminf of [beta_s(L_s)-beta_l(L_l)]/log L_s. Hence comparable assigned spacings cannot have equal, or boundedly differing, bare couplings. Conversely, along any sequences of matched roots with beta_s(L_s)-beta_l(L_l)=O(1), (7) implies
    liminf log L_l/log L_s >= 7 u_large/(768 u_small)>1.
To see this use beta_s/log L_s >= 1/(6u_small)-o(1) and beta_l/log L_l <=128/(7u_large)+o(1) at the respective sizes and divide positive bounds. Thus L_l/L_s diverges at least as a positive power of L_s along such sequences. This conditional comparison does not claim that roots at different integer sizes ever have exactly the same coupling.

Equation (8) excludes treating the whole family of extreme-defect matching prescriptions as physical-scale schemes related by finite normalization constants, assuming a common actual bare theory and finite nonzero physical lengths. It does not show that no particular threshold could happen to agree with some physical observable, nor prove what the true physical scale is. In particular no threshold is selected by fitting the desired perturbative answer. The observable measures rare ultraviolet plaquette defects across an increasing number of sites, not a renormalized correlation at a fixed physical distance. The existence of logarithmic matching alone is therefore insufficient for the nonperturbative scale gate.

## 6. Handoff and decision

Actual new result: independent common-target logarithmic matching roots with uniform two-sided asymptotic bounds (7) in the exact Wilson model, plus a quantitative obstruction (8) to their threshold-scheme universality. This reaches a logarithmic joint limit without assuming the mass gap, but for a microscopic extreme-event scale that cannot be identified as the required physical spacing from these estimates.

The main scale gate remains open. A meaningful continuation should establish comparable fixed-target matching using a genuinely long-distance renormalized observable, such as a properly controlled positive-flow-time coupling or a fixed-shape twist free energy, including independent step scaling. Do not select thresholds merely to reproduce the perturbative coefficient, or treat a logarithmic UV trajectory as evidence for collective contraction. Stage223/224's uniform low-mode Gibbs and nonlinear-flow problem and Stage89's fixed-shape twist problem remain distinct. All six global continuum gates remain open. No numerical matching, Wilson integration, numerical tests, formal verification or independent proof review claimed. The Stage53 tail and Stage18 cap estimates are inherited paper arguments requiring review.
