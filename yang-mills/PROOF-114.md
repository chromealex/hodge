# Stage 114 — uniform-entry rare sets, relative bridge energy and censored physical gap comparison

Scope: actual finite periodic SU(2) Wilson theory, positive normalized physical transfer P in stationary L2(mu), exact restored path (Stages27,35,73). Use the stronger uniform single-slice conditional entry bound for the specific near-central bare winding event of Stage113, not merely its stationary probability. Derive relative path increment estimates and a full-space gap comparison with a censored good-region operator. The gap of that operator is still unproved at weak coupling. No continuum or nonperturbative running scale claim. Independent analytic review required.

## 1. Uniform entry, not simply repeated rarity

Let C be a gauge-invariant slice event, G=C^c, and suppose on the actual stationary path the conditional probability of C at any specified interior slice, given all other slice and temporal link variables in a finite window, is at most p<1. The window must contain both neighboring slices; the conditional estimate may be taken almost everywhere. By the tower property this implies P^j 1_C<=p for every integer j>=1: the other data include the complete initial slice, and a larger finite window can contain both neighbors of the target slice. By time reversal the same holds backwards. Also mu(C)<=p.

The event of Stage113 that all k parallel straight bare winding half traces have absolute value >=1/2 satisfies this hypothesis when m=floor(L/3), m/(4 beta+2)>=6, or beta=0. Indeed the private conflict-independent selection at the target slice (Stage104) has conditional tilted product law given all other variables, with six-staple fields <=6 beta (Stage73). The remaining selected links can be conditioned on exactly as in Stage113. The uniform probability bound is p=(7/8)^k, or the weaker dyadic 2^-floor(k/8); it does not require the joint density error k*s(q) to be small. For the conditional estimate given all other slices one first conditions additionally on the other links of the target slice and then averages. The invariant event is a function of the full target slice, not of its chosen gauge. The local law holds inside the finite restored stationary window by cancellation of the vacuum factors at its endpoints. No assertion for all types of large field events is made.

## 2. Relative energy of interior events and simultaneous endpoint events

Write q_j(f)=<f,(I-P^j)f>=E|f(V_j)-f(V_0)|^2/2. For a path event D within [0,B] define q_{B,D}(f)=E[1_D |f(V_B)-f(V_0)|^2]/2. If D implies C at a specified interior time 0<t<B, both endpoint functions are measurable in the conditioning exterior of that time. The uniform entry estimate gives

    0<=q_{B,D}(f)<=p q_B(f).

For D contained in the union of C at h specified strictly interior times the upper is min(1,h p) q_B(f), by summing indicators. This is an all-function relative form estimate (no small energy division). It applies to arbitrary physical L2 f, and requires uniform conditional probability given the two endpoints, not just small stationary probability.

A different estimate applies if D implies C at BOTH endpoints and B>=2. Choose any strictly interior t. The squared triangle inequality bounds q_{B,D} by E[1_D |f_t-f_0|^2]+E[1_D |f_B-f_t|^2]. In the first term drop C at time 0 and condition on the complete past through t; by the full physical Markov property the probability of C at B is P^(B-t)1_C(V_t)<=p. In the second term reverse time and use P^t1_C<=p. Thus

    q_{B,D}(f)<=2p(q_t(f)+q_(B-t)(f))<=4p q_B(f).

The last step uses positivity of P, so I-P^j<=I-P^B for j<=B. This estimate does not require independence of endpoints. No claim for B=1 by this argument. For an event that requires C at EITHER endpoint, a relative bound with a coefficient tending to zero cannot hold on the entire space: f=1_C has q_{B,D}=q_B for D={C0 or CB}. Its increment vanishes if both endpoints are in G or both in C. Unless C is trivial the energy is positive for the strictly positive Wilson transfer. Thus the relevant event distinction is essential.

## 3. Absolute band bound for the union of bad endpoints

The uniform entry bound also gives a small norm for the selfadjoint positive compression Q_C P Q_C, Q_C multiplication by 1_C. For f supported in C, kernel Cauchy-Schwarz, or 2|f(x)f(y)|<=|f(x)|^2+|f(y)|^2 and reversibility, gives <f,P f><=p||f||^2. The compression is positive semidefinite because P is. If E_r is the physical spectral projection onto [r,1], r>0, then P>=r E_r, so ||Q_C E_r||^2<=p/r by compression and the projection norm identity. This is also the Stage61 conclusion for the repeated slice event. It holds for arbitrary band superpositions.

For D={C0 or CB}, stationarity and reversibility give, for unit f in that band,

    q_{B,D}(f)<=E[1_D (|f_0|^2+|f_B|^2)]
              =2 E[1_D |f_0|^2]
              <=2(p/r+p).

The last inequality uses the slice band mass and P^B1_C<=p. Also q_{B,D}<=q_B<=1. At physical energy <=E, r=exp(-aE). At B=1 the additive energy error divided by a vanishes when p=o(a). This is an absolute physical-resolution estimate on the low band, not a relative estimate for eigenvalues arbitrarily close to zero. At fixed physical spatial extents bounded below and above, L and transverse lengths of order 1/a, a(1+beta)->0 ensures the stated long-loop condition and k of order a^-2 makes p=o(a) with the actual uncapped exponential rate. No scale trajectory is proved.

## 4. Full-space comparison with the censored good-region gap

This comparison uses only P^B1_C<=p, not a claim that the original physical operator leaves G invariant. Let J_B(dx,dy) be the actual symmetric probability of complete physical orbit endpoints at lag B. On G define the censored Markov operator T_G that makes the original transition if the destination is in G and holds the original point if the destination would be in C. Its stationary probability is mu_G=mu restricted to G divided by mu(G); reversibility follows from symmetry of J_B, including the added diagonal. It is also positive semidefinite since it is the compression of P^B plus the nonnegative holding multiplier, with the appropriate normalization. Its unnormalized deficit form is

    q_G(g)= (1/2) integral_(G x G) |g(x)-g(y)|^2 J_B(dx,dy).

Let gamma_G be the infimum of q_G(g)/||g||^2_(mu restricted G) over nonzero g with integral_G g dmu=0. Assume this centered subspace is nonzero, as for the nontrivial Wilson good region here. A lower on gamma_G can be supplied separately; 0<=gamma_G<=1. The normalization by mu(G) cancels from the quotient.

For arbitrary f in the full physical space, subtract its mean over G and write the resulting g on G, h on C. The full variance is at most ||g||^2+||h||^2 in unnormalized restricted norms, by minimizing over constants. Decompose the true q_B(f) into the G-G, C-C and cross energies. C-C is nonnegative. For any 0<epsilon<1 Young's inequality yields

    |h(x)-g(y)|^2 >= (1-epsilon)|h(x)|^2 -(epsilon^-1-1)|g(y)|^2.

Integrate this over C x G against J_B (the factor 1/2 in the full form cancels against the reflected cross term). Since P^B1_G>=1-p and P^B1_C<=p, it follows that

    q_B(f) >= [gamma_G-(epsilon^-1-1)p] ||g||^2
                 +(1-epsilon)(1-p)||h||^2.

In particular with epsilon=1/2 the actual centered full deficit gap d_B obeys

    d_B >= max(0,min(gamma_G-p,(1-p)/2)).                   (1)

For the upper, take any G-centered test g and extend it by zero on C. The extension is full centered, has the same unnormalized norm, C-C energy zero and cross energy at most p||g||^2. Taking the infimum proves

    d_B <= min(1,gamma_G+p).                               (2)

These inequalities compare actual operators on the full physical Hilbert space and on the true restricted stationary measure. They require no estimate of the full gap in advance, no deletion of extra zero modes, and no global density ratio. By positivity, the physical mass gap at time spacing a is -log(1-d_B)/(Ba), at least the lower in (1) divided by Ba. If gamma_G<=(1-p)/2, (1)-(2) give |d_B-gamma_G|<=p. In a one-step limit a->0, p=o(a), gamma_G=O(a), the physical deficit and logarithmic gap differences therefore vanish (mean value bound for -log(1-x) near zero). Conversely if gamma_G/a has a positive lower bound and p=o(a), the full physical gap has a positive lower bound, even if gamma_G/a diverges. A growing B has the corresponding resolution Ba when Ba->0; for a fixed positive blocked physical time the inequalities also apply without logarithmic linearization. This is a rigorous reduction of the SPECIFIC rare set to a censored gap problem. It does NOT supply the missing lower on gamma_G or justify arbitrary other deletions. The upper is an infimum comparison, not a claim about all individual spectral levels.

## 5. Why Stage113 repeated rarity alone is insufficient

For a uniform two-state reversible chain with transition probability p to switch and 1-p to stay, 0<p<=1/2, the positive transfer has centered eigenvalue 1-2p. The switch event is reflection symmetric; successive switch probabilities are exactly p^n. For the centered normalized sign function all increments occur on the switch event, so q_{1,D}=q_1=2p. As p tends to zero the relative exceptional energy stays one, even for an increasingly low deficit eigenvector. Taking p=a/4 for a->0 gives bounded physical energy -log(1-a/2)/a tending to 1/2. Hence no universal small relative energy factor follows from repeated path-event rarity even on bounded physical energy bands. This abstract positive Markov example is not Wilson spectral data. In particular Stage113's temporal-defect Chernoff estimates do not by themselves imply the new relative interior-event estimate, since they do not supply a uniform conditional probability given the endpoints.

The substantive improvement is the use of actual uniform entry for the explicit coherent bare winding set, enabling censoring with an additive full-gap loss p, and genuine relative energy suppression when a rare observation is in the interior or simultaneously at both endpoints. The prior fixed-geometry counterexamples concern worst boundaries, and only the specified neighborhoods of those coherent winding boundaries are removed. A new collective estimate for the actual good-region operator, or a different independent spectral mechanism, is required. No claim that all unfavorable exteriors are in C, no weak-coupling physical gap, nonperturbative scale or continuum construction.

## 6. Implementation

rare-set-censoring.mjs implements the exact rational comparison (1)-(2), the relative event and absolute band bounds, the Stage113 long-loop entry certificate with symbolic dyadic decay and conservative cap 4096, and finite reversible three-state and switch-event diagnostics. The good-region gap input is an independent hypothesis; example inputs are not actual Wilson spectral data. Exact arithmetic tests verify the algebra, not the analytic lemmas or Wilson integrals. Independent review required; no novelty or formal verification claim.
