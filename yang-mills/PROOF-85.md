# Stage 85 — exact independent-color decimation and uniform local entropy control

Scope: actual untwisted finite periodic four-dimensional SU(2) Wilson law with extents >=2, beta>0. A single exact independent-link color elimination; pointwise relative action comparison uniform in volume, and actual retained-marginal bad-staple bounds under Stage53 (beta>=8, extents divisible by four). No iterative weak-coupling renormalization theorem, physical gap or continuum construction. Independent review required.

## 1. Exact elimination with no global weak-field chart

Choose F of links with no common plaquette between any two members. Every deleted link e has six incident plaquettes, each of which is linear in its quaternion q once other links are fixed. Inversion is real linear, and the half trace of a product with three fixed unit quaternions is the dot product q·v_p with a unit quaternion v_p (using the appropriate orientation). Define the six-staple sum A_e=sum v_p, R_e=|A_e| in [0,6], D_e=6-R_e. The exact conditional local action is 6-q·A_e. The six plaquette sets for distinct deleted links are disjoint. Thus integrating over F factorizes exactly at fixed retained links, regardless of the volume and even if their retained supports overlap. With normalized Haar z(H)=int exp(H q_0)dHaar, each local action-minimum-subtracted integral is e^(-6 beta) z(beta R_e). Define Phi_e=log z(6 beta)-log z(beta R_e). The exact retained density is proportional to exp[-Phi_eff], where
    Phi_eff=beta sum_(untouched p)(1-s_p)+sum_(e in F) Phi_e.
We removed only a field-independent constant; Phi_eff is zero on fully aligned flat retained configurations. The classical minimized action is
    S_min=sum_(untouched p)(1-s_p)+sum_(e in F) D_e.
Indeed each q independently attains maximum dot product R_e, including R_e=0. This is a minimization on SU(2), not a tangent Gaussian calculation. The gauge transformation of all v_p for a given e is the same orthogonal left/right transformation, so R_e is gauge invariant. Pairwise distances give exactly
    36-R_e^2=sum_(p<p') |v_p-v_p'|^2=(6+R_e)D_e.
In particular D_e is a nonnegative local measure of staple disagreement. No bare-link smallness or choice of gauge is required.

## 2. Uniform comparison of actual induced action with classical minimum

Let m(H)=(log z)'(H)=E_H q_0. By symmetry m(0)=0, and m'(H)=Var_H(q_0)>=0. Also m(H)<=1. Thus Phi_e=integral_(beta R_e)^(6 beta) m(H)dH is between zero and beta D_e. Since m is increasing, its average over the terminal interval is at least its average over [0,6 beta], giving
    Phi_e>=D_e log z(6 beta)/6.
By Stage67's normalized cap lower, z(H)>=e^H/[16(1+H)^(3/2)]. Therefore, with A_beta=log16+(3/2)log(1+6 beta),
    0<=beta D_e-Phi_e<=min(beta D_e,A_beta D_e/6)<=A_beta.
Sum over F and include untouched terms to prove
    max(0,1-A_beta/(6 beta)) beta S_min <= Phi_eff <= beta S_min.
All constants are independent of F and the full volume. The inequality is pointwise at ALL retained fields. It compares ACTIONS, not normalized Gibbs laws: exponentiation of a relative extensive-action error does not imply a small density ratio on a growing lattice. Nor does it directly compare physical transfer deficits. No iterative inference is made; after integrating one color, the induced interactions generally involve several retained links nonlinearly.

## 3. Sharper local control on aligned staple fields and a radial Gaussian bound

Under the one-link tilt, y=1-q_0 has density proportional to e^(-H y) sqrt(y) sqrt(2-y) on [0,2]. For H>0 this is a Gamma(shape 3/2, rate H) law reweighted by the nonnegative decreasing factor sqrt(1-y/2)_+. For an increasing function and a decreasing function the covariance under any probability law is nonpositive, by the independent-pair covariance identity. Hence E_H y<=3/(2H). This proves m(H)>=1-3/(2H), with the trivial lower zero still valid. Integrating between beta R_e and 6 beta when R_e>0 gives
    beta D_e-Phi_e <= (3/2) log(6/R_e).
If R_e>=3, log(6/R_e)<=D_e/R_e<=D_e/3. Therefore
    0<=beta D_e-Phi_e<=D_e/2,
and the relative correction on each such factor is <=1/(2 beta), clipped at one. This is a relative local action estimate, not a perturbative expansion.

For completeness polar Haar on S^3 has q_0 density (2/pi)sqrt(1-q_0^2). Changing to y above and using the gamma integral gives the exact normalizer
    z(H)= e^H/(sqrt(2 pi) H^(3/2)) G(H),
    G(H)=E sqrt(1-Y/(2H))_+, Y~Gamma(3/2, rate 1).
For every x>=0, sqrt((1-x)_+)>=1-x, and it is <=1. Therefore
    max(0,1-3/(4H))<=G(H)<=1.
This is an explicit uniform remainder for the ONE-LINK radial Gaussian prefactor when H is large. It is not a Gaussian approximation of the whole conditional product in total variation independently of its dimension, or of the retained marginal. It applies for arbitrary field direction. At H=0 use the exact z(0)=1, not this formula.

## 4. Actual bad-staple estimates under the exact retained marginal

Now assume Stage53's conditions (untwisted Wilson, all extents divisible by four, beta>=8). Let B_ent be its entropy upper, lambda=7 beta/32, d_*=768 B_ent/(7 beta), and R_bad=(7 beta/64-24 B_ent)_+. A bad staple field R_e<3 implies sum of its six incident defects =6-q·A_e>=6-R_e>3 for EVERY possible q. Therefore at least one of its incident faces has defect >=1/2. The event is measurable in the retained exterior and its probability under the exact marginal equals its probability under the original Wilson measure. For k prescribed distinct e in F, their incident face sets are disjoint. Enumerate at most 6^k choices of one bad face per link and apply Stage53's actual mixed orthant bound to the distinct chosen faces. This gives
    Pr_ret(all k specified R_e<3) <= min(1,6 e^(-R_bad))^k.
This is a product-form upper orthant, not full stochastic domination or independence of the fields. The code rounds B_ent upward and exp(-R_bad) upward using log2 bounds and dyadic powers.

The interaction graph on deleted links joining pairs with shared retained support has degree <=90: each star uses at most 18 retained links, each retained link can touch at most six distinct deleted stars (one per incident plaquette), hence at most 18*5 other stars. Every connected j-set containing a fixed root can be encoded by a rooted ordered spanning tree shape (at most 4^(j-1)) and neighbor indices (at most 90 per edge), so there are at most 360^(j-1). A component of size >=j contains a connected j-set through its root. With p an upper orthant base from above, the fixed-root bad component probability is <=min(1,p(360p)^(j-1)); the implementation uses the trivial upper outside the subcritical interval. This is a local cluster estimate under the exact marginal only. Its union over all roots need not be small in growing volumes. The actual all-volume defect bound does not come from perturbing the action comparison.

The one-face mean defect is <=d_*+1/lambda by integrating the Stage53 upper orthant tail (and <=2 trivially). Since D_e<=sum of its incident defects for every q, the exact marginal has
    E D_e <= min(6,6(768 B_ent+32)/(7 beta)).
Split the entropy correction of section3 into R_e>=3 and R_e<3, and use the all-field cap A_beta on the latter. Then
    E(beta D_e-Phi_e) <= min(A_beta, (E D_e)/2 + A_beta p).
At fixed physical extents along the unproved Stage17 UV trajectory, B_ent remains bounded, so the per-deleted-link upper is O(1/beta) plus an exponentially small term times O(log beta). This does not control the TOTAL correction on a growing lattice, nor its covariance with arbitrary rare observables. It quantifies why local integration is controlled in an averaged per-site sense while a global relative density argument fails.

## 5. Remaining obstruction and implementation

The comparison supplies a genuine first weak-coupling decimation step with relative local-action bounds valid at every configuration, plus a controlled rare small-staple set under the exact retained marginal. It does NOT prove that later decimations have the same staple-linear form or a uniform relative physical-energy inequality. The induced supports can overlap; correlations, spectral gaps and the nonlocal effective transfer cannot be obtained from the pointwise action bound. Need an iterative gauge-covariant RG construction with controlled relevant and marginal couplings, control of collective infrared fluctuations including all center sectors, nonperturbative scale and continuum construction. No external novelty or formal verification claim.

local-color-decimation.mjs implements the outward rational action coefficients, aligned-field and one-link radial normalizer bounds, Stage53 rare-field/cluster and mean entropy budgets, exact quaternion staple-distance identities and finite four-dimensional color/support geometry. Tests exercise exact arithmetic and geometry, not numerical Wilson partition integrals or a physical gap.
Internal references: PROOF-17.md, PROOF-41.md, PROOF-53.md, PROOF-67.md, PROOF-73.md, PROOF-84.md.
