# Stage 160 — actual Wilson suppression of the full bare averaged holonomy amplitude

Scope: actual finite periodic spatial SU(2) Wilson theory with stationary restored Euclidean path (Stages27,35,73), beta>=0, compatible spatial extents at least 2b, b>=2. Use the Stage156/159 unnormalized quaternion spatial mean with tree paths in a fixed positive coordinate order. Prove an all-exterior second-moment upper for the mean in the FIRST direction of that order, by applying the Stage103 conditional one-link character damping to the cross terms of its squared norm. Obtain a genuine bound on its multiplication operator in every physical low-energy band. This is a result on the actual interacting law, not a Gaussian or deterministic curvature approximation. It is not a full spectrum gap or an estimate on arbitrary functions of the rescaled mean. Independent analytic review required.

## 1. Conditional private-link geometry

Choose spatial coordinates x,y,z with x first in the connector order, and a coarse spatial link in direction x. Its endpoint sites are X and X+b e_x in fine coordinates (we suppress the factor b in the coarse index). Write u=(u_x,u_y,u_z) with 0<=u_i<b and W(u)=C_X(u) L_x(u) C_(X+b e_x)(u)^-1 as in Stage156. Each W has unit quaternion norm. For its full mean M=b^-3 sum_u W(u) the exact identity is
    |M|²=b^-6 sum_(u,v) Re(W(u) W(v)^-1).
The product inside the scalar part is an actual closed Wilson path at X, possibly with retracings. It is invariant under fine vertex gauge transformations, and this includes the squared norm itself.

A tree connector in this coordinate order uses its x-links FIRST, before changing y or z. Thus ALL x-directed links of both connectors lie on the line with transverse coordinates equal to those of the coarse sites, i.e. transverse offset (0,0). The central segment L_x(u) uses b consecutive distinct x-directed links on the line of transverse offset (u_y,u_z). Suppose two offsets u,v have DIFFERENT transverse pairs. At least one of the pairs is not (0,0); choose that offset, call it u. Its b central links are disjoint from all x-directed connector links of BOTH paths and from the other central segment. Links in other orientations cannot coincide with these links. Hence every one of the b links occurs EXACTLY ONCE in the concatenated path W(u) W(v)^-1 (or in reverse orientation if the roles are exchanged). All b links are mutually conflict-independent with respect to spatial plaquettes: two distinct x-directed edges on one transverse line cannot be the two opposite x edges of any spatial plaquette. A spatial face has no other pair of x-directed edges. The compatible periods at least 2b ensure no repeats in the b-link segment. The reasoning also works across a periodic seam by lifting the directed segments. No independence between different pairs of offsets is needed.

For equal transverse pairs we only use |Re(W(u) W(v)^-1)|<=1, without trying to remove common-path factors. The exact fraction of ordered pairs with equal transverse pairs is b^-2: there are b^2 transverse choices and b^2 ordered longitudinal offset choices, among b^6 ordered pairs. This deliberately ignores possible additional damping within the same pair class.

## 2. Actual interacting all-exterior second moment

Fix a central spatial slice V_0 of the restored stationary path. Reveal both neighboring full spatial slices and the intervening temporal links, and all central raw links except the b private links selected above for one pair. As in Stages73,103, these b variables have independent tilted Haar laws k_(h_e)(q) proportional to exp(h_e dot q), with |h_e|<=6 beta. The factorization uses the ORIGINAL four spatial and two temporal plaquette incidences; the vacuum factors are at the fixed time endpoints. No assertion is made that the stationary single-slice marginal itself is a product law. In a finite restored window one may further fix every variable outside the central slice, including all endpoint fields, as long as both neighboring slices are present. The same conditional formula holds.

The fundamental character coefficient of each tilted Haar variable after translation to its mode is r_1(|h_e|) with absolute value <=exp(-1/(4 beta+2)) by Stage103 (using Stage24's Bessel inequality). At beta=0 it is exactly zero. In quaternion notation its mean is a deterministic quaternion of norm r_1; inversion conjugates that mean. All other factors of the closed path are fixed under this conditioning. Independence, real-linearity of multiplication in each quaternion argument, and multiplicativity of quaternion norm imply
    |E[Re(W(u) W(v)^-1) | revealed environment]| <= q,
    q=exp(-b/(4 beta+2)).
At beta=0 use q=0 instead. This is only the fundamental moment of the Stage103 conditional convolution; no full density estimate or assumption about the directions of the local fields is needed. Tower expectation yields the same bound conditional on the COMPLETE exterior of the central spatial slice in any finite restored window with both adjacent slices included. For every unequal transverse pair the selected private set can be different, because this common exterior is contained in every revealed environment. Conditional linearity of the finite sum then gives
    0 <= E[|M|² | exterior of V_0] <= p,
    p=b^-2+(1-b^-2)q.                                  (1)
In particular p<=b^-2+q. The statement is uniform in arbitrary exterior values in the conditional density formula, in the spatial volume, and in the location of the coarse link. It applies also to the actual full finite cyclic Wilson measure with temporal circumference >=3. For the stationary physical path use its actual finite-window laws directly, not a conjectured Markov property of the observed means.

Let P denote the normalized positive selfadjoint physical transfer in stationary L2(mu), vacuum constant. Set w(V)=|M(V)|², a gauge-invariant function with 0<=w<=1. By conditioning on the full neighboring spatial slice in (1), and using the stationary physical Markov identity (Stage35), we have the actual pointwise almost-everywhere bound
    P w <= p,   E_mu w <=p.
Consequently P^j w<=p for every j>=1 by positivity preservation and P1=1. For the actual slice event C_eta={|M|>=eta}, 0<eta<=1, we similarly obtain
    P^j 1_C_eta <= min(1,p/eta²),   j>=1.               (2)
This is a uniform-entry estimate for a LARGE-amplitude event, not an upper for the small-mean event studied at Stage158. It applies to the actual Wilson law at arbitrary beta. It has no small-curvature chart restriction and requires no large-field probability hypothesis.

## 3. Weighted physical spectral-band estimate

We give a weighted extension of Stage114's rare-set compression argument to control the moment itself rather than only a threshold event. Write B for multiplication by sqrt(w), and let J(dx,dy) be the actual symmetric probability of complete physical orbit endpoints one time step apart. For any f in physical L2(mu), since 2|uv|<=|u|²+|v|²,
    |<f,B P B f>|
      <= integral sqrt(w(x)w(y)) |f(x)f(y)| J(dx,dy)
      <= (1/2) integral [w(y)|f(x)|²+w(x)|f(y)|²] J(dx,dy)
      = integral |f(x)|² P w(x) dmu(x)
      <= p ||f||².
The weighted form uses only bounded multiplication and the exact symmetric stationary pair law; no division by w at its zero set is needed. In particular 0<=B P B<=p I because P is positive semidefinite. Let E_r=1_[r,1](P), 0<r<=1, be the actual physical spectral projector, including the vacuum. Then P>=r E_r implies
    r B E_r B<=p I,
    ||B E_r||²=||B E_r B||<=p/r.
Therefore for EVERY vector f in ran E_r,
    integral |M|² |f|² dmu <= min(1,p/r) ||f||².      (3)
This includes arbitrary superpositions and centered as well as vacuum states. Apply the same proof with w replaced by 1_C_eta and (2) to get the corresponding large-mean band weight <=min(1,p/(r eta²)). These are not Rayleigh estimates on one selected observable. They control multiplication by the actual observation on the whole specified band.

One can also control the relative physical increment energy on a path event involving this large mean at an interior time. If D implies C_eta at a specified strictly interior time t of [0,Bstep], condition on all variables except the spatial slice at t and apply (1) and Markov. Both endpoint functions are measurable in this exterior. Thus, for the actual physical Dirichlet form q_Bstep(f)=E|f(V_Bstep)-f(V_0)|²/2,
    E[1_D |f(V_Bstep)-f(V_0)|²]/2 <= min(1,p/eta²) q_Bstep(f).
This is Stage114's relative mechanism with the new event and an actual uniform input, not a stationary-probability substitution. It is an estimate on a single specified coarse link; union bounds cost the number of specified observations and no uniform control of an entire growing coarse lattice follows automatically.

## 4. Consequence at a physical scaling of the block

Let a_spacing>0 be an independently defined physical lattice spacing; H_phys=-log(P)/a_spacing. A fixed finite energy upper E corresponds to r=exp(-a_spacing E). By (3), for any unit f in the actual spectral band H_phys<=E,
    E_mu[|M|² |f|²] <= exp(a_spacing E) [b^-2+exp(-b/(4 beta+2))].
Consequently on ANY sequence with a_spacing->0, b->infinity and b/(1+beta)->infinity, this tends to zero uniformly in the surrounding volume and in the choice of f of bounded energy. For example, at fixed physical block length ell>0 with b a_spacing comparable to ell, the length condition follows from a_spacing(1+beta)->0. It is compatible with Stage17's UNPROVED asymptotically free scale law. We do not prove the law or assume a gap to set a_spacing.

This establishes that the full BARE averaged holonomy in this direction has vanishing amplitude on physical scaling trajectories satisfying the stated length condition. The small mean is not just a finely tuned configuration like Stage158: in the actual law the probability of exceeding any fixed eta tends to zero under the same conditions, and (3) controls the low-band weight of the event. However, the statement is about unscaled magnitude. It does NOT control arbitrary functions of M, its normalized direction, observables magnified by b or beta, correlations across different coarse links, or the sigma algebra generated by all coarse fields. A vanishing second moment is compatible with an observation retaining nontrivial information after rescaling, and may not imply that the observation's posterior projection on the low band is small. This is an essential limitation. We do not use the magnitude result to discard states or claim a gap.

The estimate is for the first direction in the specified connector order. Other directions could involve different shared x/y/z connector portions; the private geometry used in section1 must be checked anew or a different selection of paths made. In particular no unjustified all-direction independence or joint law for the means is asserted.

## 5. Relation to the continuum program

Stage159 removed the singular normalization as a deterministic map. Stage160 now shows a distinct probabilistic issue: the unnormalized bare mean itself can be small on the actual measure and on all bounded physical energy states at growing block size. The proposed replacement of a normalized link by a full quaternion does not by itself solve the missing Stage154 posterior or interaction entrance estimates. To use it at physical scales, one would have to establish a controlled joint law for a suitable renormalized observation (including its correlations and relative reconstruction), or choose a genuinely different spectral criterion. One concrete next question is whether short, gauge-equivariantly smoothed path bundles or transported curvature observables admit an energy-relative conditional comparison without bare long-path damping. The present estimate cannot decide that question.

No new unconditional weak-coupling full physical gap, nonperturbative running scale, continuum reconstruction, or extension beyond SU(2) is proved. All Stage153 continuum gates remain open. No novelty or formal verification claim; independent analytic review required.

## 6. Implementation

continuum-bare-mean-suppression.mjs computes conservative exact rational moment, event and spectral-band budgets. It uses q<=2^-floor(b/(4 beta+2)) for beta>0 (since exp(1)>2), with the exponent capped downward at 4096 for materialization; beta=0 uses exact q=0. The supplied r is a verified lower on the spectral threshold if used for an energy band. Finite path geometry tests count the exact private central links in every distinct-transverse pair for small compatible grids, and the same-transverse fraction. The weighted Schur lemma is proved above, not inferred from a finite matrix example. No actual numerical Wilson spectrum or proof verification is performed.
