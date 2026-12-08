# Stage 176 — vacuum-relative retained-star refresh and a collective susceptibility bridge

Scope: actual finite periodic four-dimensional SU(2) Wilson law, compatible even b>=8 and spatial periods multiples of b and >=2b, temporal circumference N divisible by four. Use the UNCONDITIONED staggered elimination of Stage166. Prove an exact all-function comparison between conditional refresh of retained colors and full raw-link star refresh, and obtain a physical mass criterion from a hypothetical retained invariant heatbath gap WITHOUT exponential-in-beta local density comparison. This is a new conditional bridge to the actual retained law, not a proof of its collective coercivity. Independent analytic review required.

## 1. Conditional vacuum and the exact retained graph

Let F be the staggered deleted x-link set of Stage166, R its complement. At every finite cyclic volume the actual original conditional law of F given R is a product of tilted Haar densities. The correct vacuum-relative projection is conditional expectation E_R, not a zero Haar-label projection (Stage175). On the original probability space it fixes the constant vacuum and its deficit is a positive projection.

The actual retained marginal nu has log density L(R) of Stage166: untouched original plaquettes plus log one-link normalizers for e in F. A declared support of a deleted-link normalizer is the set N_e of retained links sharing an original plaquette with e. Its size is <=18 (six faces, three other raw links each). Any retained link i is in at most six original factors, and belongs to at most six distinct N_e (at most one deleted link per original face). Each retained i can therefore interact with at most 6*17=102 other retained links: charge each untouched original face or affected normalizer to at least one of the six incident original faces. Use d=108 as a safe bound. Declare a conflict whenever a pair shares a retained action support; no independence of the full retained law is asserted. Nonconflicting single-coordinate conditional projections of nu commute by exact conditional product independence. These are bounded orthogonal projections, commute with every deterministic vertex gauge action on the retained variables, and preserve the invariant subspace.

Greedily color the retained graph with at most d+1=109 colors. Refine each color by base time modulo four (base time of a temporal link is its initial slice), permitted because N is divisible by four. There are at most K=4(d+1)=436 independent refined colors. The arbitrary finite coloring may depend on the geometry; the bounds do not.

## 2. A star lift with no likelihood-ratio loss

For any independent retained color C, let F_i={e in F : i in N_e} for i in C, and define the raw star S_i={i} union F_i. Distinct stars are disjoint, since no N_e contains two retained color members. No original plaquette can meet two distinct stars: a face with no deleted links would give a direct retained conflict; a face with a deleted link can couple its retained neighbors only through that same deleted-link support. Hence the conditional raw law of S_C=union_(i in C) S_i given all other original variables factors across stars. Stars contain at most seven links; no lower bound on their individual conditional gaps will be needed. This is conditional independence of stars, not independence of the original full lattice.

For any full square-integrable function u let g=E[u|R]. We claim the exact lifted form inequality
    E_nu Var_nu(g | R outside C)
        <= E_mu Var_mu(u | I outside S_C).              (1)
Here mu is the actual full CYCLIC Wilson law on raw coordinate set I. To prove (1), fix r=R outside C. The deleted variables F_rest=F outside union F_i have tilted Haar laws depending only on r, not on C, and are conditionally independent of the joint star variables S_C given r. This follows by the original product law of F at fixed R and by the absence of C in their staple fields. The joint law given r is sigma_r(F_rest) tensor tau_r(S_C), with tau_r the true marginal on stars; its conditional law at fixed r and F_rest is unchanged. For g(c,r), first integrate u over F_rest using sigma_r and over star-deleted variables given the retained c. Jensen for centered conditional means, followed by conditional variance minimization over the star variables, gives
    Var_(c|r) g(c,r)
       <= integral sigma_r(dh) Var_(c|r)(E[u|c,r,h])
       <= integral sigma_r(dh) Var_(tau_r)(u(c,F_star,r,h)).
Integrate over the actual r marginal to prove (1). The argument is valid for real or complex functions and by L2 continuity from bounded tests. No product density reference has been compared with the full interacting law, no exponential e^(O(beta)) factor has entered, and no global rare-region conditioning is used. Gauge invariance is preserved by the projection maps, since all coordinate subsets are gauge-stable.

## 3. Conditional collective heatbath hypothesis on the exact retained marginal

Suppose there is a positive gamma, uniform in all sufficiently large N divisible by four at fixed spatial lattice and beta, such that the actual retained marginal satisfies
    gamma Var_nu(g) <= sum_(i in R) E_nu Var_nu(g | R outside i)
for EVERY gauge-invariant g in L2(nu). For a volume-uniform conclusion gamma must be uniform over the chosen spatial volumes as well. This is an independent collective hypothesis, not a result of local product structure, of Stage166's small exclusion correction, or of Stage167's Hessian. It concerns a bounded-projection heatbath reference with unnormalized sum, not the physical transfer.

Use Stage74's ordered projection lemma on the retained graph, restricted to invariant functions as in Stage77. Its proof needs only the degree bound on possible noncommutations, the assumed gap on invariant functions, and grouping independent projections. With the refined colors the same proof yields
    Var_nu(g) <= c_gamma sum_C E_nu Var_nu(g | R outside C),
    c_gamma=4(d^2+gamma)/gamma.
The projections within a color integrate exactly that entire conditional product color. Combine this with (1) and the original variance decomposition:
    Var_mu(u) <= E_mu Var_mu(u|R)
                   + c_gamma sum_C E_mu Var_mu(u|I outside S_C).       (2)
This is a full-space inequality on gauge-invariant u under the hypothesized retained gap. All coefficients are independent of spacetime volume and have NO additional beta cost. For general u, (2) is not by itself a physical gap inequality. Its usefulness is that each star has time diameter at most two and colors have separated time anchors.

## 4. Actual physical additive susceptibility

Fix a bounded continuous invariant spatial observable f, and let u=sum_(s=1)^M f(X_s), M fixed before N->infinity at fixed spatial lattice. Choose N divisible by four and large enough that [1,M] and its nearby time slices do not wrap into each other. Let P be the original positive normalized reversible physical transfer in stationary L2, q(f)=<f,(I-P)f>. Set D_l^(N)=E_mu |f(X_l)-f(X_0)|^2 for l=1,2,3 in the actual finite cyclic law, and u_N=max_(1<=l<=3) D_l^(N). Translation invariance of the ORIGINAL law gives these same increment expectations at all cyclic positions. Their stationary limits are 2<f,(I-P^l)f><=2l q(f), hence limsup u_N<=6q(f). This uses the fixed-volume restored cyclic limit of Stages27,35, not uniform convergence at a continuum cutoff.

Because F is independent at fixed R, the summands in u are conditionally independent across different times (their only free variables are at their own slice). Thus E Var(u|R) is a sum of M one-slice conditional variances. In a summand at time s the conditional law of the deleted F_s given R is unchanged on revealing all other deleted links, by conditional independence. That larger exterior includes the full slice X_(s-1). The squared prediction error from f(X_(s-1)) therefore bounds this term by D_1^(N). This step is essential: the previous complete slice need not itself be retained in R. Consequently the first term of (2) is <=M D_1^(N).

For a refined color C all retained anchors t have the same base time modulo four. Any deleted spatial link in a star anchored at t has time in [t-1,t+1], since it shares an original plaquette with the retained anchor (spatial or temporal). All changed spatial fields for anchors at t are within this three-slice interval. Different allowed anchor times have disjoint such intervals in cyclic time, and the full spatial slice X_(t-2) is outside every S_C. Conditional on the exterior of S_C the stars are independent by section2. Group them by anchor time. The only affected summands of u for anchor t are among s in [t-1,t+1] intersect [1,M]; their conditional variance is independent of the groups at other anchors, since no summand shares free coordinates between anchor groups. Thus the conditional variance of u adds over anchor groups. Terms with no affected variables can be discarded. For a group with affected index set I_t (or use the whole stated intersection), predict the sum by |I_t| f(X_(t-2)), which is measurable outside S_C. The squared error integrated in the full law is at most
    |I_t| sum_(s in I_t) E|f(X_s)-f(X_(t-2))|^2
       <=3 |I_t| u_N.
The lags are 1,2,3, with cyclic interpretation. For each refined color the groups' intervals are disjoint, so sum_t |I_t|<=M. Hence its full star conditional variance is <=3 M u_N. The estimate does not depend on the choice of finite coloring, so no limit of color patterns is required.

Apply (2), divide by M and take N->infinity at fixed M and spatial lattice. The left variance converges to the original stationary physical additive variance by the finite cylinder limit. The preceding unconditional increment upper passes directly, without needing convergence of all the conditional measures of the changing colors. This proves
    Var(sum_(s=1)^M f(X_s))/M
       <= [2+72 K(d^2+gamma)/gamma] q(f)
       = C_gamma q(f).                                (3)
Bounded continuous invariant functions are dense in the stationary physical L2, so the estimate extends to all physical f at fixed M. The time limit was taken first; no cyclic trace limit uniform in spatial volume was assumed.

Now let f be a centered unit eigenvector with physical transfer eigenvalue r in [0,1). At fixed spatial lattice the physical operator is compact positive and has simple vacuum. Stationary covariance is r^|t-s|, so taking M->infinity in (3) gives
    (1+r)/(1-r)<= C_gamma (1-r).
It follows that (1-r)^2>=(1+r)/C_gamma>=1/C_gamma. The result holds for the top centered eigenvalue if positive, and if the centered norm is zero the gap lower is automatic. With physical fine spacing a>0, the full physical mass obeys
    m_a >= 1/(a sqrt(C_gamma)),
    C_gamma=2+72K(1+d^2/gamma).                        (4)
All spatial center sectors, including neutral, are covered because the restriction was only vertex gauge invariance. The vacuum is removed by centering, not by subtracting an auxiliary Casimir expectation.

## 5. Physical budget and remaining obstruction

For a target m_a>=E>0 put z=(a E)^2. A sufficient retained-gap budget is
    gamma >= 72 K d^2 z / [1-(2+72K) z],
when the denominator is positive. Thus at small a a uniform retained heatbath lower of order a^2 would suffice. This does not claim that such a lower holds. Crucially, no additional e^(c beta) loss is incurred in lifting the retained updates, so the required scaling is not worsened by a local density comparison. The constants are conservative: d=108, K=436 suffice.

In the already-known strong-coupling regime a full invariant heatbath gap lower also bounds the retained gap: apply the original inequality to a retained function, whose deleted-coordinate energies vanish, and note that conditioning on the larger full outside of a retained site can only reduce the expected conditional variance compared with its marginal outside. This verifies consistency with earlier strong-coupling results, not an improved coupling interval. At weak coupling, the retained action still contains the original interacting collective correlations. The gap hypothesis in section3 is the remaining substantive estimate, not something supplied by (1), (2) or the auxiliary diffusion gap of Stage41. The argument does not concern the globally all-good conditioned law or a physically coarse factor-b map.

This is a concrete vacuum-relative collective bridge using the exact retained marginal and the original full time susceptibility. It replaces a potential exponential comparison loss by exact star conditional projections. No independent weak-coupling upper on Stage169's T_k at physical separation, nonperturbative cutoff law, or continuum construction is proved. All global Stage153 gates remain open. Next seek a genuine lower for the retained invariant heatbath form at the stated physical scale (or a different collective mechanism); further local projection constant improvements alone will not close it. Independent analytic review required; no novelty or formal verification claim.

## 6. Implementation

continuum-retained-star-bridge.mjs computes exact rational conditional squared mass and target gap budgets, verifies finite periodic retained conflict coloring and lifted-star independence with time separation, and tests the conditional variance comparison on a finite binary interacting model. Small b=4,6 diagnostics test the same pattern geometrically, outside the b>=8 regime stated above. These checks do not evaluate the actual retained gap, Wilson integrals or the physical spectrum; no independent proof verification is claimed.
