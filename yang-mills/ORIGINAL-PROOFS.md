# Potentially original proof dossier — Yang–Mills SU(2)

Created 2026-12-09. Source snapshot: 936a98dc04deec71d9ae6214b86201ac3ccc6028 (research/yang-mills, after Stage 243).

**This is NOT a list of results established to be absent from the literature.** It is a separately maintained proof dossier of candidate original contributions, with the original derivations preserved below. A finite preliminary literature search cannot establish absence from all published work, preprints, or unpublished work. Correctness and priority are separate questions; neither is certified by this file. No claim of a Clay problem solution.

## Maintenance rule (applies to Stage 244 onward)

For every substantive new mathematical result, append its exact theorem, hypotheses, proof (not merely a summary or a link), source commit/stage, limitations, and dependency references here if it could contain an original contribution. Separate known identities and established methods from the precise candidate increment. Record negative results and counterexamples as such. Assign a permanent stage-based ID. Do not copy routine tests, standard background, conjectural statements or equivalent reformulations as original theorems. Mark literature and correctness independently. A later source match or proof flaw must be recorded explicitly, with a correction or status downgrade; do not silently delete the historical record.

Status meanings:
- CANDIDATE / PRIOR ART OPEN: derivation in this branch; exact novelty not verified.
- STANDARD / RELATED: established technique or known result; do not claim as new.
- PRIOR ART FOUND: exact equivalent result identified (include theorem/page/source).
- PROOF REVIEW OPEN: not independently validated.
- VERIFIED ORIGINALITY: reserve for documented specialist review and a sufficiently broad prior-art comparison; even then qualify the search's limits.

**Currently zero entries are certified original.** All archived candidate proofs have PROOF REVIEW OPEN. A candidate may prove a limited or negative statement under explicit assumptions. None closes any of the six global continuum gates.

## Scope of this initial retrospective pass

The initial dossier collects 18 selected candidate proof files in full from the exact snapshot, covering key earlier inputs and the latest antisymmetric route. The remaining historical stages 1–243 have not been exhaustively classified, nor have all source dependencies been checked. The priority queue below keeps further candidate areas visible. The original PROOF files remain canonical; this is a snapshot for separate originality/correctness review. Where an entire source proof includes standard lemmas, only the explicitly identified candidate increment is under consideration. It is not a claim that every paragraph is original.

## Preliminary related-work check (2026-12-09)

Targeted bibliographic/abstract searches, not full-text theorem-by-theorem review. Relevant prior work:
- K. Osterwalder and E. Seiler, *Gauge field theories on a lattice*, Ann. Phys. 110 (1978), 440–471, https://doi.org/10.1016/0003-4916(78)90039-8. Transfer positivity and strong-coupling theory are established; do not count their existence as original.
- R. Loll, *Independent SU(2)-loop variables and the reduced configuration space of SU(2)-lattice gauge theory*, Nucl. Phys. B 368 (1992), 121–142, https://doi.org/10.1016/0550-3213(92)90200-U. Trace reduction and Mandelstam identities have direct prior art. This affects Stages23,207,241–242: quaternion/trace identities and the qualitative density argument itself should not be advertised as original; quantitative Wilson bounds need separate review.
- N. J. Watson, *Solution of the SU(2) Mandelstam constraints*, Phys. Lett. B 323 (1994), 385–392, https://doi.org/10.1016/0370-2693(94)91236-X. Related invariant loop algebra; no full theorem comparison performed here.
- C. Benassi and D. Ueltschi, *Loop Correlations in Random Wire Models*, CMP 374 (2020), 525–547, https://doi.org/10.1007/s00220-019-03474-9. Classical O(N) wire/pairing representation is prior art; Stage200's gauge-integrated two-endpoint application and subsequent amplitude bounds require exact comparison.
- T. Balaban, *Large field renormalization II*, CMP 122 (1989), 355–392, https://doi.org/10.1007/BF01238433. Constructive gauge RG has extensive prior art. See RESEARCH-AUDIT-230.md for earlier selected theorem inspection; no RG novelty claim based on Gaussian blocking.
- E. T. Tomboulis and L. G. Yaffe, *Finite temperature SU(2) lattice gauge theory*, CMP 100 (1985), 313 ff., https://doi.org/10.1007/BF01206134. Related twist/reflection/center literature; Stage238 requires a dedicated exact inequality comparison, not priority inference.
- A. Ramos, *The gradient flow running coupling with twisted boundary conditions*, JHEP 11 (2014) 101, https://doi.org/10.1007/JHEP11(2014)101. Twisted gradient-flow scale prescription is known, not Stage223's original invention.
- S. Chatterjee, *A probabilistic mechanism for quark confinement*, CMP 385 (2021), 1007–1039, https://doi.org/10.1007/s00220-021-04086-y. Related conditional correlation and center-symmetry framework. See earlier research audit, not an all-beta gap theorem.
- Exterior powers, Cauchy–Binet, conditional least squares, Schur complements, Gaussian Mehler operators, tree gauge, standard concentration and ordinary spectral calculus are established mathematical tools. Their use is not in itself a novelty claim.
- A recent related preprint collection surfaced at https://doi.org/10.5281/zenodo.23782846 (2026); its abstract describes strong-coupling and conditional finite-size results and related obstructions. It has NOT been independently verified or compared theorem-by-theorem. Do not rely on its claimed results to certify or reject priority.

## Candidate index

| ID | Source | Exact candidate increment / known overlap | Status |
| --- | --- | --- | --- |
| YM-61 | [PROOF-61.md](PROOF-61.md) | Repeated-history compression and actual physical spectral-band defect weights. Reflection positivity and spectral calculus are standard; compare exact Wilson event compression with existing spectral localization results. | CANDIDATE; PRIOR ART OPEN; PROOF REVIEW OPEN |
| YM-192 | [PROOF-192.md](PROOF-192.md) | Three-posterior-replica temporal defect moments. Gaussian augmentation and replicas are known. Check the uniform third-copy conditional moment and energy-weighted application. | CANDIDATE; PRIOR ART OPEN; PROOF REVIEW OPEN |
| YM-200 | [PROOF-200.md](PROOF-200.md) | Full-orbit kinetic kernel and marked loop insertion. O(4) wire expansion is known; candidate is its two-boundary holonomy factorization and marked insertion bounds, not sphere pairing. | CANDIDATE; PRIOR ART OPEN; PROOF REVIEW OPEN |
| YM-208 | [PROOF-208.md](PROOF-208.md) | Bare coarse paths: near-Haar entrance versus full-band blindness. Compare with perimeter renormalization and blocking literature; the candidate is the simultaneous quantitative physical-channel obstruction. | CANDIDATE; PRIOR ART OPEN; PROOF REVIEW OPEN |
| YM-216 | [PROOF-216.md](PROOF-216.md) | Neutral winding reconstruction with curvature anchors and band innovations. Trace invariants are known. Check the actual Wilson weighted winding-innovation estimate. | CANDIDATE; PRIOR ART OPEN; PROOF REVIEW OPEN |
| YM-218 | [PROOF-218.md](PROOF-218.md) | Nested shifted-cell observation and relative physical observability. Conditional expectation, Schur/Gram spectra and exact blocking are standard. Candidate: specific geometry and base-scale error independent of coarse block side. | CANDIDATE; PRIOR ART OPEN; PROOF REVIEW OPEN |
| YM-225 | [PROOF-225.md](PROOF-225.md) | Raw plaquette scalar field anti-concentration versus deterministic low modes. Conditional product and concentration methods are known; candidate is the stated actual Wilson joint-regime obstruction. | CANDIDATE; PRIOR ART OPEN; PROOF REVIEW OPEN |
| YM-228 | [PROOF-228.md](PROOF-228.md) | Positive finite-rank physical transfer from temporal-star integration. Power series and operator order are standard. Candidate: simultaneous degree, positivity and all-level approximation for the specified physical kernel. | CANDIDATE; PRIOR ART OPEN; PROOF REVIEW OPEN |
| YM-233 | [PROOF-233.md](PROOF-233.md) | Temporal bond exception insertion with one physical energy cost. Compare repeated-event insertion and spectral localization literature; candidate is extension to symmetric bond events and unions. | CANDIDATE; PRIOR ART OPEN; PROOF REVIEW OPEN |
| YM-234 | [PROOF-234.md](PROOF-234.md) | Exact temporal spectator removal preserving Gram operator. Markov screening is standard; candidate is the specified retained graph and zero physical-insertion energy. | CANDIDATE; PRIOR ART OPEN; PROOF REVIEW OPEN |
| YM-235 | [PROOF-235.md](PROOF-235.md) | Exact thin-window screening and extensive spatial subset obstruction. Candidate: screening geometry plus conditional variance lower for any lossless deterministic subset. | CANDIDATE; PRIOR ART OPEN; PROOF REVIEW OPEN |
| YM-237 | [PROOF-237.md](PROOF-237.md) | Logarithmic microscopic extreme matching and incompatible threshold schemes. Not physical asymptotic freedom. Candidate: actual uniform root bounds and incompatibility for this extreme-event scheme. | CANDIDATE; PRIOR ART OPEN; PROOF REVIEW OPEN |
| YM-238 | [PROOF-238.md](PROOF-238.md) | Twisted local defect comparison by doubled-half reflection. Twist/reflection techniques have substantial prior art; exact comparison and application require careful matching to earlier theorems. | CANDIDATE; PRIOR ART OPEN; PROOF REVIEW OPEN |
| YM-239 | [PROOF-239.md](PROOF-239.md) | Growing-cell boundary-dependent Gaussian conditional integration. Constructive RG, tree gauges, Gaussian integrals and Schur complements known. Candidate: explicit normalized typical-boundary comparison under stated hypotheses, not RG itself. | CANDIDATE; PRIOR ART OPEN; PROOF REVIEW OPEN |
| YM-240 | [PROOF-240.md](PROOF-240.md) | Absolute determinant loses contraction in gapped anisotropic gauge control. Exterior-square spectral identity and determinant Gram expansion known. Candidate specifically section 4's invariant plaquette test of the absolute operator, including neutral quotient. | CANDIDATE; PRIOR ART OPEN; PROOF REVIEW OPEN |
| YM-241 | [PROOF-241.md](PROOF-241.md) | Actual non-Abelian three-plaquette order-difference Rayleigh deficit. Quaternion triple product known. Candidate: conditional private-link and true Wilson Rayleigh estimate; not full mass gap. | CANDIDATE; PRIOR ART OPEN; PROOF REVIEW OPEN |
| YM-242 | [PROOF-242.md](PROOF-242.md) | Natural-scale small-ball and approximate division on physical bands. Trace multiplication identities and dense ideals known. Candidate specifically sections 2–4: all-exterior tilted S3 projection and physical-band conditioning. | CANDIDATE; PRIOR ART OPEN; PROOF REVIEW OPEN |
| YM-243 | [PROOF-243.md](PROOF-243.md) | Restricted multiplication obstruction and Maxwell negative control. Free oscillator spectrum and Gaussian bridge are known. Candidate specifically sections 1–2 and the combination in section 3; not a novel Maxwell spectrum. | CANDIDATE; PRIOR ART OPEN; PROOF REVIEW OPEN |


| YM-244 | [PROOF-244.md](PROOF-244.md) | Actual Wilson-band low-representation exclusion and raw matching exchange-sign law; gauge-projected local swaps lose the collective sign. Schur averaging and gauge edge-state decomposition are standard/related (Donnelly 2012); candidate increment (6)-(8). | CANDIDATE; PRIOR ART OPEN; PROOF REVIEW OPEN |

| YM-245 | [PROOF-245.md](PROOF-245.md) | Joint actual Wilson-band low-boundary-charge exclusion and uniform area-order regional swap suppression, including an explicit extended vacuum Renyi-2 entropy lower. Representation dimension factors and purity identity have known prior art; candidate increments (4),(6)-(8). | CANDIDATE; PRIOR ART OPEN; PROOF REVIEW OPEN |

| YM-246 | [PROOF-246.md](PROOF-246.md) | Actual partial-gauge Casimir upper and single boundary-label anti-concentration; dimension-renormalized swap collision obstruction even on entangled physical band states. Compact-group decomposition and blockwise swap algebra standard; candidate increments (5),(8)-(10). | CANDIDATE; PRIOR ART OPEN; PROOF REVIEW OPEN |

| YM-247 | [PROOF-247.md](PROOF-247.md) | Actual band interval anti-concentration and order-sqrt(beta) near-match bandwidth requirement for a single fundamentally dressed regional swap, including entangled band vectors. Standard Clebsch-Gordan selection rules separated from candidate increments (3)-(10). | CANDIDATE; PRIOR ART OPEN; PROOF REVIEW OPEN |

| YM-248 | [PROOF-248.md](PROOF-248.md) | Explicit frame-aligned regional exchange across unequal labels, physical-band Casimir regularization and conditional Wilson innovation exchange with relative parity transport. Tree gauge, conditional quantile transport and conditional variance are standard; candidate increments (1)-(8) in their specified combination. | CANDIDATE; PRIOR ART OPEN; PROOF REVIEW OPEN |

| YM-249 | [PROOF-249.md](PROOF-249.md) | Polynomial arbitrary-linear-exterior quaternion-pair correlation deficit using an exact log-concave disk and round-metric variance bound; actual two-middle-slice private-family elimination. Classical Bessel product and weighted convex-domain Poincare theorem distinguished from candidate combination. | CANDIDATE; PRIOR ART OPEN; PROOF REVIEW OPEN |

| YM-250 | [PROOF-250.md](PROOF-250.md) | Explicit actual Wilson four-link connected two-slice conditional block with exponentially small correlation deficit even for neutral Wilson-loop tests; state-weighted rarity budget for its frustrated exterior. General competing-field double wells are known; candidate is the concrete realization and quantitative obstruction. | CANDIDATE; PRIOR ART OPEN; PROOF REVIEW OPEN |

| YM-251 | [PROOF-251.md](PROOF-251.md) | Explicit full-sphere mixing of aligned two-slice interacting Wilson stars with polylogarithmic asymptotic cost and adaptive relative elimination; actual state-weighted bad-marker fraction. Standard Gibbs minorization and earlier adaptive masks distinguished from candidate construction. | CANDIDATE; PRIOR ART OPEN; PROOF REVIEW OPEN |

| YM-252 | [PROOF-252.md](PROOF-252.md) | Uniform full-sphere conditional gap for aligned interacting Wilson stars via constant-length entrance and cap-to-full relative variance; reflected-window count and connected bad-marker budgets with a single energy cost. Standard curvature and projection methods distinguished from candidate construction. | CANDIDATE; PRIOR ART OPEN; PROOF REVIEW OPEN |

| YM-253 | [PROOF-253.md](PROOF-253.md) | Growing connected Wilson ladders: two-spin cone entrance, constant-length parallel block sequence, uniform full-sphere four-block gap, polynomial temporal-layer deficit and actual adaptive ribbon rarity. Related O(N) block-gap literature and standard ingredients distinguished. | CANDIDATE; PRIOR ART OPEN; PROOF REVIEW OPEN |

| YM-254 | [PROOF-254.md](PROOF-254.md) | Actual aligned-ribbon conditional exponential covariance locality, O(beta) induced mixed Hessian bound and nonvanishing weak-field mixed finite-difference obstruction at fixed length. Standard gap/locality and Laplace methods distinguished. | CANDIDATE; PRIOR ART OPEN; PROOF REVIEW OPEN |

| YM-255 | [PROOF-255.md](PROOF-255.md) | Growing-length uniform row-sum comparison of exact rescaled conditional ribbon Hessian with its Gaussian Schur complement, using Haar integration by parts and covariance locality; retained color-singlet free magnetic soft-mode control. Standard Gaussian reference and oscillator methods distinguished. | CANDIDATE; PRIOR ART OPEN; PROOF REVIEW OPEN |

| YM-256 | [PROOF-256.md](PROOF-256.md) | Identity-exterior parity-improved exponentially weighted O(beta^-1) induced Hessian comparison, local gauge row cancellation yielding relative transverse soft-mode error, exact signed commuting-profile response. Standard gauge and Gaussian methods distinguished. | CANDIDATE; PRIOR ART OPEN; PROOF REVIEW OPEN |

| YM-257 | [PROOF-257.md](PROOF-257.md) | Uniform conditional innovation Gram for extensive nonlinear neutral curvature composites; actual physical inverse-energy and integrated temporal matrix bounds and low-band exclusion for normalized innovations. Standard conditional variance and spectral calculus distinguished. | CANDIDATE; PRIOR ART OPEN; PROOF REVIEW OPEN |

| YM-258 | [PROOF-258.md](PROOF-258.md) | Actual six-staple conditional mean and covariance estimates, Wick-subtracted neutral curvature transport with O(beta^-1) error, physical slow-state replacement-loop hierarchy; frame completion limitation. Standard moment and staple identities distinguished. | CANDIDATE; PRIOR ART OPEN; PROOF REVIEW OPEN |

| YM-259 | [PROOF-259.md](PROOF-259.md) | Area-controlled spacetime conditional determinant transport with explicit time-window cost; conserved additive-curvature functional obstructs strict contraction of the leading area-weighted loop hierarchy. Standard loop deformations and linearized curvature distinguished. | CANDIDATE; PRIOR ART OPEN; PROOF REVIEW OPEN |

| YM-260 | [PROOF-260.md](PROOF-260.md) | Explicit signed thermal/staple-dispersion multiplier correction with O(beta^-2) stationary remainder and opposite signs on consistent weak-field Wilson exteriors. Standard tilted-sphere asymptotic and quaternion identities distinguished. | CANDIDATE; PRIOR ART OPEN; PROOF REVIEW OPEN |

| YM-261 | [PROOF-261.md](PROOF-261.md) | Coherent four-edge Haar integration by parts strengthens the actual plaquette defect lower; exact staple energy identity gives positive vacuum and near-unit-band-weighted mean dispersion correction. Standard integration by parts and loop-equation framework distinguished. | CANDIDATE; PRIOR ART OPEN; PROOF REVIEW OPEN |

| YM-FIBRE-CRITICAL | [TWISTED-FIBRE-CRITICAL-CLASSIFICATION.md](TWISTED-FIBRE-CRITICAL-CLASSIFICATION.md) | Global classification of second-order critical points of the two-dimensional magnetically twisted SU(2) fibre action; all nonflat critical points are strict saddles, with fixed-cutoff almost-sure relaxation for the actual Wilson data. No uniform physical entry time or quantum gap. | CANDIDATE; PRIOR ART OPEN; PROOF REVIEW OPEN |

## Historical review queue — not yet included as full proofs

- Early transfer/strong-coupling/geometry: Stages 1–60; separate standard derivations (particularly 1, 23, 42–43) from any specific new bound. Stage 51 continuum tightness criteria need comparison to constructive QFT.
- Stages 62–103: temporal/winding and fixed-volume twist geometry, including 81–84, 88–96. Fixed-volume saddle estimates and geometric obstructions need exact prior-art search.
- Stages 104–155: joint holonomy innovations, rare-event censoring, Hamiltonian comparisons, collective finite-size tests. Prioritize 104, 114, 148, 153–154.
- Stages 156–191: spatial observation and flow obstructions, 168–169 physical spectral bridge, 170–172 replica exchange, 183 Gaussian latent representation, 186 adaptive directions. Check known gauge blocking/replica methods separately.
- Stages 193–215: local posterior coercivity, true-vacuum loop occupation and phase-coherent amplitude compression (202–205), block-energy noise (209), classical flux stability (215). Proof and priority open.
- Remaining recent stages 217–243 not in the index: 217, 219 and supplement, 220–224, 226–227, 229, 231–232, 236. Evaluate exact increments before archiving; 230 is an audit rather than a proof, and 223 uses an established scale prescription.
- Stage 206 is an internal audit only. Existing roadmap and obligation ledger remain authoritative for open global targets.

## Preserved source proofs

The following verbatim branch-owned derivations include original qualifications and handoffs; no external articles have been copied into this dossier. Heading levels in each copy are shifted down by one to fit this document.

---

## YM-61 — Repeated-history compression and actual physical spectral-band defect weights

Source: [PROOF-61.md](PROOF-61.md), blob `b90bb30fb3c8995b2f099cd460a5892a45b786df` at baseline. **Candidate increment:** Reflection positivity and spectral calculus are standard; compare exact Wilson event compression with existing spectral localization results. **Prior art:** open. **Independent proof review:** open.

## Stage 61 — repeated-history bounds imply actual spectral-band exceptional-mass estimates

Scope: finite periodic SU(2) Wilson theory, beta>=8 and spatial extents divisible by four for the Wilson corollaries. Actual normalized positive physical transfer P in stationary L2(mu), temporal spacing a>0. Uses the earlier Stage 18/19/53 chessboard arguments, subject to independent review. This stage does not prove a weak-coupling mass gap or continuum construction.

### 1. Abstract repeated-event compression lemma

Let P be a positive selfadjoint Markov contraction with a nonnegative kernel, and D a measurable event. For an integer B>=1 put Q=1_D (multiplication projection), K=Q P^B Q on L2(D). Assume the stationary skeleton probabilities obey Pr(U_0,U_B,...,U_((n-1)B) in D)<=exp(-n R) for every n>=1, R>=0. These probabilities equal <1_D,K^(n-1)1_D>. K is positive selfadjoint and positivity preserving. For every bounded f supported on D, |f|<=c 1_D, hence <f,K^k f><=c^2<1_D,K^k 1_D> by the nonnegative kernel. Taking kth roots by the spectral theorem excludes spectral support above exp(-R) for all bounded f; their density gives ||K||<=exp(-R). This works without assuming the indicator projection commutes with P. No probability of D alone suffices: for a reversible two-state chain of stationary rare probability d and centered eigenvalue lambda near one, the rare state's stay probability d+(1-d)lambda is near one and the centered eigenvector has mass 1-d there.

Let H=-log(P)/a and E_band=1_[0,E](H) (or its centered or symmetry-sector subprojection), E>=0. P^B>=exp(-BaE) E_band. Compress by Q and take norms:
    ||Q E_band||^2 <= min(1,exp(BaE-R)).
Thus every normalized vector in the band, including arbitrary superpositions and density mixtures, satisfies the same exceptional mass upper. This is a relative operator estimate, not a vacuum probability used in place of the excited-state law.

### 2. Stronger exponential tilt form

For any bounded real slice function X and alpha>0 suppose for all n the stationary skeleton satisfies E exp(alpha sum_(j=0)^(n-1) X(U_(jB)))<=exp(n C). Put M=exp(alpha X/2), K=M P^B M. The moments equal <M1,K^(n-1) M1>. As M is bounded above and away from zero at each finite cutoff, the bounded-vector domination argument of section 1 gives ||K||<=exp(C). Consequently P^B<=exp(C) exp(-alpha X) as a quadratic form by congruence with M^-1. More directly, P^B>=exp(-BaE) E_band implies ||M E_band||^2=||M E_band M||<=exp(C+BaE). For every normalized psi in the band,
    int exp(alpha X) |psi|^2 dmu <= exp(C+BaE).
Chernoff then gives band mass of X>=x at most min(1,exp(C+BaE-alpha x)). For a mixed state use linearity. This is a multiplicative form estimate on the actual spectral band. It does not assert a log-Sobolev inequality or uniform density ratio between arbitrary eigenstates and vacuum.

### 3. Application to actual Wilson spacetime bounds

Stage 53 section 1's heterogeneous upper-orthant estimate is for arbitrary distinct four-dimensional plaquettes, not just one slice. For fixed finite spatial extents and beta take the temporal circumference through multiples of four to infinity, keeping any finite list of times and specified spatial faces fixed and distinct. The physical cyclic orbit law of Stage 27 converges for bounded measurable cylinder products by the positive trace-class transfer and vacuum projection (insert bounded multiplication operators at the specified time separations). The entropy bound B_ent tends to
    1+6 log 2+(1/4) sum_spatial (1/L_i) log(beta/8).
Thus Stage 53's mixed threshold and positive-increment product argument apply to ANY finite list of distinct spacetime spatial faces on the stationary physical path, including any number of distinct skeleton slices. The bound is uniform in the number of specified times after this limit; take the limit separately for each fixed n, then n->infinity at fixed spatial lattice. No independence of slices or interchange with the spatial continuum is assumed.

For a prescribed distinct spatial face set F and thresholds u_p in [0,2], let D={e_p>=u_p for every p in F}. Here e_p=1-s_p. At each of n skeleton times the same set of faces is prescribed, yielding n|F| distinct spacetime faces. Stage 53 gives the repeated-event rate
    R=(7 beta/32) sum_F (u_p-768 B_ent/(7 beta))_+.
By section 1 the actual spectral-band mass is <=min(1,exp(BaE-R)). This is new compared with using Stage 53 at a single time in the vacuum.

For deterministic spatial weights 0<=w_p<=1, W=sum w_p and X=sum w_p e_p, the same Stage 53 exponential-moment proof on the list of n distinct skeleton slices gives
    E exp(alpha sum_j X(U_(jB))) <= exp[n(12 B_ent+1)W], alpha=7 beta/64.
Section 2 yields the actual all-band exponential moment and tail
    int exp(alpha X)|psi|^2 dmu <= exp[(12 B_ent+1)W+BaE],
    Pr_psi(X>=x) <= min(1,exp[(12 B_ent+1)W+BaE-alpha x]).
The calculator may use an upper on W and on B_ent. This holds for arbitrary normalized physical band states and no volume factor for specified local weights. It bounds spatial action on raw slice fields; it does not claim that a gradient-flowed distribution is Wilson. The proof of section 2 also applies to the actual even or odd reducing sectors by restricting the band projection, not by using a signed odd kernel as a Markov kernel.

### 4. Connected large-field clusters in spectral states

The spatial face graph has degree <=12. There are at most 48^(j-1) connected j-face sets through a specified root. For chord threshold delta in (0,2], take u=delta^2/2. For each such set the preceding repeated-event rate is j R1, R1=(7beta/32)(u-768B_ent/(7beta))_+. Union over the specified sets in the spectral state's classical multiplication-event law gives
    Pr_psi(root in bad component of size >=j)
      <= min(1,exp[BaE-j R1+(j-1)log48]).
For anywhere on the spatial torus multiply the uncapped upper by M=3V. This uses the spectral-band bound BEFORE the union, with no global density bound on eigenfunctions. Equivalently a per-slice union followed by a spacetime product estimate would charge the same combinatorial factor per time. Code uses outward log enclosures. If the raw rate is negative it reports the trivial bound, never infers an actual failure of regularity.

For fixed threshold delta>0 and bounded entropy B_ent along the conditional Stage 17 UV scaling, R1 grows linearly in beta and BaE can stay bounded at fixed physical skeleton time. Thus the fixed-root large-field spectral mass is exponentially small in beta; on fixed physical boxes log M=O(beta) and a sufficiently large FIXED cluster size j makes the anywhere upper tend to zero. The same caveats as Stage 17 apply: the running scale is not proved and this is not a bound on all possible weak-field excitations. These estimates are upper bounds for the probability of large raw defects measured in states of bounded energy, not estimates of their energy eigenvalues. In particular no suppression of winding cycles follows simply from absence of large plaquette clusters.

### 5. Connection to Stage 60 and remaining central obstacle

If an actual Stage 60 row witness q_chi obeys q_chi<=q0<1 off a set D, and D is contained in an event with the spectral mass bound m above, then every normalized band vector of parity chi has <psi,P psi><=q0+(1-q0)m. If this is strictly less than exp(-aE), the band in that sector is empty. The same comparison can be formulated for an independently justified row witness at an exact power of P. We do NOT have an estimate proving that the true row witness is bounded below one on the good fields, or that its exceptional set is controlled by the raw large-field events here. The dominant Bernoulli bound remains trivial at weak coupling. A near-flat field can carry global holonomy. Therefore the new theorem supplies one half of a possible relative spectral argument, not the weak-coupling gap.

The central-sector separation is not the whole problem: the even sector, actual nonperturbative scale, renormalized nonzero correlation functions, complete quantum spectral control, and spacetime continuum existence remain open. No novelty or formal verification claim. All analytic arguments, notably inherited chessboard bounds, require independent review. Tests check arithmetic and two-state toy diagnostics, not the actual Wilson spectrum.

Internal references: PROOF.md, PROOF-17.md, PROOF-18.md, PROOF-19.md, PROOF-27.md, PROOF-53.md, PROOF-60.md.


---

## YM-192 — Three-posterior-replica temporal defect moments

Source: [PROOF-192.md](PROOF-192.md), blob `1566de260390a90503a882bc2b9374a1c3f168ed` at baseline. **Candidate increment:** Gaussian augmentation and replicas are known. Check the uniform third-copy conditional moment and energy-weighted application. **Prior art:** open. **Independent proof review:** open.

## Stage 192 — three-posterior-replica temporal tails and actual two-sided random-field control

Scope: actual finite periodic spatial SU(2) Wilson theory with spatial periods >=4, beta>0, exact stationary temporal-gauge Gaussian augmentation of Stages183,191 and invariant physical restriction. Establish a new exponential temporal-defect moment via three posterior replicas, with no spatial entropy or extensive volume factor for specified link sets. Transfer it to the actual two-sided random field in low-energy states and to a good-exterior pair angle of the local posterior. The spatial-defect corollary uses the inherited Stage61 estimate under its separate assumptions. No actual collective lower or continuum mass-gap theorem. Independent analytic review required.

### 1. Three posterior copies and a temporal defect moment

Let xi=sqrt(beta)(U+V)+G be the actual Stage183 augmentation of a stationary bond, with U,V conditionally independent and identically distributed given xi, and G standard Gaussian independent of the original endpoint pair. At fixed xi draw a THIRD independent posterior copy W with the same law pi_xi. Every distinct pair of these copies, together with xi, has precisely the original augmented pair law. In particular
    G_1=xi-sqrt(beta)(U+W), G_2=xi-sqrt(beta)(V+W)
are each standard Gaussian and individually independent of W. They are NOT asserted jointly independent, either unconditionally or given W.

Let F be any deterministic set of m distinct spatial links. Write D_F(U,V)=sum_(e in F)(1-U_e dot V_e), the exact sum of the corresponding temporal plaquette defects in the restored physical path. Then
    beta D_F(U,V)=|G_(1,F)-G_(2,F)|²/2
                <= |G_(1,F)|²+|G_(2,F)|².
Conditional Cauchy-Schwarz given W and the exact Gaussian squared-norm integral give, for every 0<t<1/4,
    E[exp(t beta D_F(U,V))|W]
         <= (1-4t)^(-2m).                             (1)
This uses the independence of EACH G_i from the common third copy, not independence between G_1 and G_2. It is an actual uniform conditional estimate on the three-copy augmentation; it is NOT a uniform conditional bound for the original pair given its own endpoint. With t=1/8 the right side is 4^m. Thus for A={D_F(U,V)>=u m}, 0<u<=2,
    Pr(A|W)<=p=min(1,4^m exp(-beta u m/8)).             (2)
In particular (2) bounds the vacuum probability without the entropy factor of Stage53, at arbitrary finite spatial geometry. No assumption on the unknown ground-state h or a weak-coupling trajectory is used.

For any physical f in L2(mu), write g=Jf, N=||f||², q=<f,(I-P)f>=E|f(U)-g(xi)|². Since W is independent of (U,V) conditional on xi, and A involves only U,V,
    E[1_A |g(xi)|²]
       <= E[1_A |f(W)|²] <= p N.                    (3)
The first inequality is posterior Jensen and the conditional independence; the second is (2) integrated against the third-copy weight. The same reasoning gives the full exponential moment with |g|² in place of its indicator. For the actual endpoint weight a triangle inequality yields
    ||1_A f(U)|| <= sqrt(p N)+sqrt(q),
    E[1_A |f(U)|²] <= min(N,2pN+2q).                  (4)
The identical statement holds for V. The first, sharper square-root form is also valid. These are all-function estimates. In particular for a normalized physical band H_phys=-log(P)/a<=E, the last upper is min(1,2p+2aE). The temporal event lives on the original stationary pair even though its proof uses an auxiliary third copy. No probability in a low-energy state has been identified with the vacuum probability. The additive q in (4) matters; it does not yield small relative energy suppression of an arbitrary exceptional physical gradient.

### 2. Actual two-sided external field

In Stage191's stationary path let U=X_0, U_-=X_-1, U_+=X_1, and let L=xi_-1,R=xi_0 be the two adjacent Gaussian observations. Use H_e=sqrt(beta)(L_e+R_e) for the actual external field coefficient in the LOCAL conditional spatial density
    pi_(L,R)(dU) proportional to exp(beta S_spatial(U)+sum_e H_e dot U_e) Haar(dU).
Its exact realization in the original augmented path is
    H_e=beta(2U_e+U_-,e+U_+,e)+sqrt(beta)(G_-,e+G_+,e).
The two standard noises are independent of the complete original path and of each other. Write D_-=D_F(U_-,U), D_+=D_F(U,U_+). Directly,
    sum_(e in F) H_e dot U_e
       = beta(4m-D_--D_+)+sqrt(beta) Z_F,
    Z_F=sum_(e in F)(G_-,e+G_+,e) dot U_e.
At fixed original path Z_F is centered normal of variance 2m. Hence for every nonnegative integrable weight A of that path, the negative-noise event Z_F<=-sqrt(beta) delta m/2 has weighted probability at most exp(-beta delta² m/16) E A. This is a true uniform conditional Gaussian tail.

For 0<delta<=4 consider the latent-only, gauge-invariant event
    B_F={sum_(e in F)|H_e| <= (4-delta) beta m}.
Since H_e dot U_e<=|H_e|, occurrence of B_F implies
    D_-+D_+-Z_F/sqrt(beta) >=delta m.
Therefore either D_->=delta m/4, D_+>=delta m/4, or Z_F<=-sqrt(beta) delta m/2. For each of the two temporal events apply (4) in the corresponding one-bond marginal, with central U as one endpoint; the additional path variables do not change that marginal. Put
    p_t=min(1,4^m exp(-beta delta m/32)),
    p_g=exp(-beta delta² m/16).
Then for all f,
    E[1_(B_F)|f(U)|²] <= min(N, 4p_t N+4q+p_g N).       (5)
There is no independence assumption on the two defect sums or on the external fields. The union bound suffices. Since B_F is measurable in L,R, conditional Jensen gives the same upper for the weight |E[f(U)|L,R]|². For normalized physical band states the upper is min(1,4p_t+4aE+p_g). At fixed delta>0 this tends to zero when beta->infinity and aE->0, uniformly for specified sets F of any size (once the per-link exponential rate is positive). This statement does not assume a scale law. A union over all possible F or a field-dependent selected F needs a separate counting or energy argument. In particular (5) controls low total external magnitude, not all forms of unfavorable spatial alignment.

### 3. Actual good-exterior pair angle in the two-sided posterior

Choose two distinct spatial links e,j sharing exactly one elementary spatial plaquette. On periods >=4 a pair shares at most one face. At fixed L,R and all other spatial links, absorb the orthogonal shared-face bilinear matrix into one coordinate. The exact conditional pair law has the form
    exp(A dot u+B dot v+beta u dot v),
with A and B including the external fields H and the THREE remaining spatial staples per link (coefficients beta). Their norms are independent of the orthogonal coordinate change. The raw central fields U_e,U_j and original spatial plaquette traces provide, pointwise in the full augmentation, for either link,
    A dot U_e = beta(7-d_- - d_+ - S_e)+sqrt(beta) Z_e
in its original coordinate, where S_e is the sum of defects of the three other spatial faces incident to that link and d_-,d_+ are its two temporal defects. The analogous identity for B is identical in original leaf coordinates. Here Z_e is the scalar noise projection of section2 with m=1. There are exactly three spatial terms because the shared face is omitted. Consequently for 0<delta<=3, |A|<=(7-delta)beta implies at least one of
    d_->=delta/6, d_+>=delta/6,
    S_e>=delta/3,
    Z_e<=-sqrt(beta) delta/3.
Indeed if all these inequalities fail the sum of the two temporal defects, spatial defects and negative noise contribution is strictly less than delta. The noise tail is at most exp(-beta delta²/36) conditionally on the entire original path. The temporal events have bounds from (4) with m=1 and u=delta/6.

For the spatial event alone use the actual stationary spatial-band estimate of Stage61, based on Stage53, with beta>=8 and spatial periods divisible by four. In its notation set
    B_ent=1+6 log 2+(1/4) sum_i L_i^-1 log(beta/8),
    alpha=7 beta/64, C_ent=12 B_ent+1.
For any normalized physical band state H_phys<=E,
    E[1_(S_e>=delta/3)|f(U)|²]
       <= p_s=min(1,exp(aE+3 C_ent-alpha delta/3)).
This invokes the inherited three-spatial-face weighted tail, not a conditional probability at arbitrary fixed exterior. Any certified upper on B_ent is sufficient. Independent review of the inherited result is required. With
    p'_t=min(1,4 exp(-beta delta/48)),
    p'_g=exp(-beta delta²/36),
we obtain, in that physical band, an upper
    p_bad=min(1,4p'_t+4aE+p'_g+p_s)
for the mass of either low-field event; the union of the two has upper min(1,2p_bad). Since the bad exterior event depends only on L,R and the frozen spatial complement of the pair, Jensen transfers the bound also to the conditional mean of f on that exterior. No factor equal to the spatial volume has occurred for this prescribed pair.

On the good exterior both |A|,|B|>(7-delta)beta. For every value of the other free link each conditional one-link field magnitude is at least (6-delta)beta. The true tilted Haar gradient Poincare lower of Stage41 gives lambda=max(3,(6-delta)beta-3). The derivative argument of Stage96 then gives
    rho_good <= min(1,beta/lambda).
For precision, the conditional-mean channel derivative of a Lipschitz test in a unit tangent direction is covariance with beta times a unit linear functional of the other coordinate. Applying the tilted Poincare inequality to both functions bounds its Lipschitz constant by (beta/lambda) times the original Lipschitz constant. The adjoint channel has the same bound. Iterating their positive selfadjoint product and using compact diameter, the spectral theorem and density of centered Lipschitz functions gives the displayed all-L2 maximal correlation upper. Thus the sum of the two conditional heatbath projection deficits has gap >=1-rho_good at each such exterior, by the two-range argument of Stage178. This is a genuine conditional pair lower under a criterion whose failure has an ACTUAL low-energy state-weighted probability bound, not a uniform assertion for every Gaussian field.

### 4. Honest collective limitation

Even as delta is made small and beta grows, the sufficient pair angle above approaches 1/6, and the spatial plaquette conflict degree upper 12 does not give a row sum below one by this estimate. This result is therefore not a Dobrushin or anticommutator proof of collective mixing on the local posterior. The bad-exterior mass estimate is NOT a relative estimate for the exceptional part of an arbitrary conditional heatbath energy. In particular (4)-(5) have additive physical deficit errors and (3) controls a latent conditional mean, not the energy of arbitrary functions of all spatial coordinates at fixed latent field. The favorable-field condition also does not by itself control extended neutral modes. The dependence of the actual latent path measure on spatial volume and beta remains unresolved.

The genuine new probabilistic input is (1)-(2), based on exact three-copy Gaussian conditioning, and the resulting volume-free field-alignment estimates. These do not resolve Stage190's missing blanket variance, the collective weak-coupling Stage176 lower, or the Stage169 independent finite-physical-time contraction. No independent scale relation, continuum existence/reconstruction, all-group extension, novelty claim or formal proof verification is obtained. All six Stage153 global gates remain open. Next seek an actual collective comparison exploiting the joint law of favorable fields and the gauge-invariant spatial directions, rather than sum the present pair-angle estimates. Independent analytic review required.

### 5. Implementation

continuum-three-replica-field-tail.mjs calculates outward exact rational dyadic upper budgets for the temporal moment tail, the two-sided field tail and the good pair criterion, using exp(-x)<=2^-floor(x) for x>=0. For a signed exponent a nonpositive rate is capped at the trivial one. The entropy input for the spatial estimate is supplied, not verified by the program. Materialized probability exponents may be capped at 4096, always weakening an upper. Diagnostics verify the three-copy difference and conditional independence algebra on a finite rational model, spatial pair incidence, and exact rational budgets. They do not integrate the actual Wilson law, evaluate its spectrum or independently verify the analytic proofs.


---

## YM-200 — Full-orbit kinetic kernel and marked loop insertion

Source: [PROOF-200.md](PROOF-200.md), blob `97329c2900faeff516c238c36c04e114f1023360` at baseline. **Candidate increment:** O(4) wire expansion is known; candidate is its two-boundary holonomy factorization and marked insertion bounds, not sphere pairing. **Prior art:** open. **Independent proof review:** open.

## Stage 200 — exact full-orbit loop feature kernel and quantitative diagonal obstruction

Scope: finite periodic spatial SU(2) Wilson theory with spatial periods >=4, beta>=0. Complete the kinetic gauge integration of Stage199, now on the full vertex group (even spatial extents not needed). Derive an absolutely convergent real loop feature expansion with a positive universal reference probability, characterize exactly the maximizers of the diagonal, and bound a local loss of diagonal overlap by marked-loop insertion. The interacting spatial weights and true ground state remain in the physical transfer. The reference loop probability is not the physical vacuum or a positive posterior of the physical pair. Independent analytic review required.

### 1. Full orbit kernel as a quaternion spin integral

Use normalized Haar on every spatial vertex gauge g_x, and write s(q)=Re(q). For raw spatial configurations U,V, define the unnormalized fully averaged kinetic kernel
    Kbar_beta(U,V)=int prod_x dg_x exp[beta sum_(e=(x,y)) s(U_e g_y V_e^-1 g_x^-1)].
This is exactly Stage27's full kinetic projection, before the spatial half weights and the ground-state normalization. Gauge averaging over the two sublattices in either order gives the same integral as completing Stage199. Under the identification of a unit quaternion with a unit vector in R^4 put O_e(q)=U_e q V_e^-1, an orthogonal matrix. The exponent is beta sum g_x dot O_e g_y. On a backwards traversal use O_e^T(q)=U_e^-1 q V_e. At U=V=I the partition Z0=Kbar_beta(I,I)>0 is the ferromagnetic O(4) unit-vector spin integral on the original spatial graph.

### 2. Positive reference expansion and the exact loop features

Expand every exponential into its Taylor series with edge occupation n_e>=0. Regard each of the n_e copies of an edge as a distinct labelled strand, with one endpoint at either vertex. At a vertex of total incident strand degree d, odd moments of uniform S^3 vanish. For d=2k the exact moment tensor is
    int g_(i1)...g_(i_(2k)) dg
      = [4*6*...*(4+2k-2)]^-1 sum_pairings prod_(a,b) delta_(i_a,i_b).
The empty factor for k=0 is one. This identity follows by writing a standard R^4 Gaussian as its independent radial norm times its uniform direction, using the Gaussian pairing formula and radial moment E R^(2k)=4*6*...*(4+2k-2). Thus only even degrees survive, and each choice of vertex pairings connects all strands into disjoint unoriented circuits. Repeated edges, immediate backtracks and multiple traversals are permitted. A loop is a connected circuit of strands, not merely its underlying geometric walk.

Contracting matrix indices along one such circuit gives the trace of the ordered O matrices with transpose on reverse traversal. If U_l,V_l are the respective ordered closed holonomies (same path and base), the product map is q -> U_l q V_l^-1. Its real trace is exactly 4 s(U_l)s(V_l). This follows by expanding the left and right multiplication matrices on the orthonormal basis 1,i,j,k: the identity-identity term has trace four, the linear imaginary terms and each imaginary-imaginary product have trace zero. Changing the orientation or base of a closed circuit preserves both scalar traces.

Let L be a complete occupation/pairing configuration with c(L) circuits and d_x its vertex strand degrees. Put
    W_beta(L)= [prod_e beta^(n_e)/n_e!] *
               [prod_x (4*6*...*(d_x+2))^-1] * 4^c(L).
For d_x=0 the denominator is one. These are nonnegative weights. At identity all the normalized loop traces are one, so their sum is exactly Z0. The expansion at identity is justified by absolute convergence: at the level of Taylor occupations, abs(product of the scalar spin dot powers) <=1, so the sum of absolute integrals is <=exp(beta M). The moment contraction identity at identity has only nonnegative terms, and for arbitrary U,V the absolute value of each trace contraction is bounded by the identity contraction with the same pairings. Therefore the expanded arbitrary-field series is absolutely convergent and all regroupings are justified. At beta=0 it consists just of the empty configuration.

Under the normalized universal probability L_beta with weights W_beta/Z0, define the real gauge-invariant loop feature
    F_L(U)=prod_(l in L) s(U_l).
Then the exact formula is
    Kbar_beta(U,V)/Z0 = E_(L_beta) F_L(U) F_L(V).          (1)
In particular this is a positive semidefinite Gram kernel on the full orbit space. Its pointwise value is strictly positive by the original integral, although individual features or products in (1) may be negative. No positivity of each off-diagonal loop weight is claimed. Each feature is bounded by one; it is invariant under every local gauge transformation without any residual gauge variables. It may transform by a sign under a spatial center seam. The full physical kinetic restriction preserves the common center symmetries.

### 3. Exact diagonal maximum and marked simple-cycle insertion

Equation (1) implies
    0<Kbar_beta(U,U)/Z0=E F_L(U)^2<=1.
For beta>0 equality holds iff every closed holonomy is central (+/-I). One direction is immediate. Conversely any simple closed graph cycle has positive weight as a configuration consisting of one strand on its edges, paired cyclically, with no other strands. If its scalar trace has magnitude less than one this term causes strict loss. If every simple cycle has central holonomy then every closed walk does, by splitting at repeated vertices and removing backtracking, with conjugation of subloops preserving centrality. This includes noncontractible cycles. Central holonomies are not necessarily trivial SU(2) holonomies. Thus the maximum includes center-valued flat adjoint connections, not only the identity.

We quantify this with a positive reference loop insertion, without a total-volume entropy factor. Fix one unoriented simple cycle p of length ell>=3 with distinct vertices and distinct edges. Let N_p count those strand circuits whose underlying walk runs around p exactly once, in either orientation; count each unoriented circuit once. For beta>0 mark one such circuit and remove its strands and their associated vertex pairs, relabelling surviving strands in their original order. This produces a unique unmarked configuration L with two fewer incident strands at each vertex of p. Conversely at every edge of p choose one of n_e+1 insertion slots in its ordered labels, and pair the two new endpoints at each cycle vertex together. This creates one marked circuit; it leaves all other pairings unchanged. These constructions are inverse on marked configurations and unmarked configurations with insertion slots. Edge factorial ratios are cancelled exactly by the n_e+1 slot choices. The moment denominators acquire the factor 4+d_x at each cycle vertex, and the number of circuits increases by one. Summing this weight ratio gives
    E N_p = E R_p(L),
    R_p(L)=4 beta^ell prod_(x in p) (4+d_x)^-1.            (2)
A second distinct marked p-circuit can be retained during deletion of the first because the circuits are disjoint as strands, though they can share graph edges and vertices. Thus the identical counting with one remaining mark gives
    E[N_p(N_p-1)] = E[N_p R_p(L)]
                    <= r_max E N_p, r_max=4(beta/4)^ell.    (3)
These factorial moment identities count marks, not just occupancy of a plaquette in the underlying graph.

At identity permit separate nonnegative edge couplings beta_e for a moment. Positivity of the occupation expansion and the derivative of the original spin integral give E n_e = beta_e E(g_x dot g_y) <= beta_e, since dot products are bounded above by one. Thus E d_x<=6 beta for the degree-six torus. By Jensen twice, first exp(-sum log(4+d_x)) and then concavity of log,
    E R_p >= 4 beta^ell exp[-sum_(x in p) E log(4+d_x)]
            >= 4 beta^ell/(4+6beta)^ell.
The moments are finite, as follows also by increasing the finite couplings slightly in the absolutely convergent generating function. Cauchy-Schwarz for N_p and the indicator of its positive event, together with (3), yields
    Pr(N_p>=1) >= (E N_p)^2/E N_p²
       >= [4 beta^ell/(4+6beta)^ell]/[1+4(beta/4)^ell]
       = c_ell(beta).                                   (4)
All bounds are independent of total volume, even for an arbitrary fixed simple winding cycle (the coefficient then depends on its length). They extend at beta=0 with zero lower. The large-beta plaquette lower is only of order beta^-4; this is a sufficient probability lower, not its true asymptotic.

Whenever N_p>=1 the product F_L(U)^2 is at most s(U_p)^2 since all other factors are in [0,1]. Consequently
    Kbar_beta(U,U)/Z0 <= 1-c_ell(beta)[1-s(U_p)^2].         (5)
For an elementary spatial plaquette ell=4 this is a local, volume-independent quantitative nonconstant-diagonal certificate after completing the gauge average. It measures the adjoint curvature, insensitive to a center sign. It does NOT control the normalized transfer spectral gap.

### 4. Exact collective second variation at the maximal diagonal

For a fixed finite graph let U_e(t)=exp(t a_e) with a_e imaginary quaternions, and for an oriented circuit let j_l(a) be the sum of its signed link generators with multiplicity. At identity the holonomy first derivative is j_l, and unit length implies s(U_l(t))=1-t²|j_l|²/2+O(t³) at each fixed circuit. Hence the second derivative of F_L(U(t))² at zero is -2 sum_l |j_l(a)|², with zero first derivative. Termwise differentiation is justified at fixed finite geometry: the first two derivatives are bounded by a constant depending on a times a polynomial of total strand count (of degree at most two); all its moments under L_beta are finite by the generating-function argument above. Thus
    -d²/dt² log Kbar_beta(U(t),U(t))|0 = 2 E sum_l |j_l(a)|².
In particular retaining all elementary plaquette circuits and using (2) gives the lower
    -d²/dt² log Kbar_beta(U(t),U(t))|0
       >= [8 beta^4/(4+6beta)^4] sum_(p spatial) |(d_1 a)_p|².     (6)
The elementary circuits are counted without double counting, one unoriented plaquette per geometric face. This is the curvature of the exact fully averaged kinetic DIAGONAL, not of the normalized physical transfer or its interacting ground state. It has a curl lower, not a local transverse mass lower. No spatial-uniform control of long-wavelength neutral excitations follows; even the discrete curl lower vanishes on harmonic and gradient modes.

### 5. Relation to the actual neutral physical spectrum

The interacting physical transfer kernel is w(U)w(V) Kbar_beta(U,V) on orbit reference measure, with normalization by its true maximal eigenvalue and positive ground-state transform as Stage27. Formula (1) gives a genuine gauge-invariant feature factorization for this bare operator, retaining w and h. For example in its stationary pair density the factors b(U)b(V) multiply (1). But F_L(U) F_L(V) can be negative, so the universal positive probability L_beta is NOT a conditional mixing probability for the original interacting endpoints. It is not legitimate to sample L by reweighting with a signed product and then apply conditional independence or probability inequalities to it. The diagonal reweighting F_L(U)^2 is positive but is a DIFFERENT law, not the physical pair. The diagonal maximum and curvature (5)-(6) cannot be interpreted as a Poincare lower for the physical quotient or as a bound on its second eigenvalue.

The new exact feature representation and insertion bounds are useful for assessing a fully gauge-integrated blocking or positive comparison. The outstanding requirement is an independent collective estimate for the actual gauge-invariant physical operator with the spatial interactions and vacuum intact. No Stage169 physical-time contraction, Stage183 collective weighted Poincare estimate, independent scale relation, continuum existence/reconstruction, all-group extension, novelty claim or formal proof verification is obtained. All six Stage153 continuum gates remain open. Independent analytic review required.

### 6. Implementation

continuum-full-orbit-loop-kernel.mjs computes exact rational coefficients for (2)-(5). Diagnostics check the quaternion left/right trace identity, sphere moment pairing normalization, insertion factorial and moment denominators, and periodic simple plaquette geometry. They do not sample the infinite strand ensemble, integrate the actual Wilson measure, compute physical spectra or independently verify the analytic proofs.


---

## YM-208 — Bare coarse paths: near-Haar entrance versus full-band blindness

Source: [PROOF-208.md](PROOF-208.md), blob `06b60fcdc613fcc93feb90b0e84a172eda52a909` at baseline. **Candidate increment:** Compare with perimeter renormalization and blocking literature; the candidate is the simultaneous quantitative physical-channel obstruction. **Prior art:** open. **Independent proof review:** open.

## Stage 208 — exact finite-box Haar entrance and spectral blindness of bare straight-path blocking

Scope: actual isotropic SU(2) Wilson theory on compatible finite periodic four-dimensional tori, or finite windows of the stationary restored physical path of Stage35. Block factor b>=4, periodic extents multiples of b with at least two blocks per periodic axis (at least five for the Stage16 map). Extend the independent-private-link convolution results of Stages103--104 to the ENTIRE selected four-dimensional straight-path observation. Obtain actual finite-coarse-box entrance into a small interaction-norm ball and quantify the loss of overlap with fine low-energy states. These are complementary results about the SAME blocking, not a proof of a uniform thermodynamic RG entrance or a physical gap. Independent analytic review required.

### 1. Simultaneous private reservoir for the full straight-path map

Use the exact Stage13 coarse link V_e, the product of b original links along its straight oriented path. Select any finite deterministic collection I of K distinct coarse links, spatial or temporal. In each path select the b-2 links at longitudinal bases k=1,...,b-2, omitting its first and last links. Denote the union of selected fine links by F. Each selected link is private to its own coarse path, and no two selected links share any elementary four-dimensional plaquette.

To verify the last assertion, two parallel selected links in the same plaquette would be on different parallel lines separated by one unit in a transverse coordinate. All coarse-path transverse coordinates are multiples of b, so this is impossible, including periodic seams. Different orientations in the same elementary plaquette share a vertex. Intersections of coordinate lines through coarse grid sites in different directions can occur only at a coarse grid vertex. No selected interior link has such a vertex as an endpoint. This proves the independent-set property even when many coarse paths meet at a common coarse vertex. The orientation of a temporal path is treated exactly like a spatial path in the full restored Wilson probability. On a stationary finite window take both outer raw endpoint slices strictly outside the selected coarse paths. Then the vacuum boundary factors in Stage35 are independent of every selected variable.

Condition on the entire fine exterior Z=all links outside F. The original Wilson density gives independent tilted normalized Haar laws for the selected links, with field magnitudes <=6 beta (six four-dimensional plaquettes per fine link). For each coarse path, its conditional product is a translate of a convolution of b-2 central tilted Haar kernels. This is precisely the Stage103 character argument with arbitrary fixed mode factors and endpoint orientations. Different coarse products are independent GIVEN Z, because they use disjoint selected variables and all other factors are fixed. This is not a claim that the unconditional coarse links are independent.

Write sigma for normalized SU(2) Haar, and
    u=exp[-(b-2)/(4beta+2)], eps=(1+u)/(1-u)^3-1,
with u=eps=0 by the exact independent Haar law at beta=0. By Stages103--104 the conditional one-path density rho_e satisfies
    ||rho_e-1||_infinity<=eps,   int |rho_e-1|² d sigma <=s(u²),
where s(v)=(1+v)/(1-v)^3-1. Thus the joint conditional density relative to sigma^K satisfies
    rho_Z=prod_(e in I) rho_e,
    (1-eps)^K<=rho_Z<=(1+eps)^K   (when eps<1),
    int |rho_Z-1|² d sigma^K <=[1+s(u²)]^K-1.              (1)
All constants are independent of the surrounding fine volume and exterior for specified b,K. In particular the density bounds survive averaging over the exterior, or conditioning on arbitrary information measurable in the exterior. All unselected coarse path products are exterior measurable; this includes conditional laws given all other coarse links. No mixing or vacuum hypothesis is used.

### 2. A finite-coarse-volume interaction entrance

For 0<=u<=1/2 the explicit expression s(u)=(4u-3u²+u³)/(1-u)^3 is at most 32u. Assume 32K u<=1/2. Then eps<=1/2 and the log of the actual marginal density on these K coarse links relative to product Haar is pointwise bounded in absolute value by 2K eps<=64K u, using -log(1-eps)<=2eps. This holds for any selected subset. For a COMPLETE finite coarse periodic lattice (K all its links) the normalized marginal is continuous, positive and gauge invariant by Stage13. Declare a single interaction on the full support I, Phi_I=log rho, with all other interactions zero. It is an allowed, possibly nonlocal, interaction representation in the Stage16 norm. Therefore
    ||Phi||_4 <= 4^K * 64 K exp[-(b-2)/(4beta+2)].          (2)
In particular if d=floor((b-2)/(4beta+2)) obeys
    d >= 11 + ceil(log2 K) + 2K,
then u<=2^-d, 32K u<=1/2 and (2) is <=1/32. This is actual finite-box entrance, at ANY beta with sufficiently large b. It can be followed by the Stage16 exact map if its coarse geometry assumptions hold. No analyticity in the bare beta or perturbative expansion is needed for (2).

The support in (2) is the WHOLE coarse torus. This entrance has no uniformity as the number of coarse links tends to infinity at fixed b,beta. The single-site conditional densities being near Haar in (1) do NOT by themselves establish a small influence ROW SUM or a summable local interaction norm on growing coarse lattices. The common fine exterior can correlate arbitrarily many weakly biased outputs. The factor 4^K makes this distinction explicit. This is not the Stage153 uniform infrared entrance gate.

### 3. Actual loss of fine physical spectral information

Work now on the stationary restored path of Stage35, with coarse times integer multiples of b. Let Y denote the entire chosen finite collection of K bare coarse spatial and temporal path products, including paths through time zero. Fix an interval containing their paths with extra fine endpoint slices. The complete fine spatial slice at time 1 is measurable in the exterior Z of section1: selected SPATIAL links lie only on coarse time slices, and selected temporal links are not spatial links. This remains true if time 1 is between the observed coarse times. If necessary enlarge the stationary finite window to include time 1. For a centered normalized physical function f of a fine slice, f(X_1) is thus exterior measurable.

Set A_K=(1-eps)^K and X_K=[1+s(u²)]^K-1. For any centered square-integrable g(Y), subtract its product-Haar mean g_H. By (1), Var(g(Y))>=A_K Var_H(g) and |E[g(Y)-g_H|Z]|<=sqrt(X_K) sqrt(Var_H(g)). Centering the conditional mean by its actual expectation decreases its squared norm. Hence
    ||E[g(Y)|Z]||² <= (X_K/A_K) ||g(Y)||².
This is the Stage104 density argument applied to open, covariant paths on the full spacetime window. The conclusion holds for all functions of Y, so also for the gauge-invariant ones. By adjoint duality the reverse conditional channel, from centered exterior functions to Y, has the same norm bound. It is valid for arbitrary correlated exterior and does not assume Y itself is Markov.

Under 32K u<=1/2, A_K>=1-K eps>=1/2 and 32K u²<=1/2. Using s(u²)<=32u² and exp(t)-1<=2t for 0<=t<=1/2 yields
    X_K<=64K u²,
    ||E[f(X_1)|Y]||² <= v :=min(1,128K u²).              (3)
Outside that sufficient regime use v=1. The actual physical Markov path has
    ||f(X_0)-f(X_1)||²=2 q_f,  q_f=<f,(I-P)f>.
Thus for any centered unit f, conditional expectation contraction and triangle give
    ||E[f(X_0)|Y]|| <= sqrt(2q_f)+sqrt(v),
    E Var(f(X_0)|Y)>=1-min(1,(sqrt(2q_f)+sqrt(v))²).       (4)
In particular on a normalized physical band H_phys<=E, q_f<=aE, so the squared observed norm is <=min(1,4aE+2v). This is an upper on information retained about EVERY possible centered state in the band, not a gap bound excluding the band. It uses no relative observability assumption. If no such centered states exist, the assertion is vacuous.

For a fixed coarse physical box with K bounded, b comparable to a^-1, and the hypothetical independently established Stage17 scaling, u tends to zero much faster than any power of a, and the upper in (4) tends to zero for bounded physical E. In that regime bare straight-path coarse variables become almost Haar while becoming almost orthogonal to any surviving finite-energy centered fine state. The same statements hold under the simpler conditions b/beta->infinity, K u->0, aE->0, without specifying a scale law. This is a quantitative obstruction to interpreting finite-box Haar entrance alone as physical infrared mixing: the private fine-link noise erases information, including neutral information. It is NOT a proof of existence of any light physical state or failure of the actual mass gap. In particular one cannot infer a mass bound from (2) merely because the coarse marginal is trivial.

If an independent Stage154 relative posterior observability bound D <f,(I-P^b)f> with uniform D were proved for this SAME finite observation, (4) would give a conditional spectral bridge: for a normalized centered f, q_f<=q_b=<f,(I-P^b)f>, so 1<=D q_b+4q_b+2v. For v<1/2 this implies q_b>=(1-2v)/(D+4). But that observability bound is exactly the missing input; it is not supplied by the private-path argument. This emphasizes, rather than solves, the collective obstacle.

### 4. Decision for the new RG route

The finite-volume entrance and blindness estimates are actual properties of the Wilson law, obtained by combining the earlier private-path convolution with four-dimensional simultaneous geometry. They do not prove a thermodynamic uniform interaction entrance or an independent collective contraction. A successful physical blocking needs variables not erased by independent short-distance fluctuations: e.g. extended smeared or renormalized gauge-invariant observables plus a proof of relative low-band observability and an actual coarse-law estimate. The long-flow and collective covariance obstacles of Stages159--164 remain. One cannot infer those properties merely by replacing the bare paths with a normalized average. No independent scale law, physical mass gap, continuum reconstruction, all-group extension, novelty claim or formal proof verification is obtained. All six Stage206 gates remain open. Next research should specify a genuinely different physical-scale observation and prove the needed retention estimate before asserting an RG entrance is physical.

### 5. Implementation

continuum-rg-private-path-noise.mjs checks finite four-dimensional periodic geometry, product-density arithmetic and conservative rational budgets. Uses dyadic bounds u<=2^-floor(x), materialization cap 4096 for numeric upper, symbolic entrance threshold for (2). The computed finite-torus entrance assumes K includes the entire coarse periodic torus; Stage16 additionally requires appropriate geometry. No actual Wilson integration, numerical physical spectrum or independent proof verification.


---

## YM-216 — Neutral winding reconstruction with curvature anchors and band innovations

Source: [PROOF-216.md](PROOF-216.md), blob `12564d3ec3519ef4a91d26b9fb64de1b1bfccd76` at baseline. **Candidate increment:** Trace invariants are known. Check the actual Wilson weighted winding-innovation estimate. **Prior art:** open. **Independent proof review:** open.

## Stage 216 — neutral winding reconstruction from curvature anchors and its actual spectral innovation bound

Scope: actual finite periodic spatial SU(2) Wilson theory with spatial periods >=4, beta>=0, stationary restored Euclidean path of Stages27/35, positive normalized physical transfer P. Use two elementary curvature anchors at a common vertex and one straight z winding. Show that center-even global winding information is encoded exactly by a finite collection of zero-net-winding dressed loops when the anchors are nondegenerate. Bound the degeneracy in the actual conditional Wilson measure and physical spectral states; then use Stage104 to control the ENTIRE neutral innovation of these dressed observables. This does not control the remaining interacting anchor/exterior sector, a gradient-flowed holonomy, or the full physical gap. Independent analytic review required.

### 1. Geometric identity: neutral holonomy from conjugated local curvatures

Take a common base vertex o, A the positively oriented xy elementary plaquette there, B the xz plaquette there, W the straight positive z winding at that vertex. Put Q_1=A, Q_2=B, Q_3=AB. All transform by simultaneous conjugation at o. Write Q_i=a_i+u_i, u_i imaginary, and U the real 3 by 3 matrix with columns u_i. If v=Im A, w=Im B then
    u_3=a_1 w+a_2 v+v cross w,
    det U=|v cross w|².
Thus G=U^T U is positive definite if v,w are not parallel, with det G=|v cross w|^4. G_ij=a_i a_j-s(Q_i Q_j), where s is the real quaternion coordinate. These are local curvature trace products based at o, including Q_i Q_j possibly with repeated edges. Let R=Ad_W in SO(3). Define the nine dressed traces
    D_ij=s(Q_i W Q_j W^-1).
The closed walk has zero net winding; it need not have contractible geometric support, because it traverses W and its inverse. Its trace is invariant under every local gauge and every center seam transformation. The anchors are also center even. Then
    K_ij=a_i a_j-D_ij = u_i dot R u_j,
    K=U^T R U.
When det G>0,
    tr(G^-1 K)=tr R,
    s(W)^2=[1+tr(G^-1 K)]/4.                         (1)
The second equality follows from the quaternion conjugation rotation formula tr Ad_W=4s(W)^2-1. Moreover at fixed actual A,B the entire rotation R is recovered by (U^T)^-1 K U^-1. SU(2)->SO(3) is the double cover, so W is determined up to its center sign. Consequently with A,B retained, all measurable functions of W invariant under W->-W are exactly measurable from the nine D_ij outside degeneracy. This is also true for joint physical functions of (A,B,W) even under W->-W, including arbitrary dependence on the retained anchors. One need not choose a sign or a global color gauge. The observable s(W)^2 itself is reconstructed using only gauge-invariant traces in (1). The identity is not a classification of arbitrary global holonomies, and it does not make the dressed loops local in support.

### 2. Actual Wilson anti-degeneracy, including arbitrary exterior

Use periods >=4, and coordinate o=(0,0,0). In A leave free its opposite parallel x edge at (0,1,0); in B leave free its opposite parallel x edge at (0,0,1). The two edges do not share a spatial plaquette: two distinct parallel x edges in the same elementary face must differ by one unit in exactly one transverse direction, whereas these differ in both y and z. Neither selected edge is in the other's anchor face. Condition on the complete exterior Z of the central spatial slice in the actual stationary restored three-slice law (both neighboring slices and temporal links), and on all other central links. Each selected variable is then independent tilted Haar on S³ with field magnitude <=6 beta. The exact conditional density of each anchor quaternion A,B relative to Haar is consequently <=D_beta=16(1+6beta)^2, by the one-link estimate of Stage164 and invariance under the fixed left/right translations and inversion mapping the free link to the plaquette. This upper is pointwise for all exteriors; no assumption on alignment of other fields is needed. The two anchor quaternions are conditionally independent here.

For uniform Haar on S³, the orthogonal projection onto ANY real two-dimensional plane has uniform density on the unit disk. For example represent a uniform sphere point as a standard four-dimensional Gaussian divided by its norm. The squared length of two specified coordinates is the ratio of two independent chi-square(2) variables to their sum, hence uniform on [0,1] by an elementary change of variables in the independent exponential densities. The projected angle is uniform and independent of that length, by rotation invariance. Thus probability of projected norm <=sqrt(eta) is exactly eta for 0<=eta<=1.

Let B_eta={|Im A cross Im B|<=eta}, 0<eta<=1. If |Im A|<=sqrt(eta), this implies the projected norm of A onto a fixed two-plane of imaginary directions is <=sqrt(eta), with conditional probability <=D_beta eta. Otherwise B_eta implies the projection of Im B onto the two-plane perpendicular to Im A has norm <=sqrt(eta), since |v cross w|=|v| times this projected norm. Given A and the revealed exterior, the conditional density upper for B remains D_beta by the independent selected-link law. Hence
    Pr(B_eta | Z) <= p_eta=min(1,2D_beta eta).             (2)
We have integrated the additional central reveal by the tower property. This is an actual all-exterior estimate uniform in surrounding volume, not an auxiliary Haar model of the physical fields. It implies degeneracy at eta=0 is null. It also shows why the exactly commuting classical minima of Stage215 have degenerate anchors; a noisy actual slice is a distinct statistical object. Equation (2) is not a probability bound for anchors evaluated AFTER spatial gradient flow.

For the physical transfer P, B_eta is a gauge-invariant slice event. The uniform exterior bound gives P1_B<=p_eta. By reversibility and 2|fg|<=|f|²+|g|², the positive compression 1_B P 1_B has norm <=p_eta. Let E_r=1_[r,1](P), 0<r<=1. Since P>=r E_r,
    ||1_B E_r||² <= min(1,p_eta/r).                     (3)
This is uniform over all normalized actual physical band states, not only the vacuum, and uses no spectral gap. In an energy band H_phys<=E at lattice spacing a, take r=exp(-aE).

### 3. Regularized formula and quantitative multiplication error

For tau>0 define the globally continuous, gauge-invariant estimator
    F_tau=clip_[0,1] [(1+tr((G+tau I)^-1 K))/4].
All matrix entries are the traces in section1; no new random variables are introduced. G is positive semidefinite even at degeneracy and the regularized inverse exists everywhere. On the complement of B_eta, det G>eta^4 and tr G<=3, since each imaginary quaternion has norm <=1. Each of the two largest eigenvalues of G is <=3, so lambda_min(G)>=eta^4/9. Set T_tau=U(G+tau I)^-1 U^T; it is positive with eigenvalues lambda_i/(lambda_i+tau) in (0,1). Therefore
    |tr R-tr((G+tau I)^-1 K)|
       = |tr R(I-T_tau)| <= tr(I-T_tau) <=27 tau/eta^4.
The trace inequality uses orthogonality of R and positivity of I-T_tau. Clipping cannot increase the error to the true s(W)^2 in [0,1]. Consequently for every normalized f in the actual band E_r,
    ||(F_tau-s(W)^2)f||²
       <= min(1, min(1,27 tau/(4 eta^4))² + p_eta/r).    (4)
This is an actual band-uniform multiplication estimate. For example eta=beta^-3, tau=beta^-16 at beta->infinity and r bounded away from zero gives a vanishing sufficient error (D_beta is O(beta²)). No coupling to a physical cutoff is needed for this example. The exact formula can reconstruct all three-dimensional rotation information conditional on nondegenerate anchors; (4) quantifies the scalar neutral trace only. This is neither a stable continuum definition of the flowed holonomy nor a low-energy reconstruction of arbitrary physical states.

### 4. Exact dressed-winding innovation is spectrally suppressed

Now retain A,B as central data Y, and select all z links of the straight winding at o EXCEPT its first link. There are Lz-1 selected links, pairwise conflict independent because they lie on the same longitudinal line. Neither anchor uses any of these links: the only anchor z link on that winding is the first, which is not selected. This selection is different from the one used for (2); independence between the two selection procedures is not required.

Condition on both neighboring slices, intervening temporal links and all central links outside these selected z links. The actual conditional winding law is a left translate of a convolution of Lz-1 central tilted Haar laws with fields <=6 beta, by Stage103. Its uniform density deviation and L2 square deviation from Haar are bounded respectively by
    s0(u)=(1+u)/(1-u)^3-1,
    s0(u²),
    u=exp[-(Lz-1)/(4 beta+2)]
(with u=0 in the exactly independent beta=0 case). Apply Stage104's conditional innovation estimate with Y=(A,B), which is measurable in the revealed exterior. The sigma algebra of (A,B) is stable under local gauge action, so the conditional projections preserve physical observables. The estimate applies to every square-integrable physical g=g(A,B,W) with E[g|A,B]=0:
    ||P g||² <= v ||g||²,
    v=min(1,s0(u²)/(1-s0(u))) if s0(u)<1, and v=1 otherwise.
If u<=1/64, the elementary s0(x)<=32x for 0<=x<=1/2 gives
    v<=min(1,64 u²).                                    (5)
For clarity, the conditional mean of a function after subtracting its Haar winding mean is bounded by the conditional L2 density deviation. Its squared L2 norm is compared to the actual innovation norm using the conditional density lower. Centering again given Y does not increase this estimate, and the exterior includes the next physical slice. The whole-space bound is therefore not a sum over separately selected holonomy traces.

Let J be the difference of the nested orthogonal conditional projections on the physical Hilbert space onto sigma(A,B,D_ij) and sigma(A,B). By section1, the enlarged sigma algebra coincides almost surely with the one generated by A,B,Ad_W. Thus J is the projection onto the entire additional center-even winding innovation relative to these anchors. It is a subspace of the innovations just considered. Since P is positive and selfadjoint, P²>=r² E_r; (5) yields
    ||J E_r||² <= min(1,v/r²).                           (6)
All quantum states in the band, including arbitrary superpositions, are covered. At Lz/beta->infinity and r bounded away from zero this goes to zero. This statement remains true if one considers only gauge-invariant traces of the anchors and dressed loops as a smaller family, provided the innovation is taken relative to the FULL retained A,B sigma algebra used here. It does not assert that every conditional projection on a smaller selected trace family has the same error when its conditioning data are changed.

Equations (1) and (6) exhibit the distinction between geometric and spectral completeness: the nine center-even loops recover the neutral bare winding exactly in the nondegenerate sector, yet the entire extra winding information, conditional on the anchors, has a small physical low-band overlap. The long spatial support in the conjugating winding is essential, and the original Wilson private-link noise still enters. The local anchors, and all other degrees of freedom outside the selected winding observation, are not controlled by (6). In particular no suppression of actual smoothed holonomies or of the basin of the Stage215 classical minima is inferred.

### 5. Scope and decision

This is an exact algebraic reconstruction and actual quantum spectral innovation estimate, not a further classical saddle classification. It shows concretely that retaining winding data or encoding it using zero-net-winding loops does not alone give a physical coarse variable retaining the entire low-energy band. Even an exactly recoverable geometric datum can have almost no extra physical low-energy information beyond its anchors. On the classical commuting flux configurations the frame degenerates; their possible long-flow statistical weight requires separate control and is not ruled out by the raw estimate (2).

The required independent collective weak-coupling bound on the actual neutral transfer is still missing. We have not proved uniform physical-scale flow regularization, retention of the entire physical band, an independent cutoff law, or continuum existence. All six Stage206 gates remain open. No novelty or formal proof verification claim. Independent review required, including inherited Stage104 and Stage164. Further isolated holonomy identities without a collective physical mechanism should not be treated as progress toward closure of the gap.

### 6. Implementation

continuum-neutral-holonomy-anchor.mjs evaluates safe rational versions of (2)-(6) with supplied r, eta, tau; the exponential u is bounded by 2^-floor((Lz-1)/(4beta+2)), with a materialization cap that only weakens the bound. The diagnostics independently compute the Gram reconstruction from rational unit quaternion examples, compare the regularized formula, and check private-link geometry on periodic lattices. They are algebraic checks, not actual Wilson integrations, spectral computations, or independent analytic proof verification.


---

## YM-218 — Nested shifted-cell observation and relative physical observability

Source: [PROOF-218.md](PROOF-218.md), blob `60192cd2bde35174346eac7743b8c1488088ad6a` at baseline. **Candidate increment:** Conditional expectation, Schur/Gram spectra and exact blocking are standard. Candidate: specific geometry and base-scale error independent of coarse block side. **Prior art:** open. **Independent proof review:** open.

## Stage 218 — nested stepped cell skeleton with base-scale relative observability

Scope: actual finite periodic SU(2) Wilson theory and stationary restored path of Stage35. Fix an even base block side b>=4, h=b/2. For each B multiple of b use compatible periodic spatial extents multiples of B, at least two blocks per axis, and an even number of base blocks in x. Finite cyclic time has length a multiple of B, at least two periods. Construct exactly nested retained skeletons when B divides D, with O(1/B) retained link fraction and an observation error still controlled by the ORIGINAL base b rather than B. This is a path-specific discarded-sector estimate, not the collective retained correlation or a continuum gap. Independent analytic review required.

### 1. Group the original cells, not guessed effective interactions

Use precisely the Stage217 base closed cells: spatial base cubes C of side b, x-block parity even or odd, with temporal intervals [nb,(n+1)b] for even and [nb+h,(n+1)b+h] for odd. Every fine link belongs to at least one closed cell. Here membership means the whole link is contained in the closed cell, including shared boundary links. The Stage217 retained links are exactly the links belonging to more than one such cell. Every elementary plaquette lies in at least one closed cell. For a face on a spatial interface, its time interval fits in some cell of either adjacent column; for a face not on a spatial interface its unique spatial column and its cut times give a cell containing it. These assertions follow from integer time coordinates and cuts, which cannot occur strictly inside a unit time interval. The corresponding statements at seams use periodic lifts. No face is split between cells in a way that lacks a common closed cell.

For a new scale B, merge base cells within aligned spatial cubes of side B into the following disjoint groups of base cells, indexed by spatial supercube and integer n:
* A long group n includes the even-column cells whose time intervals partition [nB,(n+1)B] and odd-column cells whose time intervals partition [nB+h,(n+1)B-h].
* A short group n includes the odd-column cells on [nB-h,nB+h].
When B=b the odd part of the long group is empty and the groups reduce to the individual original cells (since the spatial supercube is then one base cube). For larger B the long group has stepped temporal ends, and short groups fill the steps. A group can be disconnected; no connectivity or single-component mixing is assumed.

Label each base cell by its unique group. Let I_B retain exactly those fine links whose incident closed base cells have at least TWO different group labels. Each other link is deleted in the unique group to which its incident base cells belong. This definition is entirely combinatorial, including boundaries, and does not rely on an arbitrary drawing of the steps. Because each fine face belongs to at least one common base cell for all its edges, all deleted edges of that face belong to the same group. Thus conditional on I_B the original Wilson density factors into independent group integrals over deleted variables, together with the original plaquettes having no deleted variables. Each group uses only retained links of its original affected plaquettes. The factorization is in the conditional law, not in the marginal of the retained links. On finite stationary windows the original endpoint vacuum factors must be fixed or outside integrated groups as in Stage217.

### 2. Exact nesting and retained size

For b<=B<=D with B dividing D, align spatial supercubes and temporal origins. Every B spatial supercube belongs to one D spatial supercube. Every B-long group belongs to the corresponding D-long group: its even part lies in that D interval and its odd part avoids the short D ends. A B-short group at nB is a D-short group constituent if nB is a multiple of D, and otherwise belongs to the containing D-long group. This proves that the D labels are a coarsening of B labels, so I_D is a subset of I_B. The retained sigma algebras are nested, including their gauge-invariant restrictions. Fubini applied to the original positive Wilson integrals gives the exact larger-scale marginal by integrating the additional retained variables. There is no assumption of a contractive effective action or independence of the intermediate skeleton.

For a full compatible periodic lattice count a covering of all retained edges:
1. Links on spatial supercube interfaces occupy fraction at most 3/B of all raw link orientations (spatial tangential edges require one of two transverse coordinates on a supergrid plane; temporal edges require one of three spatial coordinates there).
2. Spatial links at times nB, nB-h, nB+h occupy fraction at most 3/B, using the upper even if some times coincide at B=b. These include the ordinary temporal cuts of all long and short groups.
3. At other times links across different group labels inside a spatial supercube can occur only on a base spatial interface within a transition band [nB-h,nB+h]. Outside these bands all base columns have the same long temporal label, including across base cuts which are no longer retained. Within such bands the fraction of base interface links at each time and orientation is at most 3/b, and at most b+1 time bases per B are in the band (this also bounds temporal link bases whose intervals are in the band). Thus the additional fraction is at most 3(b+1)/(b B).
Every retained link is in this cover: distinct spatial supercubes give case1, distinct temporal labels within a base column can meet only at a group cut and give case2, and distinct labels in different base columns within one spatial supercube give case3 if not already covered. Consequently
    |I_B|/(4 V4) <= min(1, (6+3(b+1)/b)/B) <= min(1,10/B).
At B=b the exact Stage217 fraction is 1-(1-1/b)^3. This is an upper not an exact formula at general B. The total fine degrees on the faces per coarse cell still grow; a small retained fraction is not a finite number of renormalized variables per physical box.

The observation is gauge equivariant, invariant as a graph under time reflection t->-t (which exchanges long n with long -n-1 and short n with short -n) and period B. Coordinate winding loops on spatial supergrid intersections are retained at every fine time, as are boundary plaquettes; the representative global toron and flux tests of Stage217 remain available. For gauge-invariant observations use the same nonsingular forest trace description or invariant functions of the raw graph. No complete physical configuration reconstruction from one retained slice is claimed.

### 3. Base-scale error at a much larger observation window

The important point is that the short transition duration h is FIXED at the original base scale even when B is enlarged. Work on the actual stationary restored path. In the retained positive window [0,B], including its internal temporal links, call the retained data Y_B^+. At time h, the odd-column cuts at h are retained wherever their incident groups differ (short 0 versus long 0), and every missing spatial link belongs to long group 0 of its spatial supercube. In particular at the ends of the interval [0,B], no spatial link is deleted as a member of long group 0: for even columns both times are cuts, and for odd columns both times are inside the corresponding short groups, not long 0. Interface links belonging to multiple group labels are retained by definition. Every hidden long-0 cell is contained in [0,B] and its full affected-plaquette boundary is inside that window. This also covers the base case B=b.

Enlarge to a full stationary window with original endpoint slices strictly outside [0,B]. Reveal W, all its fine variables except those deleted links assigned to the long groups 0. The complete fine X_0 is W-measurable by the preceding geometry. Conditional on W, the joint law of the hidden long-0 groups factors exactly by original Wilson weights, and depends on W only through the group boundaries in Y_B^+. All other spatial links at time h are either retained or belong to one of these hidden groups. Therefore for a physical L2 function f,
    E[f(X_h)|W]=E[f(X_h)|Y_B^+],
and the corresponding second-moment identity holds. The equality follows from the tower property and the exact boundary integrals; the true vacuum endpoint factors are outside the integrated groups. By conditional variance minimization and reversibility,
    E Var(f(X_h)|Y_B^+) <= E Var(f(X_h)|X_0)
                         = <f,(I-P^(2h))f>
                         = <f,(I-P^b)f>.                      (1)
This is the base-scale observation estimate for an arbitrarily large B. It does NOT multiply by the number or size of the merged groups. It applies to all physical functions, including arbitrary center sectors. The same argument for the central time zero uses short groups 0 with temporal extent [-h,h], contained in the retained symmetric window [-h,h]. Revealing everything except those groups makes X_h measurable. All missing spatial links at time zero are assigned to those short groups. This gives
    E Var(f(X_0)|Y_B^sym) <= <f,(I-P^b)f>.                  (2)
In (2), Y_B^sym is the retained observation on [-h,h], not the full [0,B] window. Neither argument says that the complete X_0 is retained. The essential operation is revealing outside a selected union of hidden groups for the conditional law, not including that extra revealed data in the final observation.

For W_B=L2 of invariant Y_B^+ functions in its ordinary path probability, let J_B F=E[F|X_0] in the full physical stationary space. Use (1), the exact norm of f(X_0)-f(X_h), and conditional expectation optimality as Stage217:
    0 <= I-J_B J_B* <= 6 (I-P^b).                          (3)
In particular the bound on squared reconstruction error for any normalized physical band H<=E is min(1,6 b a E), INDEPENDENT of B. Constants are preserved. No commutation of the conditional channel with P is assumed. The proof does not need a weak-coupling estimate or a uniform gap.

### 4. Reflected correlation and what remains

Reflection and shift by B preserve the observation pattern. The exact full-slice splitting gives T_(B,k)=J_B* P^(kB) J_B as the positive correlation operator between the reflected window [-B,0] and its translate [kB,(k+1)B], k>=1, with no coarse Markov assumption. Congruence of (3) and equality of the nonzero Gram spectra as Stage169 give
    0 <= P^(kB)-P^(kB/2) J_B J_B* P^(kB/2)
          <= 6 P^(kB)(I-P^b).
In fact the scalar upper has the additional factor b/B: for 0<=r<=1 and integer B/b, put u=r^b. Then r^(kB)(1-r^b)=u^(k B/b)(1-u)<=1/(1+k B/b). Thus the ordered eigenvalue error (including centered levels and multiplicities) is at most
    min(1,6/(1+k B/b)).                                  (4)
The calculator's basic reported upper 6/(k+1) is conservative; the explicit sharper denominator in (4) follows from the same argument. In a physical-scale observation B a of order one, one can take b fixed (or b a->0) and fixed k, so the error tends to zero while the retained fraction is O(1/B). This is stronger than Stage217's single-size restriction b a->0 on its own cell side. It is an actual discarded-information bound, even for cells of fixed physical extent, independent of beta and spatial volume. The observation still contains fine spatial and temporal boundary fields rather than a bounded-dimensional coarse variable per cell.

No independent upper below one for the ACTUAL centered norm of T_(B,k) follows. Interactions along the surviving stepped boundaries may still carry every slow physical mode; conditional independence of hidden cells cannot be used to replace them by independent boundaries. The nonperturbative physical scale and uniform effective-law entrance remain unproved. Stage219 should assess an independent boundary correlation mechanism against this sharper comparison, or record the obstacle. The construction closes a path-specific nested observation and omitted-information estimate, not the full spectral bridge or any of the six global continuum gates. No physical mass gap, continuum theory, all-group extension, novelty claim or independent proof verification.

### 5. Implementation

continuum-nested-stepped-skeleton.mjs verifies exact base and merged cell incidences on small periodic four-dimensional geometries, nested inclusion, reflection, central hidden-group assignments and retained-fraction budget. It checks the base-scale error arithmetic. No numerical Wilson integration, actual spectrum or independent analytic verification.


---

## YM-225 — Raw plaquette scalar field anti-concentration versus deterministic low modes

Source: [PROOF-225.md](PROOF-225.md), blob `6e27afadf61e637946157326edded9cce8db7cbc` at baseline. **Candidate increment:** Conditional product and concentration methods are known; candidate is the stated actual Wilson joint-regime obstruction. **Prior art:** open. **Independent proof review:** open.

## Stage 225 — extensive high-frequency fluctuations of actual gauge-invariant plaquette scalars

Baseline 606e76443afd15f3f4e09e1bcf26e09e91edcd46. Actual four-dimensional SU(2) Wilson law on even L^4 tori, L>=4, either untwisted or with a fixed central plaquette twist as in Stage223. Prove a high-probability obstruction to low-dimensional approximation of the RAW corrected plaquette-scalar field by any deterministic linear subspace, together with a mean-square lower after projecting away that subspace. The result works at beta=O(log L), without a flat-background gauge chart. It is not a bound for the flowed observable or a high-mode effective-action integration theorem. Independent review required.

### 1. Uniform conditional anti-concentration for every staple direction

For a unit quaternion q with tilted Haar law proportional to exp(h dot q), H=|h|, rotate coordinates so h is along the scalar coordinate. Let r=1/(2 sqrt(1+H)), and consider the probability nu given by the pushforward of the uniform 3-ball |y|<=r under q=(sqrt(1-|y|^2),y). Stage209 gives actual measure domination mu_h>=nu/200. For clarity its proof uses z(H)=int exp[-H(1-q0)]dHaar<=3(1+H)^(-3/2) (Stage18), H(1-q0)<=1/4 on the ball, Haar chart density >=1/(2 pi^2), and ball volume pi/[6(1+H)^(3/2)]. Their product gives domination coefficient >=exp(-1/4)/(36 pi)>1/200. The same argument applies at H=0.

For any unit real quaternion coefficient v=(a,b) in this rotated frame, X=v dot q under nu has variance
    Var_nu X >= (3/175) a^2 r^4 + |b|^2 r^2/5
              >= (r^4+|b|^2 r^2)/100.
Indeed the ball has E|y|^2=3r^2/5, E|y|^4=3r^4/7 and Var(|y|^2)=12r^4/175; the derivative of sqrt(1-R) in magnitude is >=1/2, so Var(q0)>=3r^4/175 by the independent-copy variance identity. Cross covariances with y vanish by symmetry. For the last inequality use a^2=1-|b|^2 and r^2<=1/4. The diameter of the range of X is <=r^2+2|b|r, whose square is <=8(r^4+|b|^2r^2), since the scalar coordinate varies by at most r^2.

For independent copies X,X' under nu, put B=r^4+|b|^2r^2. Then E(X-X')^2>=B/50 and (X-X')^2<=8B. Splitting at r^4/100<=B/100 gives
    Pr_nu x nu (|X-X'|>=r^2/10)>=1/800.
For ANY real z, this event requires at least one copy to have |X-z|>=r^2/20. Therefore nu(|X-z|>=r^2/20)>=1/1600. Domination gives the true tilted Haar lower
    Pr_mu_h(|v dot q-z|>=1/[80(1+H)])>=p,
    p=1/320000.                                             (1)
The result is uniform in the direction v, external field h, and target z. Also the variational characterization of variance and the ball lower give
    Var_mu_h(v dot q)>=1/[320000(1+H)^2].                    (2)
Here the slightly stronger Stage209 bound is not needed. These are anti-concentration estimates, not independence of the full Wilson field.

### 2. Simultaneous conditional sampling of gauge-invariant plaquette scalars

Fix orientation (0,1). At every vertex x let Y_x=sigma_p Re U_p be the corrected trace of the corresponding positively oriented plaquette based at x. This scalar field is exactly gauge invariant even across twist seams. Choose the vertices x with x_1,x_2,x_3 all even and arbitrary x_0. There are m=L^4/8 such vertices. Select the positive direction-0 link based at each chosen vertex.

No elementary plaquette contains two selected links: its opposite direction-0 edges differ by one in a transverse coordinate, including on the even periodic seams. In particular each chosen trace contains exactly its selected link and no other selected link. Reveal the entire complementary set of raw links. The actual conditional Wilson measure of the selected quaternions is the product of tilted Haar factors with field norm H<=6 beta; this remains true for signed twisted couplings, since the staples carry signs but still have unit norm. Each chosen corrected trace has the form v_e dot q_e for an exterior-determined unit v_e, including the sign of its plaquette. Thus the chosen scalars are independent CONDITIONAL on the exterior, and (1)-(2) apply uniformly with
    delta=1/[80(1+6 beta)],
    p=1/320000,
    v0=1/[320000(1+6 beta)^2].
All subsequent estimates can be averaged over the actual exterior without assuming unconditional independence.

### 3. Mean-square high-mode lower for any deterministic low-dimensional space

Let W be any deterministic real linear subspace of the full orientation-(0,1) scalar field space R^(L^4), of dimension d. Denote the selected coordinates by I, their restriction map by R_I and W_I=R_I W, of dimension d_I<=min(d,m). For every full field Y,
    dist(Y,W)^2 >= dist(R_I Y,W_I)^2.
Let P_I be the orthogonal projection onto W_I. Conditional on the exterior, the covariance of R_I Y is diagonal with each entry >=v0. Therefore
    E[||(I-P_I)R_I Y||^2 | exterior]
      = ||(I-P_I) E[R_I Y|exterior]||^2
        +Tr[(I-P_I) Cov(R_I Y|exterior)]
      >= v0 (m-d_I).
Averaging proves the actual lower
    E_beta dist(Y,W)^2 >= v0 (m-d_I).                        (3)
The same proof works for a fixed affine translate, with the appropriate shifted conditional mean. The estimate applies to a fixed Fourier low-pass space but does not choose a flat background or a gauge for the connection.

### 4. A high-probability version, not just a variance lower

For any deterministic z in R^m, let N_z count the chosen coordinates with |Y_e-z_e|>=delta. Given the exterior these indicators are independent and each has probability >=p. The elementary Chernoff estimate is
    Pr(N_z<p m/2 | exterior)<=exp(-p m/8).
One direct derivation uses E exp(-t N_z)<=exp[-p m(1-exp(-t))] and t=log 2; log 2<3/4 yields the displayed exponent. Consequently
    Pr(||R_I Y-z||<delta sqrt(p m/2))<=exp(-p m/8).

Because |Y_e|<=1, its orthogonal projection into W_I has norm <=sqrt(m). Cover the ball of radius sqrt(m) in W_I by an epsilon-net with epsilon=delta sqrt(p m)/4. A maximal epsilon-separated set is such a net and its disjoint epsilon/2 balls fit inside radius sqrt(m)+epsilon/2, so its cardinality is <=(1+8/(delta sqrt(p)))^d_I; for d_I=0 use the singleton zero. If dist(R_I Y,W_I)<epsilon then some net point z satisfies ||R_I Y-z||<2epsilon<delta sqrt(p m/2). The union bound, followed by restriction from the full field, proves
    Pr_beta(dist(Y,W)^2 < delta^2 p m/16)
      <= min(1, exp[d_I log(1+8/(delta sqrt(p)))-p m/8]).    (4)
This is a simultaneous approximation lower for ALL candidate vectors in W, even when the candidate is fitted to the observed Y. The subspace itself is deterministic; a field-dependent gauge or subspace is not covered.

For a fixed physical Fourier cutoff retaining bounded integer momenta, d is bounded as L grows. More generally if beta=O(log L), and d log(2+beta)=o(L^4), the RHS of (4) tends to zero exponentially in L^4. With probability tending to one,
    dist(Y,W)^2 >= [p/(819200)] L^4/(1+6 beta)^2.            (5)
The constant uses delta^2=1/[6400(1+6 beta)^2] and m=L^4/8. In particular the discarded raw scalar fluctuations do not tend to zero in counting L2 norm at logarithmic scaling; they diverge at least as L^4/(log L)^2 in squared norm. There is no claim of a divergent physical renormalized curvature or failure of a continuum limit: the observable is an unsmeared dimensionless plaquette trace.

For nested deterministic Fourier spaces, (3)-(4) bound the residual after retaining all modes up through the chosen cutoff; no independence or orthogonality in law of distinct Fourier bands is asserted. Taking W to include constants also applies to the defect field 1-Y, so arbitrary subtraction of a constant background cannot remove this noise.

### 5. Implication for the multiscale route and handoff

The Stage224 near-flat argument required global small counting-norm fluctuations. The present result proves a different, actual high-probability obstruction in raw gauge-invariant variables at the desired logarithmic scaling: a low-frequency deterministic scalar approximation cannot simply discard the high modes as a small total L2 error. This gives a quantitative reason to integrate their contribution rather than omit it. It is compatible with ordinary renormalization and with a well-controlled smeared continuum observable; it says nothing about high-mode noise after nonlinear gradient flow.

For a genuine next step, define a gauge-covariant separation for the connection or a block conditional integration preserving the Wilson measure, then obtain a uniform estimate on its induced low-mode interactions or on the flowed observable. The scalar projection above is not a separation of the gauge connection into physical spectral modes, and (3)-(5) do not bound the effective action of the retained variables. Do not treat this obstruction as a successful RG entrance. Stage223 fixed-volume normalization and Stage224 ultraweak flow comparison remain unchanged. No global gate is closed. No numerical Wilson integration, numerical tests, formal verification or independent proof review claimed. All inherited assumptions and analytic review obligations remain.


---

## YM-228 — Positive finite-rank physical transfer from temporal-star integration

Source: [PROOF-228.md](PROOF-228.md), blob `777d72bf9d697af9c8a09adc6ac627cfd8797aba` at baseline. **Candidate increment:** Power series and operator order are standard. Candidate: simultaneous degree, positivity and all-level approximation for the specified physical kernel. **Prior art:** open. **Independent proof review:** open.

## Stage 228 — reflection-positive finite-rank reference by temporal-star integration

Baseline 4e8d883e5ba4566dee2b7301f6d2492b9f2691ea. Actual untwisted SU(2) Wilson theory on a finite periodic spatial three-torus of even extents >=4, at any beta>=0. This is a different temporal-link elimination from the spatial-link decimation of Stages226–227. Construct a FIXED positive finite-rank reference transfer, with a normalized all-level spectral error controlled independently of the vacuum and of temporal circumference. This addresses a specific missing reference-transfer property in Stage227, not its missing independent collective contraction. No physical scale, mass gap or continuum theorem is claimed. Independent analytic review required.

### 1. Bipartite temporal-star factorization

Write V_s for the number of spatial vertices, E=3 V_s for the number of positive spatial edges, and w(U)>0 for the usual Wilson spatial half-action weight. On raw spatial-link space X=(SU(2))^E with normalized Haar, use the Stage27 physical kernel
    K(U,V)=w(U)w(V) int_G prod_e exp(beta U_e dot (g.V)_e) dg.
Here G=SU(2)^(V_s), and (g.V)_e=g_x V_e g_y^-1 for e=(x,y); a harmless common kinetic normalization is omitted from both exact and reference transfers. The temporal vertex gauges in this integral correspond to the actual temporal links on one bond of the restored Wilson path (Stage35).

Color the spatial vertices by the parity of the sum of their coordinates. Even periods make every spatial edge join opposite colors, also across the seams. The m=V_s/2 even vertices therefore give a partition of ALL E edges into stars of six edges incident to an even vertex. Every temporal plaquette has exactly one selected temporal edge. At fixed odd vertex gauges the even vertex integrals are independent. For an even vertex x the six temporal traces are linear in the unit quaternion g_x, with six unit ambient coefficients, since inversion on SU(2) is linear conjugation in R^4 and the other factors have unit norm. Write H_x for their sum, h_x=|H_x|<=6. Integrating g_x gives exactly z(beta h_x), with z(t)=int exp(t q0) dHaar and z(0)=1. Thus
    K(U,V)=w(U)w(V) int_(odd gauges) prod_(even x) z(beta h_x) dg_odd.       (1)
The half weights contain every original spatial plaquette. This is the full physical kernel, not an effective straight-path transfer on a reduced spatial orbit space. In particular no spatial state or center sector is dropped by (1).

### 2. Positive polynomial weight and its uniform pointwise error

For integer M>=0 put
    z_M(t)=sum_(k=0)^M (t^2/4)^k/[k!(k+1)!].
The exact even series of z follows by integrating the scalar Haar density as in Stage227. Let K_M be (1) with z_M in place of z. All terms are nonnegative for real t and z_M>=1. Put n=2M+1. Since z_M is also the Haar integral of the exponential Taylor series through degree 2M, and |t q0|<=6 beta,
    0<=z(t)-z_M(t)<=sum_(j>=n) (6 beta)^j/j!.
For n>=max(1,72 beta), the factorial lower n!>=(n/e)^n (from sum log j >= int_1^n log x dx), and e<3, give (6 beta)^n/n!<=4^-n. Subsequent successive ratios are <=1/2. Hence the error is <=2*4^-n<=2^-n. At beta=0 all formulas are exact. Since z(t)>=1, this also proves
    (1-2^-n) z(t)<=z_M(t)<=z(t).
Choose 0<epsilon<1 and n=2M+1>=max(1,72 beta,log_2(m/epsilon)).
Multiplication, the elementary inequality (1-u)^m>=1-mu, and integration of the remaining positive factors give the ALL-field bound
    (1-epsilon) K(U,V)<=K_M(U,V)<=K(U,V).                 (2)
No high-field exceptional sets or assumptions about typical staples enter. For spatial sizes of order L, beta=O(log L) and epsilon=L^-p with any fixed p>0, the sufficient degree 2M is O(log L). This is an approximation of the positive WEIGHT, not Stage227's logarithmic potential; no claim that its logarithm is a low-degree polynomial is made.

### 3. Proof of positivity, finite rank and exact physical symmetries

Pointwise positive kernels need not be positive operators. We prove the stronger operator property explicitly. Before temporal gauge integration define
    b_x(U,V)=sum_(e incident to even x) U_e dot V_e,
    f_M(s)=sum_(k=0)^M (beta s)^(2k)/(2k)!,
    k_M_raw(U,V)=w(U)w(V) prod_(even x) f_M(b_x(U,V)).
For each x, b_x is the Euclidean scalar product of two 24-component vectors of the six link quaternions. Every integer power b_x^j is a positive semidefinite kernel: it is the scalar product of the j-fold tensor powers of these vectors. Products of such kernels are tensor-product feature kernels; their sums with nonnegative coefficients are positive semidefinite. Multiplication by the real positive w on both arguments preserves this property. Thus k_M_raw defines a positive selfadjoint finite-rank operator S_M.

The exact raw kernel is w(U)w(V) prod_x exp(beta b_x). Subtracting the truncated product leaves a convergent expansion with nonnegative coefficients in products of powers of b_x, since all retained monomials are a subset of the full exponential series. Each omitted monomial is a positive kernel in the operator sense (its values may have either sign for odd powers). Uniform absolute convergence on the compact field product implies convergence in operator norm. Hence 0<=S_M<=S_exact as quadratic forms. Both kernels are invariant under simultaneous vertex gauges (left/right actions are orthogonal on each quaternion), so both operators commute with the orthogonal Haar gauge projection Pi.

Now apply Pi in the second kernel variable. At fixed odd gauges, integrating an even g_x sends b_x to H_x dot g_x. The even Haar moments give int f_M(H_x dot q)dq=z_M(beta |H_x|), since int q0^(2k)=(2k)!/[4^k k!(k+1)!]. Therefore the projected kernel is precisely K_M defined above. Its physical restriction T_M is positive selfadjoint, and
    0<=T_M<=T                                                 (3)
on the FULL physical Hilbert space, with T the actual transfer. The projected kernel is separately gauge invariant, symmetric, continuous and strictly positive (the integrand is >=1 and w>0). Thus it has a simple positive top eigenvalue and a strictly positive vacuum by the same compact positivity argument as Stage27. Center seam flips acting simultaneously on U,V preserve every b_x and w, so all physical center sectors remain reducing subspaces. No comparison assumes a neutral-sector gap or removes neutral excitations.

The feature dimension is finite. A polynomial in a 24-vector of degree at most 2M has at most binom(2M+24,24) monomial features. Because the even stars partition the spatial edges, the raw kernel has rank at most
    R_M=binom(2M+24,24)^m.
Multiplication by w and gauge projection cannot increase rank. This bound is enormous at large spatial volume; it is not an efficient diagonalization algorithm and does not provide a useful thermodynamic dimension bound. But T_M is a single fixed transfer for the chosen beta,L,M, independent of temporal circumference. Its cyclic positive kernels define a reference path with the usual ground-state transform and transfer reflection positivity (positive transfer); we do not claim a positive transfer for the Stage227 log-polynomial approximation.

### 4. All-level normalized spectral control without comparing vacuum wavefunctions

Let lambda_0=||T||>0 and let lambda_j (j>=0) be the ordered physical eigenvalues with multiplicity. Let lambda_(M,j) be the corresponding ordered reference eigenvalues, extended by zeros beyond its rank. By (3), the difference T-T_M is positive semidefinite. By (2) its kernel is nonnegative pointwise and bounded by epsilon K. For a physical L2 function f,
    0<=<f,(T-T_M) f>
      <= epsilon <|f|,T |f|> <= epsilon lambda_0 ||f||^2.
The modulus is again gauge invariant. The same proof holds for complex f using absolute values. Thus
    0<=T-T_M<=epsilon lambda_0 I.
In particular min-max gives simultaneously, including the vacuum,
    max(0,lambda_j-epsilon lambda_0)<=lambda_(M,j)<=lambda_j.
These inequalities also apply on each center sector separately, still with the full lambda_0 normalization. With r_j=lambda_j/lambda_0 and r_(M,j)=lambda_(M,j)/lambda_(M,0), use lambda_(M,0) in [(1-epsilon)lambda_0,lambda_0] to obtain
    max(0,r_j-epsilon)<=r_(M,j)<=min(1,r_j/(1-epsilon)).      (4)
Consequently |r_j-r_(M,j)|<=epsilon/(1-epsilon) for every j. In particular for integer B>=1,
    |r_j^B-r_(M,j)^B|<=B epsilon/(1-epsilon).                 (5)
This controls normalized eigenvalues (not eigenvectors or common-vacuum stationary densities) and uses no lower bound on the unknown gap. At fixed physical time represented by B polynomial in L, taking epsilon=L^-p with p large enough gives vanishing all-level blocked spectral errors at degree O(log L) when beta=O(log L). The statement is conditional only as to identifying this B and beta sequence with an actual physical scale, which remains open.

The reference ground-state transform has maximal correlation at separation B equal to r_(M,1)^B, because it is a reversible positive Markov contraction unitarily equivalent to (T_M/lambda_(M,0))^B. If an independent bound r_(M,1)^B<=q<1 were available, (5) with B epsilon/(1-epsilon)<1-q would imply an actual physical bound on r_1^B. Conversely an actual sequence r_1^B->1 and vanishing error forces reference contraction to degenerate as well. This is a spectral bridge for the full spatial state space; the fixed transfer does not require the stationary path approximation of Stage227 with a degree growing with temporal circumference. It is not a demonstration of the hypothesized reference contraction.

### 5. Handoff and next acceptance test

The new result is a different exact temporal-star integration and a positive finite-rank reference with volume-controlled approximation, an exact proof of operator positivity after gauge projection, and a normalized spectral comparison for every level. Earlier Stage24 used individual representation cutoffs; the present group polynomial construction instead gives an all-field relative bound on the physical bond kernel and a positive finite-rank approximation by partitioning all temporal plaquettes. Stage227's Chebyshev log action and Stage218's genuinely reduced spatial-temporal observations are separate constructions. No assertion of their automatic equivalence or of a spatial RG contraction.

The essential remaining estimate is still an independent collective contraction at bounded physical time. Finiteness of rank, positivity, and small kernel approximation error do not imply a cutoff-uniform gap; the finite-rank reference retains a number of modes growing rapidly with spatial volume. Do not iterate polynomial-degree refinements as progress on the mass-gap gate. A meaningful continuation must exploit additional structure of the physical reference or a genuinely different collective mechanism to establish a uniform bound, or explicitly rule it out. No numerical evaluation of T_M, Wilson spectrum, or full tests was performed. No independent proof verification, novelty claim or Millennium solution. All six global continuum gates remain open.


---

## YM-233 — Temporal bond exception insertion with one physical energy cost

Source: [PROOF-233.md](PROOF-233.md), blob `2bdd9203640cc6a982993b0fbebf129491baf508` at baseline. **Candidate increment:** Compare repeated-event insertion and spectral localization literature; candidate is extension to symmetric bond events and unions. **Prior art:** open. **Independent proof review:** open.

## Stage 233 — repeated temporal-bond exception operator and physical energy-weighted boundary cluster bounds

Baseline 8f15a6a2a7390b4086b0492954aa24b8203a04f7. Actual untwisted finite spatial SU(2) Wilson theory with stationary restored Euclidean path (Stage35), beta>=8 and spatial periods divisible by four; for boundary-pair application use the compatible Stage218 skeleton and Stage232 interior temporal stars. Extend the repeated-history argument of Stage61 from spatial-slice multiplication events to reflection-symmetric events involving an entire ORIGINAL temporal bond. Obtain an all-function energy-relative endpoint estimate, including simultaneous union/cluster events for the boundary pairs of Stage232. The inherited Stage53 orthant bounds need independent review. This does not control the exceptional conditional-resampling energy or prove a collective physical gap.

### 1. Symmetric bond-event insertion operator

Let P be the true normalized positive physical Markov transfer in stationary L2(mu), with physical orbit variables X_t. Write the restored raw spatial and temporal fields on bond [0,1] as U,V,T. A bond event D is measurable in precisely those fields, invariant under separate vertex gauges at both slices, and invariant under reversing the bond (exchange the slices and invert temporal links). Let K_D act by the event-inserted transition, so that
    <f,K_D g> = E_stationary[1_D conjugate(f(X_0)) g(X_1)].
It is an integral operator with nonnegative kernel dominated pointwise by the kernel of P. One can define it by integrating the temporal links with the event inserted, then performing the true vacuum transform; separate gauge invariance gives a well-defined kernel on the physical orbit space. Bond reflection gives selfadjointness. K_D need NOT be a positive semidefinite operator; do not use that assumption. It is bounded with norm <=1 by domination and Cauchy-Schwarz, or directly by the two stationary marginals.

The restored conditional law of the temporal links between full spatial endpoint orbits can be disintegrated bond by bond. More explicitly, in a stationary finite window Stage35 has original spatial half weights and endpoint vacuum factors, and the temporal integrations on distinct bonds factor at fixed spatial slices. Inserting a gauge-invariant bond function preserves separate gauge invariance of the integrated kernels. Consequently repeated translations D_j to successive bonds have joint probability
    Pr(D_0,...,D_(n-1))=<1,K_D^n 1>.
This uses the original time step and the actual physical path, not a Markov assumption about the retained skeleton.

Suppose independently that for every n>=1 this probability is <=p^n with 0<=p<=1. For a bounded physical f, positivity preservation gives
    0<=<f,K_D^(2n) f> <= ||f||_infinity^2 <1,K_D^(2n) 1>
                         <= ||f||_infinity^2 p^(2n).
The nonnegative quadratic form on the left follows from selfadjointness and the EVEN power, not positivity of K_D. The spectral theorem excludes all spectral support with absolute value >p for each bounded f; by density,
    ||K_D|| <= p.                                         (1)
Thus the actual exceptional transition operator is small in norm whenever the repeated-event probability bound is established. This is stronger than a single vacuum probability and applies also on all center sectors when D is center invariant.

### 2. State-weighted endpoint probability with one energy cost

For any complex physical f in L2(mu) let N=||f||^2 and q=<f,(I-P)f>. Reflection symmetry of the stationary bond with its event gives
    E[1_D |f(X_0)|^2]=E[1_D |f(X_1)|^2]
                     = Re <f,K_D f> + (1/2) E[1_D |f(X_0)-f(X_1)|^2].
The unrestricted last expectation equals 2q before multiplication by 1/2. Using (1) gives the all-function inequality
    E[1_D |f(X_i)|^2] <= min(N,p N+q), i=0,1.             (2)
Equivalently the endpoint conditional multiplication operator M_{Pr(D|X_i)} is bounded above in quadratic-form order by p I+(I-P), and below by zero. No vacuum probability has been substituted for the excited-state probability. In a normalized physical band H=-log(P)/a<=E this yields
    Pr_f(D) <= min(1,p+1-exp(-a E)) <= min(1,p+a E).       (3)
Here a>0 is independently specified if used as a physical spacing; no scale theorem is assumed. The bounds include arbitrary superpositions and density mixtures in the band, and the centered neutral restriction.

The same estimate holds for |E[f(X_i)|Y]|^2 on a retained observation Y whenever D is Y-measurable, by conditional Jensen. The event may be a union or a cluster condition: once a repeated-event budget for the ENTIRE event D is proved, its energy term in (2) is charged only ONCE. This differs from bounding each member separately by a vacuum probability plus q and adding the results.

### 3. Repeated histories for temporal-face defect events in the actual Wilson law

Write d_p=1-Re U_p for original temporal plaquettes. Set
    B_ent=1+6 log 2+(1/4) sum_(spatial i) L_i^-1 log(beta/8),
    alpha=7 beta/64, C_ent=12 B_ent+1.
Stage53's finite periodic mixed orthant bound and its positive-increment moment consequence apply to arbitrary distinct original spacetime faces, including temporal faces. To pass to the restored stationary bond law, fix the spatial lattice and beta and take the cyclic temporal circumference through multiples of four to infinity, keeping any finite list of n consecutive bond insertions fixed. The insertion kernels are bounded by the original positive kernel. The finite cyclic expectation of their product is the trace of the product of those insertions followed by T^(N_time-n), divided by Tr T^N_time, with T the actual physical transfer; this follows by integrating the temporal gauge variables bond by bond. Normalizing by its top eigenvalue and using the trace-norm convergence of its powers to the unique vacuum projection gives the restored stationary expectation. The same argument applies to bounded exponential-moment insertions, whose finite-window bound is finite at fixed cutoff. Thus the Stage53 estimates pass for every fixed n and with the limiting entropy above. Only AFTER this fixed-spatial-volume stationary limit take n arbitrarily large for (1).

For a specified set F of m temporal plaquettes on a single bond and a threshold x>=0, let D_F={sum_(p in F) d_p>=x}. The event is gauge and bond-reflection invariant. At each of n translated bonds it implies an aggregate defect >=x, and the n m plaquettes are distinct. Stage53's exponential moment with unit weights and Chernoff gives
    Pr(D_F at every one of n bonds)
       <= min(1,exp[-n(alpha x-C_ent m)]).
Hence (1)-(3) hold with p_F=min(1,exp[-alpha x+C_ent m]).

More generally let a bond event D be contained in a union of finitely many events of the preceding type with budgets (F_l,x_l), l=1,...,M. Assume D itself is symmetric under bond reflection and gauge invariant. For a repeated history, choose a witness l independently at each time in the union bound (not probabilistic independence). For a specified sequence of witnesses, all counted faces on different bonds are distinct even if spatial bases coincide. The same exponential moment gives an upper product of exp[-alpha x_l+C_ent |F_l|]. Summing over the M^n sequences yields
    Pr(D_0,...,D_(n-1)) <= p^n,
    p=min(1,sum_l exp[-alpha x_l+C_ent |F_l|]).            (4)
The one-energy-cost bound (2) follows for the whole union. One can use the minimum with any other independently proved repeated-history budget. This is an actual insertion-operator estimate in the untwisted Wilson law, not a conditional arbitrary-exterior tail.

### 4. Application to the bad retained temporal pair exteriors

For the specific retained temporal neighbors e,f of Stage232, their exact conditional density on the pair, at fixed other retained variables R, is proportional to
    exp[beta(q dot A+r dot B+q dot O r)],
where A,B are the sums of five unit staple coefficients excluding the shared plaquette and O is orthogonal. All eleven original faces are wholly retained. This is the general version of the cancellation witness; |A|,|B|<=5. Define for 0<d<=2 the bad exterior
    D_(e,f)={min(|A|,|B|)<5-d}.
It depends on neither free coordinate, is gauge invariant, and is invariant under bond reflection: inversion of the temporal quaternion at a reversed bond is orthogonal and the scalar face trace is unchanged, so the five-staple norm, equivalently the maximum of the five-trace sum over that free link, is unchanged. The pair is specified by its spatial bases and the bond, so its translation and reflection preserve the event geometry. All dependence is on this bond.

If |A|<5-d, the sum of the five corresponding original temporal plaquette defects exceeds d for EVERY value of q and r, since it is 5-q dot A. Likewise for B. Thus D_(e,f) is contained in the union of two defect-sum events with m=5, x=d. In particular (4) gives
    p_pair=min(1,2 exp[-alpha d+5 C_ent]).
It follows that in any normalized physical band H<=E the bad exterior has endpoint weight
    <= min(1,p_pair+a E).                                 (5)
This holds for the actual stationary law, not a stationary law inferred from a finite periodic reference. For a retained window Y containing those eleven faces the same bound holds weighted by the squared conditional insertion of f(X_i).

On the complementary good exterior, Stage96's general pair calculation (using Stage41 tilted-Haar Poincare) applies unchanged to the two retained temporal variables: every one-link conditional field magnitude is at least beta(4-d), so the conditional maximal correlation is at most
    rho_good=min(1,beta/max(3,beta(4-d)-3)).
The good estimate is all-function on its fiber, while (5) controls the bad-event weight only in physical endpoint states or their retained conditional insertions. The all-exterior obstruction of Stage232 remains valid. In particular for d=1 and sufficiently large beta the displayed good coefficient approaches 1/3 and the exceptional weight tends to zero locally if B_ent is bounded and a E->0. There is still no summable collective influence bound.

### 5. Many bad pairs, without multiplying the energy term

Let I be a finite deterministic list of M distinct unordered adjacent temporal pairs with wholly retained stars on one bond. For the stationary repeated-history argument repeat the same spatial template on every original bond; no temporal periodicity of the retention map is needed beyond the fact that the chosen stars are on persistent spatial interfaces (as in Stage232). In any case the event is defined on the original temporal bond even if an observation retains it only at specified times.

For a prescribed subset J of k pairs all bad, select one of the two five-face witnesses per pair. For a fixed witness selection there are at most 5k distinct faces and at least total defect d k counting with multiplicity. Each temporal face has two temporal edges; each edge is in at most six distinct adjacent temporal pairs. Thus any one face occurs as a witness at most 12 times. Its nonnegative defects imply that the sum over distinct witness faces is >=d k/12. For all histories choose witnesses separately at each bond; (4) gives a budget for a specified J of at most
    min(1, 2^k exp[-alpha d k/12 +5 C_ent k]).
For the event of at least k bad pairs somewhere in the list, union also over the binom(M,k) choices of J, yielding
    p_k=min(1, binom(M,k) 2^k exp[-alpha d k/12+5 C_ent k]).
If only a prescribed family of k-pair clusters is relevant, replace binom(M,k) by the number of that family. The repeated history construction is identical, and all these events are symmetric. Consequently the endpoint spectral-band weight is
    <= min(1,p_k+a E).                                     (6)
For an explicit improvement at k=1 use the direct p_pair above multiplied by M. In (6) the physical energy cost is not multiplied by the number of candidate pairs or clusters. For example for fixed d and bounded B_ent, with beta->infinity, any fixed family size or family whose log size plus k log 2 is dominated by the negative exponent gives p_k->0; to use on a growing spatial volume one must check this actual combinatorial condition. No universal assertion that there are no bad pairs anywhere on the lattice follows. No independence of pairs is assumed. Constants are conservative.

### 6. Handoff and limits

New result: (1)-(2) extend the Stage61 repeated-event operator argument to reflection-symmetric temporal BOND events, despite possible negative eigenvalues of their insertion operator. Stage192 gave an independent three-replica temporal tail with an additive energy cost; the present route gives a one-cost bound p+q for a whole symmetric event using repeated-history probabilities, including unions and clusters and the actual Stage232 bad exterior. It uses inherited Stage53 chessboard tails and does not replace Stage192's entropy-free estimate.

This does not provide relative control of the exceptional auxiliary form E[1_D Var_e(g)+1_D Var_f(g)] in units of its total conditional-resampling energy. For g a retained insertion, the commutation of 1_D with the projections gives an absolute bound by a multiple of E[1_D |g|^2], not a small relative energy factor. In particular the additive q in (2) is generally of the same order as the physical energy deficit one is trying to control. Moreover even the good pair coefficient is not a collective contraction estimate. The main next step must address collective boundary energy or covariance, not simply improve a local tail or substitute probability for energy. All six global continuum gates remain open. No numerical Wilson integration, numerical tests, formal verification or independent proof review claimed.


---

## YM-234 — Exact temporal spectator removal preserving Gram operator

Source: [PROOF-234.md](PROOF-234.md), blob `4848c48786895b55da1164546b24c28916c88945` at baseline. **Candidate increment:** Markov screening is standard; candidate is the specified retained graph and zero physical-insertion energy. **Prior art:** open. **Independent proof review:** open.

## Stage 234 — exact removal of spectator temporal boundary links, with no physical spectral loss

Baseline a45b1a3d3f91ab00522ad0405a3f0c9527c68e9b. Actual untwisted finite spatial SU(2) Wilson theory, beta>=0, stationary restored Euclidean path (Stage35), and the compatible stepped skeleton of Stage218 (even base b>=4, coarse B a multiple of b, compatible spatial periods at least 2B). Finite periodic analogues of the conditional independence hold as well. This stage removes a genuine subset of retained links without any change in the physical observation channel, including all witness temporal coordinates of Stages219 and 232. It does NOT prove a relative exceptional-energy bound for arbitrary retained functions, an infrared contraction, or the physical mass gap. Independent review required.

### 1. Conditional screening by wholly retained faces

Use the positive retained window Y of Stage218 on [0,B], including its internal temporal links; view it first as a collection of raw links. Let S be the set of its retained TEMPORAL links all six of whose original incident plaquettes are wholly contained in Y. Put R=Y minus S. More generally any deterministic subset of these temporal links can be removed in the following argument. The six faces of a temporal link of a bond within [0,B] lie on that same bond; no face containing it extends to another temporal bond. A face may contain two selected links; no conditional independence within S is asserted or needed.

Embed the window in a full restored stationary window with original endpoint slices strictly outside [0,B]. Denote the full collection of its coordinates outside Y by Z. From the exact Stage35 density, the only factors involving S are original temporal plaquette weights. The endpoint vacuum factors depend only on spatial slices, and each incident face of S has all its variables in S union R. Therefore at fixed (R,Z) the conditional law of S has density
    pi_R(dS) = exp[beta sum_(p touching S) s_p(S,R)] dHaar(S) / Z_S(R).
The expression is independent of Z. Each face is included once, even if it touches two S links. Positive compact integration gives a strictly positive finite normalization. This proves conditional independence of S and Z given R in the actual stationary law, not merely a weak-field approximation or a Markov assumption about the retained path. The same factorization holds in a finite periodic Wilson measure, with the appropriate geometry at the seam.

Every complete spatial-slice function f(X_t) is measurable in (R,Z), because S contains temporal links only. It follows by conditional independence and the tower property that
    E[f(X_t) | Y] = E[f(X_t) | R],                           (1)
and the analogous identity for |f(X_t)|^2. First prove for bounded functions, then extend to L2. This also applies jointly to any integrable function of the full spatial slices in the encompassing window. The sigma algebras and event of membership in S are invariant under the original vertex gauge action in the sense that the raw coordinate sets are preserved. Conditional expectations of physical invariant functions have invariant versions; hence (1) holds in the physical invariant observation spaces. Center seam transformations also preserve these coordinate sets and the conditional laws.

### 2. A nontrivial exact removal on the Stage218 graph

At any spatial vertex x having at least two of its three coordinates divisible by B, the temporal edge e=(x,t)->(x,t+1) is retained, independently of the staggered time labels. Indeed it lies on the interface of different spatial supercubes, whose merged-group labels differ. Each incident temporal-spatial plaquette can change only one spatial coordinate. At least one of the two grid-plane coordinates of x therefore remains fixed throughout that face. Every edge of the face is tangent to the corresponding spatial supercube interface and is retained (Stage219). Thus every such temporal link belongs to S on every bond of the retained window. This includes the central temporal edge of Stage219 and both adjacent temporal edges e,f of Stage232: the latter have respectively three and two transverse grid coordinates.

If V_s is the fine spatial vertex count and each spatial period is divisible by B, the number of such vertices is exactly
    V_s [3/B^2 - 2/B^3].
This follows by counting the three pairwise plane intersections and correcting their common triple intersection by subtracting twice. Hence S contains at least B V_s(3/B^2-2/B^3) temporal links in the window of B bonds. The count is independent of the base time staggering; there may be additional spectator links that qualify by the full incident-face criterion. No claim is made that the reduced skeleton has a bounded number of variables per physical block. The reduced coordinate sets need not remain nested as B changes: a face wholly retained at one scale can lose a boundary edge at a larger scale. The statement below is for each fixed B; it does not rely on nesting after the new deletion.

### 3. Exact equality of physical observation Gram operators

Let W_Y=L2 of invariant Y functions in its ordinary actual path probability, W_R the corresponding invariant L2 space of the reduced data, and H the full physical stationary L2 space. Identify W_R isometrically with its subspace in W_Y using the inclusion i. Let J_Y F=E[F|X_0] and J_R F=E[F|X_0] be the two observation channels. The adjoints are the corresponding conditional expectations of f(X_0) onto the retained observations. Equation (1) gives
    J_Y^* = i J_R^*,   J_Y = J_R i^*,   J_Y J_Y^* = J_R J_R^*.       (2)
In particular the entire discarded-information form is unchanged, not merely its expectation in the vacuum. From Stage218,
    0 <= I-J_R J_R^* <= 6 (I-P^b).
The same full low-band observability inequality holds for the reduced graph, at arbitrary beta and volume under the inherited geometry hypotheses. No vacuum gap was used.

The selection of ALL qualifying temporal links is invariant under reflection and the B-shift used in Stage218: it is defined by the original retained sets and complete incident faces. For the past and translated future windows, the same full-slice splitting therefore gives
    T_(Y,k)=J_Y^* P^(kB) J_Y = i T_(R,k) i^*,
    T_(R,k)=J_R^* P^(kB) J_R,     k>=1.
The orthogonal complement of i W_R is in the kernel of T_(Y,k). All nonzero eigenvalues, with multiplicity, agree EXACTLY, including the vacuum eigenvalue. In particular the centered maximal correlation between the two reflected and separated windows is unchanged; the extra modes contributed by the removed data had zero response through this physical channel. Inherited Stage218 comparison with P^(kB) has the same all-level absolute error at most min(1,6/(1+k B/b)). This is a new strictly smaller observation with identical physical correlation operator up to zero extension, not a proof of an upper below one for that operator.

### 4. Consequence for the exceptional conditional-resampling energy

Let Q_e=I-E_e be the one-coordinate conditional expectation deficit on W_Y, where E_e fixes every other retained raw coordinate. Since e in S and (1) gives a version of J_Y^* f that is independent of EVERY coordinate in S, we have
    Q_e J_Y^* f = 0  for all e in S and f in H.            (3)
Likewise every simultaneous conditional resampling deficit that updates only a subset of S annihilates this range. If D is any measurable exceptional event, then
    E[1_D |Q_e J_Y^* f|^2] = 0.
When D is measurable off the updated coordinates, this is also the corresponding exceptional conditional-variance form. In particular both Q_e and Q_f in the Stage232/233 retained temporal-pair witnesses annihilate all actual physical conditional source insertions J_Y^* f. Their bad-exterior anticommutator contribution vanishes identically on this class, without paying the additive physical energy term of Stage233. It is not necessary to estimate rare probabilities for these particular auxiliary degrees of freedom when acting on this range.

This does not contradict Stage232's lower on the optimal anticommutator coefficient over the entire invariant W_Y: that proof used arbitrary retained functions localized on frustrated exteriors, not the range of J_Y^*. Its plaquette witnesses depend explicitly on the removed temporal coordinates. The entire invariant observation space contains degrees of freedom not needed by the complete physical transfer channel. Restricting to its exact physical insertion range is a different condition. There is no general relative estimate here for arbitrary remaining Q_e, and no claim that a collective resampling inequality on that range follows by dropping these particular terms.

### 5. Residual obstruction and research decision

All originally retained SPATIAL links are still present. Thus the spatial interface plaquette events used in SUPPLEMENT-219.md are unchanged, with the same actual probabilities and the same independent fair-sign product-Haar reference on the disjoint faces. In the compatible finite periodic setting with the inherited entropy bounds, the very same invariant event yields total-variation separation from product Haar on the reduced retained graph and its gauge-orbit quotient:
    TV >= [1-4 p_*-(15/16)^(B^2/4)]_+,
where p_* is the inherited one-face bad-sign probability upper. This tends to one as beta and B tend to infinity under the supplement's conditions. Hence eliminating the specified temporal stars does not solve the broader Haar entrance problem. No claim about the full effective interaction norm or worst-exterior pair angles of the NEW marginal is inferred from the old temporal witness. Other interactions may remain strong.

The substantive progress is the EXACT spectator removal (1)-(2), with no loss of any physical correlation level, and the zero exceptional energy (3) on physical insertions for the deleted coordinate family. This bypasses rather than proves the proposed general relative exceptional-energy estimate. The next acceptance target is to exploit this smaller channel to prove an independent collective bound, or further reduce the observation by a proved spectral-retention argument directed at the surviving microscopic spatial constraints. Do not equate exact removal of auxiliary noise with a proof of spectral contraction. All six global continuum gates remain open. No numerical Wilson integration, numerical tests, formal verification, or independent review is claimed; inherited Stage218/35 and SUPPLEMENT-219 arguments remain subject to review.


---

## YM-235 — Exact thin-window screening and extensive spatial subset obstruction

Source: [PROOF-235.md](PROOF-235.md), blob `711675ee26c787dce991ac92255a3e14d392bee3` at baseline. **Candidate increment:** Candidate: screening geometry plus conditional variance lower for any lossless deterministic subset. **Prior art:** open. **Independent proof review:** open.

## Stage 235 — exact thin-window screening and an extensive obstruction to lossless spatial subset deletion

Baseline 7c6a396ade6f970682bd54d81e44a347f1eb471e. Actual untwisted finite spatial SU(2) Wilson theory with stationary restored Euclidean path (Stage35), beta>=0, compatible Stage218 geometry with even base b>=4, h=b/2, coarse B a multiple of b, and at least two spatial superblocks in each direction. This stage gives an exact smaller observation for the entire physical endpoint channel and a quantitative obstruction to reducing it to a subextensive number of raw spatial coordinates by lossless subset deletion. It is not a no-go theorem for nonlinear renormalization or low-band approximate observations, and does not prove a mass gap. Independent review required.

### 1. Screen the past using only the early half of the base block

Let Y be the Stage218 retained positive window [0,B], and let R be the restriction of those same retained links to the closed time interval [0,h]. A spatial link is in the interval when its time lies in [0,h]; a temporal link is in the interval when both endpoints do. Use the original merged-group labels of Stage218, not an independent Gibbs model on the skeleton.

Embed the window in a full restored stationary window [l,r] with l<-h and r>B. Define a hidden set D as the union of:
- every original spatial link at a time strictly below zero and every original temporal link with base time strictly below zero (including the bond ending at zero);
- every original deleted link assigned to a short group with index n=0 in any spatial supercube.

Only links not in Y are included: the short-group links in the second item are precisely deleted variables, not the retained boundaries of these groups. The short groups have temporal extent [-h,h]. All original missing spatial links at time zero are assigned to these short groups, by Stage218 section 3: even-column time zero is a cut between long groups and odd-column time zero is interior to the short group. Thus the complete spatial slice X_0 is measurable in (D,R).

Every original plaquette touching D has its entire link support in D union R. To verify this, a face touching the strictly negative-time part either stays below zero or is a temporal face on the bond ending at zero. In the latter case its spatial edges at time zero are in D if deleted, and in R otherwise. A face touching a short-0 deleted link has all its deleted links in that SAME group by the original Stage218 common-closed-cell geometry. Its retained boundary links are at times within [-h,h], since the affected face lies in a closed base cell of that group. The negative-time ones are already in D and the nonnegative-time ones are in R. No plaquette reaches a time strictly above h by this second mechanism. For a spatial edge at a short-group endpoint, the distinct temporal labels on its two sides make it retained, so there is no hidden spatial short-group edge at h that could introduce an affected face beyond h. These arguments use periodic lifts in space; the encompassing time window is not periodic.

The past endpoint vacuum and half-action factors in Stage35 depend entirely on coordinates in D. The future endpoint factors do not meet D. Consequently the conditional distribution of D given its entire complement is a function ONLY of R, by exact positive Wilson integration of the factors touching D, including the actual past endpoint factor. Its partition function is finite and positive. No approximation or stationarity assumption about the retained variables is introduced.

For a bounded invariant physical slice function f, X_0 is measurable in (D,R), hence its conditional mean given the complement of D is a function of R alone. Since Y is contained in the complement and R is contained in Y, the tower property proves
    E[f(X_0)|Y] = E[f(X_0)|R].                              (1)
The same statement holds for second moments whenever integrable. Extend to L2 by truncation. All sets of links used here are deterministic and gauge equivariant, so invariant conditional expectations have invariant versions; the equality holds on the actual physical and all center-sector subspaces.

This argument controls the source at the INITIAL slice, not arbitrary future slice functions. In particular it does not assert that the law of the whole path on [0,B] can be reconstructed from R. It is a conditional screening identity for the physical endpoint observation channel. It also works if B=b and the long odd portion of a group is empty.

### 2. Exactly the same physical channel, with a shorter observed interval

Use the notation of Stage234: W_Y and W_R are the invariant L2 observation spaces with actual path marginal measures, i:W_R->W_Y is the isometric inclusion, and J_Y F=E[F|X_0], J_R F=E[F|X_0]. Equation (1) gives
    J_Y^*=i J_R^*,  J_Y=J_R i^*,  J_Y J_Y^*=J_R J_R^*.     (2)
In particular the Stage218 estimate holds with exactly the same coefficient:
    0 <= I-J_R J_R^* <= 6(I-P^b).
The old observation extends to time B; the new one extends only to h=b/2, even if B is arbitrarily large. For the past and translated future observations, reflect the selected interval along with its retained graph and translate by kB. The Markov splitting of Stage218 gives
    T_(Y,k) = i [J_R^* P^(kB) J_R] i^*, k>=1.
The nonzero spectra, with multiplicities, agree exactly. The inherited comparison to all physical levels of P^(kB) retains error <=min(1,6/(1+kB/b)). No assumption on the actual centered correlation norm is made.

All temporal links in R whose incident original faces are wholly contained in R can additionally be removed by Stage234: each removed link is irrelevant to any full spatial-slice function at fixed other retained data, and the same Gram equality applies. In particular a temporal spectator of Y on a bond within [0,h] has all its incident faces in R, since all six faces lie on that bond. These two reductions can be composed. For clarity write R' for the resulting observation. It is a subset of R with the same physical Gram operator as Y. It need not define a nested family at different B.

### 3. Size accounting and a definite spatial reduction

For each even-x base spatial cube, its even column has a temporal cut at both 0 and B between distinct long-group labels. Every spatial link wholly contained in that closed cube on either cut is retained in Y: the edge belongs to closed base cells in the two different adjacent temporal groups. At least half the spatial base vertices are in even-x columns by the compatibility assumptions. All three positive spatial links based at each such vertex lie within its closed base cube. Thus at least 3 V_s/2 distinct spatial links at time B (V_s is the fine spatial vertex count) belong to Y but not R. The truncation eliminates at least these links, along with all other retained links strictly after h. This is a genuine spatial-coordinate deletion, not just removal of temporal noise.

There is also a simple conservative upper count for R. At the two times 0 and h retain at most 3 V_s spatial links each. At strictly intermediate integer times, any retained spatial link must lie on a base spatial cube boundary, since there is no temporal base cut for either column parity then, and group differences cannot occur inside a unique spatial base cube. A spatial link on such a boundary has at least one of its two transverse spatial coordinates a multiple of b, giving at most 6 V_s/b spatial links per intermediate slice. Any retained temporal link in the interval must lie on a base spatial cube interface: away from those interfaces a whole temporal unit edge is contained in a unique base cell, even when its endpoint is a cut time. At most 3 V_s/b vertices lie on the union of the three base grid planes. There are h temporal bonds. Therefore
    |R| <= 6 V_s + 6 V_s (h-1)/b + 3 V_s h/b <= (21/2) V_s.
This is a count of raw coordinates, not the dimension of an invariant Hilbert space. In particular even the new short window still retains an extensive number of microscopic variables. It is not a finite number of renormalized degrees of freedom per macroscopic spatial box.

### 4. Lower bound: exact preservation forbids removing a link in an observed physical plaquette at time zero

Let p be any original spatial plaquette at time zero all four of whose links are retained in Y. Put f(X_0)=s(U_p)-E_mu s(U_p), a centered bounded physical function, with s=half fundamental trace. It is center even. Since all four links are retained, J_Y^* f=f as a path function and ||J_Y^* f||^2=||f||^2.

Consider ANY deterministic subset R_0 of Y omitting at least one link e of p. Fix every original link of an encompassing full stationary window except e, with time zero strictly interior. R_0 is measurable in this larger exterior sigma algebra. The actual conditional density of e is the usual tilted Haar law exp(H dot q)/z(|H|), with |H|<=6 beta by the six original plaquette incidences; neither endpoint vacuum factor depends on e. With the other three face links fixed the trace s(U_p) is v dot q for a unit real ambient coefficient v. The uniform one-link variance lower of Stage225 section 1 gives
    Var(s(U_p)|full exterior of e) >= c_beta,
    c_beta=1/[320000(1+6 beta)^2].
This inherited tilted-Haar estimate is a finite-dimensional cap argument, not a weak-field expansion. Conditional variance minimization and disintegration now give
    <f,(J_Y J_Y^*-J_(R_0) J_(R_0)^*) f>
       = E Var(f(X_0)|R_0) >= c_beta >0.                  (3)
In particular the exact Gram equality cannot hold if even one link of such a plaquette is removed. Since 0<Var_mu s(U_p)<=1, the normalized physical test has loss at least c_beta as well. This conclusion is independent of beta and volume except for the explicit c_beta and the inherited geometry conditions; it needs no Stage53 tail estimate. It is not a lower bound on loss in a specified low-energy band.

At time zero all three positive spatial links based at every vertex of an even-x half-open base cube belong to a wholly retained plaquette at that time: choose any second spatial direction different from the edge orientation and take the positive elementary face with that base. Its four edges lie in the same CLOSED base cube and at the cut of its even column, so they are retained. The half-open vertex convention counts exactly half the spatial volume; the edges are distinct including across periodic seams. Applying (3) separately to each such coordinate proves:
    Any deterministic subset of Y preserving J_Y J_Y^* exactly
    contains at least 3 V_s/2 raw spatial links at time zero.
The lower also applies to subsets of R or R', since these have the same Gram operator as Y and still contain all such time-zero faces. It is not an assertion about minimal sufficient nonlinear statistics, gauge-quotient dimension, or approximate preservation on a physical low-energy band. A nonlinear observation may encode combinations of links, and a spectrally targeted approximation need not preserve high-energy functions like these local traces exactly.

### 5. Handoff and decision

Actual new results: exact screening of the initial full physical source by the early [0,h] portion of the Stage218 window; at least 3 V_s/2 spatial coordinates at its far cut can be discarded with zero channel error; the same full-spectrum comparison survives. Conversely, lossless deterministic subset deletion cannot remove the extensive collection of observed spatial plaquette edges at the initial cut. Together these distinguish genuine spectator variables from variables carrying some physical information.

This lower bound explains why repeatedly applying exact subset deletion cannot by itself turn this observation into a bounded-dimensional physical-scale RG field. It does not show that the retained law fails to contract, nor does it rule out an energy-relative lossy spatial reduction. The next meaningful target is a genuinely spatial renormalized observation with a new low-band or relative-energy retention estimate (not exact Gram equality for every ultraviolet test), coupled to an independent collective mixing estimate. Do not iterate further exact spectator reductions as if they were infrared gap estimates. The independent physical scale, collective contraction and continuum reconstruction remain open. All six global continuum gates remain open. No numerical Wilson integration, numerical tests, formal verification or independent proof review claimed; the Stage218 geometry and Stage225 variance bound remain subject to review.


---

## YM-237 — Logarithmic microscopic extreme matching and incompatible threshold schemes

Source: [PROOF-237.md](PROOF-237.md), blob `c5d8c6ef600eda848479e91e22d4747798ff60ba` at baseline. **Candidate increment:** Not physical asymptotic freedom. Candidate: actual uniform root bounds and incompatibility for this extreme-event scheme. **Prior art:** open. **Independent proof review:** open.

## Stage 237 — actual logarithmic matching of UV extremes and threshold-scheme incompatibility

Baseline 03926c47f660f9ab57006a12537cbe033be7fba8. Actual untwisted SU(2) Wilson law on isotropic periodic L^4 tori, L a multiple of four, L>=4. No physical scale relation, perturbative running law, mass-gap assumption, or Gaussian approximation is used. Prove existence of common-target matching roots for an extreme microscopic plaquette event, and two-sided logarithmic bounds on ALL roots. Then demonstrate that changing the microscopic threshold can make the assigned scales exponentially incompatible at equal bare coupling. This is an independently controlled ultraviolet matching scheme and an obstruction to interpreting it as a physical scale, NOT a proof of dimensional transmutation. Independent analytic review required.

### 1. Uniform conditional lower on a plaquette exceeding a prescribed threshold

Write d_p=1-Re U_p in [0,2]. Fix 0<u<=1/2 and put a_u=sqrt(2u)<=1 (a_u is a chord radius, NOT a physical lattice spacing). Condition on all but one link of a specified plaquette. The exact conditional law of that quaternion is tilted Haar with field h, H=|h|<=6 beta, by the six original plaquette incidences. The plaquette product is a left/right multiplication, possibly with inversion, of the free quaternion. Consequently d_p=|q-v|^2/2 for some unit v determined by the exterior. The tilt maximizer is m=h/H when H>0 and any unit m when H=0.

Construct a unit w such that |w-v|>=3 a_u/2 and |w-m|<=3 a_u/2. If m already has the first property use w=m. Otherwise extend a shortest great-circle arc from v through m until the chord from v equals 3 a_u/2; if m=v use any direction. This is possible since 3 a_u/2<=3/2<2. The shorter arc from m to w has angle no greater than the arc from v to w, so its chord has the required upper. Every q in the chord cap of radius a_u/2 about w has |q-v|>=a_u and |q-m|<=2 a_u. Apart from a null boundary, it satisfies d_p>u. On this cap the exponent h dot q is at least H-2 H a_u^2 >= H-24 beta u. The normalized tilted partition is at most exp(H). By Stage18 the Haar mass of the cap is at least (a_u/2)^3/8. Hence the actual conditional probability satisfies
    Pr(d_p>u | exterior) >= c_u exp(-24 beta u),
    c_u=(2u)^(3/2)/64.                                   (1)
The inequality is uniform in v, h and the exterior. It also holds at beta=0. It is not a typical-staple estimate. The constants are conservative; no exact rate function is asserted.

### 2. Upper on the probability of a completely good microscopic lattice

Let
    A_L(u)={max_(all original plaquettes p) d_p<=u},
    Q_L(beta;u)=Pr_beta(A_L(u)).
Choose direction-0 links with transverse base coordinates x1,x2,x3 all even and arbitrary longitudinal base x0. There are m=L^4/8 such links, with no two sharing an original elementary face: opposite parallel sides of a face differ by one in a transverse coordinate, including on the even periodic seams. For every selected link use its positively oriented (0,1) plaquette with that link as base. The selected faces are distinct and each contains exactly its own selected free link. Reveal all complementary links; the selected links have independent tilted Haar laws, with coefficients determined by the exterior and norm <=6 beta. Applying (1) on every factor and then averaging proves
    Q_L(beta;u) <= (1-c_u exp(-24 beta u))^m
                 <= exp[-m c_u exp(-24 beta u)].          (2)
No independence of all Wilson plaquettes is asserted. In particular at every bounded beta, Q_L tends to zero as L grows for each fixed u>0.

### 3. Complementary upper on the probability of any microscopic defect

Use the Stage53 actual one-face orthant bound (derived from the reflection-positive tiles and Stage18 entropy). For beta>=8 and extents divisible by four,
    Pr_beta(d_p>u) <= min(1,exp[-7 beta u/32+24 B_ent]),
    B_ent=1+(6+2/L^4) log 2+log(beta/8)/L.
Taking a union over all 6L^4 original faces,
    1-Q_L(beta;u) <= min(1,6 L^4 exp[-7 beta u/32+24 B_ent]). (3)
This invokes the inherited Stage53 analytic proof, which requires independent review. It is a bound for the actual Wilson law, not for arbitrary exterior distributions or a product measure. Neither (2) nor (3) involves a physical mass or a running-coupling hypothesis.

For every fixed L, Q_L tends to one as beta->infinity: this follows from (3) because the negative term is linear in beta while the positive beta dependence is logarithmic. The same fact also follows directly from concentration on the actual flat minima in finite volume. Q_L is continuous, indeed real analytic on the real beta axis, by bounded action and compact finite integration with the fixed measurable event. It need not be monotone: no monotonicity of the maximum-defect event in beta is proved.

### 4. Common-target logarithmic matching for every root selection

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

### 5. Quantitative failure of a universal physical normalization for this scheme

The threshold u is an arbitrary choice on a microscopic raw observable. Take two fixed values u_small,u_large in (0,1/2] with u_large/u_small>768/7 (for example u_large=1/2 and u_small=1/512). Allow even different fixed probability targets eta_small and eta_large in (0,1). For arbitrary corresponding root selections let beta_s(L) and beta_l(L) be the two couplings. From (7),
    liminf [beta_s(L)-beta_l(L)]/log L
       >= 1/(6u_small)-128/(7u_large)>0.                  (8)
The two matching prescriptions cannot be reconciled merely by changing the physical box length by a finite constant, even allowing an additive bounded change of beta. Precisely, for any sequences of compatible sizes L_s,L_l tending to infinity with log L_l/log L_s ->1 (in particular L_l/L_s bounded above and below by positive constants), the same argument gives a strictly positive liminf of [beta_s(L_s)-beta_l(L_l)]/log L_s. Hence comparable assigned spacings cannot have equal, or boundedly differing, bare couplings. Conversely, along any sequences of matched roots with beta_s(L_s)-beta_l(L_l)=O(1), (7) implies
    liminf log L_l/log L_s >= 7 u_large/(768 u_small)>1.
To see this use beta_s/log L_s >= 1/(6u_small)-o(1) and beta_l/log L_l <=128/(7u_large)+o(1) at the respective sizes and divide positive bounds. Thus L_l/L_s diverges at least as a positive power of L_s along such sequences. This conditional comparison does not claim that roots at different integer sizes ever have exactly the same coupling.

Equation (8) excludes treating the whole family of extreme-defect matching prescriptions as physical-scale schemes related by finite normalization constants, assuming a common actual bare theory and finite nonzero physical lengths. It does not show that no particular threshold could happen to agree with some physical observable, nor prove what the true physical scale is. In particular no threshold is selected by fitting the desired perturbative answer. The observable measures rare ultraviolet plaquette defects across an increasing number of sites, not a renormalized correlation at a fixed physical distance. The existence of logarithmic matching alone is therefore insufficient for the nonperturbative scale gate.

### 6. Handoff and decision

Actual new result: independent common-target logarithmic matching roots with uniform two-sided asymptotic bounds (7) in the exact Wilson model, plus a quantitative obstruction (8) to their threshold-scheme universality. This reaches a logarithmic joint limit without assuming the mass gap, but for a microscopic extreme-event scale that cannot be identified as the required physical spacing from these estimates.

The main scale gate remains open. A meaningful continuation should establish comparable fixed-target matching using a genuinely long-distance renormalized observable, such as a properly controlled positive-flow-time coupling or a fixed-shape twist free energy, including independent step scaling. Do not select thresholds merely to reproduce the perturbative coefficient, or treat a logarithmic UV trajectory as evidence for collective contraction. Stage223/224's uniform low-mode Gibbs and nonlinear-flow problem and Stage89's fixed-shape twist problem remain distinct. All six global continuum gates remain open. No numerical matching, Wilson integration, numerical tests, formal verification or independent proof review claimed. The Stage53 tail and Stage18 cap estimates are inherited paper arguments requiring review.


---

## YM-238 — Twisted local defect comparison by doubled-half reflection

Source: [PROOF-238.md](PROOF-238.md), blob `85c900a8c7ccbd97cb042a7c0d975eb3e7425c10` at baseline. **Candidate increment:** Twist/reflection techniques have substantial prior art; exact comparison and application require careful matching to earlier theorems. **Prior art:** open. **Independent proof review:** open.

## Stage 238 — twist-matched local defect control by a doubled-half comparison

Baseline b8af45388ad2ed0cee550d06ff08ee07e87dd3fd. Actual finite SU(2) Wilson integrals on isotropic periodic L^4 tori, L a multiple of four, L>=8, beta>=0. One electric twist bit in direction i with time axis 0 (renumber axes if necessary). Derive a one-sided local marginal comparison between twisted and untwisted measures, without assuming reflection positivity of the twisted probability. At a fixed nonzero twist partition ratio it transfers actual untwisted defect estimates uniformly to the corrected twisted plaquettes, including joint local and mesoscopic estimates. This provides a prerequisite for the Stage223 long-flow investigation, but does NOT prove divergence or logarithmic running of fixed-shape twist matching roots, or fixed-target matching for the flowed coupling. Independent analytic review required.

### 1. Exact relocation and reflection of the twist seam

Write Z_t and Z_0 for the twisted and untwisted integrals with the SAME common normalization (either trace action or defect action). Let eta=Z_t/Z_0>0. For the single electric twist of Stage81, the twist sign cocycle has support on the (0,i) plaquettes at one temporal wrap bond and one spatial i-seam, with all transverse positions included. Its support contains L^2 faces. Multiplication of chosen link variables by -I changes the plaquette sign pattern by a cellular coboundary and preserves product Haar. The explicit relocation used here is to multiply the spatial i-links on the fixed spatial seam in a consecutive set of time slices by -I. The change in sign pattern consists exactly of two parallel temporal seam sheets, one at each end of that interval. Other plaquettes are unchanged: spatial plaquettes meet the flipped i-plane in zero or two edges, and temporal faces in the same i-direction in the interior of the interval meet it twice. Thus the temporal seam can be relocated to any bond, and the sum modulo two of any two such seam representatives with the same spatial seam is exact. This is a finite link change of variables, not a local gauge equivalence of the two single-twist sectors.

Choose an integer time reflection plane at time c and the opposite plane at c+L/2. Let H_+ be the closed slab from c to c+L/2, H_- its reflected closed complement, with shared tangential spatial links B on the two boundary slices. The reflection theta reverses the orientation of temporal links, using their inverses. Put the single twist seam on a temporal bond of H_-, with no twisted plaquette wholly within B. This can always be arranged by the above relocation. An event or test in corrected plaquette variables transforms under the relocation by evaluating the same corrected traces with the new signs: if U'_e=(-1)^{s_e} U_e and sigma'_p=sigma_p (-1)^{(ds)_p}, then sigma'_p Re U'_p=sigma_p Re U_p pointwise. In H_+ the new corrected plaquettes are just the ordinary untwisted traces. In particular a specified function of these corrected traces supported in H_+ becomes the identical function of ordinary traces on H_+ after relocation.

### 2. Cauchy-Schwarz before normalization, without twisted reflection positivity

Use the original unfixed link integration, with trace action weights for definiteness. The weight factors into W_B(B) W_+(B,U_+) W_-^t(B,U_-), since each elementary plaquette lies in a closed half or wholly in its common boundary. Here W_+ has no sign modifications and W_-^t contains the single twist sheet. The common boundary factors W_B are untwisted. Normalized Haar splits into independent measures on the three coordinate sets. For a real nonnegative H_+-measurable function F, put
    A_F(B)=int W_+(B,U_+) F(B,U_+) dU_+,
    C_t(B)=int W_-^t(B,U_-) dU_-.
The unnormalized twisted insertion is int W_B A_F C_t dB. Cauchy-Schwarz in this common boundary integral gives
    [Z_t E_t F]^2 <= [int W_B A_F^2 dB] [int W_B C_t^2 dB].
The first factor is exactly Z_0 E_0[F theta F], by reflecting the second copy of the untwisted plus half, as in Stage19. The second factor is the full Wilson partition integral with the original twist sheet in H_- and its reflected sheet in H_+. These sheets are on distinct temporal bonds, with the same spatial i-seam; reflection may reverse plaquette orientation but the real trace is unchanged. The two sheets together are the coboundary described in section 1. Haar-preserving link-center substitution removes both, so this second integral equals Z_0 EXACTLY. There are no additional boundary normalization factors, and no twisted reflection-positive form has been invoked. For bounded F we have proved
    E_t F <= eta^-1 [E_0(F theta F)]^(1/2).                (1)
The subscript t in (1) refers to the chosen representative with its seam in H_-. For arbitrary initial seam representative the same assertion applies to a corrected-plaquette test via section 1. For a general raw H_+ function, one must specify the representative, or transform the function under relocation; it need not be invariant under seam moves.

Ordinary reflection invariance of the untwisted law and Cauchy-Schwarz give the weaker but useful
    E_t F <= eta^-1 ||F||_(L2(mu_0)).
It extends to all nonnegative measurable F by monotone approximation. Thus for the actual marginal on H_+ (in the representative with seam in H_-), its density relative to the corresponding untwisted marginal has L2 norm at most eta^-1, by L2 duality. In particular, for a local event A,
    Pr_t(A) <= eta^-1 sqrt(Pr_0(A intersect theta A))
             <= eta^-1 sqrt(Pr_0(A)).
This is one-sided local absolute continuity with a dimension-free constant at fixed eta, not global TV closeness or a reverse likelihood bound. Indeed Stage221's raw full-law separation is not contradicted. It holds for arbitrary beta, but if eta tends to zero the bound can become useless.

### 3. Twisted defect orthant tails and exponential moments at fixed ratio

From now on beta>=8 and use the inherited Stage53 untwisted estimates, valid on the compatible L^4 tori and subject to independent review. Write d_p^t=1-sigma_p Re U_p and
    B_ent=1+(6+2/L^4) log 2+log(beta/8)/L,
    d_*=768 B_ent/(7 beta), lambda=7 beta/32,
    alpha=lambda/2, C_ent=12 B_ent+1.
For a collection A of distinct original plaquettes all strictly inside one temporal half slab, their reflected plaquettes form a disjoint second collection. Here strictly inside means every vertex time is between the two boundary planes, so no face coincides with its reflection. Choose the seam in the other half. For arbitrary thresholds u_p in [0,2], use (1) on the orthant indicator. Stage53 applied to A and theta A gives
    Pr_t(d_p^t>=u_p for every p in A)
        <= min(1, eta^-1 exp[-lambda sum_(p in A)(u_p-d_*)_+]).    (2)
There is no loss of the untwisted local exponential rate: the square root in (1) cancels the doubled number of faces. The cost eta^-1 is charged ONCE for the whole collection, not per face. In particular (2) applies to any single plaquette, because L>=8 allows a half slab strictly containing either its one or two time layers.

For deterministic weights 0<=w_p<=1 on such a strictly interior A, use (1) with F=exp(alpha sum w_p d_p). Since F theta F includes disjoint face collections with the same weights, the Stage53 exponential-moment upper gives
    E_t exp(alpha sum_(p in A) w_p d_p^t)
        <= eta^-1 exp(C_ent sum_(p in A) w_p).             (3)
This is a joint moment on the actual normalized twisted law. Independence of its plaquettes is not assumed.

An arbitrary collection A on the whole torus need not fit inside a single half slab. Nevertheless, among all L integer time origins for a strict half, each spatial plaquette is included in L/2-1 of them and each temporal plaquette in L/2-2. The latter is at least L/4 for L>=8. Averaging the nonnegative charges (u_p-d_*)_+ over these origins selects a half containing at least one quarter of their total. The all-A orthant event implies the chosen subevent, so (2) gives the global upper
    Pr_t(d_p^t>=u_p for all p in A)
        <= min(1, eta^-1 exp[-(lambda/4) sum_(p in A)(u_p-d_*)_+]). (4)
The relocation can be chosen separately for each proof of an event because all corrected defects transform together. Equations (2)-(4) are valid for every fixed eta>0 and are uniform along a sequence with eta bounded below by eta0>0. In particular the Stage89 finite-shape matching condition eta=eta0 supplies EXACTLY that normalization bound at every root, without a lower bound on beta_L or any gap assumption.

### 4. A quantitative weak-field mesoscopic consequence on a twist-matched sequence

Consider a sequence with L->infinity, beta->infinity, eta>=eta0>0 and B_ent bounded above by a finite constant B0. This includes any logarithmic-coupling sequence beta=Theta(log L) on which the twist ratio has such a lower, IF one independently establishes such a sequence. Do not infer this hypothesis from Stage237's DIFFERENT extreme-defect matching.

Fix 0<kappa<1/2, let b=max(2,floor(beta^kappa)), and take an aligned open four-dimensional cube of b vertices per side, with b+2<=L/2. In particular this geometry holds eventually on logarithmic trajectories. Choose a deterministic threshold
    delta_beta = sqrt(K log(beta)/beta),
with K> (64/7)(4 kappa+1). For sufficiently large beta delta_beta<=1. There are at most 6 b^4 elementary faces wholly within the open cube. From the single-face case of (2) and the union bound,
    Pr_t(some such p has corrected chord >delta_beta)
        <= min(1,6 b^4 eta0^-1 exp[-7 beta delta_beta^2/64+24 B0])
        <= 6 eta0^-1 exp(24 B0) beta^(4 kappa-7K/64).      (5)
This tends to zero with a power stronger than beta^-1. No independence of blocks or simultaneous whole-torus good event is asserted.

By relocating the temporal twist seam away from this open cube and then choosing an open tree gauge in it, the corrected holonomies in the cube become ordinary plaquette holonomies in a Haar-preserving representation. Stage18's open predecessor identity then gives on the good event
    max_(open links) |U'_e-I| <=3 b delta_beta
                             = O(beta^(kappa-1/2) sqrt(log beta)) ->0.  (6)
The tree links are identity and the path bound costs at most 3(b-1) selected face chords per other link. This is a genuine weak-field chart with probability tending to one on a prescribed growing mesoscopic block in the ACTUAL twisted law, with a stated normalization condition. It is not a global gauge section or a Gaussian approximation to the conditional field distribution. Translation of a cube may entail a seam relocation; (5) is a statement about corrected plaquettes and is unaffected by that choice.

There is also a simple uniform first-moment consequence at eta>=eta0. Integrating the single-face upper in (2) gives
    E_t d_p^t <= min(2, d_*+[1+log(1/eta0)]/lambda).
Indeed beyond d_*+log(1/eta0)/lambda the upper tail is bounded by the exponential of rate lambda, and below it use probability one. At bounded B_ent this is O(1/beta), for every face. The normalized flowed total action of Stage223 has only the crude bound E_t F_(c L^2) <= E_t S_t = O(L^4/beta) by deterministic action monotonicity. It is not O(1), so the moment and local chart results do not give a nonzero fixed-target finite-volume gradient-flow coupling or its uniform normalization. They identify a useful input for a real multiscale argument rather than prove the missing long-flow estimate.

### 5. Handoff and limits

New result: exact doubled-half comparison (1) and consequent joint defect and moment bounds (2)-(4) in the actual twisted law at a nonzero twist ratio. This extends the available weak-field control without assuming reflection positivity of a twisted measure. It bridges an input of Stage89's twist matching to local weak-field estimates needed for Stage223, conditional on reaching beta->infinity. The mesoscopic chart (5)-(6) grows with beta but is very small compared with L when beta is logarithmic. No step-scaling increment is derived; in particular beta_(2L)-beta_L -> (11/(3 pi^2)) log 2 is not established. The bounded-ratio assumption is automatic at twist matching roots, whereas their divergence is not known. Stage237's microscopic extreme matching neither proves this divergence nor supplies the required relation between the two scale observables.

External context checked at abstract/bibliographic level: S. Chatterjee, A scaling limit of SU(2) lattice Yang-Mills-Higgs theory, Probab. Math. Phys. 7 (2026), 339–381, DOI https://doi.org/10.2140/pmp.2026.7.339, https://arxiv.org/abs/2401.10507. Its Higgs-coupled massive Gaussian scaling limit with a much faster vanishing bare coupling is not a theorem for the pure four-dimensional model in the required logarithmic regime. No result from that paper is imported in the above proof.

Next acceptance target: independent fixed-shape joint twist-ratio or long-flow matching control, including actual scale divergence and a relation between finite-volume observables at successive scales. Do not count further refinements of the local weak-field chart alone as a physical-scale proof. All six global continuum gates remain open. No numerical matching, Wilson integration, full tests, independent verification or novelty claim. Inherited Stage18, Stage53 and seam geometry arguments require review.


---

## YM-239 — Growing-cell boundary-dependent Gaussian conditional integration

Source: [PROOF-239.md](PROOF-239.md), blob `2864d01815ce89b083a0fa0b2fee260438c373c8` at baseline. **Candidate increment:** Constructive RG, tree gauges, Gaussian integrals and Schur complements known. Candidate: explicit normalized typical-boundary comparison under stated hypotheses, not RG itself. **Prior art:** open. **Independent proof review:** open.

## Stage 239 — Gaussian integration on growing Wilson cells with actual random boundaries

Baseline f969335e28ac1225f0b550a960eae6899a48ecec. Actual one-electric-bit twisted SU(2) Wilson law of Stage238 on compatible isotropic L^4 tori, L divisible by four, beta>=8. Use aligned closed cells of side b (b+1 vertices per coordinate), b divides L and 2<=b<=L/4, with all boundary links retained as in Stage87. Assume eta=Z_twist/Z_0>=eta0>0 and the Stage238 entropy factor B_ent<=B0. Establish a joint growing-cell estimate on the actual conditional interior measure and its boundary-dependent Gaussian integral. This is stronger than a deterministic local weak-field chart: it approximates the NORMALIZED conditional Gibbs law and the local free energy for typical ACTUAL boundary data, including the Haar factor. It is not a collective infrared estimate, a control of the full retained boundary marginal, or a physical-scale RG closure theorem. Independent review required.

### 1. Conditional factorization and a boundary-adapted exact tree gauge

By the original Stage87 geometry the conditional law of deleted interior links given the entire retained skeleton R factors into the original closed-cell integrals. Central twist signs do not alter this geometry. The cell action S_C includes only original faces that are not entirely on the boundary; a boundary-only face is independent of every deleted coordinate. The number of interior raw links m=4b(b-1)^3 is <=4b^4; the number of ALL faces in the closed cube is 6b^2(b+1)^2<=24b^4 for b>=2.

For each cell separately use a fixed Haar-preserving relocation of the temporal twist seam away from the cell, as in Stage238. This can be done because its temporal width is <=L/4. The retained boundary values are transformed by fixed signs, known from R. All corrected faces of this cell now have the ordinary Wilson form. This does not claim a single common seam-free transformation on the full torus. Local changes of variables are legitimate in each conditional integral and preserve their exact numerical values at the correspondingly transformed boundary data.

Choose the following fixed spanning tree T of the closed cube. Its boundary subtree T_B spans all boundary vertices using only boundary links; take a shortest-path tree rooted at the origin on that boundary graph. Every boundary vertex has a boundary path from the origin of length <=4b: if one coordinate is zero, use a monotone coordinate path on that face; otherwise some coordinate is b, first move along it to b and then move in the remaining coordinates with that coordinate fixed. Thus T_B paths have length <=4b. To attach the interior vertices, for each triple of strictly interior coordinates (x_2,x_3,x_4), use the direction-1 chain from x_1=0 through x_1=b-1, but not the last edge to x_1=b. These chains are disjoint except for their attachments to T_B and attach exactly (b-1)^4 interior vertices. The resulting tree T has root-to-vertex paths of length <=5b.

Fix the boundary gauge using its tree path products. At fixed boundary this gauge is determined before integrating any interior variable. The interior tree variables can then be removed by exactly fixing the interior tree links to I, using vertex transformations on interior vertices. As in Stage18, conditional on the original interior tree values the remaining non-tree interior links undergo fixed left/right translations, preserving independent Haar. The action is invariant under the interior gauge transformations; the tree variables integrate to one. In particular with n=m-(b-1)^4 the conditional law in the n remaining quaternion coordinates has exactly density proportional to exp(-beta S_C) against normalized Haar^n. There is no Faddeev-Popov determinant from this tree change. If desired the original raw coordinates are restored by independent Haar tree variables and inverse transformations. No global section of the torus or identification of distinct twist sectors is made.

### 2. A high-probability chart in this boundary-adapted gauge

Set delta=sqrt(K log(beta)/beta), with fixed K>0, and let G_C be the event that all corrected original faces of the closed cube have chord <=delta. With eta>=eta0 and B_ent<=B0, Stage238 section 3 and the union bound give
    Pr(G_C^c) <= p := min(1,24 b^4 eta0^(-1) exp(24 B0) beta^(-7K/64)).
This holds for every prescribed cell in the actual twisted law. No independence of G_C across cells is needed.

On G_C, first use the ordinary open axial tree of Stage18 as a comparison gauge. Its predecessor chains have length <=3b, so every open cube link in that gauge differs from I by at most 3b delta. Now switch to the chosen T gauge using its root path products in the axial gauge. Each such product differs from I by <=15 b^2 delta, by unit-product telescoping along at most 5b links. Left/right multiplication gives
    max_(all cell links) |U'_e-I| <=33 b^2 delta.
These statements are valid for the seam-relocated fields of section1. For 33 b^2 delta<=1 the principal imaginary logs exist and have length <=2 times their chord; hence every boundary and non-tree interior log on G_C has norm <=t0=66 b^2 delta. The tree links have zero log. In particular the boundary-good event B_C, defined by all T-gauged boundary logs having norm <=t0, depends only on R and contains G_C.

We will use a larger chart radius t=100000 b^6 delta, and require t<=1/2. Define A_C on B_C to be the event that every non-tree interior log has norm <=t, and define A_C empty on B_C^c. Principal logs outside their smooth domain can be assigned arbitrary measurable values at the null antipodes; these have zero conditional Haar probability. Then G_C is contained in A_C. If a(R)=Pr(A_C|R) in the exact Wilson conditional law,
    E_R[1-a(R)]<=p.                                       (1)
This is an averaged statement about actual boundary data, not a uniform arbitrary-boundary concentration theorem.

### 3. Untruncated Gaussian with prescribed boundary, and a tail estimate

For each boundary in B_C fix its T-gauged boundary logs, fix tree logs to zero, and let X in R^(3n) vary freely on the remaining interior links. Define Q(X;R)=(1/2) sum_(nonboundary p)|d_1 X_total(p)|^2, with d_1 the ordinary linear oriented curl, and X_total including the fixed boundary logs and zero tree logs. This is a quadratic function on a Euclidean affine space, not a linearization of the full torus connection in one common gauge.

We need a uniform positive lower on its interior Hessian H. For any additive full cell cochain v vanishing on T the linear version of the two-tree estimate above gives
    max_e |v_e| <=33 b^2 max_p |d_1 v(p)|.
Indeed gauge by additive vertex potentials first to the ordinary axial tree; its predecessor relation gives max axial-gauged link <=3b max curl. The additive potentials for returning to T have norms <=15 b^2 max curl, by the T path length. This proves the claimed bound directly for arbitrary real three-component cochains; no nonlinear smallness assumption is used here. When a variation has zero boundary values, boundary-only curls vanish and the number of nonzero free links is <=4b^4. Therefore
    ||v||_2 <=66 b^4 ||d_1 v||_2,
    H >= (4356 b^8)^(-1) I.                              (2)
In particular Q has a unique minimizer X_* on this fixed tree affine space.

For the total field at X_*, include the boundary-only faces in its curl norm. Their contribution is fixed and hence does not affect the minimization. A trial field with zero free interior values and the specified boundary logs has every link norm <=t0, so its full curl norm is <=4 sqrt(24) b^2 t0<=20 b^2 t0. The minimizing field has no larger full curl norm. Since it vanishes on T, the linear estimate gives
    max_e |(X_* total)_e| <=660 b^4 t0=43560 b^6 delta <t/2.
This bound includes all possible good boundaries, not only the identity boundary. It is intentionally conservative.

Let gamma_R be the untruncated Euclidean Gaussian proportional to exp(-beta Q(X;R)) dX, with mean X_* and covariance beta^(-1) H^(-1). By (2) each scalar coordinate variance is <=4356 b^8/beta. If a free quaternion log under gamma_R is outside the ball of radius t, at least one of its three scalar deviations from the mean is >t/(2 sqrt(3)). The elementary centered Gaussian tail and a union over at most 12b^4 scalar coordinates give
    gamma_R(A_C^c) <= g := min(1,24 b^4 exp[-beta t^2/(24*4356 b^8)]).   (3)
In (3) A_C means the same product of Euclidean log balls at this fixed good boundary. The bound is uniform on B_C. In particular it uses the true shifted Gaussian mean, not a centered Gaussian assumed appropriate to arbitrary boundary data.

### 4. Control of the normalized conditional law and of its effective action

Inside A_C the actual action differs from Q by <=32 p_faces t^3 using the Stage18 four-factor exponential Taylor bound, with p_faces<=24 b^4. In principal exponential coordinates the single normalized SU(2) Haar element is
    (2 pi^2)^(-1) (sin |X|/|X|)^2 d^3 X.
For |X|<=1/2 the absolute log of the variable factor is <=2 |X|^2, by the sine series lower and the elementary log bound near one. Multiplying over n free links therefore gives a uniform log-weight comparison on A_C:
    exp(-epsilon) <=
      [actual log-coordinate unnormalized density] /
      [(2 pi^2)^(-n) exp(-beta Q(X;R))]
      <= exp(epsilon),
    epsilon=768 beta b^4 t^3+8 b^4 t^2.                 (4)
The numerator uses the normalized Haar reference, including its constant. This is a total absolute action budget for an entire growing cell, not a per-link Taylor remainder.

At each boundary in B_C compare the actual gauge-fixed conditional measure restricted and normalized on A_C to gamma_R restricted and normalized on the same chart. Equation (4) makes their likelihood ratio lie in [exp(-2epsilon),exp(2epsilon)]. The TV distance (supremum of event differences) is at most min(1,(exp(2epsilon)-1)/2). Removing both restrictions costs at most (1-a(R))+g. On B_C^c use any reference probability on the interior coordinate space (for example a standard centered Gaussian); the TV bound 1 is then enough since a(R)=0. Thus the mean actual conditional TV error in principal log coordinates is bounded by
    E_R TV(pi_R,gamma_R) <= min(1,p+g+(exp(2epsilon)-1)/2).    (5)
Here gamma_R denotes the extended reference on bad boundaries. The actual conditional measure pi_R is the pushforward of the true gauge-fixed Wilson conditional on its full principal log domain, not a measure already conditioned to be good. The comparison can be pushed forward through exponentials and restoration of independent tree coordinates if raw-link sampling is desired; this does not increase TV. The reference does not replace the actual boundary law.

The same pointwise integration also gives a genuinely boundary-dependent effective free-energy approximation. In the SAME normalization as the exact conditional cell partition Z_C define
    Z_G(R)=(2 pi^2)^(-n) (2 pi/beta)^(3n/2) (det H)^(-1/2)
                         exp(-beta Q(X_*;R)).
H is the real 3n-dimensional Hessian, independent of R in the chosen coordinates. This is the exact Gaussian integral by completing the square. For good boundaries (4) gives
    exp(-epsilon) gamma_R(A_C) <= a(R) Z_C(R)/Z_G(R)
                               <= exp(epsilon) gamma_R(A_C).
For 0<p<1/4 and g<1/2, by (1) the set a(R)>=1-sqrt(p) has actual boundary probability >=1-sqrt(p); it is contained in B_C. On that set
    |log Z_C(R)-log Z_G(R)| <= epsilon+2 sqrt(p)+2 g.     (6)
The inequality follows by taking logs and using -log(1-x)<=2x for x<=1/2. This estimates the full finite-volume cell integral with actual typical boundary data, not just its Hessian at identity.

To specify the effective Gaussian action, write Q=(1/2)X^T H X+X^T l(R)+q_B(R) in free coordinates. Then X_*=-H^(-1)l(R), Q_min=q_B-(1/2)l^T H^(-1)l. Thus the Gaussian effective action is the quadratic Schur complement of the full curl form with prescribed boundary logs, plus the explicit boundary-independent determinant/normalization. In the original gauge variables it is evaluated via the stated boundary tree and seam choices; the estimate does not identify this quadratic with a gauge-independent global torus chart.

### 5. Growing blocks and simultaneous conditional comparisons

Assume a sequence beta->infinity, L->infinity satisfying the above eta0,B0 hypotheses. For any fixed 0<kappa<1/44 choose compatible b->infinity with b<=beta^kappa, b divides L and b<=L/4. Existence of such divisors is a restriction on the sequence, not asserted for arbitrary L. Fix K with 7K/64>4kappa+2. Then p=O(beta^(4kappa-7K/64))->0, and t<=100000 beta^(6kappa-1/2) sqrt(K log beta)->0. Equation (3) tends to zero, since beta t^2/b^8 is a positive constant times b^4 K log beta. By direct substitution,
    epsilon=O(b^22 (log beta)^(3/2)/sqrt(beta)
               + b^16 log(beta)/beta) ->0.               (7)
All O constants can depend on fixed K, eta0, B0 but not L or b. The condition kappa<1/44 ensures that even the FIRST, total-cell error tends to zero. The joint estimate is therefore not a fixed-b Laplace limit extrapolated to growing b. The exponent is conservative and not claimed optimal.

For any deterministic family of j distinct cells with common original skeleton R, actual conditional independence is exact by Stage87. Apply the specified reference kernel independently to those cells at fixed R, keeping the SAME joint law of R. The TV distance between the resulting joint probability and the original on R and those cell coordinates is <=sum_C E_R TV(pi_R^C,gamma_R^C), by the elementary product coupling or telescoping of product probability measures followed by integration. This is <=j times the right side of (5), capped at one. Thus simultaneously growing numbers of cells can be approximated whenever j(p+g+epsilon)->0. No joint independence of R or of its good-boundary events is needed. By a union bound, (6) also holds for every one of j specified cells with probability >=1-j sqrt(p), with the sum of their free-energy errors bounded by j(epsilon+2sqrt(p)+2g) on that event.

Neither comparison shows the normalized skeleton law is close to an all-Gaussian effective boundary measure. The actual skeleton contains an extensive number of cells; multiplying the small errors by (L/b)^4 need not give a small total error. Replacing the boundary law changes the weighting of bad boundaries, and a typical-boundary comparison under the original measure cannot automatically be iterated after doing that. The inter-cell correlations and transition data are still present. The cell coordinates are in different local gauges, with shared boundary values kept exact; we have not glued them into a single global low-mode Gaussian theory.

### 6. Handoff and limits

New result: on a compatible growing mesoscopic cell scale an actual averaged normalized Gaussian conditional comparison (5) and a high-probability boundary-dependent effective-action comparison (6), including the exact tree gauge and Haar normalization, with untruncated Gaussian tails controlled for nonzero typical boundary data. This goes beyond Stage238's local small-field event and Stage88's fixed-size identity-boundary asymptotic. It is a first controlled integration step, not a multiscale RG closure. Neither a fixed-shape divergent twist-matching sequence nor beta=Theta(log L) for such a sequence is proved; eta>=eta0 is automatic at its roots, beta divergence and bounded B_ent are additional hypotheses. At logarithmic beta the allowed cell size is only a small power of log L, not a physical-scale block.

Next genuine target: control the actual induced boundary interactions between cells under a second spatial-scale integration, including relative weighting of exceptional boundaries and the transition/holonomy degrees of freedom. An all-volume normalized approximation or collective correlation estimate cannot be inferred merely from (5)-(7). Avoid refining the small power kappa as a substitute for reaching physical scales. All six global continuum gates remain open. No numerical Wilson integration, numerical tests, formal verification or independent proof review claimed. Inherited Stage18, Stage87 and Stage238 arguments remain subject to review.


---

## YM-240 — Absolute determinant loses contraction in gapped anisotropic gauge control

Source: [PROOF-240.md](PROOF-240.md), blob `5282f27b4dded59f7ea8cde3d08a249363755d28` at baseline. **Candidate increment:** Exterior-square spectral identity and determinant Gram expansion known. Candidate specifically section 4's invariant plaquette test of the absolute operator, including neutral quotient. **Prior art:** open. **Independent proof review:** open.

## Stage 240 — antisymmetric two-copy transfer and a sign-loss obstruction

Baseline 7cc934c50ca44bbb8c610984af5a087bdb5cfb2d. Change of research route: retain cancellations in the exterior square of the actual physical transfer rather than infer infrared contraction from local weak-field action estimates. Exact algebra for the isotropic SU(2) Wilson operator at each finite spatial torus, and a quantitative negative control for a specified anisotropic Wilson model with zero spatial coupling. Neither the exterior-power construction nor the determinant identity is a novelty claim. The new feasibility test concerns discarding the determinant sign. No weak-coupling physical gap, nonperturbative physical scale or continuum construction is proved. Independent review required.

### 1. Eliminate the vacuum algebraically, not by an approximate vacuum subtraction

Let T be the actual positive compact trace-class physical transfer on H=L2(X/G,m) with m the pushforward of product Haar, and kernel
    T(U,V)=w(U) w(V) b(U,V),
    b(U,V)=int_G exp(beta sum_e U_e dot (g.V)_e) dg.
An optional common kinetic normalization cancels in every ratio. The genuine interacting spatial half weight w is retained. The kernel is strictly positive, its simple top eigenvalue lambda0>0 has a positive eigenfunction, and the remaining eigenvalues lambda_j are nonnegative, by Stage27. Let A_-=(I-Swap)/2 on H tensor H, and let H_- be its range. Define
    W=(T tensor T)|H_-.
On the orthonormal exterior products phi_i wedge phi_j=(phi_i tensor phi_j-phi_j tensor phi_i)/sqrt(2), i<j, the eigenvalues are lambda_i lambda_j. Thus
    ||W||/||T||^2 = lambda1/lambda0.                     (1)
At blocked time B the analogous ratio is (lambda1/lambda0)^B because exterior powers respect products. No eigenfunction of the vacuum needs to be evaluated to FORM W; normalization by the actual top eigenvalue or an equivalent ratio estimate is still essential. The positive normalized stationary transfer P is unitarily equivalent to T/lambda0, hence its exterior-square norm is the full first excited ratio.

On the ordered-pair Hilbert space the zero extension of W has kernel
    D(U,V;X,Y)/2,
    D=T(U,X)T(V,Y)-T(U,Y)T(V,X).                       (2)
This kernel is antisymmetric in each pair separately. It is not a Markov probability kernel. The underlying operator is positive semidefinite on H_- despite its signed entries. The factor 1/2 is required with integration over all ordered pairs; there is no further factor when acting on antisymmetric functions since the exchanged term then contributes the same integral as the direct term. A different convention using one representative of each unordered pair must change the reference measure and kernel together.

For the centered neutral excitation above the true vacuum, use H_0, the even-under-all-spatial-center-seams subspace, and take exterior square OF H_0 (equivalently of its neutral quotient transfer). This is not the same as projecting H_- only onto simultaneous total even parity: that latter space includes pairs from the same odd sector. For the entire physical mass gap retain the full H_-.

### 2. Exact determinant Gram expansion using actual gauge-integrated loop features

Use Stage200's absolutely convergent kinetic kernel expansion
    b(U,X)=sum_L W_L F_L(U) F_L(X),
    W_L>=0, |F_L|<=1, sum_L W_L=b(I,I)<infinity.
Each feature F_L is the product of scalar traces of the actual strand circuits, with its definite center character. Define t_L(U)=sqrt(W_L) w(U) F_L(U). Thus T=sum_L |t_L><t_L|, with trace-norm convergence since sum ||t_L||^2<=||w||_infinity^2 sum W_L<infinity at each fixed lattice.

Fix any ordering of the countable strand configurations. Direct expansion and antisymmetry give
    D(U,V;X,Y)
      = sum_(L<M) [t_L(U)t_M(V)-t_M(U)t_L(V)]
                  [t_L(X)t_M(Y)-t_M(X)t_L(Y)].           (3)
In particular the entire diagonal L=M cancels BEFORE any bound is taken. Proportional feature pairs contribute exactly zero as well. If the two trace products share a common factor G, their antisymmetric bracket in unweighted features factors as G(U)G(V) times the antisymmetric bracket of the remaining products. This is an exact algebraic simplification, not a claim that disjoint remaining loops are independent or that all common factors can be dropped.

Equation (3) is absolutely convergent at fixed volume by the feature bound and the finite sum of W_L. With normalized wedges t_L wedge t_M, (2)-(3) give W as the positive Gram sum of these wedge features. In the neutral-only version first discard every feature with nontrivial character by the orthogonal projection in H, THEN form wedges. The representation still keeps the interacting w and the correct normalization from (1). Loop features are signed; neither (3) nor the positive Gram coefficients define a positive conditional loop probability for the two-copy endpoint kernel.

The Gram representation supplies a way to perform cancellations algebraically prior to estimates. It does NOT supply an upper on (1). For example bounding each bracket in absolute value by 2 times the product of the feature sup norms can lose all cancellation. The following control establishes that even a much stronger procedure, using the exact absolute value AFTER summing the determinant, fails to yield a uniform contraction in a genuine gapped gauge-invariant Wilson example.

### 3. Meaning of the absolute determinant operator

On the actual stationary physical L2(mu) take the ground-state normalized P with symmetric Markov density p(x,u) relative to mu, at any fixed finite spatial lattice and finite coupling. Define on the full ordered pair space
    A((x,y),(u,v))=|p(x,u)p(y,v)-p(x,v)p(y,u)|/2.
This is a nonnegative symmetric kernel invariant under each pair swap, hence it preserves the symmetric subspace and annihilates the antisymmetric subspace. Every row integral is <=1 by the triangle inequality and the Markov normalization. By symmetry and the elementary Schur bound its operator norm on pair L2 is <=1. For antisymmetric f the signed exterior-square kernel satisfies |W_normalized f|<=A |f|, so it is a candidate upper comparison.

Define two probability laws of four ordered physical orbit variables:
    d nu=p(x,u)p(y,v) d mu(x)d mu(y)d mu(u)d mu(v),
    d nu_cross=p(x,v)p(y,u) d mu(x)d mu(y)d mu(u)d mu(v).
They are the correct and crossed pairings of two independent stationary transitions. By direct integration, with TV defined as supremum over events,
    <1,A 1> = TV(nu,nu_cross) <= ||A|| <=1.              (4)
The constant test here belongs to the symmetric space of A; it is NOT an antisymmetric physical excitation. In the signed operator the same test is annihilated exactly. Thus if the pairing labels can be inferred from extensive endpoint data, even a correct absolute-value comparison loses its uniform contraction. This is a global norm statement rather than just a worst-exterior cross-ratio obstruction of Stage229.

### 4. An exact gapped gauge-invariant control: zero spatial Wilson coupling

Use the actual ANISOTROPIC Wilson model with beta_s=0 and fixed beta_t>0, spatial periods even and >=4, as allowed in Stage43. The unprojected raw transfer is the independent product of the normalized one-link convolutions
    k(q)=exp(beta_t Re q)/z(beta_t),
    z(beta_t)=int exp(beta_t Re q)dHaar(q).
Its top eigenfunction is constant and stationary raw measure is product Haar. The physical transfer is its restriction to vertex-gauge-invariant functions, equivalently the gauge-projected orbit transition. Raw stationary endpoint pairs push forward to that physical pair law, since the transfer commutes with the spatial gauge projection. This is an actual anisotropic lattice gauge model, NOT the isotropic four-dimensional weak-coupling trajectory.

The one-link convolution is positive semidefinite (the original exponential dot-product Gram kernel) and has a constant minorant e^(-2 beta_t), since its unnormalized kernel is >=e^(-beta_t) and its normalization <=e^(beta_t). On centered one-link functions its norm is therefore at most q=1-e^(-2 beta_t)<1: subtract the minorant, divide by the remaining mass to obtain a symmetric Markov contraction. The tensor product splits according to which factors are constant and which are centered, so the complete raw excited norm is <=q INDEPENDENTLY of the number of spatial links. Its physical invariant restriction has the same upper, as does the centered neutral restriction. In particular (1) is <=q for every volume in this model. A positive dimensionless spectral gap is proved for this control without appealing to the unsolved continuum theory.

Choose a family of m vertex-disjoint elementary spatial plaquettes, for example (1,2)-oriented faces with bases all coordinates even. There are m=V_s/8 such faces. They are edge-disjoint as well, including on periodic seams. Let F_j(X)=Re U_(p_j)(X). These are actual gauge-invariant, center-even observables. Each is centered under raw product Haar, with variance 1/4, since the product of four independent Haar link variables is Haar on S^3.

Put r=E_k Re q in (0,1). Its positivity follows by pairing positive and negative scalar coordinates in the strictly positive tilt, and its strict upper from full support. The fundamental quaternion mean under each one-link convolution conditional on its initial link is r times that initial quaternion. Independence of all four links' raw transitions and real multilinearity of the ordered quaternion product (inversion is conjugation on the unit group) yield exactly
    P F_j=r^4 F_j,    E F_j(X) F_j(U)=r^4/4.
This is an equality on the physical orbit space because F_j is gauge invariant. It also provides explicit nonzero physical excited modes in the neutral sector. There is no assumption of independence of arbitrary orbit coordinates; the listed plaquette trace pairs are independent because they use disjoint raw links in the product kinetic path.

Under nu of section 3 use the statistic
    Z_j=[F_j(x)-F_j(y)] [F_j(u)-F_j(v)],
    S_m=sum_(j=1)^m Z_j.
The Z_j are independent across the specified faces under the actual raw product path, and their joint distribution is the same after passage to the physical or even quotient because all are invariant. They lie in [-4,4]. Independence of the two replicas and the covariance above give E_nu Z_j=r^4/2. Under nu_cross the joint law is that of their negatives. Hence Var(S_m)<=16 m in both laws and Chebyshev gives
    Pr_nu(S_m<=0)<=64/(m r^8),
    Pr_nu_cross(S_m>0)<=64/(m r^8).
The same event S_m>0 tests (4) and proves
    1 >= ||A|| >= [1-128/(m r^8)]_+ -> 1.                (5)
All limits in (5) are at fixed positive beta_t with spatial volume tending to infinity. At beta_t=0 the statistic has zero signal and the claim is not made. If restricting to the neutral quotient first, the identical proof applies because the observations F_j are center even and its stationary two-copy law is the corresponding pushforward. At any fixed integer blocked time B>=1, replacing P by P^B replaces r by r^B in the preceding moment argument and the same large-volume limit holds, while the actual exterior-square norm is <=q^B.

Thus replacing the determinant by its modulus cannot prove a volume-uniform strict contraction by its ordinary L2 operator norm, even at any fixed blocked time in this explicitly gapped model. This obstruction is not a claim that every cancellation-preserving comparison fails or that the absolute operator has norm one in the isotropic model. It is a precise negative control for the proposed sign-free route, using physical invariant observables, rather than a toy nonphysical tensor-product Hilbert space. In fact the effect persists after quotienting all center symmetries.

### 5. Handoff and next genuine acceptance target

The exterior-square identity (1) and the exact loop determinant (3) are a new organizing route within this repository, not a new general algebraic theorem. The actual anisotropic control (5) explains why simply discarding the determinant sign, even AFTER the two terms are subtracted, is not a viable volume-uniform method. Retain the signed antisymmetric space throughout. A further step should find a specific cancellation-preserving local or multiscale representation and independently estimate it, with the original spatial interaction w included. In particular test any claimed coercivity mechanism against a free massless Abelian field with arbitrarily small nonzero Fourier frequency, and against the explicitly gapped control above. Do not equate any finite-volume eigenvalue identity with a positive mass estimate. Unknown vacuum eigenfunction subtraction is avoided by the ratio but unknown normalization and the physical scale are not solved. No claim that this research direction is unprecedented is justified without a separate literature audit. No six global continuum gates are closed. No numerical Wilson integration, full tests, independent proof verification, or mass-gap theorem claimed.


---

## YM-241 — Actual non-Abelian three-plaquette order-difference Rayleigh deficit

Source: [PROOF-241.md](PROOF-241.md), blob `02b83ffc36ebf864a96f5df817db0c6126c9a32c` at baseline. **Candidate increment:** Quaternion triple product known. Candidate: conditional private-link and true Wilson Rayleigh estimate; not full mass gap. **Prior art:** open. **Independent proof review:** open.

## Stage 241 — a purely non-Abelian ordered-loop difference and its physical transfer deficit

Baseline e67205579ed6a9a756c637303c8afc8ceae82bf8. Actual isotropic SU(2) Wilson theory on finite spatial tori with periods divisible by four, beta>=8, stationary restored Euclidean path and actual normalized positive physical transfer P. Test a specific cancellation-sensitive probe of the exterior square of Stage240, using a local non-Abelian order difference of closed walks. Prove a matching-order upper on its variance and lower on its transfer deficit at weak coupling under bounded inherited entropy. This is an actual Rayleigh estimate for a specified neutral observable, not an all-state gap or a common asymptotic correlation rate. No novelty or independent review claim.

### 1. A local ordered-loop difference that is identically zero for Abelian holonomies

At a fixed spatial vertex o choose the three positively oriented spatial plaquettes based there, in planes (1,2), (1,3), (2,3). Denote their based holonomies by A,B,C. Write their unit quaternion coordinates as (a,u), (b,v), (c,w) with u,v,w in R^3. Let s(q)=Re q, and define the real observable
    X=s(ABC)-s(ACB)=-2 u dot (v cross w).                 (1)
The sign follows from the imaginary part of BC-CB being 2 v cross w and its scalar part being zero. Both trace terms are actual spatial single closed walks, based at o, including repeated links where the faces touch. They have trivial center seam characters. Hence X is gauge invariant and center even. It changes sign under reversal of the order of the last two holonomies. For ANY Abelian group with a character-based scalar trace, ABC=ACB and the analogous difference vanishes exactly. This is an algebraic control, not a Maxwell spectral-gap test: a probe that vanishes identically in an Abelian model gives no information about that model's other excitations.

Use the actual stationary spatial law mu and f=X-E_mu X. In the normalized exterior square of P, the unit-vacuum wedge 1 wedge f has norm ||f||, with the convention of Stage240, and
    <1 wedge f, (I-exterior^2 P)(1 wedge f)>
       = <f,(I-P) f>.                                    (2)
This follows from P1=1 and <1,f>=0, not from an explicit vacuum wavefunction approximation. Thus a physical transfer Rayleigh estimate for this signed probe is also an antisymmetric two-copy Rayleigh estimate. The two-loop difference is not a positive mixture of those traces. It is not asserted that the full exterior-square Gram operator splits into this probe and an independently controlled complement.

### 2. Three independent private plaquette variables in the actual stationary path

Fix the full restored time window [-1,1], including both complete neighboring spatial slices and the temporal links. At time zero leave free exactly the following three positively oriented spatial links, using coordinates relative to o:
    e_A: direction 1 at (0,1,0);
    e_B: direction 3 at (1,0,0);
    e_C: direction 2 at (0,0,1).
Each occurs exactly once in its respective plaquette A, B or C and not in the other two. No two share a spatial elementary plaquette: the pair of orientations (1,3) has different coordinate 2, the pair (3,2) different coordinate 1, and the pair (2,1) different coordinate 3. Periods >=4 exclude seam identifications in these checks. The selected links are on the same spatial slice and in distinct spatial positions, so no temporal plaquette has two selected links either.

Call Z the complete exterior of these three variables in the stated window. The Stage35 endpoint vacuum factors are fixed. The original Wilson density conditional on Z factors into three independent tilted Haar laws on the free unit quaternions, with field magnitude H<=6 beta for each (four spatial and two temporal original incident faces). The map from each free quaternion to its based plaquette holonomy is an orthogonal transformation of R^4 restricted to S^3, since all other factors are fixed and inversion on S^3 is quaternion conjugation. Thus A,B,C themselves are conditionally independent tilted Haar variables with transformed fields of magnitude <=6 beta. This is an exact conditional fact in the interacting isotropic measure, not a product approximation of the stationary law.

### 3. Typical exterior gives a tangential covariance of order 1/beta in all imaginary directions

Use the stationary entropy factor of Stage53
    B_ent=1+6 log 2+(1/4) sum_i L_i^(-1) log(beta/8),
    lambda=7 beta/32, d_*=768 B_ent/(7 beta),
    C=(768 B_ent+32)/7.
Stage53's one-face tail yields E_mu d_p<=min(2,C/beta) by integrating the upper exp[-lambda(u-d_*)_+]. Here d_p=1-s(U_p). The mixed orthant bound also gives, for distinct p_i,
    E_mu prod_i d_(p_i) <= (C/beta)^(number of p_i).       (3)
Indeed integrate the joint upper orthant probability over the product of nonnegative thresholds, or compare with independent d_*+Exp(lambda) variables as in Stage53. The bounds require the inherited reflection-positive tile and stationary-limit argument, subject to independent review. There is no assumption of independence of the true three plaquette defects.

For one transformed tilted-Haar law conditional on Z, write the field direction as m in S^3 and its magnitude as H, choosing m=I when H=0. Its mean is r(H)m, with 0<=r(H)<=1 by rotation symmetry and positive tilt. If m_0<1/2, then the conditional mean of d_p=1-s(q) is >=1/2. By total expectation the probability of this bad exterior for a specified plaquette is <=2 C/beta. Define G to be the exterior event m_0>=1/2 for all three transformed fields. Union gives
    Pr(G)>= [1-6 C/beta]_+.                              (4)

We need the covariance lower in the imaginary R^3 components, not just the general radial lower of order beta^-2. Stage221 proves that for H<=1 the full ambient covariance is >=I/36 by density domination relative to Haar. For H>=1, the three covariance eigenvalues tangent to the field direction m are >=1/(200 H): in rotated scalar coordinates x, the interval Y=H(1-x) in [3/4,1] has probability >=1/50 by Stage220, so E(1-x^2)/3>=1/(200 H). By rotational invariance the radial and tangential eigenspaces are orthogonal; the radial covariance is nonnegative. For any vector z in the imaginary R^3 subspace, regarding it as (0,z) in R^4,
    |Proj_(m perpendicular) (0,z)|²
       =|z|²-[(0,z) dot m]^2 >= m_0² |z|².
Thus at every exterior in G, the covariance matrices of u,v,w conditional on Z each satisfy
    Cov(u|Z), Cov(v|Z), Cov(w|Z) >= c_beta I_3,
    c_beta=1/(4800 beta).                                (5)
For H>=1 use m_0²>=1/4 and H<=6 beta; for H<=1 use 1/36>=c_beta. This is an estimate on an actual random exterior at the given microscopic location. No globally chosen color gauge or independence between exterior fields is needed. The good-exterior event is invariant under gauge conjugation at the common base (scalar field-direction coordinate is unchanged), though the proof only needs measurability in Z.

### 4. A genuinely non-Abelian variance lower and normalized Rayleigh upper on the correlation

At fixed good Z, decompose the three independent imaginary vectors into their conditional means and centered innovations u',v',w'. Expand the determinant u dot(v cross w) by multilinearity. Terms involving different subsets of centered innovations are mutually orthogonal in conditional L2 after subtracting the constant term: at least one centered independent vector occurs only in one of the two terms, giving zero cross expectation. Hence
    Var(X|Z) >= 4 E[(u' dot(v' cross w'))²|Z].
Writing epsilon_ijk for the Levi-Civita tensor, the last expectation without 4 is its contraction with the tensor product of the three conditional covariance matrices. By (5) and positivity under tensor products, that tensor product is >=c_beta³ I. Since sum_ijk epsilon_ijk²=6,
    Var(X|Z)>=24 c_beta³ on G.
Averaging and using (4) yields
    E Var(X|Z) >= 24 c_beta³ [1-6 C/beta]_+.              (6)
For an upper in the actual stationary law, |Im q|²=1-s(q)²<=2 d_p, and the squared scalar triple product is at most |u|²|v|²|w|². Apply (3):
    ||f||²=Var_mu X <= E_mu X² <=32 (C/beta)³.            (7)
Equation (6) also lower-bounds Var_mu X. Therefore if B_ent is bounded by an absolute B0 and beta is sufficiently large, the variance of the non-Abelian difference is of order beta^-3 with strictly positive volume-independent comparison constants. This excludes the possibility that its apparent order-sensitive signal is identically absent in the actual SU(2) law. No Gaussian approximation or assumption that the three means vanish is used.

The actual physical neighboring slice X_1 (here X_1 denotes the full configuration orbit, not the scalar probe X) is Z-measurable. Conditional variance minimization and the reversible physical Markov path give
    E Var(X|Z) <= E Var(f(X_0)|X_1)
                = <f,(I-P²) f> <= 2 <f,(I-P) f>.        (8)
The last step uses positivity and contraction of P by spectral calculus. Combining (6)-(8) proves, whenever f is nonzero and beta>6 C,
    <f,(I-P) f>/||f||² >= delta_beta,
    delta_beta=(3/(8*4800³*C³)) [1-6 C/beta].             (9)
This is independent of the total spatial volume except for the explicit inherited entropy factor. Along any sequence with B_ent<=B0 and beta->infinity it is bounded below by
    delta_0=3/(16*4800³*C0³)>0,
    C0=(768 B0+32)/7,
for beta>=12 C0. In particular beta=O(log L_min) has bounded entropy, IF such a proposed trajectory is chosen; no physical scale theorem is invoked.

In terms of the normalized exterior-square operator, (2) gives the same positive Rayleigh deficit for the corresponding normalized antisymmetric state. If nu_f denotes the spectral probability of the centered unit probe f/||f|| for P, then integral (1-r) dnu_f>=delta_0. It follows, for example, that nu_f([0,1-delta_0/2])>=delta_0/2: on the complement the deficit is at most delta_0/2, and everywhere it is at most one. Thus this particular local order-difference probe has a definite fraction of its spectral weight outside the band of ratios extremely close to one. The bound can equivalently be stated on the vacuum-wedge subspace. This is NOT a lower bound for every component of that probe, its lowest spectral energy, or the centered operator norm. A tiny overlap with an arbitrarily slow collective mode can still dominate its long-time autocorrelation.

### 5. Handoff and next genuine acceptance target

The new estimate (9) is for an actual purely non-Abelian order-difference insertion, with exact conditional independence of three private plaquette links, uniform imaginary covariance on actual good exteriors, and matching variance order from inherited Wilson tails. It is an independent Rayleigh estimate, not just the exterior-square algebra of Stage240. It demonstrates a local noncommutative fluctuation with appreciable microscopic transfer deficit. It does NOT prove that noncommutative fluctuations collectively remove all low physical modes; in particular this one local observable need not span the neutral sector. It is also not a scientific novelty claim, and the elementary triple-product identity itself is standard.

The next useful direction is to test whether a whole class of cancellation-sensitive probes can be controlled by a *relative collective* form that also captures all remaining physical states, or to identify an exact obstruction to such completeness. Do not iterate individual local Rayleigh estimates or use them as a common long-time exponential rate. A genuine Abelian massless comparison must still test the full claimed contraction mechanism, not only the vanishing of (1). The interacting isotropic physical transfer normalization, independent physical scale, collective spectral upper, continuum reconstruction, and all-group extension remain unresolved. All six global continuum gates remain open. No numerical Wilson integrations, numerical tests, formal verification or independent proof review claimed; the Stage53, Stage35 and Stage221 analytic inputs require review.


---

## YM-242 — Natural-scale small-ball and approximate division on physical bands

Source: [PROOF-242.md](PROOF-242.md), blob `54bee5b5b0cbe148ea0248d60dfa00170ad41f6e` at baseline. **Candidate increment:** Trace multiplication identities and dense ideals known. Candidate specifically sections 2–4: all-exterior tilted S3 projection and physical-band conditioning. **Prior art:** open. **Independent proof review:** open.

## Stage 242 — completeness of signed order differences and quantitative division on physical bands

Baseline 314433b9d8406a8adeacb3d0aed500b55a605373. Actual finite spatial SU(2) Wilson theory with spatial periods >=4, beta>=0, stationary restored Euclidean path of Stage35 and normalized positive physical transfer P. Use the three specific plaquette anchors A,B,C and their private links of Stage241. Establish qualitative density of a class of signed order differences, and an all-exterior small-ball bound at the natural beta^(-3/2) scale of their anchor. The latter gives a uniform approximate division on the entire physical spectral band, including the neutral sector. This is a completeness and conditioning result, NOT a collective transfer contraction. No novelty or independent review claim.

### 1. Exact multiplication identity and qualitative completeness

For based holonomies of arbitrary closed walks define
    D(Q,B,C)=s(Q B C)-s(Q C B),   s=Re.
Let d=D(A,B,C), with the three elementary anchors of Stage241. In SU(2), W+W^(-1)=2s(W) I. Linearity in the first quaternion argument gives the EXACT identity
    s(W) D(Q,B,C)
       = [D(Q W,B,C)+D(Q W^(-1),B,C)]/2.                (1)
The walks are all based at the common root o; an arbitrary closed walk at another base can be transported to o along a fixed path and its inverse, preserving its scalar trace. Products and inverses here are concatenations and reversals of actual walks, not a local approximation to the connection.

Iterating (1), the product of d with ANY polynomial in closed-walk traces belongs to the linear span of signed differences D(Q,B,C) with the two anchors B,C fixed. If a trace monomial has total spatial center character chi, all terms generated have that character, because A,B,C are contractible plaquettes, and inversion does not change parity. In particular for the neutral restriction, take the even trace polynomial algebra (obtained by center averaging) and all resulting Q are even. This is a linear span result; it is not merely an algebra generated by differences.

The actual physical stationary measure mu=h^2 dm has full support and a bounded positive density relative to the compact orbit Haar reference at each fixed cutoff. More directly, by Stage241 the conditional distribution of the three anchored plaquette quaternions given the complete exterior of their three private links in a restored [-1,1] window is a product of strictly positive tilted Haar laws. For Haar quaternions the imaginary parts have continuous three-dimensional densities in the open unit ball (the boundary and the zero vector are null). Independently sampling three such vectors, the first is nonzero almost surely, the second is nonparallel almost surely, and the third is outside their span almost surely. Therefore d=-2 det(Im A,Im B,Im C) is nonzero almost surely in the actual conditional law, and hence in mu. This argument works at beta=0 as well.

Let V_chi be the closed physical L2 sector of center character chi, and let S_chi be the trace polynomials of that character. Stage23 gives density of trace polynomials, and bounded sector projection gives density of S_chi in V_chi. Multiplication by the bounded real neutral d preserves V_chi. If f in V_chi is orthogonal to d S_chi, then d f is orthogonal to all S_chi, hence d f=0 and f=0. Thus d S_chi is dense in V_chi. By (1), signed differences span a dense subspace in EVERY sector. Centering in the neutral sector preserves density in its vacuum-orthogonal part. In particular, despite the purely Abelian vanishing of every D, their centered SU(2) counterparts are qualitatively complete at fixed cutoff. No conclusion that the specific local Stage241 probes by themselves span a dense family follows; Q here can wind or have arbitrarily large length and repeated edges.

Completeness alone gives no uniform rate of decay. The inverse multiplier 1/d is unbounded, and the individual terms of a long-word expansion may have very different transfer spectral weights. We next address a quantitative part of that conditioning problem.

### 2. Uniform projection small balls for a tilted S^3 law

Use normalized Haar on S^3. Let nu_h(dq) be proportional to exp(h dot q) dHaar(q), H=|h|. Put N=1+H. For ANY fixed real k-plane E in R^4, k=1 or 2, the projected coordinate z=Proj_E q has Haar density
    (2/pi) sqrt(1-|z|^2)  (k=1),
    1/pi                       (k=2)
on the unit ball of E. This follows by the sphere area formula, or by normalizing four independent Gaussians and using the beta distribution of the squared projected length. Conditional on z, the remaining component is uniform on the sphere of radius R=sqrt(1-|z|^2) in E^perp. Each Haar projected density is <=1. By Stage18's Haar cap lower, restricting the tilt normalization to a chord cap of radius N^(-1/2) around a mode gives
    Z(h)>=exp(H-1/2)/(8 N^(3/2)),
so Z(h)^(-1)<=16 N^(3/2) exp(-H).

Let a=|Proj_E h| and b=|Proj_(E^perp) h|. The tilted projected density is at most the Haar projected density times
    Z(h)^(-1) exp(a|z|) J_(3-k)(bR),
where J_j(t)=E_(uniform S^j) exp(t omega_1).
For j=2, J_2(t)=sinh(t)/t, with its continuous value at zero, and J_2(t)<=2 exp(t)/(1+t).
For j=1, integrate the angle on [-pi,pi]. The bound 1-cos theta>=2 theta^2/pi^2 gives
    J_1(t)<=exp(t) min(1, sqrt(pi)/(2 sqrt(2t))) <=2 exp(t)/(1+t)^(1/2)
for t>0, with the same bound at zero by continuity. (The first constant is obtained by the full Gaussian line integral divided by 2 pi.) Thus, writing j=3-k, on |z|<=1/2 the tilted density is at most
    32 N^(3/2) exp(a|z|+b R-H)/(1+bR)^(j/2).             (2)
If b>=H/2, use R>=3/4 and Cauchy-Schwarz a|z|+bR<=H. Then 1+bR >=(3/8)N and (2) is <=96 N^(k/2).
If b<H/2 and H>0, put x=|z|<=1/2, y=b/H<1/2. Then a|z|+bR = H[sqrt(1-y^2) x + y sqrt(1-x^2)] <=H sqrt(3)/2. To see the upper, write x=sin theta and y=sin phi with theta,phi in [0,pi/6]; the bracket is sin(theta+phi)<=sqrt(3)/2. Since sqrt(3)/2<7/8, the exponential in (2) is <=exp(-H/8). Drop the denominator and use N^(j/2) exp(-H/8)<=N exp(-H/8)<=8. This gives an upper 256 N^(k/2). H=0 is already covered by the first case.

It follows for every t>0, with no restriction on direction h or E, that
    Pr_(nu_h)(|Proj_E q|<=t) <= min(1,600 sqrt(N) t),   k=1,
    Pr_(nu_h)(|Proj_E q|<=t) <= min(1,1200 N t^2),      k=2.    (3)
For t<=1/2 integrate the density bound 300 N^(k/2) over a line interval or disk (pi<4); for t>1/2 use probability <=1. No Gaussian approximation of the tilted law was used. In particular a projected 2-plane radius R2 has
    E_(nu_h) R2^(-1) <= 2 sqrt(1200 N),                 (4)
by the layer-cake integral int_0^infty Pr(R2<1/u) du, splitting at sqrt(1200 N). All projected zero sets are null by absolute continuity. The same inverse-moment bound holds for the full imaginary-vector norm, which dominates the norm of projection onto any fixed imaginary 2-plane.

### 3. Natural-scale small-ball bound for the actual anchor

Use the exact three private-link conditional product of Stage241. Denote the full exterior by Z and the independent conditional imaginary vectors by u,v,w. Their quaternions have transformed tilt magnitudes <=6 beta. Put M=1+6 beta, and use (3)-(4) with N<=M.

Except on null sets define r1=|u| and r2=|Proj_(u perpendicular in R^3) v|. If n=(u cross v)/|u cross v|, then
    |d|=2 r1 r2 |n dot w|.
At fixed Z,u,v, the remaining quaternion is independent and its projection onto the real one-plane spanned by (0,n) obeys (3). For any epsilon>0,
    Pr(|d|<=epsilon | Z,u,v)
       <= 300 sqrt(M) epsilon/(r1 r2).
By (4), first condition on u and average 1/r2, using its imaginary 2-plane determined by u and independence of the second quaternion given Z. Then average 1/r1. Each inverse-moment upper is 2 sqrt(1200 M). Consequently
    Pr(|d|<=epsilon | Z)
       <= min(1,1440000 M^(3/2) epsilon).               (5)
This is uniform in the WHOLE exterior, in all spatial volumes, and in beta>=0. In particular it works without Stage53's entropy bounds or a weak-field alignment event. It addresses precisely the natural scale suggested by the Stage241 variance result, rather than a much smaller artificial cutoff. Constants are conservative.

Write the rescaled real neutral anchor
    D_beta = (1+6 beta)^(3/2) d,
    C_tau={|D_beta|<=tau}.
Then for every tau>0
    Pr(C_tau | Z) <= p_tau=min(1,1440000 tau).
The same bound holds given either complete adjacent spatial slice by conditional averaging. No independence of different spatial anchors is required. This is a uniform entry bound for an event of one actual physical slice, not a vacuum-only rarity statement.

### 4. All-band conditioning and approximate division

Let P be the actual normalized positive physical transfer on L2(mu), E_r=1_[r,1](P), 0<r<=1, and Q_tau multiplication by 1_(C_tau). From (5) and the stationary path,
    P 1_(C_tau) <= p_tau
almost everywhere, since the neighboring complete physical orbit is Z-measurable. The positive selfadjoint compression Q_tau P Q_tau has norm <=p_tau: by symmetry of the stationary transition and 2|fg|<=|f|^2+|g|^2 its quadratic form on functions supported on C_tau is bounded by p_tau times their squared norm. Spectral calculus gives P>=r E_r. Compressing and using the projection norm identity yields
    ||Q_tau E_r||^2 <= min(1,p_tau/r).                  (6)
The estimate applies to arbitrary superpositions in the band, including each center sector; it is not an assumption of existence of any light centered state. In physical units r=exp(-a E) for the band of energies <=E with independently chosen spacing a.

Given f in the range of E_r, define the neutral-preserving division operator by
    g = 1_(|D_beta|>tau) f / D_beta.
It has
    ||g|| <= tau^(-1)||f||,
    ||f-D_beta g||^2 <= min(1,p_tau/r)||f||^2.            (7)
For any fixed r bounded away from zero, a prescribed accuracy is therefore obtained with a tau independent of beta and spatial volume. The bound is on the norm of the divided function g, NOT on its energy, spatial locality, degree of a trace-polynomial approximation, or the number of loops required. The divided function can have arbitrarily high energy. For a centered neutral f, centering D_beta g does not increase the approximation error, since orthogonal projection to the centered subspace is contractive.

Combining (1) with density, the g in (7) can at each finite cutoff be approximated arbitrarily closely in L2 by trace polynomials of its center character. The multiplier D_beta is bounded at each fixed beta, so the resulting rescaled signed differences approximate f to the error in (7) plus an arbitrarily small extra term. This is quantitative conditioning of the division by the anchor and qualitative completeness of the signed family. There is NO uniform cost bound for that polynomial approximation as beta or volume grow.

### 5. Handoff and next genuine acceptance target

The proposed completeness test has a positive answer for the full long-word signed family, rather than only local triples. The anchor need not have an arbitrarily bad inverse on the physical band after rescaling: (5)-(7) provide a uniform small-ball and approximate division result. This is an independent estimate on the actual SU(2) stationary law, not a finite list of trial states. It is not a collective energy inequality. In particular the Stage241 Rayleigh bound for the single local anchor cannot be multiplied by arbitrary g or promoted to the entire dense span: g can be correlated with d and cancel its fluctuations. Centering and an algebraic identity do not fix that issue.

Next step: investigate a cancellation-preserving transfer estimate for the weighted signed family that controls linear combinations in their actual norm, with a mechanism surviving division and not requiring a preexisting collective gap. Test any proposed estimate against free Maxwell and the gapped anisotropic control of Stage240. Do not iterate density statements or individual local Rayleigh bounds as mass-gap progress. The scale, collective contraction, continuum reconstruction, and all-group gates remain open (all six global gates). No numerical integration, full tests, independent verification or scientific novelty claim. Inherited Stage23/35/241 geometry and the cap lower of Stage18 remain subject to review.


---

## YM-243 — Restricted multiplication obstruction and Maxwell negative control

Source: [PROOF-243.md](PROOF-243.md), blob `a4cf4167bcfecc64904be33c48071c4db428e151` at baseline. **Candidate increment:** Free oscillator spectrum and Gaussian bridge are known. Candidate specifically sections 1–2 and the combination in section 3; not a novel Maxwell spectrum. **Prior art:** open. **Independent proof review:** open.

## Stage 243 — restricted anchor multiplication obstruction and massless Maxwell control

Baseline acd50ffd40def5e4955b7ae238f6833ec19a8c6e. Actual isotropic SU(2) stationary physical Wilson transfer P, spatial periods divisible by four, beta>=8, with the three private plaquette links and rescaled neutral ordered-loop anchor D_beta of Stages241–242. Prove a quantitative obstruction to approximating any sufficiently low-band physical state by the anchor times an exterior-measurable coefficient, even after vacuum subtraction. Then give an exact massless noncompact free Maxwell control showing why the abstract combination of high-energy anchor, dense weighted family and well-conditioned band division alone does not imply a gap. The latter uses an auxiliary determinant of independent fast physical modes, NOT an Abelian holonomy order difference. No continuum mass gap or scientific novelty claim.

### 1. Band-weighted control of the conditional anchor moments

Use the restored stationary window [-1,1]. Let Z reveal everything except the three private central spatial links of Stage241; conditional on Z the three based plaquette quaternions A,B,C are independent tilted Haar with field magnitudes <=6 beta. Write d_i=1-s(A_i) for their three defects, m_i(Z)=E[d_i|Z], and D=D_beta=(1+6 beta)^(3/2)[s(ABC)-s(ACB)]. All conditional statements refer to the actual Wilson law. The full physical orbits X_1 and X_-1 of the two neighboring slices are Z-measurable.

Suppose B_ent<=B0 with B_ent the stationary entropy of Stage61. Let E_r=1_[r,1](P), and f be a unit vector in its range. Set f_t=f(X_t) and q=<f,(I-P)f><=1-r. For the result below assume beta(1-r)<=1. At beta>=8 this implies -log r<=1. Stage61's actual band exponential moment for each specified spatial plaquette and B=1 implies, by Jensen,
    E[d_i |f_0|^2] <= C1/beta,
    C1=(64/7)(12 B0+2).
The spectral band parameter used here is the dimensionless -log r, not an assumed physical energy scale. The exact temporal increment is E|f_1-f_0|^2=2q. Using d_i<=2 and |f_1|^2<=2|f_0|^2+2|f_1-f_0|^2 yields
    E[m_i(Z)|f_1|^2]=E[d_i |f_1|^2]
       <= 2 C1/beta+8q <= (2 C1+8)/beta.                (1)
The first equality uses measurability of f_1 in Z. These inequalities also hold for the vacuum f=1, with q=0.

Choose the fixed constant K=12(2 C1+8) and the good exterior G={m_i<=K/beta for all three i}. Weighted Markov and the union bound yield
    E[1_(G^c)|f_1|^2] <=1/4,   Pr(G^c)<=1/4.             (2)
No independence of exterior fields and no excited-state density comparison with the vacuum is needed. The probability bound for the vacuum is obtained by the same calculation with f=1.

Assume additionally beta>=2K. If a transformed tilted field has direction n with scalar component n_0<1/2, then its conditional expected defect is >1/2 (its mean is r(H)n with 0<=r(H)<=1). Hence on G all three transformed field directions have scalar component >=1/2; when H=0 choose the identity as direction. The Stage241 imaginary covariance bound gives, for the unscaled d=s(ABC)-s(ACB),
    Var(d|Z)>=24/(4800 beta)^3.
The deterministic scalar triple product upper d^2<=32 d_1 d_2 d_3 and the exact conditional independence give
    E[d^2|Z]<=32 m_1 m_2 m_3<=32 K^3/beta^3.
Multiplication by the SAME scale factor for d and its variance cancels in their ratio. Therefore on G,
    Var(D|Z)/E[D^2|Z] >= c0,
    c0=3/(4*4800^3*K^3)>0.                              (3)
This is a relative conditional variance estimate, not the unconditional Rayleigh estimate for a single anchor of Stage241. Its proof uses actual band-weighted typical exteriors, not an arbitrary-boundary variance claim. Conditional second moments of D are strictly positive at every exterior by the full-support tilted laws.

### 2. A restricted multiplication space cannot retain a low-band state

Allow g to be ANY complex Z-measurable coefficient with Dg square integrable on the actual restored path. This includes coefficients depending on both neighboring slices, not just central exterior links; it is deliberately more generous than the exterior trace-polynomial ansatz. For an arbitrary complex Z-measurable target v, conditional least squares gives
    E[|v-Dg|^2|Z] >= |v|^2 Var(D|Z)/E[D^2|Z].
Indeed D is real; minimizing the quadratic over the complex scalar g at fixed Z gives the minimizer g=v E[D|Z]/E[D^2|Z]. This argument retains the signed mean and does not replace D by its absolute value.

For a centered physical unit band vector f and arbitrary complex constant c, apply this with v=f_1-c. By centering, E|f_1-c|^2=1+|c|^2. From (2) and |f_1-c|^2<=2|f_1|^2+2|c|^2,
    E[1_G |f_1-c|^2] >= (1+|c|^2)/2.
Consequently by (3)
    ||f_1-(Dg+c)||_path >= sqrt(c0/2)*sqrt(1+|c|^2).
Use ||f_0-f_1||=sqrt(2q) to obtain the independent all-band estimate
    inf_(g Z-measurable, c constant) ||f_0-Dg-c||_path
       >= [sqrt(c0/2)-sqrt(2(1-r))]_+.                 (4)
For 1-r<=c0/16 the squared error is at least c0/8. All constants are independent of spatial volume and beta under the stated assumptions. If the centered band is empty this assertion is vacuous. For a proposed continuum trajectory with bounded B_ent and beta a E->0, r=exp(-aE) satisfies the hypotheses eventually, but the trajectory itself has NOT been proved.

In particular no exterior-only multiplication of the anchor, even with arbitrary exterior dependence and neutral vacuum subtraction, can provide arbitrarily accurate representations of such low-band states. This is stronger than saying that g might cancel the local fluctuations: the quantitative division of Stage242 requires access to the private variables of the anchor if it approximates below the threshold (4). It does not exclude using several anchors, nonlinear combinations depending on those private variables, or other cancellation-preserving estimates. The full family of signed long-word differences of Stage242 allows precisely such dependence and is not contradicted by (4).

### 3. Exact massless Maxwell negative control for the abstract weighted-family route

Define a separate noncompact free Abelian lattice Maxwell model in continuous Euclidean time on a periodic spatial cubic grid of side L with lattice spacing set to one. Use the real transverse Fourier coordinates of the vector potential after quotienting additive gauge gradients, and explicitly REMOVE the harmonic zero-momentum coordinates (otherwise the free zero mode is not a normalized oscillator vacuum). The remaining finite collection of real independent oscillator modes has frequencies
    omega(k)=2 sqrt(sum_(j=1)^3 sin^2(pi k_j/L)),
    k nonzero modulo L.
This follows directly from the forward-difference curl quadratic form: on the transverse subspace at momentum k it is |z(k)|^2 times the identity with z_j=exp(2 pi i k_j/L)-1. Real sine/cosine transverse modes furnish the corresponding real oscillator coordinates. The transverse coordinates at nonzero momentum are gauge invariant under the additive gauge transformations; equivalently they can be recovered linearly from the curl by inverting its nonzero multiplier. This is a free Maxwell control with specified zero-mode removal, NOT the compact U(1) Wilson model or a construction of interacting Yang-Mills.

Each mode has Hamiltonian (p^2+omega^2 x^2)/2; subtract its vacuum energy omega/2. Rescale its configuration coordinate to have unit variance in the normalized Gaussian vacuum law. The exact stationary time-t transfer is the Gaussian Mehler channel on that coordinate, with correlation exp(-t omega). For example this follows from ground-state conjugating the oscillator generator to omega(d^2/dz^2-z d/dz), or directly using the Gaussian channel z' = exp(-t omega) z+sqrt(1-exp(-2t omega)) G. Tensorization gives the full physical free transfer; a normalized linear coordinate of the smallest nonzero frequency is an eigenfunction of eigenvalue exp(-t omega_min), omega_min=2 sin(pi/L). In particular at fixed t>0 the exterior-square norm equals exp(-t omega_min) and tends to one as L->infinity. This is the massless thermodynamic limit. It does not use a conjectured Yang-Mills trajectory.

For sufficiently large L choose nine distinct independent real transverse oscillator coordinates with frequencies in [1,4], distinct from the chosen smallest-frequency coordinate S. Such choices exist because there are a growing number of nonzero momenta with one component in [L/4,L/2], and two transverse polarizations; one can take nine different real modes. Group their standardized Gaussian coordinates into three independent R^3 vectors u,v,w and form the real auxiliary anchor D_M=det(u,v,w). It is a gauge-invariant polynomial in physical Fourier modes. It is not a commutator of Abelian holonomies (which would vanish). It has mean zero and variance 6 by independent Gaussian second moments and contraction with the Levi-Civita tensor. All its monomials use exactly one coordinate from each of three different groups; their centered coordinate factors have frequency >=1. They are orthogonal products of oscillator eigenfunctions, so
    <D_M,(I-P_t)D_M>/||D_M||^2 >= 1-exp(-3t)>0.           (5)
This holds uniformly in L. The variable D_M is nonzero almost surely. Even though D_M is unbounded, multiplication by it of bounded functions is dense in the full Gaussian L2 space: approximate an arbitrary f by D_M [1_(|D_M|>tau) 1_(|f|<=M) f/D_M] and take tau down to zero and M up to infinity. Thus a fast anchor with a dense weighted family coexists with the slow Maxwell eigenfunction S.

For the analogue of Stage242's quantitative division, D_M has an all-exterior natural-scale small-ball bound GIVEN THE OTHER OSCILLATOR MODES. In the stationary law those other modes are independent. More strongly, condition on the complete previous and next slices of the fast coordinates at times -t,+t, as well as all other modes. Independent Gaussian bridge formulas give independent central fast coordinates with arbitrary means and variances (1-r_i^2)/(1+r_i^2), r_i=exp(-t omega_i), which are >=v_t=(1-exp(-2t))/(1+exp(-2t))>0. The covariance of each projected k-plane of a fast R^3 vector is >=v_t I_k. Its Gaussian density is at most (2 pi v_t)^(-k/2) for arbitrary means. Hence for k=1,2 its projected small-ball probability is <=min(1,C_t epsilon^k) with finite C_t depending only on t. The inverse first moment of every 2-plane radius is uniformly bounded by splitting its tail integral at sqrt(C_t), exactly as in Stage242. The determinant factorization into |u|, the 2-plane projection of v perpendicular to u, and the 1-plane projection of w then proves
    Pr(|D_M|<=tau | exterior) <= min(1,C'_t tau).
No bound on the conditional means is needed. The same compression proof as Stage242 therefore gives a uniform band division error <=min(1,C'_t tau/r) for every fixed spectral band [r,1] of this Maxwell transfer. For the explicit slow mode S independent of D_M the division is particularly transparent:
    g_tau=1_(|D_M|>tau) S/D_M,
    ||g_tau||<=tau^(-1),    ||S-D_M g_tau||^2=Pr(|D_M|<=tau)->0,
and its Rayleigh deficit satisfies
    <D_M g_tau,(I-P_t)D_M g_tau> / ||D_M g_tau||^2
       -> 1-exp(-t omega_min)   as tau->0 at fixed L,
by boundedness of I-P_t and norm convergence. Then let L grow. The vacuum subtraction is unnecessary for this product since S is centered and independent. Thus no uniform positive lower on all weighted-anchor Rayleigh quotients follows from a high-energy anchor, nondegeneracy and quantitative division.

This control does not reproduce the SU(2)-specific trace multiplication identity or prove an obstruction to every genuinely non-Abelian proof. It shows that the abstract spectral inference from the properties established in Stages241–242 would fail, even on a gauge-invariant massless free model where all operators can be computed exactly. An additional estimate using the actual SU(2) interaction and coupled coefficient/anchor dependence is essential.

### 4. Decision and handoff

The new actual Wilson result is (4), a band-uniform restricted multiplication obstruction using conditional variance at true low-band-weighted boundaries, without assuming that light states exist. It rules out a particular attempted independent route: treating the non-Abelian anchor as a locally refreshed factor times an arbitrary exterior coefficient and then trying to extend the resulting control by density. The exact Maxwell negative control separately proves insufficiency of the abstract dense-anchor and division mechanism. Do not iterate individual anchor bounds or claim that all commutator-weighted states inherit (5) or Stage241's Rayleigh deficit.

Return to the signed exterior-square kernel of Stage240 and seek an actual collective estimate that retains cancellations between anchor and coefficient dependencies; alternatively stop that particular route if no independent mechanism is found. All six global continuum gates remain open. No numerical Wilson integration, numerical tests, formal verification, independent proof review or scientific novelty claim. Inherited Stage61/241 analytic inputs require review.

---

## YM-244 — Actual Wilson-band exchange noise and local Gauss-projection obstruction

Source: [PROOF-244.md](PROOF-244.md), commit `fdea4a5313af8012fa5234d917e1527a8bab693c`, blob `c382851b76dc4b04535a3dd881d9df5b1f57fc31`. **Candidate increment:** (6)-(8), exact band-to-swap-statistics connection; (2)-(3) use standard representation theory, and (5) is an algebraic obstruction. **Prior art:** open; related literature explicitly identified in the proof. **Independent proof review:** open.

## Stage 244 — exact gauge-twirled replica swaps and weak-coupling exchange noise on physical bands

Baseline 949235acccf27b9fa82ca515e2609a725be4fc2e. Actual finite spatial SU(2) Wilson theory, physical transfer in the product-Haar Hilbert space, and exterior square of Stage240. First derive exact identities for local exchange compressed to the independently gauge-invariant two-copy subspace. Then prove, using actual physical band curvature bounds, that on a matching of spatial edges the raw local swap signs become almost unbiased, including in the exact symmetric vacuum pair. Independent proof review and priority review open. This is a quantitative obstruction to a specified local gauge-projected replica comparison, not a physical mass-gap estimate.

### 1. Local exchange and independent Gauss projection

Let H_raw=L2(G^E,dHaar), G=SU(2), with E the set of positive spatial edges of a periodic torus with periods >=4. Let Q be the orthogonal average over the full vertex gauge group G^V on H_raw; H=ran Q is the physical Hilbert space. On the two-copy space let Pi=Q tensor Q. Thus the two replicas obey Gauss's law independently; replacing Pi by a diagonal common gauge projection would be a different model.

For an edge e let S_e be the unitary selfadjoint involution interchanging its two complete group coordinates, leaving all other variables unchanged. Distinct S_e commute. Their total product S_all is the global copy exchange and preserves H tensor H; on exterior^2 H it equals -I.

For a bounded local operator O on an edge set R and physical two-copy states F,G, averaging O by conjugation under the two independent full vertex gauge groups leaves <F,O G> unchanged. Denote this average by Tw_R(O). Only the vertex gauges incident to R act nontrivially on O, because the action on other edges commutes with it. Consequently
    Pi O Pi = Pi Tw_R(O) Pi.                              (1)
The average is an operator conjugation (twirl), not an assumption that the actual gauge-invariant state is a product over R.

For a single edge with distinct endpoints, Peter-Weyl decomposes L2(SU(2)) as the multiplicity-free representation of the TWO endpoint groups SU(2) x SU(2):
    H_e = direct sum_(n>=0) V_n tensor V_n^*,
    d_n=n+1,  D_n=d_n^2.
Here n is twice the spin and D_n is the dimension of the entire one-edge irreducible endpoint representation. Write P_e,n for its orthogonal projection. It commutes with every vertex gauge and acts also on the physical Hilbert space. Independent twirling on the two copies eliminates all off-diagonal irreducible blocks by Schur orthogonality. On the block (n,m), S_e maps it into (m,n), so its diagonal block is zero unless n=m. When n=m, its trace is D_n (the trace of the swap on a D_n-dimensional Hilbert space squared). Independent conjugation averages that block to the scalar D_n/D_n^2. Therefore the exact operator identity on H tensor H is
    Pi S_e Pi |_(H tensor H)
       = B_e := sum_(n>=0) (n+1)^(-2) P_e,n^(1) P_e,n^(2). (2)
The sum converges strongly and defines a positive contraction. This proof includes pseudoreal SU(2) representations: the dual endpoint factors do not alter the irreducible dimension. No spin-network factorization of the state is required.

For Abelian compact groups the same calculation has coefficient one on matching one-dimensional representations, rather than (n+1)^(-2). Unequal labels still give zero. In SU(2) there is a separate strictly non-Abelian suppression even for two matching nontrivial labels.

### 2. General regions: where the sign can survive

For a deterministic set R of edges, decompose its raw one-copy Hilbert space as a representation of all vertex gauges incident to R:
    H_R = direct sum_alpha V_alpha tensor M_alpha,
where V_alpha are inequivalent irreducible representations of this product of compact vertex groups, D_alpha=dim V_alpha, and M_alpha are their multiplicity spaces (possibly infinite-dimensional). This is the ordinary compact-group isotypic decomposition. The raw simultaneous swap of all edges in R is the swap of the two H_R factors. For unequal alpha,beta blocks the independent twirl kills the swap. For equal alpha, write the swap as the product of the swap of the irrep factors and the swap of the multiplicity factors, using the canonical regrouping of tensor factors. Twirling the first gives its normalized trace 1/D_alpha; the second is untouched because the gauge action is trivial there. Thus
    Tw_R(S_R) = direct sum_(alpha,alpha)
                  (I_(V_alpha tensor V_alpha)/D_alpha)
                         tensor Swap_(M_alpha tensor M_alpha),          (3)
zero on unequal-label blocks, and identity on all complementary raw edges. Strong convergence or the bounded block decomposition justifies this even for infinite multiplicities. Apply (1) to obtain the physical compression. This formula does not assert that every negative multiplicity direction extends to a physical state on the full graph. Boundary representation matching and the outside Gauss constraints still matter.

In particular for a matching of edges (no two have a common endpoint), the local endpoint-group actions are independent, and the twirl of S_R factors into the one-edge twirls. Equivalently, the representation on that subset is multiplicity-free under its product of independent endpoint groups. Hence for every subset J of a fixed matching M,
    Pi prod_(e in J) S_e Pi |_(H tensor H) = prod_(e in J) B_e.         (4)
For the full spatial graph (3) instead retains the multiplicity of the trivial full vertex-group representation, namely H itself. Its swap is exactly the global swap on H tensor H. This is consistent with the negative eigenvalue on the exterior square. The independently gauge-projected single-edge swaps (2) all commute, since they are functions of edge labels, even if the edges share vertices. Their product over ALL edges is positive. It therefore cannot equal the global swap on any nonzero antisymmetric physical state. More precisely
    ||(S_all - prod_(e in E) B_e)|_(exterior^2 H)|| >= 1.             (5)
Indeed on a unit antisymmetric vector the difference has expectation -1 minus a nonnegative number. This applies also to the exterior square of the neutral sector whenever its dimension is >=2 (a constant and a nonconstant plaquette trace suffice). Equation (5) is an exact obstruction to independently restoring Gauss's law after every single-edge exchange: that procedure destroys the collective sign that Stage240 needs. It is not a bound for the actual exterior-square transfer.

The representation-theoretic ingredients in (2)-(3) are standard Schur averaging and are closely related to gauge-theory entanglement edge-state decompositions. See W. Donnelly, Decomposition of entanglement entropy in lattice gauge theory, Phys. Rev. D 85 (2012) 085004, DOI https://doi.org/10.1103/PhysRevD.85.085004. A targeted bibliographic/abstract search identified that related work; no full theorem-by-theorem novelty review was performed. The candidate incremental result is the actual Wilson-band estimate below and its consequence for exchange-sign comparisons, not the general twirling algebra.

### 3. Actual physical band occupation excludes low edge representations

Now use the isotropic SU(2) Wilson transfer T of Stage27 at beta>=8 and spatial periods divisible by four. In product Haar H let A=T/lambda0, lambda0 its true top eigenvalue, and let E_r=1_[r,1](A), 0<r<=1. This is the same band as the stationary P under the unitary map f -> h f, with actual positive vacuum h. All estimates below refer to the true interacting transfer, not the isolated kinetic operator.

Assume B_ent=1+6 log 2+(1/4) sum_i L_i^(-1) log(beta/8)<=B0. The repeated-history Stage61 bound for any fixed elementary spatial plaquette p gives for every unit psi in ran E_r,
    ||1_(d_p>u) psi||^2 <= min(1,r^(-1) exp(12 B0+1-7 beta u/64)),
where d_p=1-s(U_p) and u in (0,1]. This follows exactly by applying its band exponential moment to f=psi/h at B=1; the squared Haar norm of psi is the stationary state-weighted probability. The inherited Stage53/61 derivations remain subject to review.

Fix any edge e and choose an incident elementary spatial plaquette p. With every other edge fixed, the map U_e -> U_p is a Haar-preserving translation/inversion combination. Thus the Haar volume of the good set {d_p<=u} in this one free edge is at most u^(3/2), uniformly in the exterior: integrate the scalar Haar density (2/pi)sqrt(2d-d^2) from 0 to u and use 4sqrt(2)/(3pi)<1.

Let L_e,N=sum_(n=0)^N P_e,n be the cutoff projection, with one-edge rank R_N=sum_(n=0)^N (n+1)^2. Its kernel diagonal is the constant R_N by left/right invariance and normalization of Haar. For each fixed exterior, the Hilbert-Schmidt norm of L_e,N multiplied on the right by the good-set indicator is at most sqrt(R_N u^(3/2)): the squared norm equals the integral of the projection diagonal over that set. The same operator-norm upper holds for the full edge/exterior direct integral. Split psi into good and bad multiplication parts and apply the triangle inequality. This proves an all-band operator estimate
    ||L_e,N E_r||^2 <= delta :=
      min(1,[sqrt(R_N u^(3/2))
           + sqrt(min(1,r^(-1) exp(12 B0+1-7 beta u/64)))]^2).       (6)
The bound is uniform over the chosen edge and surrounding volume. No simultaneous all-edge independence or operator commutation between the plaquette indicator and L_e,N is assumed. The estimate is a LOW-representation exclusion, distinct from the high-representation tail on the symmetrically conjugated transfer of Stage24.

For example, choose N=floor(beta^(1/4)) and u=(128/7) log(beta)/beta once u<=1. Then exp(-7 beta u/64)=beta^-2, R_N<= (N+1)^3, and for r>=r0>0,
    delta=O(beta^(-3/4)(log beta)^(3/2)+beta^-2) ->0.
The O constant depends only on B0,r0. In particular it holds for the exact Haar-space vacuum h (r=1), and for arbitrary vectors in the specified band regardless of its dimension. It does not show that there are nonvacuum states with r near one.

### 4. Actual two-copy band estimates and the raw matching sign law

Let F be a normalized physical two-copy vector in ran(E_r tensor E_r), not necessarily decomposable, and allow either global exchange parity. For each e, the form of (2) and the label projections give the operator upper
    0<=B_e<=L_e,N^(1)+(N+2)^(-2) I.
The first term covers all labels n<=N in copy one; above N the coefficient is at most (N+2)^(-2). Thus, with delta from (6),
    0<=<F,B_e F><=epsilon_beta:=min(1,delta+(N+2)^(-2)).             (7)
This holds for arbitrary band superpositions, including vacuum wedges if present, with no factor proportional to volume. In particular the restricted norm of E_r tensor E_r sandwiching B_e is at most epsilon_beta. Under the example trajectory above epsilon_beta->0. The raw local exchange has nearly zero mean even in the actual symmetric vacuum pair h tensor h, whose global exchange is exactly +1. It is not a sign of physical excitation energy.

More is true for any vertex-disjoint matching M of m edges. Consider the joint spectral measurement of the commuting RAW involutions S_e, e in M, in the normalized state F; this is a well-defined probability on signs sigma_e in {+1,-1} in the extended raw Hilbert space. Its moments on every subset J are <F,prod_(e in J) S_e F>. By (4) they equal <F,prod_(e in J) B_e F>.

All the one-edge representation-label projections in both copies commute. Their joint weights in F define an actual probability on label arrays (n_e^(1),n_e^(2)). For each such label array define independent auxiliary signs with mean
    b_e=1_(n_e^(1)=n_e^(2))/(n_e^(1)+1)^2.
The subset moments of the mixture of these independent signs equal the moments just computed. Since all subset moments determine a finite binary law by Fourier inversion, this is EXACTLY the joint law of the raw swap signs. The labels here are a latent mixture for that law, not simultaneous projective measurements of S_e and each unswapped copy's label, which need not commute. No factorization of the true interacting state or its label law is assumed.

Let M_- count the number of -1 signs in this matching, m>=1. Conditional on the label array, it is a sum of independent Bernoulli variables with probabilities (1-b_e)/2. Its conditional variance is <=m/4. The conditional mean of M_-/m is 1/2-(sum b_e)/(2m). From (7), E b_e<=epsilon_beta. Since 0<=b_e<=1, Jensen or x^2<=x gives E[(sum b_e/m)^2]<=epsilon_beta. The conditional variance identity yields the quantitative all-band statement
    E_F[(M_-/m-1/2)^2] <= 1/(4m)+epsilon_beta/4.                   (8)
For any growing deterministic matching with m->infinity along beta->infinity and bounded B_ent,r>=r0, the negative sign fraction converges to 1/2 in mean square and probability. The result holds even in h tensor h, and also in any normalized antisymmetric state in the band if one exists. On even compatible spatial periods a matching of size V_s/2 exists by pairing each even-x vertex with its next x-neighbor. No assumption of the physical scale relation is needed; beta=O(log L_min) with beta->infinity is just one possible bounded-entropy regime.

For a fixed m the mixture description also bounds the total variation distance of the sign law from m independent fair signs by min(1,m epsilon_beta/2): conditional on labels, couple each Bernoulli sign to a fair sign with discrepancy b_e/2, then use a union bound and average. This does not claim whole-growing-matching total variation convergence outside that explicit budget. Equation (8) needs no such restriction.

### 5. Handoff and limits

New candidate increment: (6)-(8) quantitatively connect actual interacting physical band curvature to local replica-exchange sign statistics through low-representation exclusion and exact gauge averaging. They show that a large density of locally negative swap signs is not a detector of global antisymmetric physical excitations: the exact symmetric vacuum has the same limit. The purely algebraic obstruction (5) explains why simply inserting separate Gauss projections after local swaps cannot recover the sign of the physical exterior square. Neither result rules out a joint gauge projection on connected regions, or a mechanism controlling their multiplicity-space swap in (3).

Next genuine target: estimate transfer on the coupled representation-multiplicity spaces of connected regions, keeping the global sign and actual interacting spatial weight. In particular do not count raw local swap defects as physical antisymmetric energy; the true vacuum already produces them. A regionwise estimate must discriminate between the two exchange parities rather than merely detect high spins. No mass gap, physical scale relation, collective spectral upper, continuum reconstruction, all-group extension, or closed continuum gate is obtained. All six global continuum gates remain open. No numerical Wilson integration, numerical tests, formal verification or independent proof review claimed. Literature priority for the candidate increment is unverified.

---

## YM-245 — Regional swap suppression from joint physical boundary-charge uncertainty

Source: [PROOF-245.md](PROOF-245.md), commit `97cdd4d2c77a336ee2a8d351f09cd2836244976e`, blob `23002f07ffd2efdd4589c5ff9e5e9dc63c447ad0`. **Candidate increment:** (4), (6)-(8), joint physical-band estimate using mixed plaquette witnesses; standard gauge-entanglement dimension factors and purity identity excluded from priority claim. **Prior art:** open; targeted related-work check in section 6. **Independent proof review:** open.

## Stage 245 — all-band regional swap suppression from boundary-charge uncertainty

Baseline 9a9515e60a89ee3d422521cb9b3118336d1bcd12. Actual isotropic finite spatial SU(2) Wilson theory with spatial periods divisible by four, beta>=8. Use the actual positive normalized physical transfer in product Haar space and the independently gauge-twirled regional swap of Stage244. Prove a joint low-representation exclusion for separated mixed boundary vertices of ANY deterministic proper edge region, followed by an area-order upper on the magnitude of the compressed regional exchange, uniform over the entire physical transfer band. In particular the actual symmetric vacuum pair satisfies the same suppression, including an explicit lower on its extended-space second Renyi entropy. This is a genuine regional estimate, not the collective sign contraction needed for a mass gap. Correctness and priority review open.

### 1. Boundary representations and a mixed plaquette witness

Let E be the positive spatial edges of the connected periodic cubic graph. Fix a nonempty proper deterministic subset R of E; R need not be connected. Write partial vertex gauge actions on R: at v rotate only the edges in R incident to v (left multiplication on outgoing edges and right inverse multiplication on incoming edges). Denote the representation of this SU(2) by G_(v,R). Actions at different vertices commute because on a shared edge they act at opposite ends. Let n_v label its irreducible representations, n_v=0,1,..., with dimension n_v+1, and let L_(v,R,N) project onto n_v<=N in the full one-copy raw Haar Hilbert space. Such spectral projectors commute with full vertex gauge transformations: at v the full action is the product of the partial action on R and its commuting complementary action, and at every other vertex the actions commute. Thus the projectors preserve the physical subspace. They also mutually commute for distinct vertices.

Call v mixed if at least one incident edge belongs to R and one belongs to its complement. Let boundary_R be the set of mixed vertices and k_R its cardinality. A nonempty proper subset of the edges of a connected graph with no isolated vertices has at least one mixed vertex. Otherwise membership would be constant along every chain of incident edges, hence on the entire graph.

At a mixed vertex v there are six distinct incident edges in the three spatial directions, with either sign. Among them there must be two perpendicular edges with opposite R membership: the graph on the six incident directions connecting perpendicular pairs is connected, and a nontrivial binary partition of a connected graph has a crossing edge. These two edges are the two sides at v of an elementary spatial plaquette p_v (possibly described by a reversed orientation and translated base). The other two edges of the face do not meet v. Under G_(v,R) exactly ONE of its two sides at v is rotated. Consequently as a function of the partial gauge rotation g_v in SU(2), its holonomy based at v is A g_v B or A g_v^(-1) B for fixed unit quaternions A,B, after cyclic rearrangement or reversal if needed for its scalar trace. Haar on g_v therefore induces exactly Haar on that plaquette holonomy, regardless of the exterior and starting field. This holds for arbitrary R, even when it contains loops and all kinds of intertwiner multiplicity spaces.

Choose a maximal set M of mixed vertices with pairwise graph distance at least three. Every mixed vertex lies within graph distance two of a selected vertex, by maximality. A degree-six graph ball of radius two has at most 1+6+36=43 vertices. Hence
    m=|M| >= k_R/43.                                      (1)
We use this conservative constant. The selected stars do not overlap and no p_v contains any other selected vertex, since the four vertices of a plaquette are all at distance at most two from v. In particular all witness faces are distinct. These geometry statements hold also on the stipulated periodic tori.

### 2. A product Haar uncertainty estimate along partial gauge orbits

Fix any subset J of M of cardinality j>=1. For each v in J choose a deterministic incident edge of R; these edges are distinct and no edge is incident to two selected vertices. Use its quaternion, inverted if incoming, as q_v, so that the action G_(v,R)(g) multiplies q_v on the left by g. Gauge-transform the other R-incident edges by q_v^(-1), leaving the selected coordinate as an independent parameter rather than replacing it by a variable identity in the measure. More explicitly, store the transformed other edge coordinates and reconstruct the original ones by the inverse partial action, with the selected oriented coordinate reconstructed as q_v (or q_v^(-1) in the original positive orientation). At fixed q_v each of these changes of the other quaternion coordinates is Haar-preserving left/right multiplication. Because the stars do not share edges, Fubini gives an exact product reference dq_J times Haar on all remaining coordinates. In these coordinates the partial gauge action on R at v is ordinary left multiplication on q_v and fixes the remaining coordinates. This is an orbit coordinate decomposition for the RAW product Haar measure, not a probability factorization of the interacting physical state.

In these coordinates the cutoff L_(v,R,N) is the Peter-Weyl cutoff of rank R_N=sum_(n=0)^N (n+1)^2 on the q_v factor. Its diagonal kernel equals R_N by translation invariance and normalized Haar. Fix remaining coordinates. By the witness construction, the event A_v={d_(p_v)<=u}, with d_p=1-s(U_p) and 0<u<=1, is a set in the single variable q_v of Haar volume <=u^(3/2), using the scalar Haar density (2/pi)sqrt(2d-d^2) and 4sqrt(2)/(3pi)<1. It depends on no other selected gauge variable because p_v contains none of their vertices. The event A_K=intersection_(v in K) A_v for K subset J is therefore a product of such sets in these fiber coordinates.

Let L_K be the product of the low-label projectors on K, L_empty=I. The Hilbert-Schmidt norm of a rank R_N projection multiplied by a set indicator of Haar measure p on its right equals sqrt(R_N p), because its kernel diagonal is R_N. The operator norm is no larger. Tensorization on K and direct integration in the remaining coordinates give the exact all-volume operator bound
    ||L_K 1_(A_K)|| <= a_N(u)^|K|,
    a_N(u)=min(1,sqrt(R_N u^(3/2))).                       (2)
In particular ||L_J 1_(A_K)|| obeys the same bound, since L_J=L_(J minus K) L_K. No commutation of plaquette multiplication and label projections is assumed. The operator comparison uses the unweighted Haar Hilbert space, with the actual physical states supplied separately in the next section.

### 3. Joint boundary-charge exclusion in the actual Wilson transfer band

In the physical Haar Hilbert space H let A=T/lambda0, lambda0 the actual largest eigenvalue, and E_r=1_[r,1](A), 0<r<=1. Use the unitary identification psi=h f with stationary L2(mu), mu=h^2 Haar. Assume the inherited entropy factor
    B_ent=1+6 log 2+(1/4) sum_i L_i^(-1) log(beta/8) <= B0.
Here and below L_i are spatial periods. Stage61's actual band exponential moment for any finite list of distinct spatial plaquettes, with unit weights and one time step, implies for each unit psi in ran E_r,
    int exp(alpha sum_(v in J) d_(p_v)) |psi|^2 dHaar
       <= r^(-1) exp(C j),
    alpha=7 beta/64, C=12 B0+1.                           (3)
The bound holds for every band superposition, not just the vacuum, and its factor r^(-1) is charged once for the WHOLE list. Stage53/61 derivations remain subject to independent review.

For this fixed J put l=ceil(j/2). Split configuration space into the event G_J that at least l witness plaquettes satisfy d_(p_v)<=u, and its complement. If G_J fails, at least j-l+1>=j/2 defects exceed u. Equation (3) and exponential Markov give
    ||1_(G_J^c) psi||^2 <= r^(-1) exp[(C-alpha u/2)j].
On G_J partition the configurations measurably according to one of the subsets K subset J of size l for which A_K holds (for example the first in a fixed ordering). Each resulting disjoint piece is contained in A_K. Using (2), the triangle inequality and at most 2^j pieces yields
    ||L_J 1_(G_J) psi|| <= 2^j a_N(u)^l
                         <= 2^j a_N(u)^(j/2).
Consequently, using ||L_J||<=1 and (x+y)^2<=2x^2+2y^2,
    ||L_J E_r||^2 <= min(1,4 r^(-1) zeta^j),
    zeta=max(4 a_N(u),exp(C-alpha u/2)).                  (4)
Indeed the squared good contribution is <=4^j a_N(u)^j and the squared bad contribution is bounded by the exponential moment. We use 2+2/r<=4/r. This is a joint LOW-representation exclusion for any separated collection of partial boundary charges, not the high-spin cutoff of Stage24 or the single full-edge statement of Stage244. It does not assert independent boundary charges.

For example, choose N=floor(beta^(1/4)), u=(512/7) log(beta)/beta once u<=1. Then
    a_N(u)=O(beta^(-3/8)(log beta)^(3/4)),
    exp(C-alpha u/2)=exp(C) beta^(-4),
so zeta->0 along beta->infinity at bounded B0. The constants in these asymptotic statements are independent of J, R, and the total volume. All estimates (1)-(4) are nonperturbative at the given finite cutoff; there is no claimed physical running scale.

### 4. Suppression of regional exchange on the complete physical band

On two independently gauge-invariant copies let Pi be the product of the full Gauss projections, S_R the raw swap of all edges in R, and B_R the restriction of Pi S_R Pi to H tensor H. Stage244 gives the exact regional twirl formula. In the irreducible boundary/vertex-group block alpha on each copy, it is zero unless the two labels alpha match, and in a matching block it is D_alpha^(-1) times the identity on the representation factors and the swap of the multiplicity factors, where D_alpha=prod_v (n_v+1). The representation dimensions include all vertex groups incident to R. Internal vertex charges are trivial on the physical states but need not be omitted to obtain an upper. In particular the absolute operator, which commutes with the label projectors, satisfies
    |B_R| <= prod_(v in M) (n_v^(1)+1)^(-1)                 (5)
as an operator form on the two-copy physical space. The notation on the right is functional calculus of the first-copy partial representation projectors. For clarity the independently twirled operator commutes with Pi; on its raw blocks its absolute value is the matching-label projection divided by D_alpha. Restriction to the reducing physical subspace preserves this absolute-value calculation. This does not require the multiplicity swap itself to be positive, or the boundary representation distribution to factor.

Let F be any unit vector in ran(E_r tensor E_r). We bound <F,|B_R|F>. The commuting first-copy partial-label projectors have a joint probability in F. For any subset J of M the probability all its labels satisfy n_v<=N is at most the right side of (4), because its projection is L_J tensor I and the first-copy band projection is E_r. This is true even for an entangled F.

If fewer than ceil(m/2) of the m labels are low, at least m/2 labels exceed N, and the right side of (5) is <=(N+2)^(-m/2). If at least ceil(m/2) labels are low, their joint probability is at most 2^m times the upper (4) with j=ceil(m/2), by a union over subsets. For zeta<=1 this gives the uniform bound
    ||(E_r tensor E_r) B_R (E_r tensor E_r)||
       <= min(1, (N+2)^(-m/2) + 4 r^(-1) (2 sqrt(zeta))^m). (6)
In fact the same upper applies to the positive compression of |B_R|, which is stronger. To justify the norm for the signed B_R use selfadjointness and |<F,B_R F>|<=<F,|B_R|F>. The union bound is over subsets of boundary vertices only, not over all spatial configurations or all regions; the constants are nevertheless uniform for every deterministic R. No simultaneous random-region choice is asserted.

Under the explicit choices of N,u in section 3, for sufficiently large beta depending only on B0, 2 sqrt(zeta)<=beta^(-1/8) (its asymptotic order is at most beta^(-3/16)(log beta)^(3/8)), and (N+2)^(-1/2)<=beta^(-1/8). For r>=r0>0, (1) and (6) imply
    ||(E_r tensor E_r) B_R (E_r tensor E_r)||
       <= min(1,(1+4/r0) exp[-(k_R/344) log beta]).       (7)
Thus EVERY deterministic proper region, connected or not, has a regional swap suppressed exponentially in its number of mixed vertices, at a rate increasing logarithmically in beta. The estimate includes vacuum and all possible low-energy states in both exchange parities. It applies also to the neutral sector by restriction. The particular inverse-dimension factor used in (5)-(7) is specific to non-Abelian SU(2): for Abelian one-dimensional irreducibles it does not yield this suppression. This is not a claim that Abelian regional swaps lack other sources of suppression.

### 5. Exact symmetric vacuum control and the remaining collective sign

Let h be the normalized positive physical Haar-space vacuum. In the raw edge tensor factorization H_raw=H_R tensor H_(E minus R), form the reduced density rho_R by tracing out complementary edges of |h><h|. Its purity satisfies the exact swap identity
    Tr rho_R^2=<h tensor h,S_R (h tensor h)>
               =<h tensor h,B_R (h tensor h)>.
This identity follows by expanding the pure state in any product orthonormal basis (or its Schmidt decomposition); it is valid for this extended raw Hilbert space. The physical gauge-invariant Hilbert space itself is not asserted to factor by regions. Since h belongs to E_1, (7) with r0=1 yields the extended-space second Renyi entropy bound
    -log Tr rho_R^2 >= max(0,(k_R/344) log beta - log 5).  (8)
This lower contains a kinematic boundary representation contribution; it is NOT a statement about distillable entanglement, continuum-subtracted entropy, or a gap. It applies to the exact vacuum of the interacting isotropic model under bounded B_ent. The same proof would constrain any pure physical band state in this reference factorization.

The complementary regional swap has S_(E minus R)=S_all S_R, where the global swap commutes with Pi and all regional raw swaps. Thus on H tensor H, B_(E minus R)=S_all B_R. In an exact symmetric or antisymmetric state, their expectations are equal or opposite, respectively, but both magnitudes are bounded by (7). The full global swap remains exactly +1 or -1 on its respective eigenspaces. It does not follow that a product of regional compressions approximates the global exchange. In particular no positive collective excitation-energy estimate follows from the area-order suppression: the symmetric vacuum already exhibits it. Equations (7)-(8) address a fixed-time gauge-representation mechanism, not the decay in Euclidean time of a signed transfer.

### 6. Prior art, handoff and decision

Known related framework: W. Donnelly, Decomposition of entanglement entropy in lattice gauge theory, Phys. Rev. D 85, 085004 (2012), https://doi.org/10.1103/PhysRevD.85.085004, arXiv:1109.0036; and Entanglement entropy and nonabelian gauge symmetry, arXiv:1406.7304. A targeted bibliographic/abstract search on 2026-12-09 confirms that the inverse representation-dimension contribution and the separation between representation factors and multiplicity spaces are established gauge-entanglement ideas. The exact purity identity and basic Schur averaging are also standard. This is not a full-text comparison or a priority certification.

Candidate increment: the actual Wilson-band joint boundary-charge uncertainty estimate (4), regional swap compression bound (6)-(7), and its explicit vacuum corollary (8), using mixed plaquette witnesses for arbitrary edge regions and charging the spectral normalization only once for a separated collection. These go beyond Stage244's matching of single edges. They are subject to independent analytic and prior-art review; they are not claimed to be absent from all earlier literature.

Decision: even a joint regional Gauss projection does not suffice as an unrenormalized sign detector, because the representation dimensions produce an overwhelming vacuum boundary factor. A future route should remove that factor at the operator/block level and control the remaining coupled multiplicity swap, not divide by an unknown expectation or discard signs. An independently controlled estimate discriminating global exchange parity is still needed. The physical scale, infrared entrance, full spectral bridge, neutral weak gap, continuum reconstruction, and all-group extension remain open. No numerical Wilson integrations, test execution, formal verification, independent proof review, or scientific novelty certification claimed.

---

## YM-246 — Dimension-renormalized regional swap and boundary-label collision obstruction

Source: [PROOF-246.md](PROOF-246.md), commit `1b078080a5f64c899cd8cd6b5f3c21f80332e874`, blob `e5f76c351386b4e2db5af4e947d8bd4bb4fc6914`. **Candidate increment:** (5), (8)-(10), actual physical band label anti-concentration and collision suppression. **Prior art:** open; standard decomposition and swap identities excluded from priority claim. **Independent proof review:** open.

## Stage 246 — dimension-renormalized regional swap and actual boundary-label collision obstruction

Baseline 6f964dbbe50c51cc74417277d81a21ce4500b823. Actual isotropic finite spatial SU(2) Wilson theory on spatial tori with periods divisible by four, beta>=8. Use the actual positive transfer on physical Haar space, the exact regional gauge twirl of Stage244 and mixed-vertex geometry of Stage245. Remove the inverse representation-dimension factor by a bounded operator construction, retaining the multiplicity-space swap. Then establish an actual all-band upper on the probability of a matching boundary label in two copies, including arbitrary entangled band vectors, by combining single-label Haar uncertainty with a new partial-gauge Casimir moment bound for the true interacting transfer. This tests the proposed dimension-renormalization route. It is not a collective gap theorem. Independent proof and priority review open.

### 1. Exact dimension renormalization, without an unbounded quotient on states

Let H be the physical invariant subspace of raw spatial product Haar L2. For a fixed nonempty proper deterministic edge region R, decompose the raw R Hilbert space under the vertex gauge group as the direct sum of V_alpha tensor M_alpha, with D_alpha=dim V_alpha. The label alpha specifies the irreducible of every incident vertex group. The raw complement is decomposed analogously; extend both representations to the full spatial vertex group by trivial action on missing vertices.

The full Gauss-invariant space for the cut has the exact isometric decomposition
    H = direct sum_alpha M_alpha^R tensor M_(alpha^*)^(R^c).
Indeed the invariant subspace of V_alpha tensor V_gamma is zero unless gamma=alpha^*, and otherwise is one dimensional by irreducibility. Choose its normalized invariant vector. This is the usual compact-group representation decomposition, not a physical tensor factorization with all labels discarded. For SU(2) all irreducibles are self-dual; keeping the dual notation is convenient. Interior vertices have trivial charges on physical states. Every allowed alpha block can have nontrivial multiplicities.

On two independently physical copies let B_R=Pi S_R Pi restricted to H tensor H, with S_R the raw edge-region swap and Pi the two Gauss projections. Stage244 gives on equal-alpha blocks B_R=D_alpha^(-1) times the swap of the two R multiplicity factors, leaving the complementary multiplicities unchanged; unequal-alpha blocks give zero. This also follows by contracting the normalized invariant vectors, whose reduced irrep density is I/D_alpha. The complementary region has the same representation dimensions by conjugate matching in each copy.

Define Q_match as the orthogonal projection onto equal-alpha blocks in the two physical copies. Define C_R to act by the R multiplicity swap on those blocks and zero on their orthogonal complement. Thus C_R is a bounded selfadjoint contraction. It equals the blockwise dimension-rescaled B_R, but is DEFINED by this bounded direct sum, not by multiplying arbitrary vectors by an unbounded inverse factor. Equivalently it is the strong limit of sums of D_alpha B_R restricted to finite sets of matching labels. There is no division by the unknown vacuum purity, expectation, or probability.

The same definition for the complement gives exactly
    C_R^2=C_(R^c)^2=Q_match,
    |C_R|=Q_match,
    C_R C_(R^c)=C_(R^c) C_R=Q_match S_all.                 (1)
The second equality uses selfadjointness. In equal-label blocks the product exchanges both multiplicity factors and hence the two full physical copies; on unequal blocks it vanishes. The global swap S_all preserves Q_match. In particular any unit global antisymmetric F has <F,C_R C_(R^c) F>=-||Q_match F||^2; for symmetric F the sign is positive. These statements recover the exact sign ON the matched subspace, without the D_alpha factor. They do not yet show that the matched subspace has substantial physical band weight.

### 2. A new partial-gauge Casimir upper for actual physical bands

Use H_raw=L2((SU(2))^E,dHaar) and the raw transfer
    T(U,V)=w(U)w(V) exp(beta sum_e U_e dot V_e),
    w(U)=exp[(beta/2) sum_(spatial p) s(U_p)].
An optional common kinetic normalization cancels. Its normalized positive top eigenfunction h is gauge invariant, and the same top eigenvalue lambda0 belongs to the physical restriction by Stage27. Let A=T/lambda0 restricted to H and E_r=1_[r,1](A). Write mu=h^2 Haar. The stationary raw pair of Stage183 has density
    lambda0^(-1) h(U) T(U,V) h(V)
relative to the two raw Haar factors. Its invariant observables give the actual physical path. Define q(f)=<f,(I-P)f> with P the true normalized stationary physical transfer.

Assume B_ent<=B0 as in Stage245 and beta(1-r)<=1. At beta>=8 we have r>=7/8 and -log r<=1. For a unit band vector f in stationary L2(mu), Stage61's actual spatial plaquette band exponential moment, with Jensen, gives
    E[d_p(U)|f(U)|^2] <= C1/beta,
    C1=(64/7)(12 B0+2).
Here d_p=1-s(U_p). Since q(f)<=1-r and E|f(U)-f(V)|^2=2q(f), we have the cross-endpoint estimate
    E[d_p(U)|f(V)|^2] <= 2 C1/beta+8 q(f)
                       <=(2 C1+8)/beta.                  (2)
Indeed |f(V)|^2<=2|f(U)|^2+2|f(V)-f(U)|^2 and d_p<=2.

For the temporal defect d_e^t=1-U_e dot V_e, Stage192 section 1 gives
    E[1_(d_e^t>=u)|f(V)|^2]
       <=2 min(1,4 exp(-beta u/8))+2 q(f), 0<u<=2.
This bound uses the actual three-copy Gaussian augmentation and is valid for invariant f in the original raw stationary pair; it is not an assumption that the auxiliary cyclic gauge-fixed ensemble obeys chessboard estimates. Integrating in u from zero to two yields
    E[d_e^t |f(V)|^2] <=64/beta+4 q(f)<=68/beta.          (3)
The constants can be weakened harmlessly; no independence of spatial or temporal defects is needed.

At any vertex v incident to R let D_(v,R,j), j=1,2,3 be the infinitesimal partial gauge action on R at that vertex in the three unit imaginary quaternion directions. These are skew-adjoint first derivatives in raw Haar space, with the sign choice for pullback irrelevant to their squared norms. The positive partial Casimir is
    C_(v,R)=-sum_j D_(v,R,j)^2,
with eigenvalue n(n+2) on the irreducible label n (twice the spin) for the round unit S^3 convention. This follows from the usual SU(2) Peter-Weyl/Laplacian identity. A partial rotation does not preserve the full physical subspace, but its Casimir and label projectors do. We bound its form in the raw space on actual physical states.

A fixed unit partial generator changes only the R edges incident to v (at most six). For a spatial plaquette not meeting v the derivative of its trace is zero. For one meeting v, both incident sides are either untouched, both rotated (conjugation of the based holonomy, leaving its trace fixed), or exactly one is rotated. In the last case the derivative of its scalar trace has magnitude <=sqrt(1-s_p^2)<=sqrt(2d_p), by the unit quaternion tangent formula. There are at most twelve elementary spatial plaquettes containing v (three unoriented coordinate planes and four choices of signs). For each affected kinetic edge term U_e dot V_e, the derivative in U is bounded by sqrt(1-(U_e dot V_e)^2)<=sqrt(2d_e^t). Therefore the real score l_j(U,V)=D_(v,R,j)^U log T(U,V) satisfies
    |l_j|^2 <=36 beta^2 [sum_(p containing v) d_p(U)
                           +sum_(e incident to v) d_e^t].             (4)
Use the triangle bound on the derivative of log w (coefficient beta/2) and of the kinetic exponent (beta), then Cauchy-Schwarz over at most eighteen terms, each bounded by beta sqrt(2d). Unaffected terms can be added as nonnegative defects. All estimates are uniform in R,v.

Take any unit psi in ran E_r in Haar space. Write psi=A phi with phi=A^(-1) psi on the band; ||phi||<=1/r and phi is still physical in the same band. Let f=phi/h in stationary space. Differentiating the original raw integral representation of A phi gives
    D_(v,R,j) psi(U)=h(U) E[l_j(U,V) f(V)|U].
This is the derivative of the UNNORMALIZED kernel with the original normalization lambda0 fixed, so there is no derivative of a conditional normalization and no neglected derivative of h. The equality is an expression for D psi obtained by differentiating T; the right hand side rewrites the result using the true pair law. At fixed finite volume the kernel is smooth with bounded derivatives, justifying differentiation for L2 inputs by Cauchy-Schwarz. Jensen, (2)-(4) applied to f/||f|| if nonzero, and the norm bound on phi now imply
    ||D_(v,R,j) psi||^2
       <=36 beta r^(-2) [12(2 C1+8)+6*68].
Summing the three generators and using r>=7/8 yields the uniform Casimir form upper
    <psi,C_(v,R) psi> <= K beta,
    K=144 [12(2 C1+8)+408].                              (5)
Indeed 108*(8/7)^2<144. The upper holds for every band superposition. The corresponding high-label tail, by positivity and spectral calculus of the partial Casimir, is
    ||1_(n_v>N) E_r||^2 <= min(1,K beta/[(N+1)(N+3)]).   (6)
The comparison is on the physical band of w K w itself, not just the unitarily related symmetrized kinetic transfer or the raw isolated kinetic spectrum. No spatial-volume prefactor occurs. The restriction beta(1-r)<=1 is essential to this proof of (5); it is satisfied in the vacuum and on sufficiently low physical bands if beta a E tends to zero, an unproved scale hypothesis.

### 3. Single-label uncertainty at every mixed boundary vertex

Let v be a mixed vertex of R. Stage245 constructs an elementary witness plaquette p_v with precisely one R-incident side at v. Choose any R-incident edge as the orbit coordinate q_v, using its inverse if incoming. By the Haar-preserving partial gauge coordinate change of Stage245, G_(v,R) becomes left multiplication on q_v and the other coordinates stay fixed. For fixed exterior the condition d_(p_v)<=u, 0<u<=1, has q_v-Haar measure <=u^(3/2), since the witness holonomy is a translated or inverted copy of q_v. Thus the projector L_(v,R,n) onto the EXACT irreducible label n in this fiber has rank (n+1)^2 and constant diagonal kernel (n+1)^2, and
    ||L_(v,R,n) 1_(d_(p_v)<=u)|| <= (n+1) u^(3/4).
This Hilbert-Schmidt to operator estimate is for raw Haar, with direct integration over the exterior. It does not commute the plaquette indicator with the label projection or assume factorization of the state.

From the actual band exponential moment of Stage61, the bad-set mass of any unit psi in ran E_r is at most r^(-1) exp(12 B0+1-7 beta u/64). Splitting psi into these two multiplication parts gives
    ||L_(v,R,n) E_r||^2
       <= min(1, 2 (n+1)^2 u^(3/2)
                   +2 r^(-1) exp(12 B0+1-7 beta u/64)).   (7)
We use exact-label rather than cumulative-label rank; this distinction is needed to combine with (6).

Choose N=floor(beta^(5/8)) and u=(128/7) log(beta)/beta for all sufficiently large beta such that u<=1. For n<=N use (7); for n>N use (6). Since r>=7/8 and beta>=8, this proves the uniform bound
    sup_(n>=0) ||L_(v,R,n) E_r||^2 <= delta_beta,
    delta_beta=min(1,max(
       2(N+1)^2 u^(3/2)+(16/7) exp(12 B0+1) beta^(-2),
       K beta/[(N+1)(N+3)])).
In particular
    delta_beta=O_(B0)(beta^(-1/4) (log beta)^(3/2)) ->0.  (8)
The constants are independent of spatial volume, region, and mixed vertex. Unlike Stage245's low-label exclusion, (8) excludes concentration on ANY single boundary representation, even at a label growing with beta. It needs the true transfer derivative moment (5). There is no independent assumption about a typical value or distribution of the boundary spin.

### 4. Collision obstruction in the full two-copy band

Every proper nonempty region R has a mixed vertex v by connectedness of the spatial graph. Its full matching projector Q_match from section 1 is bounded above by the matching projector for this ONE label:
    Q_match <= sum_(n>=0) L_(v,R,n) tensor L_(v,R,n).
The summands are orthogonal. By (8) E_r L_(v,R,n) E_r <=delta_beta E_r for every n. Consequently, in operator form,
    (E_r tensor I) Q_match (E_r tensor I)
      <= sum_n (E_r L_(v,R,n) E_r) tensor L_(v,R,n)
      <= delta_beta (E_r tensor I).                      (9)
The sum is strongly convergent. Crucially this is an estimate on arbitrary two-copy states with first copy in the band, INCLUDING entangled states; it does not assert that their charge distributions are independent. The orthogonal second-copy labels resolve the sum. The second copy may even be outside the band.

By |C_R|=Q_match, (9) yields
    ||(E_r tensor E_r) C_R (E_r tensor E_r)|| <= delta_beta.
The same upper holds for the absolute operator and for C_R C_(R^c) on this compressed space because of (1). For a unit F in E_r tensor E_r that is antisymmetric under the global swap,
    ||[S_all-C_R C_(R^c)] F||^2
         =||(I-Q_match) F||^2 >=1-delta_beta.            (10)
In fact the squared norm identity holds for any global exchange parity or superposition, since S_all is unitary and commutes with Q_match. Thus the exact dimension-rescaled multiplicity swaps, even when used on complementary full regions together, fail to approximate the global sign on the actual low-band subspace. This conclusion is independent of the boundary size, including a cut with only a fixed number of mixed vertices. No assertion of existence of antisymmetric vectors in the specified band is made.

For the symmetric vacuum pair h tensor h (r=1), the full matching expectation is the collision probability of the boundary-label distribution of h. By (9) it is at most delta_beta, so even removing ALL inverse irrep dimensions does not yield an order-one regional swap expectation. This is distinct from Stage245's suppression by representation dimensions. The remaining small weight is the cost of matching the boundary representations, not an interacting excitation-energy lower.

### 5. Handoff and limits

Standard ingredients: compact-group isotypic decomposition, normalized invariant tensors, Schur averaging, SU(2) Casimir eigenvalues and elementary conditional Jensen. Related prior art on edge representation and multiplicity spaces is the Donnelly work recorded in Stages244-245. No new literature search or exhaustive priority comparison is claimed here.

Candidate new increment: the actual interacting Haar-space partial-Casimir bound (5), uniform single-label exclusion (8), and entangled all-band collision bound (9) with exact dimension-renormalized complementary-swap obstruction (10). The high-label estimate uses original spatial and temporal Wilson defect information rather than a guessed vacuum wavefunction, and the lower-label side uses a mixed plaquette witness. The previous direction attempted to remove the boundary factor D_alpha^(-1); section 1 does remove it, but (9) shows an additional obstruction due to label matching. This does not rule out operators that coherently transport DIFFERENT boundary labels while preserving the joint Gauss constraints. Such an operator would have to compare their multiplicity spaces through actual intertwiner/transfer matrix elements, not by an arbitrary identification or scalar division by a small vacuum expectation. This is a possible distinct next direction, not an established contraction.

All six continuum gates remain open: independent physical scale, infrared entrance, full spectral bridge, neutral weak gap, continuum reconstruction, and all compact simple groups. No numerical Wilson integration, numerical tests, formal verification, independent proof review or scientific novelty certification claimed. Inherited Stages61,192,244,245 remain subject to review.

---

## YM-247 — Natural boundary-charge bandwidth and dressed swap obstruction

Source: [PROOF-247.md](PROOF-247.md), commit `906fcd0cd830b565e1ec78c1b366eda94d8b830c`, blob `17af3583527faeacf9c28af94b93210e45d56556`. **Candidate increment:** (3)-(10), actual physical band interval uncertainty and degree-limited exchange obstruction at the natural spin scale. **Prior art:** open; standard recoupling rules and related literature explicitly distinguished. **Independent proof review:** open.

## Stage 247 — sharp-order boundary-label bandwidth requirement for dressed replica exchange

Baseline 9d98b278ca9d57b9c32d833600e9ee4c01971872. Actual isotropic finite spatial SU(2) Wilson theory on periodic spatial tori with periods divisible by four, beta>=8. Use the actual physical Haar-space transfer band of Stage246, with bounded inherited entropy B_ent<=B0 and beta(1-r)<=1. Investigate coherent corrections of a single regional swap using fundamental representation insertions and operators preserving partial charges. Prove a uniform interval anti-concentration estimate at the natural boundary spin scale sqrt(beta), an exact charge selection rule for the dressed swap, and a necessary order-sqrt(beta) bandwidth for approximating the global exchange. The same order suffices for approximate matching of the two charges at one specified boundary vertex, NOT for constructing a coherent exchange or controlling its time dynamics. This is an actual all-band result, not a mass-gap estimate. Independent proof and priority review open.

### 1. Scope and inherited actual Wilson estimates

Let H_raw be the spatial product Haar L2 space and H its full vertex-gauge-invariant subspace. The positive physical transfer in this reference is A=T/lambda0, with its true maximal eigenvalue normalized to one, and E_r=1_[r,1](A). The assumption beta(1-r)<=1 gives r>=7/8. No assumption is made that the band has any nonvacuum states. It includes the actual normalized vacuum h.

Fix any deterministic nonempty proper edge region R. At a mixed vertex v, incident to at least one edge in R and one in its complement R^c, let L_n be the projection onto partial R-gauge irreducible label n (twice the SU(2) spin, n>=0). On physical states the complementary partial gauge label must be the same, since the SU(2) irreducibles are self-dual and their tensor product contains an invariant only when they match. The Casimir eigenvalue in the round unit quaternion normalization is n(n+2). The L_n commute with the full Gauss projection, not necessarily with A or E_r.

Stage245 constructs a mixed witness plaquette p_v and a Haar-preserving raw orbit coordinate q_v in SU(2), along which the partial action becomes left multiplication. For fixed remaining coordinates, the plaquette holonomy along that orbit is a translate of q_v or q_v inverse. Thus the raw Haar volume of the good set A_u={d_(p_v)<=u}, with 0<u<=1, is at most u^(3/2) in this orbit fiber. Here d_p=1-Re U_p. The projection L_n has fiber rank (n+1)^2 and constant diagonal kernel of that value. These are geometric identities, not statements about the factorization of the interacting vacuum.

The actual Stage61 physical band defect estimate gives for every unit psi in ran E_r,
    ||1_(A_u^c) psi||^2 <= b(u),
    b(u)=min(1,r^(-1) exp(12 B0+1-7 beta u/64)).
The actual partial-gauge Casimir bound of Stage246 gives
    sum_n n(n+2) ||L_n psi||^2 <= K beta,                   (1)
where the constant K>=1 can be taken from Stage246, depending only on B0. Both estimates hold for arbitrary band superpositions. Their inherited analytic derivations remain subject to independent review. There is no physical spacing or weak-coupling gap assumed in either estimate.

### 2. Uniform interval anti-concentration at natural spin scale

Let I be ANY finite interval of nonnegative integer labels containing at most W>=1 integers. Write L_I=sum_(n in I) L_n. We seek a bound independent of the location of I, not merely an exclusion of finitely many low labels.

For a nonnegative integer N split I into labels <=N and >N. The former projection has fiber rank at most W(N+1)^2, by the explicit orthogonal Peter-Weyl blocks. Its constant diagonal in q_v is that rank. For each fixed exterior, the Hilbert-Schmidt norm of this projection times the good-set indicator on its right is therefore <=sqrt(W)(N+1) u^(3/4). The same operator-norm upper holds after taking the direct integral in the exterior coordinates. This step uses product Haar only as a Hilbert-space reference; psi is the actual interacting band vector.

Split psi according to A_u and A_u^c and use (x+y)^2<=2x^2+2y^2. The squared low-part norm is <=2 W (N+1)^2 u^(3/2)+2 b(u). The squared high-part norm is <=K beta/[(N+1)(N+3)] by (1). The two projected parts are orthogonal, so no additional factor is needed when adding their squares. Thus
    ||L_I E_r||^2 <= min(1,2 W (N+1)^2 u^(3/2)
                         +2 b(u)+K beta/[(N+1)(N+3)]).    (2)
This uniform interval estimate differs from summing W independent single-label bounds of Stage246: the high-label tail is paid ONCE for the entire interval.

For any real t with 0<t<=beta put u=t/beta. Let z=(K beta/(W u^(3/2)))^(1/4). If z>=1, take N+1=ceil(z), lying between z and 2z. Then the first and last terms of (2) sum to at most 9 sqrt(K beta W u^(3/2)). If z<1, this upper is >=1 since K beta>=8, so the trivial norm bound suffices. Using r>=7/8 yields for every such t,
    ||L_I E_r||^2 <= p_beta(W,t),
    p_beta(W,t)=min(1,9 sqrt(K W t^(3/2)/sqrt(beta))
                        +(16/7) exp(12 B0+1-7 t/64)).     (3)
This is uniform in v, R, the interval location, and the spatial volume. The estimate can be trivial outside the specified regime. No statistical independence of boundary charges is asserted.

In particular, for a sequence W=W_beta=o(sqrt(beta)), let x=W/sqrt(beta) and choose t=x^(-1/3). Eventually x<1 and t<=beta^(1/6)<=beta because W>=1. The first term in (3) becomes 9 sqrt(K) x^(1/4) and the exponential tends to zero as x tends to zero. Hence
    sup_(interval I, |I|<=W_beta) ||L_I E_r||^2 -> 0
                      whenever W_beta=o(sqrt(beta)).     (4)
This includes the vacuum and all possible light physical states. Unlike the estimate obtained by multiplying the Stage246 single-label upper by W, (4) reaches the natural order sqrt(beta), without a logarithmic loss in the threshold.

### 3. Near-match projector on arbitrary entangled two-copy bands

On two independently physical copies define
    Q_k=sum_(n,m>=0: |n-m|<=k) L_n tensor L_m,
for a nonnegative integer k. This is the near-match projector at the ONE prescribed mixed vertex, not the simultaneous matching of every boundary vertex. The orthogonal sum converges strongly. Put W=2k+1. Decompose the second-copy label and apply (3) to the interval I_m={n>=0: |n-m|<=k}. Positivity and the orthogonal second-copy decomposition give
    (E_r tensor I) Q_k (E_r tensor I)
       <= p_beta(2k+1,t) (E_r tensor I).                 (5)
No independence of copies is used: the inequality controls arbitrary entangled vectors whose first copy is in the band, even if the second copy is not. In particular for every unit F in E_r tensor E_r,
    ||Q_k F||^2 <= p_beta(2k+1,t).
Consequently near-match weight tends to zero for k=o(sqrt(beta)) under the stated assumptions.

There is also a complementary constructive bound for this projector ALONE. If both n and m are <=k then |n-m|<=k. By (1) on each marginal, for unit F in E_r tensor E_r,
    ||(I-Q_k)F||^2 <= min(1,2 K beta/[(k+1)(k+3)]).      (6)
This is a union estimate of two high-label events. Thus for every fixed target error eta in (0,1), k=ceil(sqrt(2 K beta/eta)) suffices to retain at least 1-eta of the squared norm at this vertex. Equations (4)-(6) establish that the characteristic tolerance of approximate boundary-label matching is of order sqrt(beta), in the precise necessary/sufficient sense at one vertex. They do NOT identify the limiting charge distribution or construct a map between unequal multiplicity spaces. For many vertices an extra joint estimate would be required; applying (6) by a union over all boundary vertices may cost their number.

### 4. Exact selection rule for a fundamentally dressed partial swap

At the fixed mixed vertex consider the four commuting partial gauge actions, R and R^c in each of the two RAW copies. Denote their respective labels by (n_R1,n_C1,n_R2,n_C2); their isotypic projectors are jointly defined. Every physical two-copy input lies in the direct sum of blocks
    (n,n,m,m).
This is a consequence of the independent full Gauss laws in the two copies. All these projectors commute with the two-copy Gauss projection Pi. On raw variables the regional swap S_R interchanges R1 with R2, preserving the two complementary actions, so at the level of labels it maps a block (a,b,c,d) to (c,b,a,d). This statement follows by conjugation of the four group actions, independently of any choice of intertwiners or multiplicity basis.

A multiplication operator by a single quaternion coordinate of a link incident to v transforms under the corresponding one of these four partial actions in copies of the SU(2) fundamental representation. Inversion and real-linear coordinate combinations do not change this statement, since the fundamental is self-dual. It is invariant under the other three actions. For any irreducible label n, multiplication by such a coordinate only maps into labels in V_n tensor V_1, namely n+1 and n-1 (omit the negative label when n=0). To see this in the full Hilbert space, span the matrix coefficients of the coordinate under the group and the representation orbit of an input isotypic vector; multiplication is equivariant from their tensor product into the function space. The standard Clebsch-Gordan rule then gives the support statement, including arbitrary isotypic multiplicities. Repeated multiplication by k such factors changes a label by at most k; each factor contributes one to the budget of precisely one of the four actions. Coordinate factors not incident to v commute with all four actions and cost zero in this local budget. This is the ordinary representation selection rule, not a novel Clebsch-Gordan identity.

Consider the following specified class of candidate corrected exchanges:
    B=Pi K Pi restricted to H tensor H,
where K is a finite linear combination of words with EXACTLY ONE S_R and otherwise bounded multiplication by quaternion-coordinate polynomials and/or bounded operators commuting with the four partial isotypic projector families. For each monomial word count the TOTAL number of coordinate factors at edges incident to v in both copies, before and after the swap, with multiplicity; assume this count <=k for every term. Arbitrary coefficients invariant under the four actions are allowed as bounded multiplication factors. The polynomial bound is a degree in the affected raw coordinates, NOT just the number of named Wilson loops (a long loop can traverse an incident edge many times). A product of several coordinate-polynomial multiplications is handled by expanding the finite sum of monomials. Interposed charge-preserving operators can alter multiplicities and act elsewhere but cannot shift these four labels. Intermediate Gauss projections, if used, are charge-preserving in this sense. All words and the final operator are bounded at each finite cutoff; their coefficients need not be uniformly bounded in beta for the support statement.

Start from the physical incoming block (n,n,m,m). Before S_R, each charge changes by at most the number of factors assigned to its action. The swap exchanges the R charges and leaves the C charges. After S_R the remaining factors change the four charges by their corresponding budgets. For an output to survive Pi, the final R1 and C1 charges must be equal. But these two final labels started from m and n, respectively, and their combined accumulated shifts cost at most the total k. By the triangle inequality, a necessary condition is |n-m|<=k. Thus B vanishes on incoming blocks outside Q_k. The adjoint word has the same single regional swap (S_R is selfadjoint), the same total coordinate degree and charge-preserving adjoints. Applying the same argument to the adjoint proves that the outgoing blocks must also lie in Q_k. Consequently the exact bounded operator identity is
    B=Q_k B Q_k.                                        (7)
It holds for the whole sum even if large coefficients create cancellations between different words. In particular a scalar renormalization of B cannot repair its missing charge support.

The scope of (7) is explicit: a single regional swap with charge-local dressings of bounded local total degree. Operators containing arbitrary high-order representation transitions, more regional swaps, shared constrained auxiliary color fields, or unrestricted nonpolynomial dressings need a different argument. A degree count on a polynomial expansion of such an operator cannot be inferred merely from its name or from its operator norm.

### 5. Quantitative obstruction to recovering the global antisymmetry

Write mathcalE=E_r tensor E_r and S_all for the exact global swap. It commutes with Q_k, since the absolute label difference is symmetric in n and m. For the class in section 4, (5) and (7) imply
    ||mathcalE B mathcalE|| <= ||B|| p_beta(2k+1,t).       (8)
Indeed ||Q_k mathcalE||^2=||mathcalE Q_k mathcalE||<=p_beta, and take norms of mathcalE Q_k B Q_k mathcalE. No triangle bound over the individual words is involved. Hence all such uniformly bounded operators become invisible when compressed to the band if k=o(sqrt(beta)).

A stronger approximation obstruction needs NO uniform bound on the normalization of B. For any unit F in the band, by the orthogonal component outside Q_k,
    ||(S_all-B)F||^2 >= ||(I-Q_k) S_all F||^2
                      = 1-||Q_k F||^2
                      >= 1-p_beta(2k+1,t).               (9)
The same estimate applies when approximating -I on a globally antisymmetric F. It also applies on the exact symmetric vacuum h tensor h, where S_all F=F. Thus for degree k=o(sqrt(beta)) even arbitrary scalar normalization or bounded finite summation cannot approximate the global sign on a single such normalized band vector with error bounded strictly below one along beta->infinity.

For a fixed desired norm error eps in (0,1), put c=1-eps^2>0. Choose a constant t0>0 depending only on B0 and c so that (16/7) exp(12 B0+1-7 t0/64)<=c/2. For all sufficiently large beta with t0<=beta, an approximation ||(S_all-B)F||<=eps forces by (9) and the UNCAPPED upper in (3)
    9 sqrt(K (2k+1) t0^(3/2)/sqrt(beta)) >= c/2.
Equivalently
    2k+1 >= [c^2/(324 K t0^(3/2))] sqrt(beta).           (10)
This necessary lower is valid even for the vacuum, independently of existence of any light centered state or of the physical scale relation. It is a charge-transition bandwidth requirement for the specified class, not a general computational complexity lower bound, a sufficient construction of B, or a gap lower. Equations (6) and (10) together identify the correct order of charge mismatch that this approach must accommodate. The actual transition amplitudes and dynamics within the unequal-label multiplicity spaces remain unknown.

### 6. Prior art, handoff and decision

Standard/related ingredients: Peter-Weyl decomposition, compact-group isotypic projection, the SU(2) Clebsch-Gordan rule, multiplication by link matrices in the electric basis, and the boundary representation/multiplicity decomposition already discussed in Stages244-246. A targeted related-work search found the explicit link-matrix selection rule in Exponential Improvements in the Simulation of Lattice Gauge Theories Using Near-Optimal Techniques, https://escholarship.org/uc/item/95h7t9dc, equation (11) in the displayed text, and related plaquette recoupling in Entanglement properties of SU(2) gauge theory, https://www.nature.com/articles/s42005-025-02298-5. This is a limited bibliographic/excerpt check, not an exhaustive theorem comparison. The ordinary selection rule and the standard recoupling framework are not claimed as new.

Candidate increment: the interval uncertainty bound (3)-(4) at the natural sqrt(beta) scale in the actual interacting physical band, its two-copy near-match consequence (5)-(6), and the combined degree-limited exchange obstruction (7)-(10) including arbitrary entangled band vectors and the actual vacuum. This rules out the proposed fixed-order fundamental dressing as a way to restore a regional exchange sign. It also supplies a precise necessary transition scale rather than only excluding exact label matching. No scientific originality is certified; independent proof review of the inherited Stages61,245,246 and the present argument remains required.

Next meaningful acceptance target: build an actual nonpolynomial or growing-degree coherent transition on unequal boundary charges, using the Wilson transfer itself and its intertwiner matrix elements at the natural sqrt(beta) scale; then obtain a genuinely independent dynamical estimate that distinguishes global antisymmetry from the symmetric vacuum. A near-match projector retaining the band alone cannot supply such a transition, and a mere redefinition by S_all would be circular. Do not iterate fixed-order dressing obstructions or refine constants as a substitute for a collective mass estimate. All six global continuum gates remain open. No numerical Wilson integration, numerical tests, formal verification, independent proof review, or continuum mass-gap theorem claimed.

---

## YM-248 — Coherent frame-aligned exchange and exact Wilson conditional transport

Source: [PROOF-248.md](PROOF-248.md), commit `aa48dca1971bfbddd92217d32d030e6cb8eea0dc`, blob `71006f9ae42b4e30da881ff5563555e8b0974ca0`. **Candidate increment:** concrete coherent exchanges and quantitative regularization/relative parity transport, with standard underlying tools explicitly distinguished. **Prior art:** open; no new literature search this stage. **Independent proof review:** open.

## Stage 248 — coherent frame-aligned exchange and exact Wilson conditional transport

Baseline 2aefa9f986efae9658cc46418d83fd494244d3fb. Actual finite spatial SU(2) Wilson theory with stationary restored Euclidean path. Construct a bounded, nonpolynomial coherent regional exchange across unequal boundary representations by using a spanning tree and two curvature anchors in the complement. Then construct a different, probability-preserving exchange in the actual three-slice Wilson law, including its nonzero conditional staple fields, and prove an all-function relative temporal-energy estimate for its odd part. The latter transfers global antisymmetry to the retained exterior with an explicit error. These constructions do not establish an independent contraction of that exterior. No physical mass gap or priority claim. Independent review required.

### 1. An exact complement-frame coordinate factorization

Let E be the spatial positive edges and R a deterministic nonempty edge set such that C=E minus R contains a connected spanning graph and has at least two non-tree edges. These are restrictions on R, not claims about every cut in Stage245. Choose a deterministic rooted spanning tree T contained in C. For a configuration U, apply the root-to-vertex tree products as vertex gauges to set the tree edges to identity, retaining the non-tree quaternions U'_e. Under product Haar, after integrating the original tree variables, these non-tree coordinates have independent normalized Haar. Indeed conditional on the original tree values, the transformations of all non-tree edges are fixed left and right multiplications. Residual gauge equivalence is precisely simultaneous root conjugation.

Choose two distinct non-tree edges in C. Their tree-gauged variables A,B are the two corresponding rooted loop holonomies. Under the raw product Haar reference they are independent Haar. Except on a null set their imaginary parts are nonzero and nonparallel, by absolute continuity of the projected imaginary coordinates on the three-ball. On that set form an oriented orthonormal frame in imaginary quaternion space:
    e1=Im(A)/|Im(A)|,
    e2=Proj_(e1 perpendicular) Im(B)/|Proj_(e1 perpendicular) Im(B)|,
    e3=e1 cross e2.
Write F(C) for the rotation matrix with these three columns. Under residual root conjugation by g it changes to Ad_g F(C). Let the automorphism of SU(2) associated to a rotation O in SO(3) be (a,u)->(a,Ou). No choice between the two SU(2) lifts of O is needed. Apply F(C)^(-1) to the imaginary components of every non-tree quaternion. This yields invariant canonical coordinates (c,x), where c consists of the canonical C data and x=(x_e:e in R) consists of all canonical R link coordinates. These depend only on the physical orbit. The complement coordinates c determine the C orbit, since the nondegenerate anchors make the canonical frame unique. The pair (c,x) determines the full orbit on the nondegenerate set. The residual simultaneous root center acts trivially on all quaternions.

The physical Haar reference in these coordinates is EXACTLY
    m(dc,dx)=m_C(dc) Haar^R(dx).                           (1)
At fixed C tree-gauged values the frame rotation is fixed and is a Haar-preserving conjugation of the independent R coordinates. Integrating the C orbit gives (1). The canonical C orbit measure m_C is not claimed to be a product measure. The actual vacuum measure is h(c,x)^2 m(dc,dx), and the actual transfer includes its spatial half-action weight. Neither is asserted to factor. Null sets in this construction are also null for the actual stationary spatial law and every Haar L2 band vector, by absolute continuity.

For two copies of the physical Haar space define the coherent regional exchange U_R by swapping x between the two copies and leaving c fixed; define U_C by swapping c and leaving x fixed. They are pullbacks of measure-preserving involutions of the product reference (1), hence bounded selfadjoint unitaries. Their product in either order is EXACTLY the global physical exchange:
    U_R^2=U_C^2=I,  U_R U_C=U_C U_R=S_all.                (2)
In raw link representatives this is not a bare exchange of links: each incoming R configuration is carried into the recipient complement's tree and color frame. It can transfer different partial boundary representation labels; it is not the matched-label operator C_R of Stage246, and it is not claimed to belong to the finite-degree dressing class of Stage247. The dependence on the whole complement tree and anchors is essential. Equation (2) is a construction of coherent exchange, not a local tensor factorization of the physical Hamiltonian.

### 2. A controlled spectral regularization of the coherent exchange

For each mixed vertex v of R let C_v be the partial R-gauge Casimir of Stage246. In the coordinates (c,x), the partial rotations at v act on x by the usual left/right action on R edges at v, conjugated by the fixed complement gauge frame. Thus the round Casimir is the ordinary sum of squares of the three partial generators on the x coordinates, independent of c; the orthogonal change of generator basis by the frame leaves this sum unchanged. This statement concerns the Casimir, not the individual raw partial rotations acting within H. It follows equivalently by performing the fiberwise SU(2) average in the partial group action, for which the conjugation of the group parameter preserves Haar and the central heat semigroup. The partial action fixes the complement data.

Let V_b be the set of mixed vertices, k=|V_b|. On two copies set
    D_R=sum_(v in V_b)(C_v^(1)+C_v^(2)).
The commuting partial Casimirs define a nonnegative selfadjoint operator by joint spectral calculus. Its sum commutes with U_R, since exchange of x swaps the two terms at every v. Put
    U_R(s)=exp(-s D_R) U_R,  s>=0.
This is a selfadjoint contraction on the full physical Haar space squared. It tends strongly to U_R as s decreases to zero. This is an explicit heat-semigroup regularization; it is not asserted to be the exponential of a local Hamiltonian or of a sum of fundamental matrix multipliers.

Assume the Stage246 band hypotheses beta>=8, spatial periods divisible by four, B_ent<=B0 and beta(1-r)<=1. Use E_r for the physical Haar-space spectral projection onto [r,1] of the actual normalized transfer. Its uniform partial-Casimir bound is <psi,C_v psi><=K beta ||psi||^2 for all psi in the band, with K depending only on B0. Thus for arbitrary unit F in E_r tensor E_r,
    <F,D_R F><=2 k K beta.
By the scalar inequality (1-exp(-t))^2<=t for t>=0 and commutation of U_R with D_R,
    ||[U_R(s)-U_R] F||^2 <= 2 s k K beta.                (3)
For example s=eps^2/(2 k K beta) guarantees norm error at most eps, uniformly on the complete two-copy band under the stated assumptions. Every proper nonempty R has k>=1. This estimates regularization of an actual constructed nonpolynomial coherent exchange; it is not a proof of a small matrix norm for U_R itself, nor a low-degree polynomial implementation. The frame uses the complement globally and the required smoothing scale worsens with the boundary size. The bound also holds in the vacuum pair.

### 3. Exact conditional Wilson transport of a macroscopic private family

Now choose R additionally plaquette independent: no elementary spatial face contains two distinct R links. There are extensive examples with the previous complement geometry. For example take direction-1 edges based at arbitrary x1 and at even x2,x3 on compatible even tori of periods >=4. Distinct parallel selected edges sharing a face would have transverse bases separated by one unit; this changes a parity. The complement contains every direction-2 and direction-3 edge and all direction-1 edges on lines with at least one odd transverse coordinate. It is connected and spanning, since one can reach such a line along directions 2 and 3 and then move in direction 1. The complement contains at least two independent cycles, for example disjoint direction-(2,3) plaquettes. Hence it meets section 1's assumptions. Its selected cardinality is V_s/4 for even transverse periods. We need not assume any independence of the actual vacuum.

Use the actual restored stationary window with spatial slices at times -1,0,1 and the intervening temporal links, as in Stage35. Reveal Z consisting of every variable except the R links of the central slice. The two outer vacuum weights are fixed. Every original plaquette involves at most one unrevealed link (for temporal faces, the opposite spatial edge is on a different time slice). Thus at fixed Z the unrevealed quaternions have EXACT independent tilted Haar laws, with fields of magnitude <=6 beta. Use the complement frame of section 1 at time zero to express these quaternions as x_e. This is a fixed Haar-preserving coordinate change given Z, so the conditional laws still have the form
    pi_e(dx|Z)= exp(H_e m_e dot x)/z(H_e) dHaar(x),
    0<=H_e<=6 beta, |m_e|=1.
For H_e=0 use m_e=I. The field coefficients in these canonical coordinates are invariant under all original vertex gauges: they are the coefficients of the conditional Wilson weight expressed as a function of the invariant x_e. Neighboring slice gauge transformations cancel in temporal staple products, and the central frame cancels the central gauge action. They are measurable functions of Z, as are the conditional normalizations. In particular no vacuum approximation, or global conditional density from h, is needed to evaluate them. The canonical frame's degenerate set has zero probability because the full stationary finite-window density is strictly positive and absolutely continuous relative to product Haar at the finite cutoff.

Here is an explicit exact transport to common Haar for each such conditional factor. For H>=0 let
    F_H(t)= [int_(-1)^t exp(H s) sqrt(1-s^2) ds] /
            [int_(-1)^1 exp(H s) sqrt(1-s^2) ds].
For q with the tilted field H m, write m^(-1) q=(t,sqrt(1-t^2) omega) with omega on S^2. In this coordinate t has CDF F_H and omega is independently uniform on S^2, by the Haar scalar density and rotation symmetry of the tilt. Define the transported quaternion
    y=(F_0^(-1)(F_H(t)), sqrt(1-F_0^(-1)(F_H(t))^2) omega).
Then y is exactly Haar under the tilted law. The inverse uses F_H^(-1) composed with F_0 and left multiplication by m. All maps are measurable, bijective except on null poles, with the same deterministic conventions in each replica. They have no truncation or expansion in beta. The field m can be chosen measurably from its coefficient vector, including the zero-field convention. Because the input coordinates and transformed field coefficients are invariant, so is y. Apply this separately to every free link. The exact restored law becomes
    probability(dZ,dy)=nu(dZ) Haar^R(dy),                (4)
where nu is the ACTUAL exterior marginal, not assumed independent or close to a product. Invariant observables in the original window remain well-defined in these coordinates. If working with raw Z, the original gauges act on Z alone, and no quotient regularity of Z is required.

For two independent restored windows, write their coordinates (Z1,y1),(Z2,y2). Define U_in to swap y1,y2 while keeping Z1,Z2; define U_out to swap Z1,Z2 while keeping y1,y2. By (4) they are commuting, probability-preserving involutions, and their product is the global exchange of the full restored windows. Both preserve the independently gauge-invariant subspace, since the y coordinates are invariant and swapping exterior gauge orbits is equivariant under exchanging the corresponding gauge actions. Their pullbacks are bounded selfadjoint unitaries on path L2.

In original central-link coordinates U_in exchanges the conditional uniform innovations and maps them back through the appropriate recipient staple fields and complement frames. It changes R links coherently between unequal exteriors with the correct conditional law, unlike an unweighted raw partial swap. All conditional means and shapes are retained exactly. The operation includes the true original spatial and temporal Wilson weights through their conditional fields. It is a path operation involving the neighboring slices, NOT the Haar-space unitary U_R of section 1, and is not assumed to descend to a deterministic exchange on a single slice. The distinction between these two constructions is essential.

### 4. An all-function relative energy estimate for the actual corrected exchange

Use the normalized positive physical stationary transfer P on L2(mu), with mu=h^2 m, and let P2=P tensor P. For any physical two-copy L2 function f, denote f_t its evaluation on the two full spatial orbits at time t of the independent restored windows. Its norm is the same at each t. Put
    q2(f)=<f,(I-P2)f>.
The exact stationary pair of the two independent physical paths gives ||f_0-f_1||^2=2q2(f). Let i embed f as f_0 in the two-window path space; this is an isometry. Let C_ext be conditional expectation onto both exteriors (Z1,Z2). Its range is fixed by U_in. The orthogonal projection onto the odd subspace of the corrected exchange is H_in^-=(I-U_in)/2. Since H_in^- C_ext=0 and the projection is a contraction,
    ||H_in^- i f||^2 <= ||f_0-C_ext f_0||^2.
The complete two-copy spatial slice at time 1 is measurable in the exteriors. Conditional variance minimization and physical reversibility therefore give
    ||f_0-C_ext f_0||^2
       <= E Var(f_0 | X_1^(1),X_1^(2))
       = ||f||^2-||P2 f||^2
       = <f,(I-P2^2)f>.                                 (5)
No Markov property of the retained exterior is used. This holds for arbitrary complex f, not just products of observables, because the two independent full orbit paths have transition P2.

The actual compressed corrected-exchange operator M=i^* U_in i is a selfadjoint contraction on physical two-copy slice space, commutes with the global exchange, and fixes the constant pair vacuum. By (5),
    0 <= I-M <= 2(I-P2^2) <= 4(I-P2).                    (6)
The first inequality is in operator form. The last uses positivity of P2 and 1-t^2<=2(1-t) on [0,1]. In particular for every normalized f in the tensor product of physical stationary bands [r,1],
    ||H_in^- i f||^2 <= 1-r^4,
    ||(I-U_in) i f||^2 <= 4(1-r^4).                     (7)
These estimates have no dependence on |R|, beta, or spatial volume. The band parameter r can be arbitrary in (0,1], with no need for the separate Casimir hypotheses of section 2. In physical units r=exp(-a E) gives a squared-norm error O(aE) for a bounded physical energy threshold IF an independent spacing a tending to zero has been established. The estimate itself is nonperturbative at fixed cutoff. It controls actual relative temporal energy, not an expectation in a guessed reference measure.

### 5. Exact transport of antisymmetry to the exterior and its limitation

The embedding i intertwines the global slice exchange with the global restored-window exchange. By section 3 the latter equals U_out U_in, which is an exact factorization on path coordinates even for unequal exterior fields. If f is globally antisymmetric, then
    U_out i f = -U_in i f.
Consequently
    ||(I+U_out) i f||^2 = ||(I-U_in) i f||^2
                       <=4 <f,(I-P2^2)f>.               (8)
The corrected inner exchange is almost even on every sufficiently low-band vector, while its global negative sign must reside in the exterior exchange. This is a quantitative statement for arbitrary entangled antisymmetric band vectors, conditional on their existence, not just a vacuum-wedge trial state. For a symmetric f the same calculation with minus instead of plus in the left hand side transports positive parity to the exterior.

There is also an exact conditional-mean formulation. In (4) the conditional expectation C_ext integrates the independent Haar innovations. It commutes with global exchange and its image transforms by U_out alone. Therefore C_ext i f is exactly antisymmetric as a function of (Z1,Z2) whenever f is antisymmetric. From (5) its squared norm is at least ||P2 f||^2. For a normalized two-copy band vector this is at least r^4, with no error proportional to the number of integrated R links. This is the norm-preserving direction of the conditional elimination, not a proof that the exterior dynamics is gapped.

Equations (6)-(8) show why an estimate of fast local corrected exchanges cannot by itself yield the desired mass gap: every surviving slow antisymmetric state would retain its sign in the actual exterior. We have a concrete coherent transition across unequal labels, together with a relative energy estimate for the conditional version, but no estimate of the collective exterior dynamics. In particular (6) is an UPPER bound on exchange-odd energy by true temporal energy, not an independent LOWER bound on true temporal energy for globally antisymmetric states. There is no implication that the full exterior-square norm is below one uniformly at fixed physical time.

### 6. Prior art, handoff and decision

Standard ingredients include tree gauge, two-vector construction of a color frame, product-Haar disintegration, heat semigroup spectral calculus, probability integral transforms and conditional variance minimization. The gauge-representation and entanglement literature recorded in Stages244-247 is relevant; no new literature search or exhaustive priority comparison was performed in this stage. In particular the elementary factorization of a measure by conditional quantile coordinates is not itself a new theorem.

Candidate incremental result: the combination (1)-(3) gives a concrete unequal-label coherent physical exchange with an actual Wilson-band Casimir regularization bound, and (4)-(8) gives an explicit corrected regional exchange in the true restored Wilson path with all-function relative energy and antisymmetry transport, even for an extensive private family. The path conditional estimate inherits the relative projection mechanism of Stage35 and related earlier observability stages; the precise exchange interpretation and concrete transport are the candidate increment, not a claimed new collective gap inequality. Both correctness and prior-art review remain open.

Next meaningful step: obtain an independent bound on the actual exterior after this transport, including its conditional color-frame correlations and vacuum normalization, or use a different genuinely dynamical mechanism. Do not repeatedly count elimination of conditionally independent variables or the exact exchange identity (2) as progress on the collective gap. All six global continuum gates remain open. No numerical Wilson integration, numerical tests, formal verification, independent proof review or originality certification claimed.

---

## YM-249 — Polynomial conditional quaternion-pair contraction and two-slice elimination

Source: [PROOF-249.md](PROOF-249.md), commit `986473ef812c2e91142183fa46b4fa0b6989baa4`, blob `566098569a1e135b17c5f3111866675c31a046a0`. **Candidate increment:** (2)-(6), arbitrary-linear-field polynomial conditional contraction and exact Wilson application. **Prior art:** classical inputs verified; no exhaustive novelty audit. **Independent proof review:** open.

## Stage 249 — polynomial conditional two-slice contraction via the log-concave quaternion projection

Baseline cab8c9b931fc38282f5b1f9da5958aae184013b8. Actual isotropic finite spatial SU(2) Wilson theory on spatial tori with periods >=4, beta>=0, stationary restored Euclidean path. Seek an independent dynamical estimate after Stage248 rather than another algebraic exchange identity. Prove a polynomial, all-exterior maximal-correlation deficit for a coupled pair of SU(2) variables with arbitrary linear external fields of Wilson size. Apply it by exact conditional tensorization to an extensive family of private spatial links on TWO consecutive interior time slices. This improves the exponential-in-beta conditional cost of Stage35 for this fixed four-slice setting and transfers global antisymmetry to an exterior missing those links at both middle slices. It does NOT control the collective dynamics of the remaining exterior, prove the actual physical scale or prove a mass gap. Independent review and priority review open.

### 1. Exact quaternion pair and the log-concave disk

Let u,v be unit quaternions in S^3 with probability relative to normalized product Haar proportional to
    exp(A dot u + B dot v + beta u dot v),
where A,B in R^4 are arbitrary fixed real fields and beta>=0. Orthogonal coupling u dot O v is reduced to this form by rotating one quaternion coordinate; its field norm is unchanged. No alignment, small-defect chart, or strong-field lower is imposed. The individual conditional laws are tilted Haar, but their marginals need not be tilted Haar.

Put z(H)=int exp(H q_0) dHaar(q)=2 I_1(H)/H, with z(0)=1. The equality follows from the S^3 scalar density, or its elementary moments. By the classical Bessel product (NIST DLMF 10.21.15, J_1 at imaginary argument),
    z(sqrt(t))=prod_(k>=1)(1+t/j_(1,k)^2), t>=0.
The product converges locally uniformly, and its logarithm is concave in t>=0 since each log(1+t/j^2) is concave and their finite sums converge to it. This is the same classical product input used in Stage227, not a novelty claim.

Integrating v gives the exact u marginal proportional to
    exp(A dot u) z(|B+beta u|) dHaar(u).
Choose a real two-plane containing A and B, extending their span arbitrarily if its dimension is smaller. In orthonormal coordinates write u=(x,sqrt(1-|x|^2) omega), where x in the open unit disk D of R^2 and omega in S^1. Normalized S^3 Haar disintegrates into uniform disk probability and independent uniform circle: for example normalize four independent standard real Gaussians, group into two 2-vectors, and use that the ratio of one chi-square(2) to their sum is uniform on [0,1], with independent angles. The poles of these coordinates are Haar-null.

The marginal disk density with respect to Lebesgue is proportional to exp(F(x)), where
    F(x)=A dot x + log z(sqrt(|B|^2+beta^2+2 beta B dot x)).
The argument of the squared root is nonnegative on the closed disk. By the Bessel product, F is concave, so the disk marginal is log-concave even for frustrated or opposing A,B. Its log-density is Lipschitz with constant
    L=|A|+beta |B|/3.                                      (1)
To see this, for H>0 the tilted scalar mean m(H) satisfies 3m(H)=H E(1-q_0^2) by integration by parts in the scalar Haar density, as in Stage220. Thus 0<=m(H)/H<=1/3, and d/dt log z(sqrt(t))=m(sqrt(t))/(2 sqrt(t))<=1/6, including t=0 by continuity. The chain rule gives (1). The circle variable stays uniform independently of x. This reduction is exact in finite dimensions; no asymptotic approximation to the actual law is used.

### 2. A weighted disk inequality accounting for the round metric

We need the Poincare inequality in the ROUND S^3 gradient, not in an unweighted Euclidean disk gradient. Let mu_D(dx)=rho(x) dx be the normalized log-concave disk density from section 1. Its log Lipschitz constant is at most L. Define
    epsilon=1/[4(1+L)], s=1-epsilon,
    E_w(g)=int_D (1-|x|^2)|grad g(x)|^2 dmu_D(x).
For a locally smooth function g on the open disk with the stated integrals finite, we show
    Var_(mu_D)(g)<=128(1+L) E_w(g).                       (2)
We give the argument for the bounded, smooth-in-the-interior functions needed below, including conditional averages of smooth sphere functions; the energy estimates remain valid if the derivative grows near the disk boundary.

First, the radial rescaling estimate is
    int_D |g(x)-g(sx)|^2 rho(x) dx <=16 epsilon E_w(g).
Indeed integrate the derivative along t x, s<=t<=1, and apply weighted Cauchy-Schwarz with weights (1-t)^(-1/2) and (1-t)^(1/2). Since |x|<=1, the result is bounded pointwise by
    2 sqrt(epsilon) int_s^1 (1-t)^(1/2)|grad g(tx)|^2 dt.
Integrate in x. With y=t x, the Jacobian factor t^-2 is <=4 and rho(y/t)/rho(y)<=exp(L epsilon)<=2 on |y|<t, since |y/t-y|<=1-t<=epsilon. Thus the integrated expression is at most
    16 sqrt(epsilon) int_D rho(y)|grad g(y)|^2
             [int_(max(s,|y|))^1 (1-t)^(1/2) dt] dy.
The bracket equals (2/3)[1-max(s,|y|)]^(3/2), at most (2/3) sqrt(epsilon)(1-|y|^2). This proves the claimed conservative radial bound. All integrands are nonnegative in this estimate, so the changes of integration order are valid; points on the outer circle are null.

Next take c to be the mu_D mean of g conditioned to the disk D_s of radius s. That conditioned probability is log-concave on the convex disk. We use the established weighted convex-domain Poincare inequality of Ferone, Nitsch and Trombetti, A remark on optimal weighted Poincare inequalities for convex domains, Rend. Lincei Mat. Appl. 23 (2012), 467–475, Theorem 1.1 at p=2, DOI 10.4171/RLM/640, arXiv:1207.0680. Its squared constant is at most diameter^2/pi^2. In particular it is <=1 on D_s. Here the density is positive and smooth on the smaller closed disk, and the theorem applies directly to the restriction. Consequently
    int_(D_s)|g(y)-c|^2 rho(y)dy
       <= int_(D_s)|grad g(y)|^2 rho(y)dy.
Using the same density/Jacobian comparison under y=sx, and 1-|y|^2>=1-s^2>=epsilon on D_s, we obtain
    int_D |g(sx)-c|^2 rho(x)dx <= (8/epsilon) E_w(g).
Combine with the radial estimate by |a+b|^2<=2|a|^2+2|b|^2 and minimize over constants:
    Var_(mu_D)(g) <=(32 epsilon+16/epsilon) E_w(g)
                    <=32/epsilon E_w(g).
This is (2). The proof does not discard the entire outer shell or assume that its probability is small. The bound is intentionally conservative and not asserted sharp.

For a smooth function G on S^3 written in the above disk-circle coordinates, let g(x)=E_omega G(x,omega). The round metric has horizontal inverse I-x x^T and angular inverse (1-|x|^2)^(-1). Indeed the map (x,theta)->(x,sqrt(1-|x|^2)(cos theta,sin theta)) gives horizontal metric I+x x^T/(1-|x|^2), no mixed angular-horizontal terms, and angular metric 1-|x|^2. Therefore
    |grad_(S^3) G|^2 =
       (grad_x G)^* (I-x x^T) grad_x G
                       + |partial_theta G|^2/(1-|x|^2).
The circle has variance bound by the mean square angular derivative, from its integer Fourier eigenvalues. The conditional angular variance term is thus bounded by the integrated angular component of the sphere energy. For g the horizontal matrix is independent of omega, so differentiation on the open disk and Jensen yield
    E_w(g) <= int (grad_x G)^* (I-x x^T) grad_x G dmu_u.
Here I-x x^T >= (1-|x|^2) I. Apply (2) to the second term of the law of total variance. This proves for the actual u marginal
    Var_(mu_u)(G) <= C_P int |grad_(S^3) G|^2 dmu_u,
    C_P=128(1+L).                                       (3)
Smooth functions suffice; the marginal density is smooth strictly positive on the compact sphere at any fixed finite fields, so the inequality extends by ordinary form closure. Complex functions follow by summing real and imaginary parts. No collective spatial Poincare inequality is assumed here.

### 3. Independent polynomial maximal-correlation deficit for the pair

Let G(u)=E[g(v)|u] for any square-integrable function g of v. The v conditional at u is exactly the tilted Haar with field B+beta u. For a real bounded g, differentiate the conditional integral along a unit tangent w at u:
    d_w G=beta Cov(g(v),w dot v | u).
Since |w dot v|<=1, its conditional variance is <=1. By covariance Cauchy-Schwarz, taking the direction of grad G,
    |grad G|^2 <= beta^2 Var(g(v)|u).
For complex g sum the corresponding real and imaginary inequalities. Smoothness of the conditional mean for bounded g follows by differentiating a compact positive normalized integral; all-function results extend by truncation and L2 continuity of conditional expectation.

Combining with (3) and total variance gives
    Var(G) <= D Var(g) - D Var(G),
    D=128 beta^2 (1+|A|+beta |B|/3).
Thus the true maximal correlation rho of the pair obeys
    rho^2 <= D/(1+D),
    1-rho >=1/[2(1+D)].                                (4)
For beta=0 rho=0 and the stated weaker deficit is valid. The norm is for the centered conditional expectation between the ACTUAL distinct u and v marginals; the priors need not be the same and the pair is not assumed to be a reversible Markov operator on one marginal. This estimate uses no cross-odds worst-case exponential bound and no favorable-field event.

In the Wilson application |A|,|B|<=5 beta, so with
    D_beta=128 beta^2 (1+5 beta+(5/3) beta^2)
we have (4) with D_beta uniformly for every exterior. In particular 1-rho is bounded below by a positive constant times (1+beta)^(-4), rather than the exponentially weak 1-tanh(beta) used in Stage35. The inequality is also compatible with the known frustrated pair of Stage232, whose correlation tends to one at weak coupling. It does not assert a beta-independent local deficit and does not apply to arbitrary nonlinear or nonlocal endpoint priors produced by an unrestricted decimation. The special exact LINEAR fields after fixing the exterior are essential.

### 4. Actual two-slice conditional elimination and exchange parity

Fix the actual restored stationary window with spatial slices at times -1,0,1,2, including all intervening temporal links. Let R be any deterministic plaquette-independent family of spatial edges (no elementary spatial face contains two distinct R links). Reveal Z consisting of every variable except R at BOTH times 0 and 1. This includes complete slices at -1 and 2, all temporal links, and the complementary spatial links at 0 and 1, but DOES NOT include a complete neighboring middle slice. For nonempty R both middle slices are incomplete. An extensive example is the family of direction-1 edges with even transverse coordinates on even spatial periods, as in Stage248.

By the original Stage35 density, at fixed Z the unrevealed variables are independent pairs over e in R. Each pair (u_e,v_e) has the exact density
    exp(A_e dot u_e+B_e dot v_e+beta u_e dot O_e v_e)
relative to normalized product Haar, after normalization. The fields A_e,B_e each contain four spatial staples and one fixed outer temporal contribution, hence norms <=5 beta. The orthogonal O_e comes from the fixed central temporal links. The actual endpoint vacuum weights are fixed outside the two middle slices. There is no assumption of independence under the stationary single-slice marginal or any nonlinear effective law. Rotate v_e by O_e to apply (4).

Take two independent restored windows for the two-copy problem, and Z_all their joint revealed exteriors. Conditional on Z_all the two middle slices have a joint law which is a product of the above pairs over both copies. The conditional centered maximal correlation between the free variables at time 0 and at time 1 is at most rho_beta=sqrt(D_beta/(1+D_beta)), irrespective of the number of R edges. Indeed each conditional channel sends constants to constants and centered functions to centered functions, and on a product summand with j nonconstant factors the norm is <=rho_beta^j. The orthogonal decomposition into these summands and density of finite products prove the tensorized bound for all square-integrable functions; it does not factorize the exterior law.

Let P2=P tensor P be the actual normalized positive physical transfer of the independent two copies and f any physical two-copy L2 function. Write f_t=f(X_t^(1),X_t^(2)), q2=<f,(I-P2)f>. At fixed Z_all let v_t be the conditional variance of f_t at t=0,1. The full retained parts of the middle slices are fixed, so the maximal correlation bound applies to these functions even if f is not a product across copies or links. Decomposing the conditional squared increment into conditional mean difference and centered increment gives
    E[|f_0-f_1|^2|Z_all] >= v_0+v_1-2 rho_beta sqrt(v_0 v_1)
                            >=(1-rho_beta)(v_0+v_1).
The actual restored path and Z_all are invariant under reflection t->1-t (temporal links reverse orientation). Hence E v_0=E v_1. The actual stationary two-copy increment has mean square 2 q2. Therefore
    ||f_0-E[f_0|Z_all]||^2 <= q2/(1-rho_beta)
                              <= 2(1+D_beta) q2.       (5)
This is a relative conditional-energy estimate for arbitrary entangled physical functions, with a polynomial coupling cost and no factor proportional to the number of deleted links or total spatial volume. It also holds for a single copy by the same argument. It does not replace the old Stage35 theorem for much longer chains with arbitrary positive forward/backward messages: the present proof concerns exactly two free middle slices with the outer slices fixed.

The exterior conditional expectation commutes with the global exchange of the two restored windows, since their laws are identical and the chosen deterministic geometry is identical. In particular if f is globally antisymmetric, its conditional insertion E[f_0|Z_all] is exactly antisymmetric as a function of Z_all. For a normalized two-copy vector in the tensor product of stationary physical bands [r,1], q2<=1-r^2, so the squared norm retained in the exterior is at least
    [1-2(1+D_beta)(1-r^2)]_+.                           (6)
The same estimate holds in the neutral sector. If an independent physical spacing a with beta^4 a->0 is established and r=exp(-a E) for bounded physical energy E, this residual tends to zero. This condition includes the unproved asymptotically free scale trajectory of Stage17, but no such trajectory is derived here.

One can also perform a corrected innovation exchange in these two-slice fibers. Use conditional marginal disk and circle coordinates from section 1 and, for the second member given the first, the tilted Haar transport of Stage248. The disk marginal has a positive continuous density; a sequential inverse-CDF map of its first coordinate and its second conditional coordinate gives independent uniforms, with the conditional circle uniform. Fixed orthonormal frames can be chosen measurably at each exterior; alternatively work in the canonical complement frame of Stage248 for families admitting that geometry. This is an exact measure factorization of the chosen conditional pairs, not a new local Markov property. In the invariant version the inner swap fixes the exterior, and its odd projection annihilates the exterior conditional mean. Thus its odd norm on f_0 is bounded by the left side of (5). The actual new dynamical estimate is (4)-(5), not the standard conditional quantile construction.

### 5. What has and has not advanced; prior art

Stage248's three-slice estimate conditioned on a complete adjacent slice; here BOTH middle slices have a macroscopic family removed and the energy comparison uses an independently proved contraction of their actual conditional pair law. This is a genuine conditional improvement on the exponential weak-coupling bound. It still reveals the full outer endpoint slices and gives no independent upper below one for their collective physical propagation, nor for the coupled retained fields. A further exact elimination changes the local pair factors and may introduce non-linear fields or correlated messages, so (4) cannot simply be iterated on a guessed effective law.

Known mathematical inputs: the Bessel canonical product in NIST DLMF 10.21.15 (https://dlmf.nist.gov/10.21.E15), and the established log-concave weighted Poincare theorem of Ferone, Nitsch and Trombetti (https://doi.org/10.4171/RLM/640, Theorem 1.1). The latter's theorem statement was checked in the accessible text and the Bessel product in DLMF on 2026-12-09; neither is an original contribution. Standard covariance differentiation, projection and tensorization are also not original. Candidate increment: the exact disk representation combined with the round-metric weighted estimate (2)-(3), the polynomial arbitrary-linear-exterior pair bound (4), and the actual four-slice conditional elimination (5)-(6) at Wilson field sizes. Limited related-work search only; no exhaustive prior-art comparison or originality claim.

Next acceptance target: an independent collective estimate for the actual retained law after this conditional elimination, including its non-linear intergroup interactions and the neutral sector. Do not iterate elementary conditional bounds as a substitute for that theorem. The six global continuum gates remain open. No numerical Wilson integration, numerical tests, formal verification, independent proof review, or mass-gap theorem claimed. The derivation and inherited Stage35 path construction require independent review.

---

## YM-250 — Exact interacting Wilson conditional double-well obstruction

Source: [PROOF-250.md](PROOF-250.md), commit `474f80a5f12e8b1891dc4f3a6ac54c41e08ffb5a`, blob `e1b6555e6cb6757b44d8f763634866abd1e740ec`. **Candidate increment:** (1)-(5), concrete original-Wilson realization and conditional neutral correlation obstruction, not the general existence of competing-field double wells. **Prior art:** open; limited related-work search only. **Independent proof review:** open.

## Stage 250 — an exact interacting Wilson block with an exponentially small conditional correlation deficit

Baseline 9df201bba73990fce5f594d96fb4551464d73163. Actual isotropic finite spatial SU(2) Wilson theory on periodic spatial tori with periods divisible by four and at least eight, stationary restored Euclidean path of Stage35. Test the proposed extension of Stage249's polynomial arbitrary-exterior conditional pair estimate to interacting spatial groups. Construct an exact conditional two-slice block of four spatial links per slice, with two distinct maximizers of its original Wilson exponent. Prove an exponentially small conditional correlation deficit using center-neutral gauge-invariant observables. Also identify a specific frustrated-exterior condition admitting actual state-weighted rarity estimates. This rules out a particular uniform conditional approach, not the physical mass gap. Independent proof and priority review open.

### 1. Why the two-dimensional projection mechanism need not survive

Consider first a unit quaternion u in S^3 with three unit quaternion leaves z_1,z_2,z_3. In this section the four orthonormal vectors b_1,b_2,b_3,b_4 are ambient real quaternion coordinates, with b_1=I, b_2=i, b_3=j, b_4=k. Define
    a=-(b_1+b_2+b_3)/sqrt(2),
    F(u,z)=a dot u+sum_(i=1)^3 (b_i+u) dot z_i.
Here all three leaf couplings have the original ferromagnetic coefficient one; the competing external fields are linear. There is no introduced negative bond or nonlinear external potential.

Integrating all three leaves under exp(beta F) produces the exact u marginal proportional to
    exp(beta a dot u) prod_(i=1)^3 z(beta |b_i+u|) dHaar(u),
where z(t) is the same normalized S^3 tilt partition function as Stage249. The classical Bessel product makes the logarithm of the weight concave in the first three ambient coordinates x_i=b_i dot u, on their unit ball. Unlike the TWO-plane projection of Stage249, the projection onto THREE coordinates has a two-point fiber for interior x:
    u_4=+-sqrt(1-|x|^2).
It does not have a connected circle fiber. Furthermore its Haar projected density is proportional to (1-|x|^2)^(-1/2) in the open unit three-ball, by the area formula for the two hemisphere graphs. It need not preserve log-concavity of the full projected density. This explains a possible failure of the pair mechanism but is not yet a correlation estimate.

For the zero-temperature exponent we can integrate out the leaves by maximization exactly:
    F(u,z) <= Phi(x)
             :=sum_(i=1)^3 [sqrt(2+2x_i)-x_i/sqrt(2)].
For each scalar term, the first derivative at zero vanishes, and the second derivative on (-1,1) is -(2+2x_i)^(-3/2)<=-1/8. Integrate the second-derivative bound from zero, and extend continuously to the endpoints. Hence
    F(u,z) <= 3 sqrt(2)-|x|^2/16.                         (1)
Equality with 3 sqrt(2) is attained at exactly the two configurations
    u=+-b_4, z_i=(b_i+u)/sqrt(2), i=1,2,3.
Indeed equality at the maximal value forces x=0 and then each leaf must attain its dot-product maximum. Reflection in b_4 (negating the fourth real coordinate) exchanges these configurations and preserves the entire exponent. This is an ambient reflection of the conditional spin variables, not a purported vertex gauge transformation.

### 2. Two adjacent spatial slices: quantitative correlation obstruction

Use two such layers with variables U=(u,z_1,z_2,z_3) and V=(v,w_1,w_2,w_3), respectively, and conditional probability proportional to exp(beta H(U,V)) relative to eight independent normalized Haar factors, where
    H(U,V)=F(U)+F(V)+u dot v+sum_(i=1)^3 z_i dot w_i.
Each temporal coefficient is also exactly one. From (1) and the upper one on each of the four temporal dot products,
    H <= M=6 sqrt(2)+4.
The two configurations U=V equal to the respective maximizers in section 1 attain M. These are the only maximizers because the temporal terms attain their maxima only at equal paired variables.

Let D be the event that the signs of b_4 dot u and b_4 dot v differ. Zero scalar-coordinate sets have Haar probability zero, also under this strictly positive smooth density. If either absolute fourth coordinate is <=1/2, its three-coordinate projection has squared length >=3/4, so (1) gives H<=M-3/64. Otherwise opposite signs imply |u-v|>=1, hence u dot v<=1/2, again giving H<=M-3/64. Thus
    sup_D H <= M-3/64.                                  (2)
No transition path or numerical approximation of the action is used here.

To obtain an explicit normalized probability bound, restrict each of the eight Haar factors to a chord cap of radius beta^(-1/2) about the positive maximizing configuration. Take beta>=1. A chord cap of radius r<=1 on S^3 has normalized Haar mass >=r^3/8: write d=1-q_0, integrate the scalar density (2/pi)sqrt(2d-d^2) on [0,r^2/2], use sqrt(2d-d^2)>=sqrt(d), and note 4/(3 pi 2^(3/2))>=1/8. Thus the product cap has mass >=8^(-8) beta^(-12).

The exponent H is a linear-field plus pairwise bilinear polynomial. At its maximizing configuration every ambient one-spin derivative is parallel to that spin, with parallel coefficient of magnitude <=6. In fact for the central spins it is 1+3/sqrt(2), and for the leaves it is 1+sqrt(2). If delta_i denotes the change of each unit spin from its maximizing value p_i, then p_i dot delta_i=-|delta_i|^2/2. Expanding the bilinear polynomial exactly, its first-order part is therefore bounded below by -3 sum_i |delta_i|^2, and its remaining part consists of ten bilinear pair increments, each >=-|delta_i||delta_j|. There are six spatial couplings and four temporal couplings. On the specified product cap this gives H>=M-34/beta. The normalized partition thus obeys
    Z_beta >= 8^(-8) beta^(-12) exp(beta M-34).
Combine with (2) to obtain the exact upper
    Pr_beta(D) <= p_beta
        :=min(1,8^8 exp(34) beta^12 exp(-3 beta/64)).     (3)
The constants are conservative; no claim about the sharp barrier or asymptotic prefactor is made.

The simultaneous reflection of all eight fourth coordinates preserves the full density. Consequently the sign variables f(U)=sign(b_4 dot u) and g(V)=sign(b_4 dot v) each have mean zero and variance one. Their correlation is exactly 1-2 Pr_beta(D). Hence the conditional maximal correlation rho of the full two layers satisfies
    1-rho <= 2 p_beta.                                   (4)
In particular its deficit cannot have a positive inverse-polynomial lower uniform over this family of bounded linear fields as beta tends to infinity. This is already a fixed-size interacting group; no large block size or thermodynamic limit is needed for the counterexample.

### 3. Realization using only original Wilson plaquettes and fixed exterior fields

We now realize the two-layer law exactly as a conditional law in the actual restored four-slice stationary path [-1,0,1,2] of Stage35. All couplings are the original isotropic beta. Spatial periods are at least eight so that the transverse offsets below are distinct and no additional adjacency arises around the seam. Use the same free spatial family at both middle slices 0 and 1:
    direction-1 positive link at longitudinal base x_1=0,
    with transverse bases (x_2,x_3) in
        {(0,0),(1,0),(-1,0),(0,1)}.
Write c=(0,0) for the center and p_1=(1,0), p_2=(-1,0), p_3=(0,1) for the three leaves. All other links, including complete outer slices and the temporal links, are revealed. Choose the temporal links I throughout the window and choose every direction-2 and direction-3 link at the two middle slices I. These are possible exact exterior values, not assumed typical or enforced by the original measure.

With these exterior choices, any spatial plaquette containing one of the free parallel direction-1 links has trace equal to the Euclidean quaternion dot product of that link and the neighboring parallel link at transverse displacement one in direction 2 or 3. This follows by the ordered plaquette product: its other two sides are I, so the trace is Re(q q'^(-1))=q dot q'. For a negative transverse displacement the roles of the two links are reversed and the scalar trace is unchanged. The only internal spatial neighbor pairs in the displayed free set are c with p_1,p_2,p_3. Distinct leaf vertices are not transverse nearest neighbors. Every central temporal plaquette pairs exactly the same free link on slices 0 and 1. With temporal links I the pair term is again the Euclidean dot product. Thus the eight free variables have precisely the graph of section 2.

It remains to show that the required linear fields a at the center and b_i at each leaf can actually be produced by the frozen spatial and outer temporal staples, not selected as independent arbitrary abstractions. At each middle time use the following construction, identically in geometry, with the appropriate adjacent outer slice (-1 for time 0, and 2 for time 1).
- Center c has one frozen spatial neighbor (0,-1) and one fixed outer temporal neighbor. Their two unit quaternion values can be chosen to sum to a, since |a|=sqrt(3/2)<2.
- Choose the frozen direction-1 values at transverse offsets (1,1) and (-1,1) to be I and -I, respectively. These are the ONLY frozen spatial neighbors shared by distinct leaves.
- Leaf p_3 has those two cancelling shared staples plus its frozen spatial neighbor (0,2) and its fixed outer temporal neighbor. The latter two can be chosen to sum to b_3.
- Leaf p_1 has the shared staple I, its two private frozen spatial neighbors (2,0),(1,-1), and its fixed outer temporal neighbor. Choose those three private unit values to sum to b_1-I. Leaf p_2 has the shared staple -I, its two private frozen spatial neighbors (-2,0),(-1,-1), and its fixed outer temporal neighbor. Choose the three private unit values to sum to b_2+I.

There are no conflicts between these assignments. In real dimension four every vector of length <=2 is a sum of two unit vectors (take symmetric perpendicular components about half the vector). Every vector of length <=3 is a sum of three unit vectors: choose one in its direction, or an arbitrary unit vector at zero, and express the remaining vector of norm <=2 as above. All specified targets satisfy these conditions. All other exterior values can be fixed arbitrarily subject to the earlier choices. The two middle times use independent frozen spatial data and different complete outer slices, so the construction works simultaneously. The vacuum boundary weights are fixed in the two outer slices and cannot change this conditional law.

By the original restored Wilson window density, each interior spatial plaquette has coefficient beta, and each incident temporal plaquette also has coefficient beta. We counted all four spatial faces and the two temporal faces per free link. Therefore, after dropping factors independent of the free variables, the exact conditional law at this exterior is exp(beta H) against eight normalized Haar factors, not a frustrated spin model substituted for Wilson theory.

### 4. Gauge-invariant witness and essential-supremum statement

The sign tests of section 2 can be realized by fixed closed-walk observables on each physical middle slice, not merely by gauge-dependent components of the free link. At both middle times choose additionally the frozen direction-1 link at transverse offset (0,-2), longitudinal base zero, to equal b_4. It was not used in section 3: its transverse distance to c is two and its distance to each leaf is at least three. Keep all transverse links I as above. The rectangular closed walk from the central direction-1 edge, detouring by two steps in the negative direction 3, reversing the fixed direction-1 edge at (0,-2), and returning to the base by transverse links has scalar trace
    s(loop)=Re(u b_4^(-1))=b_4 dot u
at time 0, and the corresponding b_4 dot v at time 1. This is a contractible spatial Wilson loop. Its scalar trace and its sign are invariant under all vertex gauges and every spatial center seam symmetry. Thus the tests are genuine bounded neutral physical slice observables, with zero means and unit variances in this particular conditional law. The bound (4) holds even for the conditional channel tested only with gauge-invariant center-even slice functions (after their conditional mean subtraction).

All exterior link values used above are in the support of the actual finite-window exterior marginal. Indeed the full restored-window density relative to product Haar is strictly positive and continuous at fixed finite beta and spatial volume, including its endpoint h factors. Integrating out the eight variables preserves strict positivity. The exact exterior specified is a single point and need not have positive probability, but every open neighborhood has positive probability.

For fixed beta, the conditional means, variances and cross moment of the two sign tests are continuous in the exterior near that point. The conditional kernel depends continuously on the fixed exterior on compact groups, and the trace test at a perturbed exterior is the sign of a linear scalar functional of the free center quaternion with a unit coefficient depending continuously on the frozen loop. The zero set at the limiting exterior is Haar-null. Dominated convergence therefore applies to the bounded observables, including their discontinuous sign only at that null set. At the specified exterior both variances equal one; hence the conditionally centered normalized correlation is continuous in some neighborhood. This proves that the essential supremum over actual Wilson exteriors of the conditional maximal correlation, even restricted to those physical slice tests, is >=1-2p_beta. Neighborhood sizes and probabilities may depend on beta; none are claimed uniform.

Consequently Stage249's inverse-polynomial arbitrary-exterior two-slice contraction cannot extend to all interacting spatial groups of bounded size. This is a statement about WORST EXTERIORS, not an upper bound on the actual physical mass gap or on the unconditional physical transfer deficit.

### 5. The obstruction is tied to frustrated fields, with an actual rarity budget

The center's two exterior staple coefficients at time 0 sum to a and have norm sqrt(3/2)<3/2. For all exteriors in a sufficiently small neighborhood of the constructed one, the corresponding two-staple vector still has norm <=3/2. This norm is gauge invariant: both unit staple coefficients transform in the same ambient left/right orthogonal link representation. The event B of such a norm bound depends only on revealed links. At ANY exterior in B, for EVERY value of the free center link q, the sum of the defects of those TWO original plaquettes (one spatial, one temporal on bond [-1,0]) is
    2-q dot (sum of the two unit staples)>=1/2.
Hence B is contained, in the full actual path, in the union of the events of spatial or temporal defect >=1/4 on the specified two plaquettes. This inclusion does not need the precise maximizers or the fixed exterior assignments above.

At beta>=8 and with the compatible periods, the inherited Stage61 spatial-band estimate and Stage233 temporal-bond exception bound give a genuine rarity bound. Write B_ent for the actual stationary entropy upper of those stages, alpha=7 beta/64 and C_ent=12 B_ent+1. For a normalized physical stationary band state f with P spectrum in [r,1], weighted at time 0, the spatial large-defect probability is <=min(1,r^(-1) exp(C_ent-alpha/4)); the temporal defect event on [-1,0] is reflection symmetric on its bond and has repeated-history budget p=min(1,exp(C_ent-alpha/4)). By Stage233 its weight at endpoint 0 is <=min(1,p+q(f)), with q(f)=<f,(I-P)f><=1-r. Thus
    E[1_B |f(X_0)|^2]
        <=min(1,(1+r^(-1)) exp(C_ent-7 beta/256)+(1-r)). (5)
For the vacuum f=1, r=1, this gives the upper min(1,2 exp(C_ent-7 beta/256)). Conditional Jensen transfers the bound to the squared conditional insertion of f(X_0) on the revealed exterior, since B is exterior measurable.

This is an actual state-weighted rarity estimate for a particular necessary feature of the constructed neighborhood, not an estimate of every exterior supporting a slow conditional mode. Nor is it an estimate on the fraction of resampling energy carried by bad exteriors. The additive physical energy term is essential. No claim is made that the exact or nearby frustrated fields are common under the original weak-coupling measure.

### 6. Research decision, prior art, and limitations

Stage249 remains applicable to plaquette-independent private families, whose fibers are products of single pairs. The present exact counterexample shows why extending its polynomial arbitrary-exterior estimate to all coupled fibers is mathematically false, even at component size four and with contractible neutral probes. The relevant geometric change is from a connected circle fiber to a disconnected two-point fiber after three independent fields have been introduced; the explicit Wilson realization and quantitative sign correlation, rather than a qualitative double-well analogy, are the candidate contributions. The general phenomenon of competing fields or effective anisotropy creating multiple minima is established physics. A targeted search for competing-field O(N) models and SU(2) conditional dynamics returned related classical frustrated-spin literature but no exact matching theorem was identified in the retrieved excerpts; no exhaustive prior-art search or priority certification is claimed. Related earlier internal results: Stage41's arbitrary mixtures, Stage95/96's frustrated conditional-pair examples, Stage232's pair-angle obstruction, and Stage249's polynomial pair bound. The present construction concerns exponentially small deficit on a connected two-slice group, not just an order-one correlation approaching one.

Next acceptance target: exploit actual Wilson probability and relative energy to remove the WORST-exterior obstruction, not demand a polynomial contraction at every exterior. In particular a favorable-exterior estimate and a relative exceptional-energy estimate for interacting groups would be needed. Equation (5) alone is insufficient to supply the latter: small state weight can still carry essentially all of a very small physical energy increment. Do not iterate arbitrary-field pair bounds as if they were a full physical contraction. The independent physical scale, infrared entrance, full spectral bridge, neutral weak gap, continuum reconstruction, and all-group construction remain open. No numerical tests, formal verification, independent proof review, or mass-gap theorem claimed. The inherited Stage35,61,233 results remain subject to review.

---

## YM-251 — Aligned Wilson star mixing and adaptive relative elimination

Source: [PROOF-251.md](PROOF-251.md), commit `f3e5f1b5372b7f6503b30d80865609ee43bdc71e`, blob `d1d5226cb1f710c17f5fb8438fb86cd623ce100e`. **Candidate increment:** (4)-(9), explicit all-sphere good-exterior contraction for an interacting star, adaptive relative physical-energy estimate, and actual weighted marker fraction. **Prior art:** open; standard Gibbs and spherical estimates and earlier masking work explicitly distinguished. **Independent proof review:** open.

## Stage 251 — full-sphere mixing of aligned interacting Wilson stars and adaptive relative elimination

Baseline df06d239bf2f989ac888220dfa22f6329873a599. Actual isotropic finite spatial SU(2) Wilson theory, stationary restored four-slice path, spatial periods divisible by eight for the extensive regular geometry, beta sufficiently large. Stage250 disproves arbitrary-exterior polynomial mixing of a connected four-link star. Here prove a uniform, explicitly polylogarithmic-cost conditional bound on the same connected two-slice star under an exterior-only alignment criterion, WITHOUT truncating the free sphere variables. Construct adaptive elimination of arbitrarily many such stars, retaining the exceptional stars instead of trying to bound their relative resampling energy by their rarity. This supplies a relative physical-energy estimate for an adaptive observation and an actual state-weighted bound on the retained bad fraction. It does NOT prove a gap for the remaining interacting exterior or a continuum mass gap. Independent correctness and priority reviews open.

### 1. Exact conditional geometry and an exterior-only criterion

Use the four-slice stationary restored window [-1,0,1,2] of Stage35. The free variables in one group are four parallel direction-1 spatial links at each of times 0,1, with common longitudinal base and transverse offsets (0,0),(1,0),(-1,0),(0,1), as in Stage250. All other spatial links, all temporal links, and complete outer slices are fixed. The eight free unit quaternions q_i form two three-leaf stars with four temporal bonds pairing corresponding vertices. At general fixed exterior their exact conditional density is
    pi(dq) proportional to exp(beta [sum_i sum_(a in A_i) a dot q_i
                              +sum_(ij in G) q_i dot O_ij q_j]) prod_i dHaar(q_i).
The external staples a in A_i are unit quaternions. The maps O_ij are orthogonal real-linear maps with O_ji=O_ij^T; each is induced by the two fixed sides of an original shared face, with appropriate inversion/orientation. This follows by multilinearity and norm preservation of quaternion products. The central vertices have degree 4 (three spatial leaves plus their temporal counterpart) and two external staples (one frozen spatial face plus one outer temporal face). Each leaf has degree 2 (one spatial center plus its temporal counterpart) and four external staples (three frozen spatial faces and one outer temporal face). The sum of internal degree and external staple count is six at each site. No additional plaquette contains two free variables. The true outer vacuum factors are fixed. This is the original conditional Wilson density, not an approximating spin model.

For each i choose a_i^0 as one designated frozen spatial staple; there is at least one, including at the center. Use the same geometric designation at each middle time. Put e=1/100 and call the exterior good if simultaneously
    |a-a_i^0|<=e for every a in A_i,
    |O_ij a_j^0-a_i^0|<=e for every internal oriented adjacency ij.       (1)
The condition is independent of all eight free coordinates. It is gauge invariant because every coefficient transforms covariantly in its link's real orthogonal representation and shared-face maps intertwine the two representations. It is invariant under reflection t -> 1-t of the original path, which exchanges the stars and reverses the central temporal orientation. The same chosen frozen spatial staple rule is used on both layers.

There is a useful sufficient event in the full original law: all original plaquettes touching any of these eight free links have defect d_p=1-Re U_p <= u_*=e^2/18. Indeed each external contribution then has |a-q_i|<=sqrt(2 u_*) and each internal contribution has |q_i-O_ij q_j|<=sqrt(2 u_*). The triangle inequality gives external/reference differences <=2 sqrt(2 u_*) and internal reference differences <=3 sqrt(2 u_*)=e. Consequently failure of (1) is contained in the union of large-defect events on at most 48 original plaquettes. This statement concerns the actual geometry and gauge-covariant staples at arbitrary exterior; it does not depend on the special frozen identity values of Stage250.

### 2. A global entrance sweep and a contraction in a fixed product cap

Define the unscaled local field
    H_i(q)=sum_(a in A_i) a +sum_(j adjacent i) O_ij q_j,
and m_i(q)=H_i(q)/|H_i(q)| wherever H_i is nonzero. A one-site heatbath draws q_i from tilted Haar with field beta H_i(q). It leaves all other variables unchanged.

Assume (1). For a leaf, regardless of every other free variable, the field lies within 2+4e=2.04 of 4 a_i^0 and |H_i|>=1.96. For a vector lying in a ball of radius R<c about c a with |a|=1, its direction has sine of the angle to a <=R/c, positive cosine, and hence chord to a at most sqrt(2-2 sqrt(1-(R/c)^2)). This follows from the tangency of a ray from the origin to the ball, or by minimizing the distance from c a along that ray. Here the resulting leaf chord is <0.54.

Fix a tolerance delta<=0.01. During an initial sequential sweep update the six leaves in any fixed order, requiring each draw to lie at chord distance <=delta from its current mode m_i. All updated leaves then have chord <=0.55 from their own references. Next update the two centers successively. Their external field differs from 2 a_i^0 by <=2e, the three spatial leaves contribute a sum differing from 3 a_i^0 by <=3(0.55+e), and the temporal counterpart contributes a vector of norm one, regardless of its value. Thus the center field differs from 5 a_i^0 by at most 2.70, has magnitude >=2.30, and its direction has chord <0.57. Successful center updates end within 0.58. Throughout this sweep |H_i|>=1 on every updated site. After success every coordinate belongs to the closed product cap
    D={q: max_i |q_i-a_i^0|<=0.8}.
This entrance statement is from ANY initial eight-tuple on the full product of spheres, including antipodal values. It is not a conditional mixing estimate restricted to a cap.

Within D, each transported neighbor is at chord <=0.81 from a_i^0. Each external staple is at chord <=e. Hence
    a_i^0 dot H_i(q) >= (6-d_i)(1-e^2/2)+d_i(1-0.81^2/2)
                      >= 4.68,
where d_i is internal degree, either 2 or 4. In particular |H_i|>=4.68. For nonzero ambient vectors p,q, normalization satisfies
    |p/|p|-q/|q||<=|p-q|/min(|p|,|q|).
This follows by expanding the two squared norms; their difference is controlled by the product of the lengths. Since the field depends linearly on at most four neighbors, the simultaneous mode map m is a contraction in maximum chord metric on D:
    max_i |m_i(q)-m_i(q')| <= lambda max_i |q_i-q_i'|,
    lambda=7/8,
using 4/4.68<7/8. At the reference tuple, the field differs from 6 a_i^0 by <=6e, so the mode differs from a_i^0 by <=2e (normalize using the triangle inequality). Thus any mode at q in D is within lambda*0.8+2e=0.72 of its reference. Adding delta<=0.01 still stays in D. The contraction mapping theorem gives a unique fixed point q^* of m in this closed complete cap. No assertion about a global unique stationary point outside D is needed; the entrance sweep bypasses that question.

For a sequential sweep within D with every draw within delta of its current mode, denote the initial maximum distance to q^* by E. At intermediate steps the error is at most max(E,delta/(1-lambda))=max(E,8delta); at the end it is at most max(lambda E+delta,8delta). This follows by the Lipschitz bound at each changed coordinate and the fact that every coordinate is updated once. Starting from the entrance cap, after s successful additional sweeps the error is at most
    1.6 lambda^s+8delta.                                  (2)
This uses induction on the recurrence; both initial and fixed-point tuples lie in D. It is a deterministic statement about a sequence of successful full-sphere updates.

### 3. Quantified successful sweeps and a common full-sphere minorization

For a tilted Haar law exp(H m dot q)/z(H) on unit S^3, H>=1, the scalar Haar density is (2/pi)sqrt(1-x^2). Integration with d=1-x gives
    z(H)<= exp(H) H^(-3/2),
since (2 sqrt(2)/pi) Gamma(3/2)<1. Restricting to the chord cap of radius H^(-1/2) around m gives the lower
    z(H)>= exp(H-1/2)/(8 H^(3/2)),
using the elementary cap mass >=radius^3/8 for radius<=1 (Stage250). The upper holds for every H>0. For a chord radius delta and H>=1, split the exponential weight in half on the complement of the cap. The resulting bound is
    Pr(|q-m|>delta) <= exp(H/2-H delta^2/4) z(H/2)/z(H)
                     <=64 exp(-H delta^2/4).             (3)
This is a full-sphere bound, independent of the direction of the field.

For beta>=1 put
    s=ceil(log(2 sqrt(beta))/log(8/7)),
    delta=sqrt(4 log(1024(s+1))/beta).
In the rest of the proof assume beta is sufficiently large that delta<=0.01. Such a finite threshold exists, independently of exterior and spatial volume. The entrance sweep and the following s sweeps have 8(s+1) individual updates. At each step, conditional on success so far, the field magnitude is at least beta, by section 2. The conditional failure probability by (3) is <=1/[16(s+1)]. A union bound over the first failed update therefore proves that ALL prescribed sweeps succeed with probability >=1/2, uniformly over starting configurations. This probability is for the exact original untruncated heatbath, not for updates conditioned to succeed. By (2) and the definition of s, successful sweeps end with every coordinate within 9delta of q^*, since 1.6 lambda^s<=1/sqrt(beta)<=delta.

Take one further full sequential sweep, and prescribe the common target product of caps of radius beta^(-1/2) about the coordinates of q^*. Denote by nu the product of normalized Haar on these eight caps. If the preceding sweeps succeeded, every unupdated coordinate is within 9delta of q^*, and coordinates already drawn in their target caps are within delta. All such configurations lie in D: the previous ones already do by section 2, and the target caps do because q^* is within 0.72 of each reference, with radius <=delta. The current mode is within lambda*9delta of the corresponding fixed-point coordinate. Every point in its target cap is within 9delta of that mode. With beta<=H<=6 beta for the actual scaled field, its conditional density on that cap relative to Haar is at least
    beta^(3/2) exp(-243 beta delta^2).
Use m dot q=1-|m-q|^2/2 and the upper on z(H). The target cap Haar mass is >=beta^(-3/2)/8. Thus each one-site update minorizes normalized Haar on its specified cap with mass
    a_beta=(1/8) exp(-243 beta delta^2).
Sequential integration, restricting the previous updated coordinates to their target caps, gives the last complete sweep a minorant a_beta^8 nu for every initial tuple following successful sweeps. Combining with their probability yields a minorization of the entire prescribed deterministic sequence kernel K:
    K(q,dq') >= eta_beta nu(dq') for ALL q,
    eta_beta=(1/2) 8^(-8) exp(-1944 beta delta^2)
            =(1/2) 8^(-8) [1024(s+1)]^(-7776).         (4)
Each one-site heatbath preserves pi, so the deterministic sequence also preserves pi even though it need not be reversible. The target nu depends on the fixed exterior through q^* but not on the starting tuple. The constants in (4) are uniform over all good exteriors.

This is an explicit polylogarithmic, not exponential-in-beta, minorization for the specified fixed interacting graph. Constants and exponent are very conservative. No assertion of practical mixing time or sharp asymptotic is made.

### 4. Transfer of the minorization to a reversible conditional energy bound

Write E_i for the conditional expectation over one free link given the other seven in pi, and set H=(1/8) sum_i E_i, the positive selfadjoint random-scan heatbath Markov operator. Put q_H(g)=<g,(I-H)g> and l=8(s+2), the number of updates in the deterministic sequence of section 3.

For any centered g in L2(pi), the decomposition K=eta_beta nu+(1-eta_beta)R into probability kernels and stationarity imply
    Var_pi(Kg) <= (1-eta_beta) Var_pi(g).
Indeed the constant nu(g) contributes no variance, Jensen bounds Var_pi(Rg) by the variance in the output marginal pi R, and the mixture pi=eta_beta nu+(1-eta_beta) pi R implies (1-eta_beta) Var_(pi R)(g)<=Var_pi(g). The case eta_beta=1 is immediate. Therefore ||K|| on the centered space is <=sqrt(1-eta_beta), regardless of nonreversibility.

Sample the deterministic sequence from its stationary initial distribution pi. Every intermediate marginal is pi. The square of the total endpoint increment is bounded by l times the sum of the l individual squared increments, by Cauchy-Schwarz. For each heatbath update i, its mean squared increment is 2 <g,(I-E_i)g>, by conditional independent resampling. Every sweep updates each of the eight coordinates once, so their sum over l updates is 2 l q_H(g). On the other hand the endpoint mean square is 2(||g||^2-Re<g,Kg>) >=eta_beta ||g||^2. Consequently
    q_H(g) >= gamma_beta Var_pi(g),
    gamma_beta=eta_beta/(2 l^2).                         (5)
Complex functions obey the same proof. The result is a gap lower for the conditional random-scan sampler of the EIGHT full sphere variables, uniform over the chosen good exteriors. From (4), l=O(log(2+beta)), so gamma_beta^(-1)=O((log(2+beta))^7778), with a fixed but extremely large constant. This is stronger asymptotically than an inverse polynomial in beta, though entirely impractical as a numerical bound at moderate beta.

Let rho be the conditional maximal correlation between the two middle layers of this star. For unit centered functions f of layer 0 and g of layer 1, all updates of layer 1 leave f fixed. For an update of layer 0, g is measurable in the remaining seven coordinates, so conditional variance minimization gives <f,(I-E_i)f><=E_pi |f-g|^2. In particular q_H(f)<=E_pi |f-g|^2=2(1-Re<f,g>). Combine with (5), and optimize over f,g (including sign or complex phase), to obtain the independent bound
    1-rho >= gamma_beta/2.                               (6)
The inequality uses an all-function conditional joint heatbath gap, rather than a favorable pair angle for single links, and does not assume that the full layer marginals are log-concave. The contrast with Stage250 is exact: that example cannot satisfy (1). There is no arbitrary-exterior assertion in (6).

### 5. Adaptive elimination in the actual Wilson path, without a relative rare-energy assumption

For an extensive collection of disjoint interacting stars, use all longitudinal bases x_1 and transverse centers (x_2,x_3) both divisible by eight on compatible periodic spatial extents. At each center take the four direction-1 links of section 1. Distinct groups have no common variable and no spatial plaquette contains variables from two different groups: within one longitudinal base the transverse stars are separated, and a face with parallel direction-1 links has the same longitudinal base for both. The central temporal plaquettes only couple a spatial link to its corresponding copy at the adjacent time. The total selected spatial links per middle slice is V_s/16, where V_s is the spatial vertex count; this is one forty-eighth of the 3 V_s spatial positive links. Smaller deterministic collections with the same separation are also allowed.

In the actual restored four-slice law reveal Z consisting of every variable except all selected stars at the two middle times. Conditional on Z the stars are independent, with their original conditional laws described in section 1. The endpoint vacuum weights are fixed. Each goodness marker (1) is Z-measurable. Reveal the entire eight-tuple of every BAD star, retaining its data in a new observation Y together with Z and all markers. Given Y, every remaining good star still has exactly its original conditional law: the mask was chosen before revealing any free values, and independence given Z permits the additional bad values to be fixed without changing the others. No independence of markers or of the retained exterior marginal is asserted.

By (6) and exact tensorization of centered conditional expectation over independent good stars, the conditional maximal correlation between the remaining free variables in the two middle slices is at most 1-gamma_beta/2 on every Y. Empty good collections have zero conditional variance. For two independent restored paths use the same deterministic rule separately in each and take Y_all to be both adaptive observations. Their conditionally independent good stars again tensorize with the same bound, irrespective of how many there are. The observations are gauge invariant as sigma algebras and equivariant under exchanging copies; the marker rule is also reflection stable.

For any physical two-copy L2 function f, write f_t for its evaluation on the two full spatial orbits at t and P2=P tensor P for the true stationary physical transfer. The conditional squared increment is at least (gamma_beta/2) times the sum of the two conditional variances by the maximal correlation bound. Reflection of the actual path exchanges these variances in expectation. Since E|f_0-f_1|^2=2 <f,(I-P2)f>, this gives
    ||f_0-E[f_0|Y_all]||^2 <= (2/gamma_beta) <f,(I-P2)f>.  (7)
It also holds for one copy, with P in place of P2. The estimate is relative, independent of the number of stars and spatial volume, and includes arbitrary entangled superpositions. It does NOT bound the energy on the bad fibers: those fibers are retained. For globally antisymmetric f the conditional mean is exactly antisymmetric under exchanging the two observations, because the rule and both path laws are identical. In a tensor product spectral band [r,1], its squared norm is >=[1-(2/gamma_beta)(1-r^2)]_+ for normalized f. No independent physical spacing is supplied; if a proposed spacing a satisfies a (log(2+beta))^7778 ->0, the retained norm tends to one for bounded physical energy r=exp(-a E).

### 6. Actual state-weighted cost of the retained bad fraction

For a prescribed star let B be failure of (1). Its containment in the union of at most 48 original defect events of threshold u_* was established in section 1. Let B_ent be the actual Stage61 entropy upper, set C=12 B_ent+1 and alpha=7 beta/64, and let p=min(1,exp(C-alpha u_*)). In a normalized single-copy physical stationary band state f with P spectrum in [r,1], q=<f,(I-P)f><=1-r, a specified spatial defect at time 0 has endpoint state weight <=min(1,p/r) by Stage61 (if the uncapped exponential exceeds one, the capped bound is trivial). A temporal defect on the bond [-1,0] or [0,1] has time-0 weight <=min(1,p+q) by Stage233, using its symmetric original temporal-face insertion event. For a spatial face at time 1 or a temporal face on [1,2], first apply the analogous bound at time 1, then transfer to the weight at time 0:
    E[1_D |f_0|^2] <=2 E[1_D |f_1|^2]+2 E|f_0-f_1|^2
                    =2 E[1_D |f_1|^2]+4 q.
Consequently every specified defect event in the union has time-0 weight <=2 p/r+6 q, and
    E[1_B |f_0|^2] <= min(1,96 p/r+288 q).              (8)
The constants are conservative; no independence or comparison of excited-state densities with vacuum is used. The result depends on the actual inherited Stage61 and Stage233 bounds, not on good-field probabilities in a substitute model. At bounded B_ent and beta->infinity, p->0; the rate alpha u_* is extremely small but positive. For the actual vacuum take r=1, q=0.

For M predetermined separated stars let M_bad denote their number of bad markers. Summing (8) and dividing by M gives
    E[(M_bad/M)|f_0|^2] <= min(1,96 p/r+288 q).          (9)
This is an expected retained fraction in the weighted original path law, NOT a high-probability all-good event. It also bounds the analogous weight using the adaptive conditional mean, by conditional Jensen since the fraction is Y-measurable. Thus the cost of retaining the rare bad groups in the observation is small in actual low-band states under the stated asymptotics. There is no multiplication of the error by M in this fraction statement. It does not show that the entire bad sector has negligible energy or can be deleted without further proof.

### 7. Decision, provenance and limitations

The Stage250 counterexample is not bypassed by claiming that rare exteriors cannot carry energy. Instead their free variables are retained, and the genuinely interacting good conditional blocks obey the independent all-sphere estimate (5)-(6). The new candidate increment is the uniform entrance/contraction/minorization construction for the Wilson two-layer star, its polylogarithmic asymptotic bound, and the adaptive two-slice relative elimination (7) with actual marker cost (8)-(9). The strategy is applicable to the indicated fixed graph, not to arbitrary blocks with growing size or non-linear effective interactions.

Standard ingredients: tilted spherical Haar (von Mises-Fisher) normalization, elementary cap estimates, Banach contraction, Gibbs conditional resampling, common-minorant arguments, conditional variance, and tensorization. Related standard Gibbs-sampler literature includes Roberts and Rosenthal, On convergence rates of Gibbs samplers for uniform distributions, Ann. Appl. Probab. 8 (1998), 1291-1302 (bibliographic/excerpt search only); no theorem in that work is claimed to cover this interacting Wilson star. Compare internal Stages35,194-195,233,249-250. Stage194 already used exterior-measurable good masks on a different ribbon geometry; the novelty candidate here is not adaptive masking in itself. No exhaustive literature comparison or originality certification.

Next independent target: bound the actual collective retained dynamics after such adaptive elimination, or a mechanism that lets the retained observation lose its long-distance antisymmetry at bounded physical time. The observation still includes complete outer slices, non-linear couplings between retained groups, and the bad stars. The relative bound (7) is not a lower for the energy of all globally antisymmetric states; neither (8) nor (9) gives relative exceptional resampling-energy suppression. The physical scale, infrared entrance, full spectral bridge, neutral weak gap, continuum reconstruction, and all-group construction remain open. No numerical tests or independent proof verification were run; all derivations, including inherited Wilson path and spectral tails, require review.

---

## YM-252 — Uniform aligned-star gap and connected bad-marker budgets

Source: [PROOF-252.md](PROOF-252.md), commit `ed0220d7b24b3fa9b8587a4fa486aafb77cff2d6`, blob `fd8d8a084759ea4e09cf6976f02cf30476fd45a3`. **Candidate increment:** (1)-(7), uniform conditional gap on the full sphere law and constant-cost adaptive elimination; (8)-(11), joint count and cluster estimates with one physical energy correction. **Prior art:** open; standard weighted curvature, projection and repeated-history arguments explicitly distinguished. **Independent proof review:** open.

## Stage 252 — uniform full-sphere aligned-star gap and connected bad-marker budgets

Baseline 84f71886eb9194cddc3ca8c7da4172f484ac0456. Actual isotropic finite spatial SU(2) Wilson theory with stationary restored Euclidean path, compatible spatial periods divisible by eight, beta sufficiently large. Strengthen Stage251 in two distinct ways: (i) prove a positive beta-independent conditional gap for the original full-sphere interacting two-layer star at every aligned exterior, rather than a polylogarithmically deteriorating common-minorant bound; (ii) control whole bad-marker clusters or count events by a three-step reflected window insertion with one physical energy cost, including in arbitrary physical band vectors. These are independent conditional and exceptional-sector estimates, not a proof of contraction of the actual retained collective field. No continuum gate is closed. Independent correctness and priority reviews open.

### 1. Setup and a constant-length entrance into the fixed-point cap

Use precisely the eight free spatial quaternions on the two middle slices of Stage251. The fixed-exterior density pi is proportional to
    exp(beta [sum_i sum_(a in A_i) a dot q_i
                 +sum_(ij in G) q_i dot O_ij q_j])
relative to eight product Haar factors. The external staples are unit vectors, the internal face maps O_ij are orthogonal with O_ji=O_ij^T. There are four temporal and six spatial bonds. The two central vertices have degree four and two external staples each; the six leaves have degree two and four external staples each. The total number of incident original faces per free link is six. No nonlinear effective action is substituted for the original conditional Wilson law.

The alignment criterion of Stage251 uses e=1/100 and designated fixed spatial staples a_i^0. For every external staple a at i require |a-a_i^0|<=e; for every internal oriented adjacency require |O_ij a_j^0-a_i^0|<=e. It is measurable before revealing any free values, gauge covariant, and invariant under reflection exchanging the two layers. We assume this criterion in sections 1–3.

We use the following deterministic estimates from Stage251 section 2, reproduced with their hypotheses to make the new extension clear. With H_i(q)=sum_(a in A_i)a+sum_(j adjacent i)O_ij q_j and m_i(q)=H_i(q)/|H_i(q)|:
- Updating the six leaves first, then the two centers, and making every draw within chord delta<=0.01 of its current mode, puts every coordinate in D={max_i |q_i-a_i^0|<=0.8}, from any starting tuple. In this sweep the updated fields have unscaled magnitude >=1.
- On D every field has magnitude >=4.68, and the simultaneous mode map has maximum-chord Lipschitz coefficient lambda=7/8. Indeed its field magnitude follows by projection onto a_i^0 using at most four transported neighbors of chord distance <=0.81 and the remaining aligned staples; normalization gives coefficient <=4/4.68. Every mode stays within 0.72 of its reference, so successful updates leave D invariant.
- The mode map has a unique fixed point q* in D. After s additional successful full sweeps the maximum chord distance from q* is <=1.6 lambda^s+8 delta.

For use below we improve the location estimate for the fixed point itself. At the reference tuple a^0 the normalized field mode differs from the reference by at most 2e (all six transported or external terms are within e of that reference). The contraction therefore gives
    max_i |q_i*-a_i^0| <= 2e/(1-lambda)=0.16.
Define the smaller product cap
    D_* = product_i {q_i: |q_i-q_i*|<=1/10}.
This entire product lies in D.

Now set the update tolerance to the FIXED number delta=1/1000, and choose s=32 additional full sweeps after the initial entrance sweep. The Stage251 error bound gives 1.6(7/8)^32+8/1000<1/10. The entire deterministic sequence has l=8(1+32)=264 single-site updates. Stage251's full-sphere tilted Haar bound gives a conditional failure probability <=64 exp(-beta delta^2/4) at each update, conditional on all previous successes, since its scaled field magnitude is >=beta. Thus the original untruncated sequence kernel K has
    K(q,D_*) >= 1-64 l exp(-beta delta^2/4) >= 1/2         (1)
for every starting tuple q and every aligned exterior, as soon as
    beta >= beta_* := 4 delta^(-2) log(128 l).
All quantities in this threshold are constants independent of volume and of the exterior. In particular beta_* is enormous; this is an asymptotic analytic estimate, not a practical threshold claim. The sequence is the actual full-sphere heatbath with no acceptance restriction or cap rejection. Its kernel preserves pi because each individual conditional refresh preserves pi. No common pointwise minorant on D_* is required.

### 2. A beta-independent conditional heatbath gap on the small cap

Write pi_* for pi restricted and normalized on D_*. Fix every variable other than one site i within its prescribed cap. Its one-site law is tilted Haar with field beta H_i, restricted to the spherical cap centered at q_i*. At the fixed point H_i(q*)=|H_i(q*)| q_i*, with magnitude >=4.68. For any tuple in D_* the neighbor change gives
    |H_i(q)-H_i(q*)|<=4/10.
At any value q_i of the cap, q_i dot q_i*>=1-1/200. Consequently
    H_i(q) dot q_i >= 4.68(1-1/200)-0.4 >=17/4.          (2)
This holds for every conditional one-site fiber in D_*, including every value of its free neighbors in their caps.

For clarity the round unit S^3 Ricci tensor is 2 times the metric, and the round Hessian of -beta H_i dot q_i is beta (H_i dot q_i) times the metric. The spherical cap of chord radius 1/10 is a geodesic ball of radius 2 arcsin(1/20)<pi/2; it is geodesically convex with smooth convex boundary. The weighted Neumann Poincare inequality from the Bakry-Emery curvature criterion therefore gives, uniformly in these conditional fibers,
    Var(g) <= [2+(17/4) beta]^(-1) int |grad g|^2.
One can see the required curvature-to-gap implication directly: integrate the weighted Bochner identity for a smooth nonconstant Neumann eigenfunction of the reversible diffusion. The integral of the square of its generator is at least the integral of the curvature times the squared gradient, since the Hessian-square term and convex-boundary second-fundamental-form term are nonnegative. The eigenfunction identities give the asserted lower on each nonconstant eigenvalue; density of the form domain yields the Poincare inequality. The smooth positive density and compact cap justify this argument at each fixed exterior. No Neumann restriction on the test functions in the resulting Poincare form is imposed.

For two neighboring free coordinates, fix the other six within their caps. Their only mixed interaction is beta q_i dot O_ij q_j; their individual cap domains are fixed and independent of the other coordinate. For a Lipschitz test g on the j cap, derivative of its conditional mean in a unit tangent direction w at i is covariance with beta w dot O_ij q_j. The score gradient on the j cap has norm <=beta. Apply the previous one-site Poincare inequality to the score and to g, and covariance Cauchy-Schwarz, to obtain Lipschitz contraction coefficient at most
    rho_0=beta/[2+(17/4) beta] <=4/17.
The reverse conditional expectation has the same bound. These derivatives are of normalized compact integrals over fixed caps, with no derivative of a variable boundary. To get the all-L2 centered maximal correlation upper, iterate the positive selfadjoint product of the two adjoint conditional channels. On centered Lipschitz functions its nth iterate has Lipschitz constant reduced by rho_0^(2n), and its sup norm is bounded by the cap diameter times that constant. The spectral theorem excludes spectrum above rho_0^2 on this dense family, hence on the entire centered L2 space. Geodesic convexity permits the passage from the gradient bound to the Lipschitz bound. Nonneighboring coordinates are conditionally independent given their complement.

Let E_i* denote one-site heatbath projections for pi_*, Q_i*=I-E_i*, and L_*=sum_i Q_i*. The usual two-projection estimate used in Stage42 gives
    Q_i* Q_j*+Q_j* Q_i* >= -rho_0 (Q_i*+Q_j*)
for neighboring sites. In detail, in their conditional fiber and on centered functions the sum of the two conditional-expectation projections is at most (1+rho_0)I, by the bound on the angle between their centered ranges. Thus Q_i*+Q_j* is at least (1-rho_0)I on centered functions, and squaring gives the displayed anticommutator inequality after subtracting its two projection squares. Both projections annihilate constants in that fiber, and integration over the exterior preserves the form inequality. For nonneighbors the projections commute and their anticommutator is nonnegative. Since the internal degree is at most four,
    L_*^2 >= (1-4 rho_0)L_* >= (1/17)L_*.
The kernel of L_* consists of constants: each zero-energy function is fixed by all individual conditional projections, hence is independent of every coordinate under the equivalent product cap reference measure. Equivalence follows from strict positivity of the finite-cutoff density. Thus the positive random-scan operator H_*=(1/8)sum_i E_i* has the uniform conditional deficit bound
    <g,(I-H_*)g>_(pi_*) >= (1/136) Var_(pi_*)(g).        (3)
This is a gap on a renormalized product cap, not yet a full-sphere statement.

### 3. Extend the cap gap to the original untruncated conditional law

Let E_i be the full-sphere one-site projections for pi, H=(1/8)sum_i E_i, and q_H(g)=<g,(I-H)g>_pi. For arbitrary complex g in L2(pi) put c=E_(pi_*)g. Restricting the other seven variables to their caps and then restricting the free coordinate to its cap cannot increase the unnormalized conditional variance: for any probability law, the restricted mass times its conditional variance is no larger than the full variance, by minimization over constants. More explicitly, on the fixed-other-variable fiber,
    pi_i(cap_i) Var_(pi_i|cap_i)(g) <= Var_(pi_i)(g).
Multiply by the indicator that all other variables are in their caps and integrate their full marginal. Summing the eight terms yields
    pi(D_*) <g,(I-H_*)g>_(pi_*) <= q_H(g).
By (3),
    pi(D_*) Var_(pi_*)(g) <=136 q_H(g).                  (4)
No lower on the mass of D_* or division by that mass is needed in this comparison.

Sample (q,q') from the stationary starting law pi and the deterministic sequence kernel K of section 1. Using (1), the squared triangle inequality and stationarity of K,
    (1/2) int |g-c|^2 dpi
       <= E[1_(q' in D_*) |g(q)-c|^2]
       <= 2 E|g(q)-g(q')|^2 +2 pi(D_*) Var_(pi_*)(g).
For the sequence of l updates, Cauchy-Schwarz along its successive scalar increments gives
    E|g(q)-g(q')|^2 <= l sum_(updates i) 2 <g,(I-E_i)g>_pi
                     =2 l^2 q_H(g).
Every intermediate marginal is pi, and each site is updated once per sweep. Combining with (4) and using Var_pi(g)<=int |g-c|^2 dpi proves
    Var_pi(g) <= (8 l^2+544) q_H(g),
    gamma_* =1/(8 l^2+544)=1/558112.                     (5)
This beta-independent conditional random-scan gap holds on the ORIGINAL complete eight-sphere law at every aligned exterior and all beta>=beta_*. It includes all cap exits, arbitrary starting tuples, and functions concentrated outside the cap. It does not confuse a high-probability cap with a full-sphere estimate. The constant is conservative; the proof uses the fixed graph size and uniform entrance, so no claim is made for growing connected free components.

For unit centered functions f(U),g(V) of the two respective middle layers, the four heatbath updates of V do not change f(U), and on each of the four other fibers g(V) is measurable in the remaining variables. Thus conditional variance minimization gives
    q_H(f)<= (4/8) E_pi |f(U)-g(V)|^2
             =1-Re E_pi conjugate(f(U)) g(V).
Optimizing over the two functions and using (5) yields
    1-rho >= gamma_*                                      (6)
for their conditional maximal correlation. The priors at the two layers may differ. This is a true uniform conditional spectral deficit at weak coupling under the fixed alignment hypothesis, rather than the Stage251 inverse-polylogarithmic rate. It does not contradict Stage250 because that frustrated exterior fails the hypothesis.

### 4. Adaptive relative physical elimination with constant cost

Use the separated star array from Stage251: all longitudinal bases x_1 and transverse centers (x_2,x_3) both divisible by eight, on the compatible periodic spatial lattice. Their affected original plaquettes are disjoint between distinct stars because no elementary spatial face contains free links from two different stars, and temporal faces only connect copies of the same link. Conditional on their common revealed exterior in the original four-slice restored path [-1,0,1,2], the star variables are independent. Retain all eight variables of each bad star (alignment marker fails), and conditionally integrate the good stars. The mask is exterior measurable before revealing any selected free variables, so the exact conditional law of every remaining good star is unchanged. The resulting retained observation Y is gauge equivariant and reflection stable. It includes both full outer spatial slices and all temporal links.

The centered conditional maximal correlation between the unrevealed variables in the two middle layers is <=1-gamma_* by tensorization of (6); there is no factor depending on the number of good stars. Empty free families have zero conditional variance. For two independent restored copies use Y_all consisting of their two adaptive observations. The same conditional tensorization applies to all their good stars jointly.

Let P2=P tensor P denote the normalized true stationary physical transfer, and let f be any complex two-copy physical function. Write f_t for its value at time t. Conditional centered covariance gives
    E[|f_0-f_1|^2 | Y_all]
      >= gamma_* [Var(f_0|Y_all)+Var(f_1|Y_all)].
Reflection exchanges the conditional variances in expectation. The unconditioned increment is 2<f,(I-P2)f>. Consequently
    ||f_0-E[f_0|Y_all]||^2 <=558112 <f,(I-P2)f>.         (7)
It holds also in one copy with P. Globally antisymmetric f gives an exactly antisymmetric conditional mean under exchange of the retained observations, with squared norm at least ||f||^2 minus the right side of (7). No beta-dependent factor appears. In particular, if an independently justified physical spacing a tends to zero, then for any normalized two-copy tensor band [exp(-a E),1] of bounded energy E the residual tends to zero, without needing the additional a log^(7778)(beta) condition of Stage251. The cutoff threshold beta>=beta_* still applies. This is a relative observation estimate and not a lower bound for <f,(I-P2)f> on global antisymmetry.

### 5. All-function repeated-window norm control of whole bad-star events

Next strengthen Stage251's expected marker fraction to genuine bounds for counts and connected sets. Retain the original stationary path, not a Markov assumption about its adaptive observations. Let u_*=e^2/18, the Stage251 defect threshold for the alignment criterion. Failure of the criterion for any star implies that at least one of its at most 48 original incident plaquettes, on the two central slices or on their incident temporal bonds, has defect >=u_*. To verify the implication, if all these defects are <=u_*, then any external staple is within sqrt(2u_*) of its free link, and any transported adjacent free link is within that distance; the alignment inequalities follow by the triangle inequality. Witness sets for distinct stars are disjoint. They also remain disjoint when the whole four-slice window is translated in time by multiples of THREE: witnesses use spatial faces only at the two inner times, and temporal faces only on the three bonds inside the window. Thus adjacent windows share their endpoint slice but no witness faces.

Let B_ent be the actual entropy upper of Stage53 after the stationary time limit at fixed spatial lattice, and define
    R=(7 beta/32) [u_*-768 B_ent/(7 beta)]_+,
    w=48 exp(-R).
By the inherited heterogeneous orthant bound of Stage53, for any deterministic set J of j stars and any finite list of distinct translated windows, the probability of bad markers at every prescribed star in every prescribed window is at most w raised to the TOTAL number of those star/window prescriptions (cap the probability at one). Indeed choose a large-defect witness among at most 48 faces per prescription; all chosen faces are distinct. Their joint probability is <=exp(-R times their number), and the witness union bound gives the result. The extension to the actual stationary restored path follows as in Stage233 from finite cyclic trace insertions and then the fixed-volume vacuum limit; all events are gauge invariant and all witness lists finite before the limit. No independence of markers, conditional good exteriors, or time windows is claimed. Stage53 remains an inherited analytic input subject to independent review.

For any collection A of nonempty prescribed star subsets, let D_A be the union over J in A of the events that all stars in J are bad in a single window. Suppose D_A uses the same deterministic array and criterion on both layers, so it is invariant under reflection t ->1-t. The probability of D_A in n consecutive length-three windows is bounded by
    Pr(D_A at all n windows) <= p_A^n,
    p_A=min(1,sum_(J in A) w^|J|).                       (8)
This follows by summing separately over the witness subset J in each window and then applying the preceding joint orthant estimate. The uncapped sum need not be less than one for all beta and all collections. The bound is interesting only when it is.

Define the ACTUAL length-three event insertion K_A on stationary physical L2(mu) by
    <f,K_A g> = E[1_(D_A) conjugate(f(X_-1)) g(X_2)].
The event is measurable in the original window and invariant under separate vertex gauges and its temporal reflection. The kernel is nonnegative and dominated by that of P^3. It is selfadjoint by reflection but need not be positive semidefinite. Products of such insertions exactly give the probabilities for consecutive windows sharing only their full endpoint slices, since integrating the original temporal links and intervening spatial slices produces the physical orbit kernels with the true vacuum normalization. This is the length-three extension of the Stage233 bond-insertion argument, not an independence assertion. In particular
    <1,K_A^n 1>=Pr(D_A at all n windows).
For any bounded f, positivity preservation and selfadjointness imply
    0<=<f,K_A^(2n) f> <= ||f||_infinity^2 p_A^(2n).
By the spectral theorem and density, ||K_A||<=p_A.

For any physical f, N=||f||^2, q=<f,(I-P)f>, reflection and the increment identity give
    E[1_(D_A)|f(X_-1)|^2]
       = Re<f,K_A f>+(1/2)E[1_(D_A)|f(X_-1)-f(X_2)|^2]
       <= p_A N+<f,(I-P^3)f> <=p_A N+3q.
The physical positivity of P gives the last bound. Transferring this weight from time -1 to the middle time zero by the triangle inequality in L2 on the event,
    sqrt(E[1_(D_A)|f(X_0)|^2])
       <= sqrt(p_A N+3q)+sqrt(2q).
Hence
    E[1_(D_A)|f(X_0)|^2] <= min(N,2 p_A N+10q).          (9)
The same estimate holds at time 1 by reflection. The bound applies to all physical functions, including arbitrary band superpositions, with the physical energy correction charged ONCE for the entire union A, regardless of its size or of the number of stars it describes. Conditional Jensen gives the same upper for the weight of the adaptive conditional mean E[f(X_0)|Y], since every marker is retained in Y. For the actual vacuum f=1, use (8) directly at n=1 to get p_A (and q=0). This does not turn a small event probability into a small relative resampling energy.

### 6. Consequences: count tails and uniform cluster-size budgets

Let M be the deterministic number of stars in the array and M_bad the number with failed alignment. For 1<=j<=M take A to be all j-element subsets. Then D_A={M_bad>=j}, and (8) gives
    p_count(j)=min(1, binom(M,j) w^j).
In the normalized physical band [r,1], (9) gives
    E[1_(M_bad>=j)|f(X_0)|^2]
        <=min(1,2 p_count(j)+10(1-r)).                   (10)
For a fraction t in (0,1] with j=ceil(tM), use binom(M,j)<=(e M/j)^j to obtain p_count(j)<=min(1,(e w/t)^j). This is a joint tail, not just Stage251's first moment. It remains meaningful at large M for t>e w, without multiplying the energy correction by M.

Define a deterministic nearest-neighbor graph of star centers with coordinates (x_1,x_2/8,x_3/8) in their periodic index lattice. Its degree is at most six (duplicate neighbors and trivial length-one directions can be discarded). This graph concerns the bad-marker locations, not the interaction graph of the exactly retained marginal. For a fixed root, there are at most 36^(j-1) connected sets of j stars containing it: assign a canonical spanning tree and depth-first traversal of length 2(j-1); the traversed vertex set recovers the original set and there are at most 6^(2(j-1)) walks. Any connected bad component of size >=j containing the root contains a connected bad subset of size exactly j containing that root. For the event of such a component somewhere, take the union over at most M roots. Hence the corresponding budgets in (8) are
    p_root(j)=min(1,36^(j-1) w^j),
    p_any(j)=min(1,M 36^(j-1) w^j).                     (11)
For each of these events, apply (9) with its budget to obtain the normalized band-weight upper min(1,2 p+10(1-r)). All combinatorial factors occur in p, not in the energy term. For fixed root j, the bound tends to zero if B_ent is bounded, beta->infinity and r->1. Moreover along any sequence with log M<=c beta+O(1) for a fixed finite c, bounded B_ent, choose an integer j fixed independently of beta with (7u_*/32)j>c. Then p_any(j)->0 exponentially, and the weighted probability of ANY connected bad-marker component of size >=j tends to zero if r->1. This is conditional on the specified growth regime, not a theorem establishing a physical scale relation. It controls the geometry of the retained exceptional markers, not of all large fields or of effective interactions. In particular separated bad components can still communicate via the ordinary retained exterior.

Equations (7), (10), and (11) together give a constant-cost relative removal of aligned stars plus actual state-weighted count and cluster budgets for the remainder. They avoid the unsound inference that rare exteriors necessarily contribute a small fraction of an arbitrarily small energy. They also do not show that the retained observation is Markov or that its correlations decay at bounded physical time.

### 7. Provenance, decision and limitations

Known ingredients: the Bakry-Emery/weighted Neumann Poincare criterion on convex domains, the conditional two-projection argument, tilted sphere cap estimates, conditional resampling, and repeated-history spectral compression. A focused literature search identified related standard curvature and convex-boundary arguments, including Kolesnikov and Milman, Riemannian metrics on convex sets with applications to Poincare and log-Sobolev inequalities, arXiv:1409.3974, and Wang, Gradient and Hessian Estimates for Dirichlet and Neumann Eigenfunctions, arXiv:1803.04233. The needed cap inequality is also justified by the integrated Bochner argument above. No standard ingredient is asserted to be new; only a limited related-work search was performed, not an exhaustive theorem comparison.

Candidate increments: (1)-(6) use constant-length entrance to lift a uniformly coercive small-cap heatbath to the full original interacting Wilson star without a beta-dependent density-comparison penalty; (7) gives the constant-cost adaptive relative energy comparison. Equations (8)-(11) extend the inherited Stage233 event-insertion mechanism to reflected three-step star-marker windows and control joint count and connected-component events with a single physical energy cost. The previous Stage251 merely controlled the expected marker fraction and had a polylogarithmic conditional cost. No originality or independent proof verification certified. The inherited Stage35,42,53,233,251 results and these arguments require review.

Next acceptance target: exploit this finite-defect-cluster control to derive an independent estimate on the actual retained field, not further refine local constants. A proof must address interactions through the ordinary retained variables and the complete outer slices, and distinguish slow neutral collective excitations from local thermal fluctuations. Neither uniform conditional mixing nor small connected bad-marker components imply that estimate on their own; a massless model can have both. The six global continuum gates remain open (physical scale, infrared entrance, full spectral bridge, neutral weak gap, continuum reconstruction, all compact simple groups). No numerical integration, numerical tests, formal verification or mass-gap theorem claimed.

---

## YM-253 — Parallel block entrance and contraction on growing connected Wilson ribbons

Source: [PROOF-253.md](PROOF-253.md), commit `0ada93becc2d35f7020dd95d36fbabeb14e83397`, blob `2c546c906a3780e05039b0ec57a75d37099411b5`. **Candidate increment:** (2)-(3), (6)-(9), explicit growing-ribbon construction and its relative physical-energy consequence. **Prior art:** open; related O(N) block-gap work and standard ingredients distinguished. **Independent proof review:** open.

## Stage 253 — parallel block entrance and polynomial two-layer contraction on growing connected Wilson ribbons

Baseline ab5df74d098f6ae6e4569e5d780a39bf76b59833. Actual isotropic finite spatial SU(2) Wilson theory with stationary restored four-slice path, spatial periods divisible by four and at least eight, beta sufficiently large. Extend the fixed-size aligned star control of Stage252 to connected spatial ribbons of length growing as exp(c beta) for a sufficiently small strictly positive constant c. Use temporal-pair updates for an entrance from arbitrary full-sphere configurations and parallel checkerboard updates for the cap comparison, so the number of BLOCK updates and conditional spectral estimate do not grow with ribbon length. Obtain a uniform full-sphere block-sampler gap and a polynomial two-layer maximal-correlation deficit, plus actual adaptive removal and rarity bounds. No contraction of the retained collective law or mass-gap theorem. Correctness and priority review open.

### 1. Original Wilson ribbon geometry

In the restored stationary window with spatial slices at times -1,0,1,2 retain all temporal links and the complete two outer spatial slices. At each middle time select the same contiguous interval of m positive direction-1 spatial links at fixed longitudinal base x_1 and fixed transverse coordinate x_3, varying x_2. The interval can be an open segment with frozen neighboring sites, or the full even periodic x_2 cycle. For a segment assume there is at least one frozen site outside it. Choose separated such ribbons so no spatial plaquette contains links from different ribbons, for example use even x_3 and segments separated by at least one unselected x_2 site at each x_1. Distinct x_1 bases of parallel links do not share spatial faces. Conditional on the original exterior the different ribbons are independent. The conditional law of one ribbon is exactly
    pi(dq) proportional to exp(beta [sum_i sum_(a in A_i) a dot q_i
                         +sum_(ij in G) q_i dot O_ij q_j]) prod_i Haar(dq_i).
Here i runs over 2m quaternions on the two middle layers, G is the ladder graph of the ribbon (within-layer nearest neighbors and vertical temporal pairs), O_ij are fixed orthogonal maps with O_ji=O_ij^T, and A_i are unit external staple vectors. This follows by the original plaquette geometry, since any shared face has just two varying parallel spatial links and all other sides fixed; outer temporal faces and frozen spatial faces give linear fields. Every free site has degree d_i<=3 and 6-d_i external staples. The two outer vacuum weights remain fixed. This is not a model substituted for Wilson theory.

Choose a designated frozen transverse spatial staple a_i^0 at every site (there are at least two such spatial faces in the x_3 direction). Use the same rule on both layers. With e=1/100 impose the exterior-only alignment criterion
    |a-a_i^0|<=e for each a in A_i,
    |O_ij a_j^0-a_i^0|<=e for every oriented internal adjacency.        (1)
It is gauge covariant, reflection stable, and independent of all free values. The proof of the sufficient defect criterion in Stage251 applies without any graph-size cost: if every incident original plaquette has defect <=u_*=e^2/18, then (1) holds by the triangle inequality. There are at most 12m incident faces, counting both layers. Unlike Stage252 the connected component here can have an unbounded number of sites.

### 2. A two-quaternion cone lemma for joint vertical updates

We need an entrance estimate that is valid even when ALL neighboring pairs start outside their aligned caps. Condition on the rest of the ribbon and jointly refresh the two spins of one vertical pair. After transporting the second spin by the orthogonal vertical bond map, their conditional weight is exactly
    exp(beta [A dot u+B dot v+u dot v]).
Let a be the first reference a_i^0 in these common coordinates. The second reference differs from a by <=e. If a site has l=6-d_i>=3 external staples, its conditional linear field in the vertical pair includes those l terms and at most 5-l arbitrary unit spatial neighbors. Hence before transport it differs from l times its own reference by at most 5-l+l e; after transport it differs from l a by at most 5-l+2l e. In particular both A and B have norms <=5, longitudinal components >=0.9, and directions making angle at most theta=arcsin(0.7)<pi/4 with a. Indeed the relative ball radius is at most 2/3+2e<0.7; the angle estimate is the elementary tangent-ray bound of Stage251. The longitudinal projection is at least l-(5-l+2l e)>=0.94. These estimates do not require any neighbor value to be close to a reference.

We prove that all maximizers of F(u,v)=A dot u+B dot v+u dot v lie in the closed cone of angle theta about a. First reflect any negative longitudinal component of u or v across the hyperplane perpendicular to a. The longitudinal external terms strictly increase whenever a negative component is reflected, and the pair dot product cannot decrease (the two longitudinal components are replaced by their absolute values). Thus maximizers are in the closed northern hemisphere. In that hemisphere write each spin as cos(phi) a+sin(phi) omega, phi in [0,pi/2], omega a unit vector perpendicular to a, with arbitrary choices at the poles. Replace both phi by min(phi,theta). For a field whose direction makes angle <=theta with a, the external dot product strictly increases if phi>theta: on [theta,pi/2] its derivative in phi is at most -|A| sin(phi-theta) for the corresponding field (use cos(phi)>=0). The pair dot product cannot decrease under the simultaneous clipping. In fact for original angles phi,psi and c=omega_u dot omega_v it equals cos(phi-psi)-(1-c)sin(phi)sin(psi). Clipping decreases |phi-psi| and decreases both sines, so both terms are nondecreasing. This proves the claim without any uniqueness or Hessian assumption. The cone chord radius sqrt(2-2 sqrt(1-0.7^2)) is <0.76, strictly below 0.79.

There is a uniform exponent loss kappa>0 for the closed set max(|u-a|,|v-a|)>=0.79, compared with max F. To prove this, rotate a to one fixed unit vector by an ambient orthogonal change and consider the compact field parameter set |A|,|B|<=5, A dot a,B dot a>=0.9, directions within theta. Both the unrestricted maximum of the continuous F and its maximum over the fixed closed bad set are continuous functions of (A,B) (uniform continuity or the elementary sup-norm difference bound). The preceding strict exclusion shows their difference is positive everywhere; compactness gives a strictly positive minimum. Take kappa to be the smaller of this minimum and 1. This is an existence proof of a uniform positive constant, not a numerically evaluated sharp value.

For beta>=1 the partition function of this pair is bounded below by the Haar mass of caps of fixed chord radius h=kappa/24 around any maximizer times exp(beta(max F-kappa/2)): changing each spin by h changes F by at most (5+5+2)h=12h. The two cap masses are each >=h^3/8 by Stage250. Therefore
    Pr(max_i |q_i-a_i^0|>0.8 | all other ribbon spins)
          <= C_pair exp(-kappa beta/2),
    C_pair=64 h^(-6).                                    (2)
Indeed the displayed event implies a chord >0.79 in the common reference coordinates. All estimates are uniform over arbitrary values of the other spins, every aligned exterior and every pair in the ribbon. The pair update is the exact original untruncated conditional law, not a cap-restricted replacement. Notice why updating the vertical pair jointly matters: the lower bound on its external field by itself does not exceed the strength of the vertical bond.

### 3. Constant number of parallel updates, for a growing connected ribbon

Color the spatial path or even spatial cycle of vertical pairs with two alternating colors. A pair-color heatbath updates ALL vertical pairs of that color simultaneously, conditional on their complement. Those pairs are conditionally independent since none are spatial neighbors. Run the two pair-color updates, one after the other. By (2) and a union bound, the probability of ending with all 2m sites in
    D={max_i |q_i-a_i^0|<=0.8}
is >=1-m C_pair exp(-kappa beta/2), uniformly over all initial configurations. Later updates of the second color do not change the first color. No independence of unconditioned spins is used.

Within D the deterministic mode map
    H_i(q)=sum_(a in A_i)a+sum_(j adjacent i) O_ij q_j,
    m_i(q)=H_i(q)/|H_i(q)|
obeys the same estimates as in Stage251/252, with d_i<=3 instead of <=4. The field projection onto a_i^0 is at least
    (6-d_i)(1-e^2/2)+d_i(1-0.81^2/2)>=4.68.
Normalization of vectors gives a maximum-chord Lipschitz bound <=(7/8)=lambda on D. At a^0 the mode differs from the reference by at most 2e, so all modes in D stay within 0.72 of the reference. The mode map has a unique fixed point q* in D, with maximum distance <=0.16 from a^0, by the contraction estimate. These arguments are uniform in m (the finite product with maximum metric is complete).

The whole ladder is bipartite, using the parity of x_2 plus time. A site-color heatbath updates all sites of one ladder color, conditionally independent given the other color. In D, if every draw is within delta=1/1000 of its current mode, the configuration stays in D. The two-color sweep reduces the maximum fixed-point error to at most max(lambda E+delta,8delta) when the starting error is E: this is the same per-update argument as Stage251, and sites within a color have no mutual dependence. After s=32 successful full sweeps the error is <=1.6 lambda^s+8delta<0.1. Thus the endpoint lies in
    D_* = product_i {q_i: |q_i-q_i*|<=0.1}.
The full-sphere tilt tail of Stage251, with |beta H_i|>=beta along successful sweeps, bounds the failure probability of a draw by 64 exp(-beta delta^2/4). Use a union bound over the 2m s draws, conditional on successes up to each independent color batch. No statement about all sites of the original spatial volume being good is needed.

Let K denote the sequence of the two pair-color updates followed by s two-site-color sweeps. This is ell=2+2s=66 BLOCK updates, not 66 individual sites. It preserves the exact pi, since each step is its own conditional expectation. We have
    inf_q K(q,D_*) >=1-m C_pair exp(-kappa beta/2)
                         -128 m s exp(-beta delta^2/4).               (3)
In particular define c_* = min(kappa/4,delta^2/8)>0. For every integer 1<=m<=exp(c_* beta), and all sufficiently large beta independent of m and exterior, (3) is >=1/2. This is an entrance into a fixed product cap with a uniformly bounded number of parallel block operations, even for growing connected regions. It is not a volume-independent number of single-site operations. The restriction on m is essential to this union estimate.

### 4. A uniform two-color block gap inside the product cap

Restrict and normalize pi on D_*, denoting it pi_*. This product of geodesically convex spherical caps lies in D. At the fixed point each H_i is parallel to q_i* with magnitude >=4.68. Perturbing its neighbors within the caps changes H_i by at most 4/10, so throughout each single-site cap fiber H_i dot q_i>=4.68(1-1/200)-0.4>=17/4. The same weighted Neumann curvature argument of Stage252 therefore gives each conditional cap law round Poincare gap at least L=2+17 beta/4. Given the opposite ladder color, the free color cap law is exactly a product of such laws; tensorization gives the same Poincare bound on the product round metric, with no m factor.

Write T for the conditional mean channel from functions of ladder color B to functions of ladder color A under pi_* (these are NOT the two temporal layers). For a bounded smooth test g of color B, differentiate Tg along a product tangent vector w on color A. The score for the conditional B law is
    beta sum_(j in B) sum_(i adjacent j) w_i dot O_ij q_j
up to its conditional mean. Its squared product spherical gradient is <=9 beta^2 |w|^2: the matrix of nonnegative adjacency norms has both row and column sums <=3, and hence Euclidean operator norm <=3 by Cauchy-Schwarz or the Schur test. Applying the conditional Poincare inequality both to the score and to g gives
    |grad Tg| <= (3 beta/L) Lip(g) <=(12/17) Lip(g).
Here Lip uses the product geodesic distance; the estimate follows by taking the supremum of unit directions w and bounding the conditional integral of |grad g|^2 by Lip(g)^2. The product cap is geodesically convex, so this is a Lipschitz contraction. The adjoint channel has the same bound. Iterating T*T on centered Lipschitz functions and using the finite diameter at each fixed m excludes spectral support above (12/17)^2 by the spectral theorem. The diameter need not be uniformly bounded: it only enters a prefactor before taking the nth root at FIXED m. Density extends the bound to the entire centered L2 space. Thus the maximal correlation between the two ladder colors in pi_* is <=12/17, uniformly in m and beta.

Let E_A^*,E_B^* be the conditional heatbath projections refreshing each entire color given its complement. On centered functions, the sum of the two projections has norm <=1+12/17 by the two-range Hilbert space argument. Consequently
    Var_(pi_*)(g) <=(17/5) [q_A^*(g)+q_B^*(g)],          (4)
where q_X^*=<g,(I-E_X^*)g>_(pi_*). This is a block inequality, rather than a sum of all individual site energies. It is this distinction that avoids a factor m when lifting the cap estimate.

### 5. Lift to the full sphere law with a size-independent block gap

On the original untruncated conditional law pi let E_1,E_2 be the two pair-color heatbath projections, E_3,E_4 the two ladder-site-color heatbath projections. Set H=(E_1+E_2+E_3+E_4)/4 and q_H(g)=<g,(I-H)g>_pi. These are four exact block conditionals and H is positive selfadjoint Markov. If a color is empty its projection is identity; the formulas still hold (a length-one ribbon has two nonempty ladder colors).

As in Stage252, restriction of any conditional variance to the block cap, weighted by its restricted mass and by the complementary cap indicator, cannot exceed the full conditional variance, by minimizing over constants. This applies to an entire block regardless of its dimension. Hence
    pi(D_*) Var_(pi_*)(g) <=(17/5)[q_3(g)+q_4(g)]
                           <=(68/5) q_H(g),             (5)
with q_i=<g,(I-E_i)g>_pi. No inverse cap probability enters.

Assume m<=exp(c_* beta) and beta sufficiently large so (3) gives K(q,D_*)>=1/2. Put c=E_(pi_*)g. For a stationary pair (q,q') generated by K,
    (1/2) int |g-c|^2 dpi
       <= E[1_(q' in D_*) |g(q)-c|^2]
       <=2 E|g(q)-g(q')|^2+2 pi(D_*) Var_(pi_*)(g).
For the ell=66 block sequence, every intermediate marginal is pi, and the mean-square increment at an update i is 2 q_i(g). Each pair color occurs once and each site color s times. Cauchy-Schwarz along the sequence gives
    E|g(q)-g(q')|^2 <=2 ell s sum_(i=1)^4 q_i(g)
                      =8 ell s q_H(g).
Use (5) and minimize over constants:
    Var_pi(g) <= (32 ell s+272/5) q_H(g) <=68000 q_H(g).   (6)
The inequalities hold for all L2 functions including arbitrary concentration outside D_*, by the exact unnormalized comparison and the uniform entrance. This gives a positive constant gap for the original four-block random-scan sampler, independent of beta and m in the stated growing-size range. It is NOT a uniform gap for random-scan single-site updates or for the physical transfer.

### 6. The actual two-layer correlation and adaptive removal

Let f(U),g(V) be unit centered functions of the two temporal layers under the conditional pi. For a pair-color block, fix the rest of the ribbon. Its law factors into independent vertical pairs, each with arbitrary linear fields of norm <=5 beta. Apply Stage249's actual conditional maximal-correlation bound, uniform over those fields, with
    D_beta=128 beta^2 (1+5 beta+(5/3) beta^2),
    rho_beta=sqrt(D_beta/(1+D_beta)).
Tensorization gives the same bound for the product of those pairs. The conditional squared difference of f and g is at least (1-rho_beta) times the sum of their two conditional variances. Thus for either pair-color block, q_i(f)<= E_pi|f-g|^2/(1-rho_beta). For either site-color block the free spins are independent conditionally, and f and g depend on disjoint temporal subsets of these free spins. Their conditional covariance is zero, so q_i(f)<=E_pi|f-g|^2, which also satisfies the preceding weaker upper. These statements use the original full-sphere conditional laws, not cap laws.

It follows from (6) that the maximal correlation rho_layer between the TWO temporal layers satisfies
    1-rho_layer >= (1-rho_beta)/136000
                  >=1/[272000(1+D_beta)].               (7)
Indeed 1/68000<=q_H(f)<=2(1-Re<f,g>)/(1-rho_beta), and optimize over both functions including the complex phase. This is a polynomial deficit uniform in the length of the interacting ribbon, with m allowed to grow exponentially at the specified small rate. We do not claim a beta-independent temporal-layer deficit; (6) concerns a different block sampler.

Now choose a deterministic separated array of such ribbons, all of length m in the allowed range. Mark a whole ribbon bad if (1) fails anywhere in it; the marker is measurable in the revealed exterior before any of the ribbon variables are revealed. Retain the complete bad ribbons in both middle slices and integrate the good ones. Conditional on the new observation Y, good ribbon laws still factor exactly, by original conditional independence. Their centered two-layer maximal correlations tensorize with the uniform deficit (7). For two independent restored copies condition on their respective observations together, Y_all. For arbitrary physical two-copy L2 f, reflection of the original four-slice window and the identical geometry give, exactly as in Stage252,
    ||f_0-E[f_0|Y_all]||^2
       <=272000(1+D_beta) <f,(I-P tensor P)f>.           (8)
The right hand side is the actual physical one-step energy form. There is no coefficient depending on the number or length of the ribbons. For one copy replace P tensor P by P. Antisymmetric f produces an exactly antisymmetric conditional mean under exchanging retained observations. The estimate does not give a collective contraction of the retained fields, and the observations retain full outer slices.

### 7. Actual rarity of the rejected growing ribbons and scope of the gain

The sufficient defect criterion in section 1 implies that a prescribed bad ribbon has a large defect >=u_*=e^2/18 on at least one of at most 12m original faces. In consecutive reflected four-slice windows translated by three time steps, the witness face sets are disjoint (spatial faces only at the two interior times, temporal faces on the three intervening bonds). With beta>=8 and compatible spatial periods, the inherited Stage53 orthant bound on the true stationary path gives
    R=(7 beta/32) [u_*-768 B_ent/(7 beta)]_+,
    p_m=min(1,12m exp(-R)).
The probability of that bad ribbon in each of n consecutive windows is <=p_m^n, by choosing one witness per window and applying the mixed orthant bound; no window independence is used. Stage252's reflected length-three insertion and endpoint-energy estimate applies verbatim to this event. For unit physical f with one-step energy q=<f,(I-P)f>,
    E[1_(bad ribbon) |f_0|^2] <= min(1,2 p_m+10 q).       (9)
The same bound for the vacuum can be sharpened to p_m directly. The energy correction is charged once for the whole ribbon rather than per site. The bound also controls its retained conditional-mean weight by Jensen. For a predetermined separated array of equal length ribbons, averaging gives the same upper on the expected bad fraction, including in actual physical band states. No all-good event throughout the entire array is asserted.

If B_ent is bounded and beta tends to infinity, choose any fixed 0<c<c_* also satisfying c<7u_*/32. Then (9) gives an exponentially small vacuum bad-ribbon fraction for m<=exp(c beta), and a vanishing state-weighted fraction if additionally q tends to zero. This applies to actual growing connected ribbon segments when the spatial extents allow such segments. For example, on compatible tori with x_2 divisible by m+1, take repeated length-m segments separated by one frozen site and all even x_3 rows; this selects fraction m/[6(m+1)] of all spatial positive links per middle slice. Neither the necessary spatial growth nor a physical scale relation is proved. Constants in c are deliberately extremely small and not computed numerically.

This advances beyond bounded-size independent stars: an entire connected, growing ladder has an independent conditional dynamical estimate with controlled full-sphere exits. The gain is NOT a bound on the long-distance correlations of the original three-dimensional retained variables. These variables still include all transverse links, the frozen gaps, all temporal links, bad ribbons, and the complete outer slices. Integrating a ribbon creates nonlinear coupled terms in the exterior; (7) cannot simply be iterated on that new measure. Small bad fraction is not small relative exceptional energy. The remaining infrared contraction needs a new mechanism.

### 8. Prior art and handoff

The elementary ingredients (compactness, conditional heatbath blocks, cone geometry, cap Poincare, covariance differentiation, tensorization and stationary energy comparison) are established mathematical tools. Related work found in this stage: Jonathan Leake and Anqi Li, Beyond the Bochner Method: Optimal Spectral Gaps for Block Dynamics of Spin Systems like the O(N) Model, arXiv:2611.05228 (3 Nov 2026), https://arxiv.org/abs/2611.05228. The abstract and retrieved Theorem 5 excerpt concern local-to-global block spectral-gap criteria, including a sufficient small interaction-norm criterion for O(N) spins with arbitrary external fields. That sufficient bound is not useful by itself at beta->infinity on this ribbon. We did not perform a full-text comparison or claim priority over its results. Internal antecedents are Stages193-195 (ribbon/cap), 249 (arbitrary linear pair), 251-252 (fixed-star alignment, entrance and rare windows). In particular block dynamics and the existence of a cap gap are not themselves novelty claims.

Candidate increment: the two-spin common-cone uniform entrance (2), a bounded NUMBER of parallel block updates entering the cap for growing connected ladders (3), the full-sphere size-independent four-block gap (6), and its conversion to the polynomial physical two-layer elimination (7)-(9). These are conditional statements with the explicit good-exterior geometry and length restriction. Review of the inherited lemmas and independent correctness/priority review remain open; no numerical tests or formal proof verification were run. All six global continuum gates remain open.

Next meaningful acceptance target: use the actual retained law after ribbon integration, with its coupled non-linear conditional partition functions, to control long-distance neutral excitations; or document a concrete obstruction before changing the main direction. Do not equate any finite list of conditional gap estimates with collective infrared mixing. No mass-gap theorem claimed.

---

## YM-254 — Induced ribbon locality and nonvanishing rescaled interaction

Source: [PROOF-254.md](PROOF-254.md), commit `c019273fb3562629ebd644bb7850c95edc3c0a81`, blob `c3963318d559037603c1650e9805f895cb70db27`. **Candidate increment:** (1)-(6), concrete conditional covariance locality and induced-action bounds/obstruction with explicit distinctions between growing and fixed lengths. **Prior art:** open; standard spectral locality and Gaussian integration methods distinguished. **Independent proof review:** open.

## Stage 254 — exponential locality of exact induced ribbon interactions and a nonvanishing weak-field coupling

Baseline 809dc9c0657ee6b3119b94a628c6e37fa2cb1699. Actual isotropic finite spatial SU(2) Wilson theory with the restored four-slice path and aligned growing two-layer ribbons of Stage253. Convert its full-sphere four-block conditional gap into exponential spatial covariance decay of arbitrary local functions inside the ORIGINAL conditional ribbon law. Derive corresponding mixed-derivative locality of the exact induced free energy with a prefactor O(beta), including its applicability to the original retained link variables. Give a separate exact fixed-length weak-coupling limit showing that nearby induced interactions do not become small after natural weak-field rescaling, even at aligned exteriors. This is a genuine effective-action estimate, not a proof of contraction of the retained law. Independent correctness and priority reviews open.

### 1. Conditional spatial mixing from finite propagation of the actual block updates

Keep the original conditional ribbon law pi from Stage253: two temporal layers, m spatial columns, path or even cycle, nearest-column spatial bonds and within-column temporal bonds. All original frozen staples and orthogonal bond maps are retained. The exterior obeys the alignment condition (1) of Stage253. Use its size and coupling restrictions: beta sufficiently large, m<=exp(c_* beta), with the positive c_* defined there. No global condition on all retained configurations is assumed.

Write the four block conditional expectations of Stage253 as E_1,E_2 (updates of alternating colors of complete vertical pairs) and E_3,E_4 (updates of the two checkerboard colors of individual sites). Set H=(E_1+E_2+E_3+E_4)/4. On L2(pi) it is a positive selfadjoint Markov operator; Stage253 (6) gives
    ||H on centered L2(pi)|| <= 1-gamma, gamma=1/68000.
This is the actual full-sphere conditional law, not its cap approximation. The four block kernels do not require a fixed-field gauge invariance of each fiber.

For a function F measurable in columns A, E_i F is measurable in the distance-one neighborhood of A in the column path/cycle. Indeed a pair-color conditional law is a product over selected vertical pairs, and its factors depend only on the two adjacent columns and the fixed exterior. Integrating a function of A only needs the factors of selected pairs meeting A. The other factors integrate to one. For a site-color conditional the independent factors are single sites, whose neighbors are in the same or adjacent columns; the same locality statement follows. Thus H^k G depends only on the k-neighborhood of the column support B of G.

There is also a stronger exact orthogonality identity. If F and G have disjoint column supports, then
    <F,(I-E_i)G>_pi = E_pi Cov(F,G|complement of block i)=0
for each of the four blocks. Here covariance uses conjugation in the first argument. At fixed complement the updated factors are independent and no one factor can meet both disjoint column supports: each factor is either a vertical pair in one column or one site. This identity remains true for arbitrary bounded measurable functions and extends to their L2 subspaces by continuity. It is not a claim that F and G are unconditionally independent.

Let d=dist(A,B) in the column graph. For k=0,...,d-1 the supports of F and H^k G remain disjoint, hence <F,(I-H)H^k G>=0. Telescope these identities and subtract the means of F and G. At fixed m and beta we obtain the exact equality of centered pairings with H^d inserted, and the spectral estimate
    |Cov_pi(F,G)| <= (1-gamma)^d sqrt(Var_pi F Var_pi G).   (1)
For d=0 use Cauchy-Schwarz, with no decay asserted. There is no support-size or ribbon-length prefactor in this relative variance estimate. It is valid for arbitrary L2 functions of their respective column sets, including functions involving both layers. The distance is periodic when the ribbon is cyclic. No assertion is made for bad exteriors, correlations of the frozen fields, or correlations between different conditional fibers.

The mechanism is a standard gap-plus-locality type argument; the precise finite-propagation and disjoint-column conditional covariance statements above matter because a block update itself can cover a macroscopic fraction of the ribbon. A bound on its gap without these locality facts would not imply (1).

### 2. A uniform local score variance at weak coupling in the full conditional law

To convert (1) to an induced-action estimate with the proper coupling prefactor, bound the variance of local smooth scores, rather than only their absolute values. Use the fixed point q* and product cap D_* of Stage253. Let epsilon_m be the upper on failure of its 66 parallel entrance updates:
    epsilon_m = min(1,m C_pair exp(-kappa beta/2)
                         +128 m s exp(-beta delta^2/4)),
    s=32, delta=1/1000.
Since the actual untruncated sequence preserves pi and its row probability of entering D_* is >=1-epsilon_m, integration against pi gives
    pi(D_*^c)<=epsilon_m.
Under m<=exp(c_* beta) and c_*=min(kappa/4,delta^2/8), this implies
    epsilon_m <= (C_pair+128s) exp(-c_* beta).
The constants depend only on the fixed alignment/entrance geometry, not m, beta or the exterior. In particular for all sufficiently large beta independent of m, epsilon_m<=1/beta.

The law pi_* restricted and normalized on D_* has a joint round Poincare lower >= beta. To verify it, write its negative log weight V=-beta times the sum of original linear and bilinear spin terms. For each site's diagonal round Hessian, holding other variables fixed, Stage253 section 4 gives H_i(q) dot q_i>=17/4, so the diagonal block is >=(17/4) beta I. For a mixed block at a neighboring pair the norm is <=beta, since differentiating a bilinear dot product in two unit tangents has magnitude <=1. The ladder's degree <=3 implies that the total off-diagonal quadratic contribution is bounded in absolute value by 3 beta times the squared product tangent norm (use 2ab<=a^2+b^2). Thus the joint Hessian is >=(5/4) beta I. The product round Ricci is 2 I. Each cap is geodesically convex with convex smooth boundary, and the product Neumann Bochner argument of Stage193 section 3 applies by separate coordinate integrations: boundary terms are nonnegative, the mixed Hessian terms are included as above, and the product domain has the usual tensor core of Neumann eigenfunctions. At fixed finite m the density is smooth strictly positive and the bounded smooth drift is relatively bounded with arbitrarily small relative bound against the product Laplacian, as in Stage193. Therefore the Poincare lower >= beta holds on the full product cap, including arbitrary test functions in its Sobolev form domain. No volume-dependent density comparison is used in this spectral bound.

For any smooth real or complex F with |F|<=B and product round gradient norm <=L_F pointwise on D_*, use its pi_* mean c_F as a trial constant in the full variance. We have
    Var_pi F <= pi(D_*) Var_(pi_*) F +4 B^2 pi(D_*^c)
             <= L_F^2/beta+4 B^2 epsilon_m.              (2)
In particular this is O(1/beta) for bounded local scores with bounded gradient norm, uniformly on the allowed growing ribbons. This is a full-law variance estimate for such scores. It is NOT a full-law diffusion gap for all functions and does not apply to arbitrary unbounded derivatives.

### 3. Exact locality of induced effective-action derivatives in original link coordinates

Fix the deterministic ribbon array in the original four-slice Wilson law, before choosing the adaptive mask. At fixed revealed exterior Z each ribbon conditional partition function is
    Z_C(Z)=int exp[-beta S_C(Z,q)] prod_(i in C) Haar(dq_i),
    W_C(Z)=-log Z_C(Z).
Here S_C sums the original plaquette defects of ALL faces that involve any free variable in ribbon C, each counted once. Factors independent of free variables are immaterial but must be kept in the retained action. Different ribbons have disjoint affected face sets; their conditional integrals factor exactly. The true ground-state boundary factors on the complete outer slices are fixed when taking these integrals.

Take two distinct retained original positive links x,y and round unit tangent directions on them. Derivatives below mean geodesic local derivatives in these link variables with all other retained links fixed. At fixed finite m and beta smooth compact integration gives the exact identity
    (W_C)_(xy)=beta E_pi (S_C)_(xy)
                         -beta^2 Cov_pi((S_C)_x,(S_C)_y).             (3)
This is the ordinary free energy derivative formula already used in Stage88; we do not claim it as new. Here the actual pi is the full conditional Wilson ribbon law. The derivative scores are functions of free variables in the columns of the original affected faces incident to the corresponding retained link. Denote these finite supports by A_x,A_y. If a link has no such face the entire W_C derivative is zero. When both supports are nonempty let d_C be their column graph distance.

Each original link occurs in at most six original four-dimensional plaquettes. Each plaquette scalar trace has unit directional first-derivative bound by quaternion multiplication, and mixed derivative in two distinct unit link tangents has bound one, even if an oriented factor is inverted. Therefore |(S_C)_x|<=6 and |(S_C)_(xy)|<=6, the latter identically zero if x,y do not share an affected original face. For each score, each touched face depends on at most two free variables in this geometry. The sum of the norms of its free-link gradient components is bounded by 12, using the same mixed derivative bound once per free factor. In particular its product round gradient norm is <=18 (conservative), uniformly on the entire free domain. By (2), for sufficiently large beta satisfying epsilon_m<=1/beta,
    Var_pi((S_C)_x), Var_pi((S_C)_y) <= (18^2+4*6^2)/beta
                                     =468/beta.
Combine (1) and (3):
    |(W_C)_(xy)| <= 6 beta 1_(x,y share an affected face)
                          +468 beta (1-1/68000)^d_C.      (4)
When d_C>=1 the direct term is absent if the retained links share no affected original face; it is safe to retain the indicator as written in all cases. Empty supports give zero response. The estimate is for the genuine nonlinear conditional integral, not a quadratic approximation, and is uniform in ribbon length up to the Stage253 restriction. For a fixed finite set of retained links, each link can enter at most six ribbon factors by original plaquette incidence. Thus the corresponding derivatives of the sum of all induced W_C factors are bounded by summing (4) over the finitely many common ribbon factors, with no factor proportional to total volume.

For adaptive elimination, at any exterior in the interior of a region where the mask is fixed, the exact marginal density is the original retained factors times the conditional partitions of the selected good ribbons. Its log derivatives on that region satisfy the same bounds for the good ribbon contributions. There can be discontinuities or other effects at the interfaces where the adaptive mask changes. We do not differentiate an indicator of the mask or infer smoothness of the entire adaptive marginal across such an interface. The direct original retained interactions and the outer vacuum weights also remain; they are not bounded by (4).

Equation (4) demonstrates exponentially decaying induced response ALONG an aligned ribbon, with a coupling-size prefactor rather than an exponential loss in beta. After rescaling two retained tangent coordinates by beta^(-1/2), the mixed derivative is O((1-gamma)^d_C) away from the original shared-face term. This is locality of a conditional free-energy response; it does not show that the coefficient at short distances is small. We next show it is in fact nonvanishing for an explicit near-flat exterior family.

### 4. A nonvanishing weak-field mixed interaction after exact integration

Fix any one allowed ribbon length m (no joint limit of m and beta in the following Laplace calculation). Choose a compatible finite spatial lattice of periods >=8, with the selected ribbon of direction-1 links on the transverse row x_3=0, longitudinal base x_1 fixed, along an interval or even cycle in x_2. At identity exterior set every revealed link in the four-slice window to I. Let e be one free direction-1 link in the ribbon at time 0 and transverse column j. Choose the two retained direction-1 links x,y at the same time and longitudinal base and column j, but with x_3=-1,+1. Their rows are unselected if the other ribbons are on even x_3. They are distinct, share no elementary face (the periods >=8 exclude a periodic adjacency), and each has exactly one affected spatial face in this ribbon with the same free link e. At identity the other sides of these faces are I. No other affected face in this ribbon contains x or y. This is a specific permitted geometry, not an arbitrary pair of retained boundary variables.

At this exterior every external staple in the ribbon is I and every pair dot product is ordinary Euclidean dot product. The affected action is nonnegative, and its unique zero occurs when all free links are I: each free site has at least three frozen unit staples I, so zero action forces that site's value to be I. There is no residual local gauge orbit in these particular fixed-exterior variables. In imaginary quaternion exponential coordinates for one fixed color, the quadratic Hessian on the 2m free sites is
    H=6 I-A_G,
where A_G is the ordinary ladder adjacency matrix. In fact each incident face contributes the square of a free tangent minus its neighboring tangent (zero for a fixed exterior), and there are six faces per free site. The three imaginary colors are independent copies at the Hessian level. H is positive definite because the adjacency matrix has norm <=3, so H>=3 I. This is just the exact second variation at identity of the original Wilson trace action.

Perturb x and y independently to exp(beta^(-1/2) a X), exp(beta^(-1/2) b X), where X is a fixed unit imaginary quaternion and a,b are fixed bounded real numbers. Keep every other revealed link I. For each fixed a,b, the perturbed exterior remains aligned for all sufficiently large beta by continuity and strict alignment at identity; the same is true of any other selected ribbon meeting these links. Define W_beta(a,b) to be the exact negative log conditional partition of THIS ribbon with those perturbations. Expanding the affected faces in the coordinates q_i=exp(beta^(-1/2) z_i), with z_i in R^3, gives the limiting rescaled action
    Q(z;a,b)=1/2 sum_(colors) z_c^T H z_c
                 -(a+b) z_(e,X) + (a^2+b^2)/2.
Here z_(e,X) is the component at e along X. Each perturbed retained link appears in precisely one affected face and subtracts its boundary tangent from that of the same free link. The sign of a tangent can be checked directly from Re(q_e q_x^(-1)); it is the same for the other transverse side after orientation reversal. No direct ab term occurs.

The fixed-m Laplace limit is justified as follows. In a sufficiently small fixed exponential chart around the unique zero, the unperturbed action is bounded below by a positive constant times the squared norm of the free log coordinates, since H>=3 I. Outside the chart it has a strictly positive minimum by compactness. For boundary perturbations O(beta^(-1/2)), the action perturbation on the chart is bounded by C_m beta^(-1/2) times the norm of the free logs plus C_m beta^(-1), because the first variation in these boundary directions vanishes at the unperturbed zero. Outside the chart the action stays bounded away from zero for all sufficiently large beta by uniform continuity. After scaling, the chart integrand is therefore bounded by an integrable Gaussian times exp(C_m |z|+C_m); the smooth Haar coordinate density is bounded and tends to its value at the identity. Outside-chart integrals are exponentially small even after multiplication by beta^(3m). Dominated convergence gives the ratio of each such partition integral to its unperturbed counterpart as the ratio of Gaussian integrals for Q(z;a,b) and Q(z;0,0). This is a fixed finite-dimensional limit; its error and the coupling threshold need not be uniform in growing m.

Complete the Gaussian square. The determinant and Haar normalization are the same in these ratios, and hence
    lim_(beta->infinity) [W_beta(a,b)-W_beta(0,0)]
       =(a^2+b^2)/2 - (a+b)^2 (H^-1)_(e,e)/2.
In particular the mixed finite difference, not just a pointwise Hessian, satisfies
    lim_(beta->infinity) [W_beta(1,1)-W_beta(1,0)
                           -W_beta(0,1)+W_beta(0,0)]
          = -(H^-1)_(e,e).                                (5)
The inverse has the convergent nonnegative-entry walk expansion
    H^-1=(1/6) sum_(k>=0) (A_G/6)^k,
because ||A_G/6||<=1/2. In particular
    1/6 <= (H^-1)_(e,e) <=1/3.                            (6)
The lower is independent of the chosen fixed length, though the Laplace limit is taken separately for each length. This proves that the two-link mixed interaction does NOT go to zero at the natural beta^(-1/2) weak-field scale even on these perfectly aligned exterior families.

If the full array with all even transverse rows is integrated, the two retained links can touch other ribbons on rows x_3=-2,+2, but no other single ribbon meets both x and y, by the chosen periods and geometry. Their contributions to this mixed finite difference cancel. Original retained plaquettes share no x,y, and the complete outer-slice vacuum factors are unperturbed. Thus (5) is also the mixed finite difference of the exact negative log retained density along this four-point family, provided these ribbons are integrated (which the good mask does locally at sufficiently large beta). Constants and terms depending on only one perturbed link cancel. In particular this rules out making the entire induced action a uniformly o(1) interaction in a norm that controls this four-point finite difference on the naturally rescaled weak-field domain. It does NOT rule out absorbing the nonvanishing quadratic term into a new Gaussian reference, or obtaining a small perturbation relative to such a reference. Nor does it prove nondecay of physical correlation functions: this is an effective-action test with prescribed exterior values.

### 5. Decision, provenance, and limitations

Candidate results are (1), the conversion of the Stage253 actual four-block gap into exponential conditional spatial covariance decay using its specific local independent-factor update geometry; (2)-(4), the actual O(beta) mixed-derivative locality of the induced ribbon action on the permitted growing aligned ribbons; and (5)-(6), a nonzero normalized mixed finite-difference obstruction to a naive small-interaction entrance. The two results have different scope: locality holds at growing allowed lengths and aligned exteriors, while the explicit weak-field finite-difference limit is proved at each fixed length. Do not silently exchange these limits.

Standard ingredients include conditional covariance identities, spectral contraction, finite propagation, Poincare/Bochner arguments, free-energy differentiation and finite-dimensional Laplace/Schur-complement calculations. Related prior art found in a limited bibliographic search: V. Bach and J. Schach Moller, Correlation at low temperature: I. Exponential decay, J. Funct. Anal. 203 (2003), 93-148, DOI 10.1016/S0022-1236(03)00046-6; its abstract relates spectral gaps of deformed Laplacians to spatial correlations in real-valued spin systems. A. Gobel et al., Uniqueness, analyticity and mixing for Gibbs point processes via spectral gaps, arXiv:2606.28009 (2026), concerns spectral-gap criteria for spatial/temporal mixing in a different setting. Neither abstract establishes priority or absence of the present specific Wilson conditional bounds. Compare internal Stages88,193,231,252-253. No exhaustive literature comparison or novelty certification is claimed.

The actual retained field contains direct Wilson interactions, nonvanishing induced interactions, arbitrary mask interfaces, retained bad ribbons, all temporal links, and complete outer slices. Equation (4) is not a Dobrushin row contraction for that field, and (5) excludes inferring smallness merely from weak-field rescaling. A next genuinely independent target is to choose a nontrivial Gaussian reference for the retained law and control the remaining interacting long-distance dynamics beyond its quadratic (potentially massless) sector, or to find a different mechanism. Do not count more conditional gap/locality bounds as an infrared contraction. All six global continuum gates remain open. No numerical tests or formal/independent proof verification were run. The analytic arguments and their inherited Stage193,251,253 dependencies require review. No mass-gap theorem claimed.

---

## YM-255 — Uniform weak-field effective Hessian comparison and retained Gaussian soft mode

Source: [PROOF-255.md](PROOF-255.md), commit `e3a6c18364bec16c605f94bba6e3d8663c30637c`, blob `1bb3821f832f7b6bcb05befc8d9e28ed549be9fd`. **Candidate increment:** (2)-(7), uniform local moments and effective-Hessian row-sum error on bounded prescribed scaled exteriors, plus the retained magnetic control (8). **Prior art:** open; Gaussian gauge RG and other standard ingredients distinguished. **Independent proof review:** open.

## Stage 255 — uniform weak-field effective Hessian comparison and a retained massless Gaussian mode

Baseline 7f51ec754253a587f8c3a8e133b4a9dc5c0808cc. Actual conditional isotropic SU(2) Wilson ribbon integrals of Stages253–254. Construct their exact Gaussian reference and prove a growing-length uniform row-sum error of order beta^(-1/2) for the Hessian of the rescaled conditional free energy, on prescribed bounded weak-field retained coordinates. Separately test the quadratic theory on a gauge-invariant color-singlet magnetic mode that survives the proposed ribbon observation. This is a local conditional Gaussian comparison, not a probability comparison for the entire physical vacuum or a mass-gap proof. Inherited analytic inputs and independent review remain open.

### 1. Reference and precise scope

Use the original affected-face integral W=-log int exp(-beta S_C) dHaar_I of Stage254, with a two-layer ladder of m columns of direction-1 free links and degree <=3. Use a path or even cycle and all original face coefficients one. Retain all other links. Set epsilon=beta^(-1/2). On EVERY retained link incident to an affected face prescribe U_x=exp(epsilon b_x), where b_x is imaginary quaternion with |b_x|<=R, for a fixed finite R. No restriction is needed on unrelated links. The same geometry and identity choice of orientation for the pair maps as Stage254 apply: at identity exterior the free-neighbor term is q_i dot q_j. Products of at most three frozen unit factors give each staple, so for beta sufficiently large depending on R these exteriors satisfy Stage253's alignment criterion. In particular assume beta above that stage's threshold and m<=exp(c_* beta), with its fixed positive c_*. All constants below may depend on R, fixed geometry bounds and the constants in Stages253–254, but not on m, the number of ribbons, the full spatial volume, or beta above a sufficient threshold. No assertion is made that the actual physical path is concentrated in one such identity chart on all retained links.

Let D_I and D_B be the ordinary real oriented plaquette-edge incidence matrices for these affected faces, restricted respectively to free and retained links. Tensor all matrices with I_3 for the imaginary quaternion colors. The quadratic action at the identity, in scaled coordinates z,b, is exactly
    Q(z,b)=1/2 ||D_I z+D_B b||^2
          =1/2 z^T H z+z^T K b+1/2 b^T J b,
    H=D_I^T D_I=(6 I-A_G) tensor I_3,
    K=D_I^T D_B, J=D_B^T D_B.
The adjacency A_G is that of the ladder. Its row sum is <=3, so H>=3 I and the absolute row-sum norm of H^-1 is <=1/3 by the convergent geometric expansion. Write ||M||_infty=max_i sum_j |M_ij| for a matrix in these real coordinate indices. K and its transpose, and J, have bounded absolute row sums by fixed face and link incidence (each face has four edges, each edge at most six incident faces). The exact Gaussian conditional integral has boundary Hessian
    J_eff=J-K^T H^-1 K.                                   (1)
This is a nonnegative Schur complement, not a strictly positive physical mass term.

### 2. Uniform local moments without truncating the conditional law

Write q_i=s_i+epsilon z_i for each actual free quaternion, with z_i=epsilon^-1 Im q_i an imaginary vector, NOT the principal logarithm. The use of a bounded smooth ambient coordinate at fixed beta avoids any antipode or logarithm singularity. Denote the actual full conditional probability by pi. Stage253's stationary entrance bound gives
    pi(D_*^c)<=C exp(-c_* beta),
where D_* is its fixed-point product cap and D_* is contained in the larger D with reference chord radius 0.8. The constants are uniform in the indicated growing-length regime. All free-neighbor maps differ from identity in ambient operator norm by O_R(epsilon), and external staples differ from I by O_R(epsilon), by finite unit-product telescoping in the original prescribed exterior.

For each fixed p>=1 we show
    max_i ||q_i-I||_(L^p(pi)) <= C_(R,p) epsilon.         (2)
Fix one free site and condition on all others. If all its neighbors lie in their prescribed D caps, its unscaled conditional field H_i has magnitude >=4.68 by the Stage253 projection bound (which uses only neighboring values). The field at the all-I tuple has magnitude >=4.68 for beta sufficiently large and differs from 6 I by O_R(epsilon). On this event the conditional mode m_i obeys
    |m_i-I| <= (1/4.68) sum_(j adjacent i) |q_j-I|
                          +C_R epsilon.
Use |p/|p|-q/|q||<=|p-q|/min(|p|,|q|) on the fields and compare the all-I mode to I. The conditional tilted-Haar law at field beta H_i satisfies
    (E[|q_i-m_i|^p | others])^(1/p)<=C_p epsilon
on the neighbor-good event: integrate the full-sphere tail <=64 exp(-beta |H_i| t^2/4) of Stage251 against p t^(p-1) dt. On its complement, whose pi mass is <=C exp(-c_* beta), use the deterministic chord bound two. Taking L^p norms and using Minkowski, the maximum M_p of the site norms satisfies
    M_p <= (3/4.68) M_p+C_(R,p) epsilon
                            +2[C exp(-c_* beta)]^(1/p).
For fixed p the last term is O(epsilon). The coefficient 3/4.68 is strictly below one, proving (2) uniformly. In particular max_i ||z_i||_p<=C_(R,p) and
    ||s_i-1||_p=(1/2)|| |q_i-I|^2 ||_p <= C_(R,2p)^2 epsilon^2/2.
No division by the probability of a simultaneous cap event and no summation over all sites is used in this argument.

### 3. Exact Haar integration by parts controls the covariance in row-sum norm

Index free site and color by a single index i. For a unit imaginary generator X_alpha let D_i be the left-invariant derivative on that site's unit SU(2) factor, defined by q -> exp(t X_alpha)q. It has zero Haar divergence. Define the scaled score by epsilon D_i log pi, where log pi here means log density relative to product Haar. The following identities and errors are on the full compact product, not just on a chosen logarithm chart:
    epsilon D_i log pi= -(Hz+Kb)_i + R_i,
    ||R_i||_2 <= C_R epsilon.                             (3)
For precision, D_i S_C is a sum over at most six faces, and is a polynomial in the raw quaternion coordinates: inversion on unit quaternions is the linear conjugation map, and D_i differentiates the appropriate factor by multiplication by X_alpha or its conjugate. At all identity factors this derivative vanishes. Its linearization along imaginary variations is precisely the i-th row of the Hessian of S_C, obtained by expanding 1-Re of the oriented plaquette product to second order. With q_j=I+epsilon z_j+(s_j-1) I and U_x=I+epsilon b_x+O_R(epsilon^2), first-order Taylor expansion of this finite-degree polynomial in the ambient coordinates gives
    D_i S_C=epsilon (Hz+Kb)_i+error.
All second derivatives of the polynomial are bounded on a fixed compact ambient cube. The error is bounded by a fixed constant times the sum of scalar remainders |s_j-1|, deterministic O_R(epsilon^2) and the square of the sum of chord deviations of the finitely many factors touching i. By (2) with p=4 (or higher if needed), the error has L^2 norm O_R(epsilon^2). Since log density=-beta S_C plus a constant and epsilon beta=epsilon^-1, this proves (3). In particular R_i is a function of columns at distance <=1 from the column of i. The constants use only the incidence bounds. The formulas include oriented inverse factors and the fact that tangent generator coefficients vary with the differentiated quaternion.

Let C_z be the actual covariance matrix of the vector z, in real coordinates. For the smooth test z_j-E z_j, exact zero-divergence Haar integration by parts gives
    (H C_z)_ij=E[epsilon D_i z_j]+Cov_pi(R_i,z_j).         (4)
Indeed E[epsilon D_i g]+E[g epsilon D_i log pi]=0. For the derivative term, epsilon D_i z_j vanishes unless i,j are at the same site; on that site it is the component of Im(X_alpha q) in the j color direction. Its expectation differs from the identity color matrix by O_R(epsilon) by (2). Therefore this term minus the identity has absolute row-sum norm O_R(epsilon).

Stage254 (1) gives the actual conditional covariance bound for arbitrary functions in their respective column supports,
    |Cov_pi(F,G)| <= (1-gamma)^dist sqrt(Var_pi F Var_pi G),
    gamma=1/68000.
For R_i its variance is <=C_R^2 epsilon^2, and for z_j it is O_R(1) by (2). The supports of R_i occupy only the column of i and its two neighbors, and z_j one column. The sum over all j of (1-gamma)^dist is uniformly bounded: there are two sites with three colors per column and at most two columns at any positive distance from a single column on a path or cycle. Enlarging the first support by distance one changes this by a fixed constant. Hence the covariance term in (4) has absolute row-sum norm O_R(epsilon). Inverting H on the left gives
    ||C_z-H^-1||_infty <= C_R epsilon.                    (5)
This is a uniform sum of covariance errors, not just convergence of each entry at fixed length. In particular its Euclidean operator norm obeys the same bound because the difference is real symmetric. The first-moment version of (4) similarly gives ||E z+H^-1 K b||_infty<=C_R epsilon, where the vector norm is maximum coordinate magnitude. Neither conclusion asserts convergence in total variation of all growing-dimensional coordinates.

### 4. Uniform Hessian of the actual induced free energy

For a retained link/color coordinate x, differentiate in the scaled exponential coordinate b_x, not an unscaled link tangent. Put A_x=partial_(b_x)(beta S_C). At prescribed b the exact derivative has expansion
    A_x=(K^T z+J b)_x+R'_x,    ||R'_x||_2<=C_R epsilon,
    E[partial_(b_y) A_x]=J_xy+E_xy,
    ||E||_infty<=C_R epsilon.                            (6)
Here is the justification including the case of two directions on the same retained link. The map b -> exp(epsilon b) and its first two derivatives are smooth on |b|<=R, with derivative epsilon times the identity tangent at zero plus O_R(epsilon^2), and second derivative O_R(epsilon^2). The action is a finite sum of scalar multilinear plaquette expressions. Taylor expand a scaled derivative at the all-I field; the first derivative of the action on the tangent vanishes at identity, and its linear term is exactly the corresponding row of K^T z+J b. The remainders are bounded by O_R(epsilon) in L^2 by the same polynomial estimate and local moment bounds as in (3). For the scaled second derivative, the factor beta epsilon^2 is one; its value at all identity factors and zero scaled variation is the Hessian entry J_xy, with deviation bounded by a constant times epsilon plus the chord deviations of the finitely many involved factors. Terms with x,y not belonging to any common affected original face vanish exactly, including all their derivatives. Each link belongs to at most six faces and each face to at most four retained links, so the row sum of expected deviations is O_R(epsilon). This proves (6) without a global bound on ||b||_2. The random score remainder and the random linear part in (6) are supported only in free columns of faces incident to x.

The exact conditional free-energy derivative identity in these scaled coordinates is
    (Hess_b W)_xy=E[partial_(b_y) A_x]-Cov_pi(A_x,A_y).
Write A^lin=K^T z+J b. The covariance of A^lin is K^T C_z K, whose row-sum difference from K^T H^-1 K is O_R(epsilon) by (5) and bounded incidence norms. The remaining cross covariances Cov(R'_x,A^lin_y), Cov(A^lin_x,R'_y), Cov(R'_x,R'_y) also have uniformly bounded absolute row sums O_R(epsilon). To verify the summability, each nonempty score support consists of at most twelve free sites from at most six incident faces; the number of retained link/color coordinates whose score support touches any fixed column is bounded by a fixed constant (two free sites, at most six faces each, at most four retained link factors and three colors per face). By Stage254 covariance locality, sum the exponential distance kernel over columns and then over these boundedly many retained indices; for a support of several columns, replace the exponential of its minimum distance by the sum of the exponentials from each of its at most twelve columns. The linear score has bounded L^2 fluctuation by the same finite incidence and (2); the remainder has L^2 norm O_R(epsilon). This argument applies in both orders of x,y and to the two-remainder term. Coordinates with empty support have deterministic score and zero covariance. Therefore
    ||Hess_b W - (J-K^T H^-1 K)||_infty <= C_R beta^(-1/2). (7)
All bounds refer to the exact full conditional free energy at the indicated prescribed weak-field exteriors. The estimate holds uniformly for growing lengths allowed in Stage253, and controls a neighborhood in scaled retained coordinates, not only the Hessian at identity.

For a deterministic separated array, add the Gaussian Schur complements and the remainder Hessians of its ribbon factors. Each retained link touches at most six such factors by original plaquette incidence. Their uniform row-sum errors therefore sum to at most six times the same bound, independently of array size. This applies on a fixed mask region if using adaptive elimination, where the good ribbon set does not change; it is not a derivative estimate across a discontinuous mask interface. It also excludes the unknown vacuum endpoint factors and untouched direct action terms. No global measure comparison, nor uniform weak-field chart covering the actual physical path, follows from (7).

### 5. The Gaussian reference has a retained gauge-invariant massless channel

As an independent control of the proposed quadratic sector, consider the NONCOMPACT linearized free gauge theory on a spatial cubic torus of side L with lattice spacing one and integer Euclidean times. Use three independent real color components of the spatial vector potential, quotient the additive spatial gradients, and explicitly remove the spatial harmonic modes at every time. These removals define a normalized free Gaussian stationary oscillator theory; this is not a construction or approximation theorem for the Wilson vacuum. The temporal-gauge spatial transverse action for a real normal mode of nonzero spatial momentum p is
    (1/2) sum_t [(x_(t+1)-x_t)^2+lambda(p) x_t^2],
    lambda(p)=4 sum_j sin^2(p_j/2).
Indeed the Fourier forward curl on the transverse space has squared norm lambda(p), and the temporal differences give the first term. A single such stationary Gaussian mode has correlation r_p^|t| with
    r_p+r_p^(-1)=2+lambda(p), 0<r_p<1.
One direct derivation is to take the Gaussian AR(1) transition x' = r_p x+sqrt(r_p) G with independent standard normal G and stationary variance r_p/(1-r_p^2). Its infinite-time quadratic precision has diagonal r_p+r_p^-1 and off-diagonal -1, exactly the displayed action. Distinct real orthonormal transverse modes and colors are independent. In standardized coordinates the transition sends the centered linear coordinate to r_p times itself and the centered square to r_p^2 times itself, directly by conditional Gaussian integration.

Take p=(0,0,2 pi/L), polarization direction 2, one real Fourier mode (cosine, say, with the corresponding real sine/cosine derivative convention). Its spatial curvature component F_32 is the forward difference in direction 3 of that direction-2 potential, minus the direction-2 difference of the direction-3 potential. At this momentum the latter derivative is zero. Its nonzero Fourier multiplier is exp(2 pi i/L)-1. Thus the real Fourier curvature paired with the corresponding derivative profile determines this real transverse coordinate exactly after multiplication by a known nonzero constant. The same holds for all three colors. These curvature data use ONLY direction-2 and direction-3 spatial links and are unchanged by every removal of direction-1 ribbons in the proposed geometry, even if those direction-1 links are removed at ALL times. They are invariant under additive gauge gradients. A squared color norm is also invariant under the global adjoint SO(3) rotation of the three colors.

Let Z_1,Z_2,Z_3 be the three standardized real mode coordinates determined from these retained curvature data, and set
    f=(sum_c Z_c^2-3)/sqrt(6).
The stationary norm is one and mean zero by independent standard Gaussian second and fourth moments. Its exact physical free transfer eigenvalue is r_p^2. Consequently the connected autocorrelation of this neutral color-singlet observable in the exact Gaussian retained path is
    C_f(t)=r_p^(2|t|),
    -log r_p^2=2 arcosh(1+2 sin^2(pi/L)) <=4 pi/L.      (8)
The inequality follows from cosh x>=1+x^2/2 and sin(pi/L)<=pi/L. This is a neutral mode in the linearized theory; there is no assertion that its free Gaussian coordinate is an exact compact SU(2) center-sector eigenfunction.

The retained path has exactly these correlations because f is measurable without the removed coordinates, and integrating Gaussian variables does not change the marginal of retained observables. The Schur complement is precisely the result of performing the corresponding finite Gaussian integrations with exterior fixed; for the stationary free control the endpoint Gaussian factors are those of its own oscillator vacuum. This argument is also valid for removal restricted to the two middle layers, since the observable is retained at every time. In particular the stationary retained correlation has no volume-uniform positive exponential rate at fixed lattice spacing, and in the infinite-volume free theory there is no mass. At general spacing a its rate in physical units is bounded by 4 pi/(a L); taking physical spatial extent a L to infinity shows the same obstruction. This is a counterexample to inferring collective massive dynamics from uniformly local Gaussian conditional elimination, not to the conjectured interacting Yang–Mills gap.

### 6. Decision, provenance, limitations

The candidate increment is (2)–(7): local moments and Haar integration by parts, combined with the exact ribbon covariance locality of Stage254, give a uniform row-sum Hessian comparison at growing allowed lengths on bounded prescribed scaled exteriors. This is stronger than the fixed-length Laplace limit of Stage254 and different from a global joint-density approximation. The Gaussian test (8) explicitly leaves a color-singlet magnetic channel in the retained variables. Ordinary Schur complements, Gaussian oscillators, integration by parts and quadratic gauge theory are standard. Related literature checked this stage: T. Balaban, Propagators and renormalization transformations for lattice gauge theories. I, Communications in Mathematical Physics 95 (1984), 17–40, https://doi.org/10.1007/BF01215753. Its abstract explicitly studies Gaussian vector-field references for gauge RG; it is not a claim that Gaussian references are new. No theorem-by-theorem prior-art comparison or originality certification was made.

Crucial limitation: the O(beta^(-1/2)) estimate is in an absolute matrix norm, on a specified weak-field chart of the *conditional* action. It is not a relative estimate on an arbitrarily soft momentum, whose quadratic energy can be O(L^-2), nor a control of the actual interacting measure after retaining all other fields. The Gaussian action by itself is massless by (8). No lower mass estimate follows from small local Hessian errors; in particular a positive constant transverse mass cannot simply be added by hand to the gauge-invariant quadratic action. A next genuinely independent target is to quantify the nonlinear remainder on the soft gauge-invariant sector, beyond a single-step absolute Hessian bound, in the actual retained law and with a separately controlled physical scale. Do not iterate conditional Gaussian comparisons as if they were a nonperturbative infrared gap. All six global continuum gates remain open. No numerical tests, formal verification or independent proof review were performed. The inherited analytic estimates of Stages251,253,254 require review.

---

## YM-256 — Parity-improved Hessian and relative transverse soft-mode estimate

Source: [PROOF-256.md](PROOF-256.md), commit `48b6997d03503ef082fea2abdfd49e77c514abcc`, blob `4d36c00a0add61ecb8d78d1fdba2ec9c174260b7`. **Candidate increment:** (3), (6)-(10), uniform identity-background weighted error, relative selected soft-mode comparison, and exact signed profile identity. **Prior art:** open; established gauge Ward identities and small-field gauge RG distinguished. **Independent proof review:** open.

## Stage 256 — parity-improved induced Hessian and a relative transverse soft-mode estimate at identity

Baseline 35818a36fffdcb770ac0f409bbae1663d5ebd67c. Actual isotropic SU(2) Wilson conditional ribbon integrals of Stages253–255, evaluated at identity retained exterior. Improve the previous absolute O(beta^(-1/2)) rescaled Hessian error to O(beta^(-1)) in an exponentially weighted row-sum norm, by an exact imaginary-parity cancellation in the actual conditional measure. Use a local gauge identity to gain two powers of momentum on a transverse retained direction, and derive a separate exact signed response for a commuting transverse background. This concerns the quadratic response at identity, not a control of the full nonlinear infrared measure or a mass-gap proof. Inherited analytic inputs, correctness and priority reviews remain open.

### 1. Reference, geometry, and the weighted norm

Use the original affected-face partition W=-log int exp(-beta S_C) dHaar_I for one deterministic two-layer ribbon C of Stage255, with path or even cycle of m columns, free direction-1 spatial links at the two middle times. Every retained link entering this integral is set to I unless a derivative in that variable is taken. In particular identity exterior is aligned. Assume beta is above the inherited Stage253 threshold and m<=exp(c_* beta), with its fixed positive c_*. The conclusions below are uniform in this range. They do not assert that actual random exterior data are all identity or lie in a common weak-field gauge.

Set epsilon=beta^(-1/2). Write the free quaternions q_i=s_i+epsilon z_i, z_i imaginary, and prescribe retained links U_x=exp(epsilon b_x) when differentiating. Stage255 uses the exact Gaussian reference
    Q(z,b)=1/2 ||D_I z+D_B b||^2,
    H=D_I^T D_I=(6 I-A_G) tensor I_3,
    K=D_I^T D_B, J=D_B^T D_B,
    J_eff=J-K^T H^-1 K.
Here D_I,D_B are signed face-edge incidence matrices, tensor the scalar matrices with the identity on the three real imaginary colors, and A_G is the scalar ladder adjacency. Its degree is <=3. The Gaussian integration and Schur complement are standard, not new.

For coordinate indices (one link/site and one color), use d_2(i,j) equal to periodic graph distance of their positive-link base coordinates along the spatial x_2 axis. This may be a pseudometric on all coordinates but satisfies the triangle inequality. Fix
    0<a<min(log 2, -log(1-gamma)), gamma=1/68000,
for example a=gamma/2. Define the rectangular-matrix norm
    ||M||_(a)=max_i sum_j exp(a d_2(i,j)) |M_ij|.
Triangle inequality makes it submultiplicative for compatible index spaces. The incidence matrices and their transposes have bounded weighted row sums independent of m: every affected face has four sides, each edge at most six incident faces, and bases within a face differ in x_2 by at most one. Also
    ||H^-1||_(a)<=1/(6-3 exp(a))
by its positive-entry geometric expansion. For each ribbon, the number of free and affected retained link/color indices at any given x_2 base is bounded by an absolute constant, independently of m and the surrounding volume. This follows because the ribbon has at most two free sites per x_2 column and an affected face touches a free link; all its retained edges have base in that column or a neighboring column. On a segment the distance along the column graph is at least the periodic x_2 distance; on the full cycle they coincide.

At identity, every free-variable interaction is a dot product q_i dot q_j or an external term s_i (with coefficient the number of external staples), by the exact original plaquette geometry. All external staples are I. The full conditional probability pi is therefore invariant under the simultaneous quaternion conjugation q_i -> q_i^* (imaginary inversion) of ALL free variables. This is a symmetry of this particular identity-exterior conditional law, not an assertion that the full non-Abelian Wilson action at arbitrary exterior has that symmetry. We call functions odd/even with respect to it. Odd functions have zero mean, and every odd-even covariance vanishes exactly. This is the cancellation exploited below.

Use the inherited Stage255 uniform full-law local moments at R=0:
    max_i ||z_i||_p<=C_p,   max_i ||s_i-1||_p<=C_p epsilon^2
for every fixed finite p. Use also Stage254's actual full-law covariance bound, with column support distance d:
    |Cov_pi(F,G)|<=(1-gamma)^d sqrt(Var_pi F Var_pi G).
These are inherited conditional results under the indicated growing-length and alignment hypotheses; no new unconditional field regularity is assumed.

### 2. Parity-improved exact Haar integration by parts

For site i and imaginary unit basis X_alpha, let D_(i,alpha) be the left-invariant derivative q_i -> exp(t X_alpha)q_i. Haar divergence is zero. At identity exterior put
    h_i=6-d_i+sum_(j adjacent i) s_j,
    Z_i=sum_(j adjacent i) z_j.
The exact unscaled field is h_i I+epsilon Z_i. Quaternion multiplication gives X_alpha q_i=-epsilon z_i,alpha+s_i X_alpha+epsilon X_alpha cross z_i. Differentiating the original conditional log density yields the exact scaled score
    epsilon D_(i,alpha) log pi
      = -(Hz)_(i,alpha) + R_(i,alpha)^odd + R_(i,alpha)^even,
    R^odd=-(h_i-6) z_i,alpha+(s_i-1) Z_i,alpha,
    R^even=epsilon (X_alpha cross z_i) dot Z_i.           (2)
In this formula H is the Gaussian Hessian above, d_i is the internal ladder degree, and no principal logarithm is differentiated. All functions are smooth on the compact group at each fixed beta, even at antipodes. The odd remainder has L2 norm <=C epsilon^2 by the local moments and Holder's inequality with p=4. The even remainder has L2 norm <=C epsilon. Their column supports lie within one of i. The point is not that every score error is quadratic: the linear-in-epsilon error is present but is even.

Write C_z for the actual covariance matrix of the real z coordinates. E z=0 by parity. Exact integration by parts against z_(j,delta) gives
    (H C_z)_(i,alpha;j,delta)
       = E[epsilon D_(i,alpha) z_(j,delta)]
          +Cov(R_(i,alpha)^odd,z_(j,delta)).
The omitted even covariance is exactly zero. The first term vanishes for different sites. At the same site it is delta_(alpha,delta) E s_i, since the cross-product part has zero mean. Its difference from the identity has weighted row-sum norm O(epsilon^2).

For the remaining covariance use Stage254 with variance bounds from (2) and the uniform moments. Its individual absolute value is <=C epsilon^2 (1-gamma)^dist, where dist is the column support distance. Each row has only boundedly many indices per column, and the first support is within one column of its central index. Hence summing with exp(a d_2) is bounded by a fixed geometric series, since exp(a)(1-gamma)<1. This proves
    ||H C_z-I||_(a)<=C epsilon^2,
    ||C_z-H^-1||_(a)<=C epsilon^2.                       (3)
In the second line use the weighted bound on H^-1 and submultiplicativity. This improves Stage255's absolute covariance estimate at the special identity exterior, including its dependence on beta and spatial separation. It does not claim that all third-order fluctuation terms vanish in the presence of arbitrary retained fields.

### 3. Improved Hessian of the full conditional free energy

For any retained link/color coordinate x put A_x=partial_(b_x)(beta S_C) evaluated at b=0. This is a scaled boundary score. An affected plaquette has at most TWO free factors, and all other factors at this exterior are I. At b=0 a first derivative of a retained factor is exactly epsilon times the relevant signed imaginary generator (including inverse orientation); a second derivative on the same link is epsilon^2 times the symmetrized product, or the corresponding inverse expression. It follows directly by expanding the scalar part of the ordered quaternion product that
    A_x=(K^T z)_x + T_x^odd + T_x^even,
    ||T_x^odd||_2<=C epsilon^2,  ||T_x^even||_2<=C epsilon.             (4)
For detail, the beta epsilon prefactor is epsilon^-1. A term with all free factors replaced by their scalar parts has zero scalar trace with a single imaginary generator. Terms with exactly one imaginary free part supply the linear K^T z term; if a second free factor is present its scalar part changes the leading term by (s_i-1) times that imaginary coordinate, giving O(epsilon^2) in L2. Terms with two imaginary free parts are even, have an extra epsilon after the prefactor, and are bounded in L2 by the local fourth moments. The identification of the linear coefficient as K^T is exactly the second variation of the original plaquette action at identity. Inversion is the linear quaternion conjugation on the unit group and preserves this parity counting. At most six affected faces enter any boundary score. Each remainder has support on the free columns of those faces.

Likewise
    E[partial_(b_y) A_x]=J_xy+E_xy,
    ||E||_(a)<=C epsilon^2.                             (5)
Indeed beta epsilon^2=1; each second derivative is an ambient polynomial in at most two free factors, whose value at all identity factors gives the corresponding J entry. A term linear in imaginary free coordinates has expectation zero by parity. Scalar deviations are O(epsilon^2) in L1 and terms with two imaginary free parts are O(epsilon^2) in L1 by Cauchy-Schwarz. This includes two derivatives on the same retained link. The direct second derivative vanishes if x,y do not occur in a common affected face, and each row has a bounded number of such coordinates with bounded d_2 distance. Therefore the weighted row bound follows with no m factor.

The exact free energy identity is
    (Hess_b W)_xy=E[partial_(b_y) A_x]-Cov_pi(A_x,A_y).
By (4) the linear-odd-remainder covariance and its adjoint have weighted row sums O(epsilon^2) by Stage254 locality. The odd-odd remainder is O(epsilon^4) and even-even remainder O(epsilon^2), by the same argument. Every cross term between an odd and an even part vanishes identically; in particular a potentially O(epsilon) linear-even covariance is zero. For summability, each affected retained coordinate meets only a bounded number of columns within bounded d_2 distance, and a column meets a bounded number of retained coordinates. Sum the geometric kernel over those columns, using exp(a)(1-gamma)<1. The covariance of the linear part is K^T C_z K, and (3) plus the weighted incidence norms compares it with K^T H^-1 K. We obtain the uniform identity-background estimate
    ||M_C||_(a)<=C/beta,
    M_C=Hess_b W|_(b=0)-J_eff.                           (6)
The constant depends on fixed geometry, a, and the inherited conditional estimates; it does not depend on length m, beta above the threshold, or surrounding volume. The bound is at identity only. At general bounded weak-field retained b the proven Stage255 bound remains O(beta^(-1/2)); no O(beta^-1) improvement there is claimed.

For a deterministic separated array, each affected retained link belongs to at most six ribbon factors. Sum (6) on the common retained index space, extending each factor matrix by zero outside its support. The weighted row bound of the total difference is <=6C/beta. The same holds locally for the adaptive mask when all chosen ribbons are aligned in a neighborhood of identity. Direct original retained plaquette terms have exactly their Gaussian Hessian at identity; they make no contribution to this difference. The unknown vacuum endpoint factors are not included in this assertion.

### 4. Local gauge cancellation supplies a relative soft-mode bound

Consider the direction-3 retained links. For one ribbon their bases occur at only two transverse x_3 levels, the ribbon row and the preceding row. The incident vertices of all its affected faces lie within the ribbon row and its two neighboring x_3 levels. These levels have a consistent integer lift in direction 3, since the spatial periods are at least eight; this remains true if the ribbon winds along x_2. At every vertex of this support set a real scalar potential equal to the lifted x_3 coordinate, independent of the other directions. Extend it arbitrarily elsewhere on the original finite lattice. A vertex gauge transformation exp(t potential X) for any fixed imaginary unit X yields, at identity, the tangent (up to an irrelevant overall sign) which is constant X on every direction-3 retained edge of this support and zero on every other affected edge. In particular all free links are direction 1, so their tangent is zero.

The exact affected-face integral is invariant under gauge transformations of the retained links, accompanied by the induced changes of integration variables on the free links. This follows from original face gauge invariance and Haar measure preservation, with no global gauge section. Its first derivative at identity vanishes by simultaneous conjugation: the derivative on a given link would have to be a rotation-invariant linear functional of an imaginary quaternion. Differentiate gauge invariance along the gauge orbit and then along any retained direction. The term from differentiating the gauge tangent is multiplied by the zero first derivative. Consequently Hess_b W at b=0 annihilates the constant direction-3 tangent on this support. The Gaussian J_eff also annihilates it: D_B applied to this vector is zero on every affected face, because it is a gradient with no free component. The difference M_C therefore obeys the exact row cancellation on the direction-3, fixed-color submatrix,
    sum_(y direction 3 in support, color X) (M_C)_xy=0
for each row of that submatrix. It is real symmetric. This use of a local lifted coordinate is important: an arbitrary constant direction on a winding support need not be a gauge gradient.

Now use a real or complex test tangent supported on direction-3 links of fixed color X, independent of x_3 and time, and varying in x_1,x_2 as a plane wave v_x=exp(i(p_1 x_1+p_2 x_2)) at allowed periodic momenta |p_j|<=pi. Restrict it to a ribbon's affected retained coordinates. The difference form on this submatrix has the exact identity
    v^* M_C v = -(1/2) sum_(x,y) (M_C)_xy |v_x-v_y|^2
by symmetry and row cancellation. Every affected direction-3 link of this ribbon has x_1 base equal to the fixed longitudinal base or that base plus one (with consistent lift). The phase difference thus satisfies
    |v_x-v_y| <= |p_1|+|p_2| d_2(x,y)
for the allowed momenta, using the shorter periodic x_2 path and the common longitudinal lift. Since sup_(d>=0) exp(-a d)(1+d^2) is finite, the weighted row bound (6) yields
    |v^* M_C v| <= (C'/beta)(p_1^2+p_2^2) N_C,
where N_C is the number of direction-3 retained link indices of this color in the ribbon support. Equivalently scale by the squared amplitude if it is not one. Summing the array and using bounded incidence gives
    |v^* (sum_C M_C) v|
        <= (C''/beta)(p_1^2+p_2^2) ||v||^2              (7)
on the entire direction-3 test support. Here ||v|| is the counting norm over those links in the finite window, and one may include the other retained direction-3 links with the same wave; doing so only enlarges the norm. Real and imaginary parts are ordinary real tangent tests; their quadratic forms add to the complex expression.

For comparison include the quadratic action of the original four-slice window's spatial plaquettes, weighted one on the two middle slices and one-half on each outer slice, and the original three temporal bonds, but NOT the endpoint vacuum h factors. Extend v to all original direction-3 spatial links of the window, zero on other directions. It is independent of time and x_3, hence its temporal curls vanish. The spatial curl squared per slice is V_s lambda(p), where V_s is the spatial vertex count and lambda(p)=4[sin^2(p_1/2)+sin^2(p_2/2)]. Gaussian elimination of direction-1 ribbons leaves this full quadratic response unchanged: for any free direction-1 link the only nonzero possible mixed term comes from its two (1,3) faces, whose boundary curls cancel in the adjoint incidence D_I^T D_B v because the wave is independent of x_3. Thus K v=0 and the minimizing free tangent is zero. The Gaussian effective quadratic Hessian form on this wave is 3 V_s lambda(p), with counting norm 4 V_s on the four slices. On |p_j|<=pi, p_1^2+p_2^2 <=(pi^2/4) lambda(p). Combining (7) with the untouched direct action gives
    |v^* (Hess of exact induced-plus-direct action
                        - Gaussian effective Hess) v|
          <= (C'''/beta) v^* (Gaussian effective Hess) v.             (8)
All exact Hessians here are evaluated in scaled retained coordinates at identity. If p=0 both sides are zero for this particular wave and action; no division by a zero mode is used. For nonzero p this is a true relative estimate uniform even as p tends to zero and the surrounding lattice grows. It applies to this specified polarization and class of windows, not every transverse gauge field, the full stationary vacuum free energy, or the spectral energies of the physical transfer.

### 5. Exact signed response on a commuting transverse background

There is a direct identity for a real direction-3 variation in one fixed imaginary direction X. At each retained direction-3 link set U_3=exp(epsilon t B(x_1,x_2,time) X), where B is any real profile independent of x_3. Set every other retained link I. Consider the affected-face integral of one isolated ribbon or one member of the separated array. Its two spatial (1,3) staples at each free site are inverse quaternions exp(+- epsilon t Delta_1 B X), with Delta_1 B=B(x_1+1,x_2,time)-B(x_1,x_2,time), because their neighboring direction-1 links on the rows immediately above and below are retained and equal I. The two oriented transverse sides of each face contribute these phases. Their sum as ambient vectors is 2 cos(epsilon t Delta_1 B) I. All other affected faces are unchanged: they have directions (1,2) or (1,0) and no direction-3 links. Thus, for the ACTUAL compact conditional integral,
    W(t B)-W(0)
        = -log E_pi exp[-2 beta sum_i
                          (1-cos(epsilon t Delta_1 B_i)) s_i].        (9)
The expectation uses the exact identity-exterior conditional law, not a Gaussian. The identity works even for a nonuniform B and arbitrary finite t. Differentiation at t=0 is legitimate at each finite cutoff by compactness, and the first derivative of the inserted exponent vanishes pointwise. It gives the exact directional Hessian
    (d^2/dt^2) W(tB)|_0 =2 sum_i (Delta_1 B_i)^2 E_pi s_i.
The Gaussian Schur complement gives 2 sum_i (Delta_1 B_i)^2, because the two opposite transverse staples have zero net linear field on the free variable. Since s_i<=1 pointwise and E(1-s_i)<=C/beta by the local moments of section 1, it follows that
    0 <= Gaussian directional Hess - exact directional Hess
          <= (C/beta) Gaussian directional Hess.         (10)
This is a signed response, not merely an absolute perturbation norm. For sufficiently large beta the exact response is nonnegative, and if Delta_1 B=0 the induced partition is exactly unchanged by the entire variation. Formula (10) provides a second direct check of relative control for this selected channel, including profiles not limited to plane waves. It is not a statement that all induced nonlinear interactions have this sign.

### 6. Research decision and provenance

The independent incremental results are (3) and (6), the parity-improved weighted Hessian comparison of the actual conditional integrals, and (7)-(10), a relative soft transverse response at identity together with its exact signed commuting-profile identity. This addresses a specific weakness of Stage255's absolute O(beta^-1/2) error: for this channel the error is O(beta^-1 p^2), rather than a momentum-independent perturbation that swamps a long-wavelength quadratic energy.

Gauge Ward identities, Schur complements, quaternion algebra and local spectral decay are established tools. Targeted literature search on 2026-12-09 found T. Balaban, Propagators and renormalization transformations for lattice gauge theories. I, CMP 95 (1984), 17–40, https://doi.org/10.1007/BF01215753, and Renormalization group approach to lattice gauge field theories. I. Generation of effective actions in a small field approximation and a coupling constant renormalization in four dimensions, CMP 109 (1987), 249–301, https://doi.org/10.1007/BF01215223. The bibliographic abstracts confirm substantial prior art in localized small-field effective actions and Gaussian gauge references; no theorem-by-theorem comparison or certification of novelty for (3)-(10) has been performed. Compare internal Stages23,88,254-255. The local gauge identity itself is not a claimed original result.

These results DO NOT establish a nonlinear dynamical mass mechanism. In fact (8)-(10) show why this fixed-exterior quadratic sector cannot be used to manufacture a positive momentum-independent transverse mass term. This is entirely compatible with a positive mass for gauge-invariant quantum composites in the interacting theory. No inference about their long-time correlations follows from this classical quadratic response, even if its small-field estimates are uniform in ribbon length. The retained random fields, their nonlinear accumulation across scales, the true endpoint vacuum factors, possible nontrivial holonomy sectors and the independent physical scale remain uncontrolled. The next genuine target must address the actual color-singlet nonlinear dynamics beyond this identity-background quadratic estimate; more local Hessian refinements alone will not close the gap. All six global continuum gates remain open. No numerical tests or formal/independent proof verification were performed. Inherited Stages253-255 remain subject to review.

---

## YM-257 — Uniform integrated temporal response of nonlinear curvature innovations

Source: [PROOF-257.md](PROOF-257.md), commit `d171b00c38f2b3010b902433d8cee5bf8dc987fa`, blob `9c18c21da14f16fe73c74ac28cd305a21ba4bfe0`. **Candidate increment:** (1), (3)-(8), extensive conditional Gram and integrated spectral response for derived curvature innovations. **Prior art:** open; standard conditional variance and spectral form arguments distinguished. **Independent proof review:** open.

## Stage 257 — uniform integrated temporal response of nonlinear curvature innovations

Baseline 4e704e492fd9d3f647baabddb40e3dd3cf8e50d4. Actual finite isotropic spatial SU(2) Wilson theory with stationary restored Euclidean path, spatial periods divisible by four, beta sufficiently large, and bounded inherited entropy B_ent<=B0. Replace the identity-background Hessian discussion by a direct statement about physical transfer dynamics. Construct an extensive family of neutral nonlinear curvature composites with a uniformly conditioned conditional innovation Gram matrix. After averaging the innovations back to physical slice space, prove a volume-independent inverse-energy and integrated temporal correlation matrix bound and a quantitative exclusion from arbitrarily low transfer bands. The result is for the derived innovation observables, not for the original unscreened curvature composites or the full neutral spectrum. Independent correctness and priority reviews open.

### 1. Extensive original-Wilson curvature composite family

At each root o on the spatial torus with all three coordinates divisible by four, use the three based elementary spatial holonomies A_o,B_o,C_o in the (1,2), (1,3), (2,3) planes of Stage241. Choose its three private edges: direction 1 at o+(0,1,0), direction 3 at o+(1,0,0), direction 2 at o+(0,0,1). The three private edges at a root lie in different anchor faces, and no elementary spatial face contains two of these selected edges (Stage241's incidence check). Distinct roots are separated by at least four steps in at least one periodic coordinate; all selected edges and anchor faces are contained in the corresponding unit coordinate cubes. Thus no elementary face contains private edges from distinct roots, and no anchor face at one root contains a private edge from another. For a period equal to four there is just one possible root coordinate in that direction; the same check using periodic lifts applies. There are M=V_s/64 roots.

Use the actual restored stationary window with spatial slices at times -1,0,1 and the intervening temporal links. Reveal Z consisting of every variable except all 3M private edges at time zero. By the original Wilson density (Stage35), conditional on Z all free quaternions are independent tilted Haar variables with field magnitudes at most 6 beta. The three based holonomies at each root are related to its three free variables by fixed orthogonal maps of quaternion coordinates, since the other anchor factors are fixed. Their conditional laws are therefore independent tilted Haar laws as well. This is exact conditional independence in the actual interacting law, not independence of stationary curvature at different roots. The original outer ground-state factors are held fixed; the complete physical slice at time 1 is measurable in Z. The exterior sigma algebra is stable under every original vertex gauge transformation and the spatial center seam symmetries.

At each root define u=sqrt(beta) Im A_o, v=sqrt(beta) Im B_o, w=sqrt(beta) Im C_o. Under a gauge transformation they all rotate by the same adjoint SO(3) action at the common root. Use the following ten real polynomials P_j(u,v,w):
    |u|^2, |v|^2, |w|^2, u dot v, u dot w, v dot w,
    u dot (v cross w),
    |u cross v|^2, |u cross w|^2, |v cross w|^2.
They are exact gauge-invariant, center-even slice observables, not gauge-fixed linear fields. In particular the determinant and three cross-square observables vanish when the anchor holonomies all lie in a common commuting SU(2) subgroup. For example |u cross v|^2=beta^2 |A_o B_o-B_o A_o|^2/4, using the exact quaternion commutator difference; the determinant is -beta^(3/2)/2 times the ordered-loop trace difference of Stage241. No approximation in beta occurs in their definitions.

Let H_phys=L2(mu) denote the physical stationary orbit Hilbert space, and P the actual normalized positive selfadjoint Markov transfer there. For each coefficient vector a in C^(10M), define the centered physical function
    V a = sum_(o,j) a_(o,j) [P_j(u_o,v_o,w_o)-E_mu P_j].
This finite-dimensional map V is into the centered neutral subspace. We will not assume an upper bound uniform in volume for its unconditional Gram V*V. Such a bound would already constrain actual collective static correlations.

### 2. A uniformly conditioned Gram for the local conditional innovations

Use the Stage53 stationary orthant estimate and assume B_ent<=B0. For each of the three prescribed anchor faces at every root, the actual mean defect d=1-Re q satisfies
    E d <= C0/beta,   C0=(768 B0+32)/7.
Moreover all fixed moments of beta d are bounded uniformly in beta and volume: integrate the tail bounded by exp[-(7/32)(t-768 B0/7)_+] at beta d>=t. The same holds for all fixed moments of sqrt(beta) Im q, since beta |Im q|^2<=2 beta d. Holder's inequality implies uniform fixed moments of each of the ten composites even without independence of their three holonomies under the stationary marginal. Denote by C_P a common finite upper on their second moments.

Fix a root and call its exterior good if E[d|Z]<=K/beta for each of its three anchors, where K=max(1,6 C0). By Markov's inequality and the union bound the actual probability of this root's good exterior is >=1/2. There is NO requirement that every root's exterior be good simultaneously.

For a single conditional holonomy write its exact law exp(H m dot q)/z(H) against normalized S^3 Haar, where H<=6 beta, |m|=1 (choose m=I at H=0), and E q=r(H)m, with 0<=r(H)<=1. At a good exterior, r(H) m_0>=1-K/beta. Assume beta>=2K. Then m_0>=1-K/beta and r(H)>=1-K/beta. Stage220's scalar integration by parts bound 1-r(H)>=3/(2H+3) implies
    H >= 3 beta/(2K)-3/2 >=3 beta/(4K).
Also |m-I|<=sqrt(2K/beta). Thus this is a genuinely aligned high-magnitude conditional field for the purposes of a LOWER density bound, not an assumption that all Wilson staple sums have these properties.

Use just the positive-scalar branch q=(sqrt(1-|z|^2/beta),z/sqrt(beta)) for |z|<=1 in R^3. Its normalized Haar density in z coordinates is beta^(-3/2)/(2 pi^2 sqrt(1-|z|^2/beta)), by the area formula for a hemisphere of unit S^3. Here beta>=max(2K,4) can be assumed. The chord to I is <=2/sqrt(beta). The tilted-Haar partition bound z(H)<=exp(H) H^(-3/2) for H>0 follows by the scalar density integration of Stage251. On this branch the conditional density is therefore at least
    c_K = (3/(4K))^(3/2) exp[-3(2+sqrt(2K))^2]/(2 pi^2)
relative to Lebesgue on the unit three-ball. Indeed m dot q=1-|m-q|^2/2 and H<=6 beta. The pushforward law of the imaginary variable may also receive the negative-scalar branch contribution; that contribution can only increase the density. This proof uses only a lower minorant, not a Gaussian limit or a claim that the conditional law is supported on the ball.

Let sigma be normalized Lebesgue probability on the product of three unit three-balls. By conditional independence, the joint law of (u,v,w) at any good exterior minorizes sigma with positive mass kappa=min(1,(c_K Vol(B_3))^3). The ten polynomials and the constant are linearly independent on this product. To verify this, separate their homogeneous degrees. The six quadratic forms are independent by testing one or two arbitrary nonzero vectors; the cubic determinant is nonzero for three independent vectors; for the three quartic cross squares set one vector to zero to isolate the pair of the other two, and choose that pair nonparallel. Polynomial identities on the open product would extend to all real vectors, so these tests suffice. Thus the real covariance matrix G_sigma of the ten polynomials in sigma is strictly positive definite: a zero-variance linear combination would be constant on an open set. Let lambda_sigma>0 be its smallest eigenvalue, an absolute finite-dimensional constant. No numerical value is claimed. For arbitrary complex coefficients c, minimization over a constant under the minorization gives
    Var(sum_j c_j P_j | Z) >= kappa lambda_sigma |c|^2
at that good exterior. Positivity on complex coefficients follows from the real symmetric covariance or real/imaginary decomposition.

At every exterior, the conditional variance of V a is the SUM of the rootwise conditional variances, since the free root triples are conditionally independent and the means subtracted in V a are deterministic. Taking expectation and using each root's individual good probability >=1/2 proves
    c_- |a|^2 <= E Var((V a)_0 | Z) <= c_+ |a|^2,          (1)
where c_-=kappa lambda_sigma/2>0 and c_+=10 C_P. For the upper, use conditional variance <= conditional second moment for the uncentered root sum, followed by Cauchy-Schwarz over the ten coordinates and the actual uniform second moments. These constants depend at most on B0 and the chosen fixed polynomial family, not on beta above threshold or the spatial volume. This is a joint Gram estimate for an extensive nonlinear family. No static or dynamical independence across roots is claimed outside the conditional fiber.

### 3. Physical slice operator of conditional innovations

Let i:H_phys -> L2(window law) be the isometry (i f)(window)=f(X_0), where X_t denotes the physical orbit at time t. Let C_Z be orthogonal conditional expectation onto the revealed exterior sigma algebra. Define the bounded physical slice operator
    B=i*(I-C_Z)i.
It is positive selfadjoint, 0<=B<=I, and B1=0. It preserves the neutral subspace because the observation and window law are equivariant under center seams. The returned function B f on the physical slice is exactly
    B f(X_0)=f(X_0)-E[E[f(X_0)|Z] | X_0].
This is an actual vacuum-relative conditional operation, not an explicit finite-range single-slice polynomial in the links. In particular the second expectation uses the true stationary neighboring slices, and may be nonlocal as a function of X_0.

Its quadratic form equals E Var(f(X_0)|Z). Since X_1 is measurable in Z, orthogonal conditional variance minimization and physical reversibility imply the all-function operator inequality
    0<=B<=I-P^2<=2(I-P).                                 (2)
Indeed E[f(X_0)|X_1]=(P f)(X_1) by stationarity and reversal of the actual physical path, and the original P is a positive contraction. The same argument applies to arbitrary complex functions. Nothing about a guessed vacuum wavefunction, Gaussian reference, or approximate Markov property for the exterior is used.

Equation (1) now says that the finite matrix
    G=V* B V
satisfies c_- I<=G<=c_+ I. In particular it is invertible, uniformly in the number of roots. We may form the map
    W=B V G^(-1/2) : C^(10M) -> H_phys.                 (3)
It produces actual centered neutral slice observables, the averaged and Gram-normalized curvature innovations. The name distinguishes them from the original unscreened composites V a. There is no claim that W is local: even the coefficient transformation G^(-1/2), though well conditioned, may mix roots.

The exact identities and contraction bound are
    V* W=G^(1/2),
    W* W=G^(-1/2) V* B^2 V G^(-1/2)<=I.                (4)
The first is the nondegenerate overlap with the original composite family, and the second uses B^2<=B. These statements require neither a uniform bound on V*V nor a lower bound on W*W. The finite-cutoff family W is linearly independent by the first identity.

### 4. A volume-independent integrated temporal matrix bound

Write D=I-P, a nonnegative selfadjoint operator. For eta>0 let D_eta=D+eta I. Equation (2) gives B<=2 D_eta. Therefore
    ||D_eta^(-1/2) B^(1/2)||^2 <=2,
since D_eta^(-1/2) B D_eta^(-1/2)<=2 I. Put U=B^(1/2)V G^(-1/2); then U* U=I by the definition of G, and W=B^(1/2) U. It follows that
    W* (I-P+eta I)^(-1) W <=2 I.                        (5)
This is a positive matrix form inequality, with no division by the unknown true spectral gap. It holds for every linear combination and every beta and volume satisfying the Gram hypotheses. By spectral monotone convergence as eta decreases to zero it gives the inverse-energy form bound at D=0 as well: the constant spectral projection of W is zero, and each spectral integral of 1/(1-lambda) for W a is at most 2 |a|^2. The limit would still be well-defined on this family if there were arbitrarily slow modes in a growing-volume limit.

Because P is positive and the geometric sum of lambda^t is at most 1/(1-lambda) on [0,1), (5) equivalently implies the exact finite-cutoff estimate
    sum_(t=0)^T W* P^t W <=2 I  for every integer T>=0.   (6)
The matrices on the left are individually positive semidefinite. Thus for EVERY unit coefficient vector a, the autocorrelations of the derived observable g=W a have sum at most 2, in lattice time, even as the number of roots grows. The statement also controls joint linear combinations, not just individual diagonal autocorrelations. It is an integrated spectral bound, not uniform exponential decay; a small spectral weight at an arbitrarily light excitation is not excluded. Also the normalization is in coefficient norm, not division by Var(g), which could be small for some growing-volume combination. These distinctions prevent interpreting (6) as a mass gap.

For E_r=1_[r,1](P), 0<r<1, (5) and spectral calculus give the sharp form of the resulting low-band exclusion:
    W* E_r W <=2(1-r) I,
    ||W* E_r|| <=sqrt(2(1-r)).                          (7)
For any normalized physical band superposition f, in particular any possible centered neutral slow state,
    sum_(o,j) |<g_(o,j), f>|^2 <=2(1-r),
where g_(o,j)=W e_(o,j) and e_(o,j) is the corresponding coefficient basis. This is an all-state, volume-independent bound on its aggregate overlap with the entire normalized nonlinear innovation family, not just with a single fast probe. The family depends on beta and on the true vacuum, as specified above. For r=1 the conclusion follows from orthogonality to constants at fixed cutoff. If an independent spacing a_lat tends to zero, r=exp(-a_lat E) with bounded physical energy E gives an overlap squared O(a_lat E). No physical scale relation is derived here.

### 5. What this implies for the original nonlinear curvature observables

By (4), for any coefficient vector a,
    ||W* V a||=||G^(1/2) a||>=sqrt(c_-) |a|.
Split V a into its physical spectral components in E_r and I-E_r. Equation (7) and ||W||<=1 imply
    sqrt(c_-) |a|
       <= sqrt(2(1-r)) ||E_r V a||+||(I-E_r) V a||.      (8)
In particular an original composite combination that lies entirely in E_r must have squared stationary norm >=c_- |a|^2/[2(1-r)]. More generally the same inequality quantifies the necessarily nonzero high-band component if the low-band susceptibility is small. This is a precise obstruction to making an extensive nonlinear curvature combination slow while keeping its variance per coefficient norm bounded. The bound also follows directly from (1)-(2) for a pure low-band combination, but (8) gives the separate overlap estimate and high-band component through the same uniformly normalized observable family. It does NOT prove that the unconditional covariance V*V is uniformly bounded, or that the projection of V a onto E_r vanishes. Large collective susceptibility and predictable exterior information can still carry light modes.

There is an exact complementary explanation:
    ||(I-C_Z)i f||^2 = <f,B f> <=2<f,D f>.
So any slow physical state is approximately measurable in the revealed exterior, which includes the entire neighboring slice. The finite conditional innovation matrix removes only the orthogonal variation around that exterior. Its positivity and its inverse-energy control are consistent with arbitrarily slow exterior degrees of freedom. In particular a fast local determinant or commutator-square signal, even across many roots, does not exclude massless propagation of other color-singlet composites.

To turn this approach into a collective spectral theorem one would need an independent LOWER frame estimate of the normalized innovations on the entire centered neutral low band (or a similarly controlled additional family), at the scale needed in (7). No such estimate follows from (1): it is a bound on the coefficient Gram of V through B, not a lower bound on W* acting on arbitrary states. Even qualitative density of a larger family of local observables at a fixed cutoff would not establish a uniform frame bound as volume and beta grow. The construction of W uses the actual conditional operator B, so a proposed new test cannot simply assume its inverse is bounded or redefine the family using the unknown spectral projection. The slow-sector test must be independently justified.

### 6. Decision, provenance, limitations

The candidate incremental results are the extensive, uniformly conditioned conditional Gram (1) for ten nonlinear neutral curvature composites including explicitly noncommuting-holonomy probes, and its vacuum-relative innovation normalization (3)-(4) producing the all-combination integrated temporal and low-band estimates (5)-(8). The upper bound on the conditional projection by the physical deficit in (2) is the established conditional-variance mechanism already used in Stages35 and 241-243. Conditional product minorization, covariance Gram matrices, spectral calculus and the inverse-form argument are standard mathematical tools, not claimed original in isolation. No new literature search or theorem-by-theorem priority comparison was performed in this stage. Inherited Stages35,53,220,241,251 require independent review, as does the present derivation.

This differs from Stage256's deterministic identity-background Hessian: all norms and correlations here are of actual stationary interacting Wilson observables. It also differs from a local Rayleigh estimate for a single ordered-loop difference: (5)-(7) control an entire growing matrix of genuine physical temporal autocorrelations, albeit for derived innovations rather than the original curvature polynomials. No uniform physical-time exponential decay, unrestricted susceptibility bound, lower frame estimate on light states, or mass-gap theorem is established. The next meaningful target is an independent estimate on the predictable exterior component of these composites or another genuinely collective lower bound; further enlarging the list of fast local polynomial probes alone is not a solution. All six global continuum gates remain open. No numerical tests, formal verification, independent proof review, or originality certification were performed.

---

## YM-258 — Conditional staple transport and Wick-subtracted neutral curvature equations

Source: [PROOF-258.md](PROOF-258.md), commit `6a05e6f07968f27aed3aee1025745edf16eaba24`, blob `8fd47c0a3e369f688d196b2b505b4c3b34e08d35`. **Candidate increment:** (3)-(10), actual predictable curvature component and quantitative replacement hierarchy with explicit nonclosure. **Prior art:** open; elementary conditional moments and frame identities not claimed original. **Independent proof review:** open.

## Stage 258 — exact conditional staple transport and Wick-subtracted neutral curvature equations

Baseline 0eacfe0067deff930928aeec9a178c22c0d8992b. Actual isotropic finite spatial SU(2) Wilson theory on spatial tori with periods divisible by four, beta sufficiently large, with bounded inherited entropy B_ent<=B0. Work in the restored stationary three-slice path of Stage257. First audit the proposed completion of its normalized innovation frame: even a complete family saturates only the conditional variance operator. Then treat the previously uncontrolled predictable part explicitly. Obtain actual conditional first- and second-moment estimates for the three anchored curvatures using their original six Wilson staples, and polynomial transport equations for ten neutral composites after explicit Wick subtractions. The determinant equation has an absolute coefficient sum strictly below one, but its targets are longer spacetime loops, not a closed single-slice family. This is an actual quantitative local hierarchy, not an infrared contraction or mass-gap theorem. Correctness and priority review open.

### 1. Why completing the Stage257 frame is not an independent gap mechanism

Use the physical stationary Hilbert space, normalized positive physical transfer P, D=I-P, and the actual conditional variance compression B=i*(I-C_Z)i of Stage257. Thus 0<=B<=I-P^2<=2D. For any finite family V whose conditional Gram G=V*BV is invertible, put U=B^(1/2)V G^(-1/2) and W=B^(1/2)U. Exactly U*U=I, so
    W W* = B^(1/2) U U* B^(1/2) <= B.                    (1)
The same assertion applies to a countable isometric completion in coefficient space. If the range of U is all of closure(ran B^(1/2)), equality holds. Indeed the orthogonal projection onto that closed range acts as identity on ran B^(1/2). At fixed cutoff this completion exists abstractly by separability and the usual orthonormal-basis construction; no uniformly conditioned polynomial basis is asserted.

Therefore even the optimal complete innovation family for this observation has aggregate squared overlap with a physical state f equal to <f,B f>, and every incomplete normalized family has no larger overlap. For any convex combination of such families associated to observations Z_l each containing the complete neighboring physical slice, the corresponding aggregate frame operator is <=I-P^2 (weights nonnegative with sum one), irrespective of how many such observations are used. Unweighted finite sums give at most their number times I-P^2. A lower frame bound on the centered light sector is thus a genuinely independent lower bound on conditional variance; completeness alone cannot supply it. These are standard operator identities, not an original gap theorem. They explain why Stage257's inverse-energy normalization should not be iterated merely by enlarging its polynomial basis.

### 2. Original staple replacement in invariant coordinates

Retain the separated roots and private edges of Stage257, and condition on their common exterior Z in the actual restored [-1,1] window. At any root let Q denote one of the three anchored spatial plaquette holonomies A,B,C. All three are independent conditional on Z because each contains exactly its own private edge and no other private edge, and the six original plaquette factors around each private edge contain no other private variable.

In the Q coordinate the conditional law is exactly
    pi_Q(dq|Z) proportional to exp(beta S dot q) Haar(dq),
    S=sum_(l=0)^5 T_l(Z), |T_l|=1, T_0=I.              (2)
To construct the six coefficients, transform the original single-link staples by the same orthogonal change of quaternion coordinates that sends the private oriented edge to its anchored holonomy. A positive or negatively oriented occurrence of the edge in the anchor differs only by inversion, which is an orthogonal quaternion conjugation. Each staple is the unit link value that maximizes the scalar trace of its incident original plaquette with the exterior fixed. Its image T_l is the holonomy of the anchor walk with that one oriented edge replaced by the appropriate oriented path of the other three edges of the incident plaquette. This is a closed walk of length at most six, possibly with cancellations, based at the anchor root. The staple for the anchor itself gives I. The other five include three spatial replacements and two temporal replacements on adjacent bonds. The temporal replacements are spacetime walks on the actual three-slice window; they are not generally functions of the central spatial slice. All T_l transform by conjugation at the anchor root under the original vertex gauges. This construction needs neither a gauge section nor a chosen orientation for the color basis.

For each incident face p_l of the private edge the exact equality of scalar traces gives
    1-Q dot T_l=d_(p_l),  |Q-T_l|^2=2 d_(p_l).
Also |Q-I|^2=2d_(p_0). Thus
    |T_l-I|<=sqrt(2d_(p_l))+sqrt(2d_(p_0)).              (3)
This is a pointwise identity/bound in the original full window. In particular it relates exterior-only staples to ACTUAL plaquette defects, not to an arbitrary exterior-field assumption.

Apply the inherited Stage53 orthant tail and its stationary extension to original spatial and temporal faces (Stage233). At bounded B_ent, for every fixed finite p>=1,
    ||sqrt(beta)(Q-I)||_p + max_l ||sqrt(beta)(T_l-I)||_p <= C_(B0,p).
Here and below Lp on exterior functions is the actual stationary exterior marginal; it equals their path Lp norm. The bound follows from (3) and integrating the one-face tail for beta d. No simultaneous all-roots good event and no independence of the full stationary law is required. In particular define
    L_Q=(sqrt(beta)/6) sum_(l=1)^5 Im T_l,
    Delta=6-|S| >=0.
The deterministic estimate Delta<=6-Re S=sum_l (1-Re T_l) and (3) imply
    ||L_Q||_p<=C_p,   ||Delta||_p<=C_p/beta.             (4)
All constants are independent of root and spatial volume. For every fixed N>0 the event G^c={|S|<3} has probability <=C_N beta^(-N), by Markov using an integer moment of Delta at least N. This is an actual local high-field estimate, not a uniform assertion about every exterior.

### 3. Quantitative actual conditional mean and covariance

Write U=sqrt(beta) Im Q in a fixed imaginary quaternion basis, mu_Q=E[U|Z], and C_Q=Cov(U|Z), a real 3 by 3 matrix. The following bounds hold for each fixed p>=1:
    ||mu_Q-L_Q||_(L^p) <= C_p/beta,
    ||C_Q-(1/6) I_3||_(L^p) <= C_p/beta.                (5)
For matrices any fixed-dimensional norm may be used. This is an averaged statement over the actual exterior distribution, with all constants depending at most on B0,p and the local geometry.

Proof: on G let H=beta |S|>=3 beta and m=S/|S|. For the tilted Haar law write r(H)=E[m dot q]. Its mean quaternion is r(H)m by rotational symmetry. The full-sphere tail from Stage251,
    Pr(|q-m|>t)<=64 exp(-H t^2/4), H>=1,
gives E(1-m dot q)<=C/H and E(1-m dot q)^2<=C/H^2 by integrating tails and using 1-m dot q=|q-m|^2/2. Thus 1-r(H)<=C/H and Var(m dot q)<=C/H^2. On G we have
    mu_Q-L_Q=sqrt(beta)(r(H)-|S|/6) Im m.
The first scalar factor in parentheses is bounded in absolute value by C/beta+Delta/6. The Lp norms of sqrt(beta) Im m on G are bounded by those of sqrt(beta) Im S divided by three, using (4). Holder's inequality with fixed higher moments proves the first estimate on G.

For the covariance use the exact rotational symmetry of the tilted Haar law about m. If x=m dot q, its radial eigenvalue is Var(x), and each of the three tangent covariance eigenvalues is E(1-x^2)/3. The scalar integration by parts of Stage220 gives 3 r(H)=H E(1-x^2). Hence the covariance of sqrt(beta) q in R^4 is
    t I_4+(v-t) m m^T,
    t=beta r(H)/H=r(H)/|S|,
    v=beta Var(x).
Its restriction to the three imaginary coordinates is
    C_Q=t I_3+(v-t) (Im m)(Im m)^T.
On G, v<=C/beta, |t-1/6|<=C/beta+C Delta, and t<=1/3. Also ||1_G Im m||_(2p)<=C_p/sqrt(beta) by (4). These facts imply the second estimate on G.

On G^c, the L^(2p) norms of mu_Q and L_Q are uniformly bounded by conditional Jensen and (4); the L^(2p) norm of C_Q is bounded by the conditional second moment of |U|, whose L^(2p) norm is uniformly bounded by the original U moment of order 4p and Jensen. Thus the complement contributes O(beta^-1) in Lp by Holder and the arbitrarily high fixed moment bound on Pr(G^c). This proves (5) without a density comparison on exceptional exteriors or a global weak-field chart. In particular the covariance constant 1/6 is set by the six original Wilson faces; no continuum normalization or Gaussian vacuum has been assumed.

### 4. Explicit polynomial conditional transport equations

At a root write u,v,w for its three rescaled imaginary holonomies, and l_u,l_v,l_w for the exterior variables L_Q from (4). Let sigma=1/6. Define the following ten centered-with-respect-to-innovation polynomials on three real vectors:
    Q_i(a)=|a|^2-3 sigma,             for a=u,v,w;
    Q_(ab)=a dot b,                  for (a,b)=(u,v),(u,w),(v,w);
    Q_det=u dot(v cross w);
    Q_cross(a,b)=|a cross b|^2-2 sigma(|a|^2+|b|^2)+6 sigma^2,
                                        for the same three pairs.
The subtractions here are fixed constants or lower-degree gauge-invariant polynomials. They do NOT center the observables in the full stationary measure; that centering may be performed separately. The family spans the Stage257 family modulo constants, by an invertible fixed triangular linear change of coordinates.

Using exact conditional independence of the three vectors and (5), we prove, uniformly for each prescribed root and every fixed p>=1,
    || E[Q_i(a)|Z] - |l_a|^2 ||_p <= C_p/beta,
    || E[Q_(ab)|Z] - l_a dot l_b ||_p <= C_p/beta,
    || E[Q_det|Z] - det(l_u,l_v,l_w) ||_p <= C_p/beta,
    || E[Q_cross(a,b)|Z] - |l_a cross l_b|^2 ||_p <= C_p/beta.        (6)
All bounds are in the true interacting stationary exterior law. To verify the first equation use E|a|^2=|mu_a|^2+tr C_a conditional on Z. The second and third follow from independent conditional means and multilinearity. For the last, set M_a=mu_a mu_a^T+C_a and M_b similarly. The exact conditional expectation of |a cross b|^2 is
    tr M_a tr M_b - tr(M_a M_b).
This follows from |a cross b|^2=|a|^2|b|^2-(a dot b)^2 and conditional independence. Substituting C_a=C_b=sigma I_3 formally in this polynomial gives exactly
    |mu_a cross mu_b|^2+2 sigma(|mu_a|^2+|mu_b|^2)+6 sigma^2.
The two quadratic subtractions in Q_cross and its constant cancel these extra terms: their conditional expectations are 2 sigma(|mu_a|^2+|mu_b|^2+6 sigma)-6 sigma^2. For the actual covariances, expand the finite polynomial difference and bound products by Holder with fixed higher moments of mu_a,mu_b,C_a,C_b and the O(beta^-1) errors in (5). All these moments are uniformly bounded by the original defect estimates and conditional Jensen, as proved above. Replacing the means by l_a changes each finite polynomial by O(beta^-1) in Lp for the same reason. This proves (6).

In particular, for the original uncorrected commutator-square composite the true predictable part contains
    E[|a cross b|^2|Z]
      =|l_a cross l_b|^2+(1/3)(|l_a|^2+|l_b|^2)+1/6+error,
    ||error||_p<=C_p/beta.                                (7)
Thus merely observing an order-one commutator-square at the rescaled weak-field scale is not sufficient evidence for an independent infrared interaction. Its conditional thermal fluctuations create explicit quadratic and constant contributions even if the two conditional mean vectors are parallel. The cubic determinant, in contrast, is multilinear in the three independent vectors and has no such self-contraction term. These are exact conditional moment identities plus controlled actual-measure errors; the Wick terminology refers only to the displayed subtractions, not to assuming a Gaussian joint law.

### 5. Relation to true slow physical states and a specific nonclosed hierarchy

For an arbitrary normalized physical f on the central slice write q(f)=<f,(I-P)f>. By Stage257's conditional variance estimate, ||f_0-E[f_0|Z]||^2<=2q(f). For any one of the ten displayed Q observables at a prescribed root, write R_Q(Z) for the corresponding polynomial of l variables on the right of (6), without the error. Conditional orthogonality gives
    E[conjugate(f_0) Q] - E[conjugate(f_0) E[Q|Z]]
      = E[conjugate(f_0-E[f_0|Z]) (Q-E[Q|Z])].
Using Cauchy-Schwarz, the bounded local second moments and (6) at p=2, we obtain the actual physical matrix-element relation
    |E[conjugate(f_0) Q]-E[conjugate(f_0) R_Q(Z)]|
        <= C (sqrt(q(f))+1/beta).                       (8)
The constants are independent of root, beta above threshold, and spatial volume. For f in physical spectral band [r,1], replace q(f) by 1-r. For centered f the deterministic subtractions in Q make no difference to the left overlap with the original Stage257 composite. For arbitrary coefficients on the entire separated array, the conditional-fluctuation part of (8) alone is bounded by C sqrt(q(f)) times the Euclidean coefficient norm, by the conditional Gram upper of Stage257 after its fixed triangular change of polynomials. We do NOT assert this stronger Euclidean coefficient bound for the O(beta^-1) predictable-part errors: those are functions of the interacting exterior, and their spatial covariance has not been bounded. The triangle inequality gives an l1 coefficient bound for that error.

The determinant case gives a particularly explicit transfer identity. For each of the three anchors label its five nontrivial replacement loop holonomies T_(a,l), l=1,...,5. Let
    D_(lmn)(Z)=det(sqrt(beta) Im T_(u,l),
                   sqrt(beta) Im T_(v,m),
                   sqrt(beta) Im T_(w,n)).
These are actual gauge-invariant center-even spacetime loop composites based at the common root. Each replaced walk is homologous, with Z2 coefficients, to the anchor plus one incident elementary plaquette, and hence is center neutral. By trilinearity and the zero imaginary part of T_0=I,
    R_det(Z)= (1/216) sum_(l,m,n=1)^5 D_(lmn)(Z).          (9)
The absolute coefficient sum is 125/216<1, with no sign-indefinite coefficient from the conditional transport at this order. Combining (8)-(9) gives
    |E[conjugate(f_0) Q_det]|
      <= (125/216) max_(l,m,n) |E[conjugate(f_0) D_(lmn)]|
            +C(sqrt(q(f))+1/beta).                      (10)
In particular if a normalized slow physical state has a nonzero overlap A with the original determinant above the displayed error, at least one of the replacement composites has overlap at least (216/125)(A-error). This is an actual relation of neutral observables in the stationary path, not an assumed closed loop recursion.

There is an essential obstruction to iterating (10) as a contraction argument. The replacement walks are in general length-six boundaries of two plaquettes, can involve neighboring temporal slices, and can share links with each other. The input of (2) and (6) was a triple of spatial elementary plaquettes with three distinct private links, in a single central slice with an exterior containing a complete adjacent physical slice. After replacement these incidence and time-support assumptions are not guaranteed. Also the normalization sqrt(beta) is per holonomy, not per elementary face: the pointwise bound (3) allows larger rescaled fluctuations for a two-face boundary than for an original plaquette. There is no uniform bound established on the replacement hierarchy at arbitrarily many levels, or a closure that preserves the coefficient deficit. The target terms of (9) are not generally physical single-slice vectors. Their pairings in (10) are meaningful in path L2, but cannot simply be treated as new eigenfunctions of P. These are concrete missing conditions, not just missing numerical constants. The absolute coefficient deficit by itself proves no decay of the original determinant.

### 6. Handoff and limitations

Candidate incremental result: (3)-(7) use the actual six-staple conditional law, fixed local Wilson defect moments, and exact tilted-sphere covariance to isolate the predictable component of all ten Stage257 nonlinear neutral observables, with an O(beta^-1) error uniform for prescribed roots; (8)-(10) relate it to actual slow physical states through an explicit replacement-loop hierarchy. This is different from improving the fast innovation estimates or refining an identity-background Hessian. The general identities for conditional means/covariance, tilted-Haar integration by parts, Wick-type subtractions and Wilson staple replacement are established mathematical tools. The frame saturation (1) is elementary and is included to avoid a circular research target, not claimed as original. No new literature search, exhaustive priority comparison or scientific originality certification was performed. Inherited Stages35,53,220,233,241,251,257 and the present estimates require independent review.

Next acceptance target: establish a genuinely closed controlled hierarchy on a gauge-invariant spacetime loop class, with an independent uniform bound on the iterated transport, or find an alternative collective estimate. Do not iterate (10) without proving that the extended walks satisfy the required private-incidence/time-support and normalization estimates. Do not infer small actual mass from conditional thermal terms, or infer a mass gap from (1) or from coefficient deficit alone. There is no proof of the required collective infrared contraction, physical scale, continuum reconstruction, full-spectrum bridge, neutral weak gap, or all-group extension. No numerical tests or formal/independent proof verification were run. All six global continuum gates remain open.

---

## YM-259 — Area-controlled staple hierarchy and conserved linearized curvature obstruction

Source: [PROOF-259.md](PROOF-259.md), commit `a5a0acdc704d032a2b8242bfeb9e9eb98de69bd8`, blob `c3309ee13d3ce7cd691b59321a1ffa5993469e53`. **Candidate increment:** (1)-(5) and (7)-(9), explicit area/time-controlled conditional transport and the invariant-functional obstruction to its proposed closure. **Prior art:** open; standard loop deformations and additive curvature distinguished. **Independent proof review:** open.

## Stage 259 — area-controlled spacetime staple hierarchy and a conserved linear-curvature obstruction

Baseline 2c51bda2a5546a256315ec340cff29e76392d377. Actual isotropic finite spatial SU(2) Wilson theory with stationary restored Euclidean path, spatial periods divisible by four, beta>=8 and bounded inherited entropy B_ent<=B0. Extend Stage258's determinant transport from elementary spatial anchors to filled spacetime loops with private incidences, tracking the area and time-window cost in the true slow-state pairing. Then test the proposed closed contraction in the natural area-weighted loop space: the leading staple replacement has an exactly conserved linearized curvature functional, nonzero on the determinant of three spatial elementary faces. This rules out strict norm contraction of that particular leading hierarchy, even if private-incidence closure could be arranged. No collective mass-gap estimate. Independent correctness and priority reviews open.

### 1. Filled loops and original stationary moment control

Use the original restored stationary path of Stage35 at fixed finite spatial lattice and coupling. Choose any finite integer time interval [s,t] containing time zero. All original spatial and temporal link variables in the interval have the original Wilson density with the actual two outer spatial vacuum factors. Choose three based closed walks ell_1,ell_2,ell_3 at a common spacetime vertex. A filling in this stage means an explicitly supplied representation of the loop word, with cancellation of backtracks, as a product of conjugates of elementary oriented plaquette words in the finite window. Inverses and conjugation paths are allowed, and repeated faces are counted with multiplicity. Write A_i>=1 for the number of faces in the supplied filling, increasing to one for a null word if necessary. This is a sufficient restriction; no bound on arbitrary winding loops or all neutral loops is assumed. The loops are center even because each elementary face is center even and conjugating path characters cancel.

For a filled holonomy Q_i, the unit quaternion product inequality gives
    |Q_i-I| <= sum_(occurrences of faces p in filling i) |U_p-I|.
The norm of a conjugated factor minus I is unchanged by conjugation. This bound does not require the factors or their conjugating paths to be independent. For each fixed finite p>=1, the inherited Stage53 stationary original-face tail, extended to temporal faces in Stage233, gives
    ||sqrt(beta) |U_p-I|||_p <= C_(B0,p).
Indeed |U_p-I|^2=2(1-Re U_p), and every fixed moment of beta times the defect is bounded by the stated tail at bounded entropy. Minkowski thus proves for any supplied filling
    ||sqrt(beta)(Q_i-I)||_p <= C_p A_i.                 (1)
Constants are independent of spatial volume, filling size, location and beta, except for the explicit A_i factor. No lower bound on a loop area and no independence of original faces are used. This is also valid when loops meet, when a face appears repeatedly in the filling, and when conjugation paths are long.

### 2. Conditional replacement for a general private occurrence

Choose a single oriented edge occurrence in each of the three loops. Impose these private-incidence conditions:
(a) the underlying link occurs exactly once in its own loop and in neither of the other loops;
(b) the three selected links are distinct and no original elementary face contains two of them;
(c) any selected spatial link is strictly inside the time interval, so neither of the two outer vacuum weights depends on it. Selected temporal links are allowed on any of the original bonds of the interval.
If necessary extend the time interval to place the selected spatial links in its interior. All other links form the revealed exterior Z. The full spatial orbit at the endpoint s is Z-measurable. These are explicit restrictions on the triple, not a claim that arbitrary triples or their descendants admit such a selection.

Given Z, the original three free link quaternions are independent tilted Haar variables because every affected face is linear in exactly one of them. In each loop the map from its single free variable to Q_i is a fixed left/right multiplication, possibly with inversion; it is an orthogonal map of unit quaternions. The three resulting conditional laws in the Q_i coordinates are independent with fields
    beta S_i,   S_i=sum_(l=1)^6 T_(i,l),   |T_(i,l)|=1.
Here T_(i,l) is the same based loop with the selected oriented occurrence replaced by the corresponding oriented three-edge detour around one of the six incident original faces. In particular T is independent of every free variable by (a)-(b). The original plaquette scalar trace equals Q_i dot T_(i,l) exactly, because the single-link staple is the unit maximizing value of that trace and the same orthogonal change has been applied to both link and staple. This holds for inverse occurrences as well. If the original loop is not a single elementary face, none of the six T need equal I.

Each T has a supplied filling of at most A_i+1 faces: the detour differs from the original occurrence by insertion of one elementary face or its inverse, conjugated to the base along the preceding path. This assertion is about word identities, not merely homology; replacing an edge e by an oriented alternative path c with the same endpoints inserts c e^-1 (or its inverse with the corresponding orientation) at that occurrence. The incident face is exactly that closed word up to orientation. Thus (1) gives ||sqrt(beta) Im T_(i,l)||_p<=C_p(A_i+1).

There is a sharper size-independent control on the field magnitude. For Delta_i=6-|S_i|>=0, pointwise in the actual full window,
    Delta_i <=6-Q_i dot S_i=sum_(l=1)^6 d_(p_(i,l)).
The left side is exterior measurable; the right side is the sum of the six actual incident face defects, not a sum of the filling area. Consequently
    ||Delta_i||_p <= C_p/beta,
    Pr(|S_i|<3)<=C_N beta^(-N)                          (2)
for any fixed finite p and N>0, by the original face moments and Markov. These constants do not grow with A_i. No arbitrary-exterior regularity is assumed.

Write u_i=sqrt(beta) Im Q_i and l_i=(sqrt(beta)/6)sum_l Im T_(i,l). The exact conditional mean mu_i=E[u_i|Z] is (sqrt(beta) r(H_i)/|S_i|) Im S_i on |S_i|>0, where H_i=beta |S_i| and r(H) is the mean scalar coordinate in tilted Haar aligned with its field. At zero field the mean is zero. On |S_i|>=3, Stage251's tilt tail gives 1-r(H_i)<=C/H_i. Therefore
    mu_i-l_i=(r(H_i)-|S_i|/6) (sqrt(beta) Im S_i)/|S_i|.
By (2), Holder, and the moment bounds of the T variables, its Lp norm on this good event is <=C_p(A_i+1)/beta. On the complement, conditional Jensen gives ||mu_i||_(2p)<=C_p A_i, and the same moment of l_i is <=C_p(A_i+1). Apply Holder and (2) with sufficiently large fixed N to get the same order. Thus on the actual exterior marginal
    ||mu_i-l_i||_p <= C_p (A_i+1)/beta.                 (3)
This extends the first-moment transport of Stage258 to general filled spacetime walks; the factor A_i+1 cannot be discarded in a growing hierarchy.

### 3. Actual slow-state determinant equation with area and time costs

Put D=det(u_1,u_2,u_3). It is a real gauge-invariant, center-even spacetime observable since all three loops have the same base. It vanishes when the three holonomies lie in a common commuting subgroup. Its L2 norm is <=C A_1 A_2 A_3 by (1) and Holder. Conditional independence gives E[D|Z]=det(mu_1,mu_2,mu_3) exactly. Trilinearity and (3), with fixed higher moments, imply
    || E[D|Z] - (1/216) sum_(l,m,n=1)^6 D_(lmn) ||_2
       <= (C/beta) prod_i (A_i+1),                     (4)
where D_(lmn) is the determinant of the three scaled imaginary detour holonomies. In particular this is a genuine conditional equation in the original interacting law, even though its resulting terms may not have private incidences. If an initial loop is an elementary face and its own face detour cancels it, the corresponding determinant terms are exactly zero, giving the 125-term formula of Stage258 when all three loops are such anchors.

Let f be any normalized physical stationary slice vector, with q=<f,(I-P)f> for the actual positive normalized physical transfer. The pairing with f_0 in the original path is meaningful for every spacetime D in the window. Since the endpoint slice f_s is Z-measurable,
    E[conjugate(f_s)(D-E[D|Z])]=0.
Stationarity and positivity give ||f_0-f_s||_2^2=2<f,(I-P^|s|)f><=2 |s| q, including s=0. Hence
    |E[conjugate(f_0)D] - (1/216) sum_(l,m,n) E[conjugate(f_0)D_(lmn)]|
       <= C prod_i(A_i+1) [sqrt(|s| q)+1/beta].          (5)
Use Cauchy-Schwarz for the difference between f_0 and f_s and the L2 norm of D-E[D|Z], then (4) and ||f_0||=1. The endpoint s can be chosen to keep the stated cost finite; no approximate Markov property for the loop hierarchy is assumed. For a physical band [r,1], q<=1-r. The estimate applies to actual slow-state matrix elements with spacetime support, not only to a conditional mean in a fixed exterior. It does NOT identify D_(lmn) with functions of a single physical slice. There is also no uniform control of the sum of errors over arbitrary repeated deformations without proving their area, time support and admissibility properties.

### 4. A conserved linearized curvature functional on the leading replacement hierarchy

We now test whether the small coefficient sum of Stage258 can become a strict contraction by allowing these filled loops and their detours as a closed class. This is a separate exact combinatorial test of the LEADING replacement, not an assertion about the actual interacting path or its eigenfunctions.

Work with finite closed lifted lattice walks on Z^4; on a finite periodic spatial lattice use zero-displacement lifts of the relevant filled walks and their detours. Filling words as in section 1 have zero lifted displacement. Detours preserve the displacement. Fix six imaginary quaternion vectors F_(mu,nu) for mu<nu, of length <=1, with F_(nu,mu)=-F_(mu,nu). Define a linear additive connection on the positive oriented links of the lifted lattice by
    a_mu(x)=sum_(nu<mu) x_nu F_(nu,mu).
For reversed edges use minus the value on the corresponding positive edge. Its additive oriented plaquette sum in the (mu,nu) plane is F_(mu,nu) with the forward mu, forward nu, backward mu, backward nu orientation when mu<nu; the other orientation gives minus. This is immediate from the forward differences of a_mu. Define the linearized curvature of a closed lifted word by
    L_F(ell)=sum_(oriented occurrences e of ell) a_e.
For each elementary face this is precisely its signed F. For a conjugated face the path to the face and its reversed path cancel in the additive sum. Thus for any supplied filling A,
    |L_F(ell)|<=A.                                     (6)
The value is also independent of changing the lift's starting point by a period, since a common coordinate shift changes each direction's a_mu by a constant and the total signed displacement in that direction is zero. This functional is purely combinatorial on lifted loops. There is no globally periodic affine SU(2) background with arbitrary constant noncommuting curvature being asserted.

For any selected occurrence e of any loop ell, let ell_l be its six possible single-plaquette detours. The exact additive identity is
    (1/6) sum_(l=1)^6 L_F(ell_l)=L_F(ell).              (7)
Indeed the six differences from the original occurrence are the six oriented plaquette fluxes attached to that oriented edge, with detour-minus-original orientation. For each of the three transverse directions the two adjacent faces have opposite signs for a constant additive curvature. They cancel in the sum. This reasoning does not depend on the shape, size or other occurrences of ell; it uses only the chosen occurrence and the flat additive geometry. In particular if ell is a spatial elementary plaquette, the face that cancels it contributes zero, but the other detours sum to SIX times its original L_F, not five times. There is a parallel face with doubled flux and the perpendicular pairs supply the compensating terms.

For a triple of based filled walks define the scalar functional
    Phi_F(ell_1,ell_2,ell_3)
       =det(L_F(ell_1),L_F(ell_2),L_F(ell_3)).
For any independent selection of one occurrence in each loop, denote by T the leading formal replacement, namely the sum of all 216 triples of independently detoured walks with weight 1/216. Null determinants can be omitted. This is the leading term of (5) whenever its private-incidence hypotheses are satisfied, but the present algebraic test does not require them. Trilinearity and (7) give the EXACT invariant
    Phi_F(T(ell_1,ell_2,ell_3))=Phi_F(ell_1,ell_2,ell_3). (8)
This statement applies separately to any choice of occurrences; convex averaging of such choices also preserves Phi_F.

Choose the three F vectors of the three original spatial anchor planes to be three mutually orthogonal imaginary unit vectors, all other F zero. The anchor triple has |Phi_F|=1. The use of three distinct colors here is important: a common commuting U(1) background would give zero determinant. This additive functional is the leading weak-field value of the scaled imaginary-loop determinant: for any fixed finite lifted support take U_e=exp(epsilon a_e), with inverse values on reversed links, and expand the finite word at epsilon=0. Its first-order imaginary coefficient is the sum of a_e, hence the determinant of the scaled imaginary coordinates converges to Phi_F as epsilon->0. The nonlinear compact connection need not solve the full Wilson equations. The test only concerns the leading transport and requires no claim about the probability of such configurations. It is not a counterexample to the quantum Yang-Mills gap.

### 5. No strict contraction in the natural area-controlled hierarchy

Make the area control precise. On formal loop-triple symbols choose the weight
    w(ell_1,ell_2,ell_3)=prod_i max(1,A_min(ell_i)),
where A_min is the minimum number of elementary face occurrences in a filling of the lifted word. It exists as a finite nonnegative integer for the class of filled words; no area-minimization algorithm is required. Backtracking null loops give zero determinant and may be dropped. On finite linear combinations of distinct symbols define the weighted l1 norm as the sum of absolute coefficients times their weights. Identify identical oriented words if desired. Equation (6) and the elementary determinant bound imply |Phi_F(x)|<=||x||_w. The three-anchor triple has weight one and absolute functional value one.

For a single detour A_min can increase by at most one by the word identity in section 2. Thus the raw replacement map on the full formal class, whenever defined by a choice of one occurrence for each non-null loop, is bounded in this weighted norm by eight, using (A+1)/A<=2 for A>=1 and the unit total coefficient weight. If only some admissible class is used, closure must be proved separately. The following conclusion is conditional only on such closure, not on any probability law: suppose a class containing the anchor triple is closed under the leading replacements, with a choice of occurrences at each triple, and T acts on its weighted completion. Then for the anchor vector x_0 with ||x_0||_w=1, by (8),
    ||T^n x_0||_w >= |Phi_F(T^n x_0)|=1,  n>=1.          (9)
In particular ||T||_w>=1 and its spectral radius is >=1, by the spectral radius formula for bounded operators. Even if one uses signed algebraic rearrangements or a quotient norm, the same obstruction holds whenever the linearized evaluation is well-defined and bounded in that norm and the replacement preserves it. More explicitly, on such a space a nonzero bounded invariant functional satisfies Phi_F T=Phi_F; a strict contraction would force Phi_F=0. No assertion is made for a norm that explicitly removes this conserved sector, or for a different genuinely nonperturbative effective transfer.

The 125/216 coefficient sum of Stage258 is therefore not a contraction in a class with this natural area control. For the anchor triple itself the conservation (8) even implies that at least one of its nonzero replacement triples has absolute Phi_F value >=216/125, since their number is at most 125 and the initial absolute value is one. The normalized bound for an elementary face does not extend unchanged to its two-face detours. This is a concrete quantitative obstruction, independent of whether the three private edges exist at every subsequent stage. It also distinguishes a loss of coefficient mass in a particular representation from a loss of physical spectral norm.

### 6. Research decision, provenance and limitations

Candidate incremental results: (1)-(5) extend actual stationary conditional determinant transport to filled spacetime triples with explicit area and temporal pairing cost under the precise private-incidence hypotheses; (7)-(9) identify a conserved linearized curvature functional and rule out strict contraction of this leading area-controlled closure. The existence of additive constant curvature and the elementary quaternion/conditional identities are standard, not claimed as new in isolation. Related literature checked on 2026-12-09: V. Kazakov and Z. Zheng, Bootstrap for finite N lattice Yang-Mills theory, JHEP 03 (2025) 099, https://doi.org/10.1007/JHEP03(2025)099; its abstract describes the finite-N SU(2) linear single-trace Makeenko-Migdal loop equations. Also the retrieved text of H. Shen et al., Makeenko-Migdal equations for lattice Yang-Mills-Higgs, https://doi.org/10.1515/ans-2023-0226, section 3.2.5, describes the standard plaquette deformation operation. The present conditional slow-state transport is not asserted equivalent to those full Schwinger-Dyson hierarchies. Only a limited related-work check was made; no theorem-by-theorem originality certification. Inherited Stages35,53,233,251,258 and the present estimates need independent review.

Decision: do not continue seeking a strict contraction of the bare leading determinant staple average in an area norm that retains the constant-curvature functional. It cannot provide such a contraction even if its domain were closed. A new mechanism must control the conserved sector through the genuinely interacting remainder or a different observable/scale construction. Equations (3)-(5) bound errors locally at order beta^-1 but provide neither a signed effective operator on that sector nor a uniform accumulation estimate over physical scales. They do not prove that the conserved linearized evaluation represents an actual slow state of the compact Wilson theory. No physical scale, infrared entrance, full spectral bridge, neutral weak gap, continuum reconstruction or all-group extension is established. All six global continuum gates remain open. No numerical tests, formal verification or independent proof verification were performed.

---

## YM-260 — First thermal/staple-dispersion correction and sign obstruction

Source: [PROOF-260.md](PROOF-260.md), commit `849bdba95fa239ac62418802dc4a8dfa88a0cbb7`, blob `e3d8f2a63e128f4a10d4232de2124dcece096b24`. **Candidate increment:** (4)-(10), stationary second-order multiplier remainder and explicit two-sign weak-field obstruction. **Prior art:** open; standard scalar asymptotics and Euclidean identities distinguished. **Independent proof review:** open.

## Stage 260 — first exact thermal/staple-dispersion correction and its sign obstruction

Baseline 6062c336deab9477160ca582d02faa15811a8bb2. Actual finite isotropic SU(2) Wilson theory on spatial tori with periods divisible by four, beta sufficiently large, stationary restored Euclidean path, bounded inherited entropy B_ent<=B0. After the invariant-functional obstruction of Stage259, compute the first correction to its leading private-incidence determinant transport, with a second-order remainder in the actual stationary law. The correction contains a negative thermal term and a positive staple-dispersion term of the same order. Construct two weak-field exterior families in the original Wilson geometry on which the correction has opposite signs, with nonzero determinant signal. This excludes uniform signed damping from this scalar correction alone, even at weak fields. The full nonlinear deformation of the loop words and their collective physical dynamics are not controlled. Independent correctness and priority reviews open.

### 1. Exact conditional multiplier and the two competing contributions

Retain the filled spacetime loop triples, private-incidence hypotheses, and original stationary window of Stage259 sections 1–3. For each of its three free oriented occurrences let Q_i be the original based loop holonomy. In the Q_i coordinate its exact conditional law is tilted normalized Haar with field beta S_i, S_i=sum_(l=1)^6 T_(i,l), where each T is a unit quaternion corresponding to an original plaquette detour and depends only on the revealed exterior Z. The three laws are independent given Z. Define

    epsilon=beta^(-1/2),
    Delta_i=6-|S_i|,
    L_i=(sqrt(beta)/6) sum_l Im T_(i,l),
    u_i=sqrt(beta) Im Q_i.

Let r(H) be the mean scalar coordinate under tilted Haar in the field direction, H>=0. In particular r(0)=0. The exact conditional mean is

    E[u_i|Z]=a_i L_i,
    a_i=6 r(beta |S_i|)/|S_i|.                           (1)

At |S_i|=0 use the continuous extension a_i=3 beta/2; in this case L_i=0. Indeed the scalar Haar integration-by-parts identity 3 r(H)=H E_H(1-x^2), also used in Stage220, gives r(H)/H<=1/3 and tends to 1/4 at zero (E_0 x^2=1/4). The factor is positive for beta>0 and bounded above by 2 beta, including at zero. These statements require no large-field approximation.

For clarity the thermal large-H expansion needed here is

    r(H)=1-3/(2H)+O(H^(-2)), H>=1,                     (2)

with an absolute constant. Give a direct proof from the exact normalized scalar density proportional to exp(H x) sqrt(1-x^2), -1<=x<=1. Set y=H(1-x). Its unnormalized density is proportional to exp(-y) sqrt(y) w_H(y), where w_H(y)=sqrt(1-y/(2H)) for 0<=y<=2H and zero otherwise. For all y>=0, 0<=1-w_H(y)<=y/(2H), using 1-sqrt(1-t)<=t on [0,1] and the trivial bound beyond 2H. The normalizer of the y law is bounded below uniformly for H>=1 by integrating on [0,1], where w_H>=1/sqrt(2). Its difference from Gamma(3/2) is O(H^-1), and the difference of its first unnormalized moment from Gamma(5/2) is also O(H^-1), by the displayed pointwise bound and the integrability of the gamma densities. The ratio is 3/2+O(H^-1) since Gamma(5/2)=(3/2) Gamma(3/2). Since x=1-y/H, (2) follows. This is the ordinary tilted-sphere asymptotic with a justified remainder, not a new special-function theorem.

On the event |S_i|>=3, inserting (2) into (1) and using 0<=Delta_i<=3 gives

    a_i=1+Delta_i/6-1/(4 beta)+e_i,
    |e_i|<=C [Delta_i^2+Delta_i/beta+beta^(-2)].         (3)

For example 6/(6-Delta)=1+Delta/6+O(Delta^2) and the first thermal correction is -9/[beta(6-Delta)^2], which equals -1/(4 beta)+O(Delta/beta) on this interval. The error in (2), after multiplication by 6/|S_i|, is O(beta^-2). No sign assumption on Delta is made.

Stage259 gives the sharper local magnitude bound independent of the filled area:

    0<=Delta_i<=sum_(six incident original faces p) d_p.

At bounded B_ent the inherited Stage53 stationary original-face moments (including temporal faces as in Stage233) give ||Delta_i||_p<=C_p/beta for every fixed finite p>=1. The probability of |S_i|<3 is therefore <=C_N beta^-N for every fixed N>0 by taking an adequately high fixed moment. On this complement use 0<=a_i<=2 beta, Delta_i<=6 and Holder, or simply the deterministic O(beta) bound times Pr(complement)^(1/p). Choosing N>=3p proves the following actual stationary exterior estimates, uniform in location, volume, and the areas of the three filled loops:

    ||a_i-1||_p<=C_p/beta,
    ||a_i-1-Delta_i/6+1/(4 beta)||_p<=C_p/beta^2.        (4)

The field-magnitude dependence is unaffected by changing the loop coordinate, because its staple sum is an orthogonal image of the original link staple sum. Thus the absence of an area factor in (4) is meaningful. This is a fixed-p estimate, not a uniform bound on all exteriors or on all p.

### 2. Staple dispersion and the actual second-order transport equation

For six unit quaternions T_l the exact Euclidean identity is

    sum_(l<k) |T_l-T_k|^2=36-|sum_l T_l|^2
                         =Delta(12-Delta).             (5)

It follows by expanding the sum of the 15 squared distances. Thus Delta=(1/12) sum_(l<k)|T_l-T_k|^2+Delta^2/12. The second term is O(beta^-2) in every fixed Lp in the original stationary exterior by (4)'s input. Define the real exterior variable

    V_beta=(beta/72) sum_(i=1)^3 sum_(l<k)
                       |T_(i,l)-T_(i,k)|^2 -3/4.

It is gauge invariant and center even: the T are based filled loop holonomies and simultaneous conjugation preserves their distances. Its fixed moments are uniformly bounded, using (5) and the Delta moments. Since product expansion of three a_i with (4) and Holder controls every cross term of at least second order, we obtain

    ||prod_i a_i -1-beta^-1 V_beta||_p
                                     <=C_p/beta^2.     (6)

The negative constant -3/4 is thermal, one -1/4 from each tilted Haar variable; the other part of V_beta is nonnegative staple dispersion. Equation (6) is a signed first correction with an actual second-order norm remainder, not a bound of one unspecified sign.

Write D=det(u_1,u_2,u_3) and

    R(Z)=det(L_1,L_2,L_3)
        = (1/216) sum_(l,m,n=1)^6
            det(sqrt(beta) Im T_(1,l),
                sqrt(beta) Im T_(2,m),
                sqrt(beta) Im T_(3,n)).

As in Stage259, zero terms can be omitted. Conditional independence and trilinearity give the EXACT identity E[D|Z]=(prod_i a_i) R(Z). By the filled-loop moment bound of Stage259, ||R||_p<=C_p prod_i(A_i+1) for every fixed p. Multiplying (6) by R and applying Holder proves

    ||E[D|Z]-R-beta^-1 V_beta R||_2
                         <= C beta^-2 prod_i(A_i+1).   (7)

This is one order stronger than the O(beta^-1) unspecified remainder in Stage259 for the scalar conditional multiplier. The leading R already contains exact NONLINEAR detour holonomies; replacing them by additive fluxes is not part of (7). In particular (7) does not give the total second-order expansion of every detoured word in a background gauge potential.

For any normalized physical stationary slice vector f, set q=<f,(I-P)f> with the actual positive normalized physical transfer. The revealed exterior contains the full endpoint physical orbit at time s<=0 of the finite window, since the free spatial variables are strictly interior. As in Stage259, ||f_0-f_s||_2<=sqrt(2 |s| q), and conditional orthogonality annihilates f_s against D-E[D|Z]. Hence

    |E[conj(f_0)D]-E[conj(f_0)R]
                    -beta^-1 E[conj(f_0)V_beta R]|
       <= C prod_i(A_i+1) [sqrt(|s|q)+beta^-2].          (8)

This is a genuine physical matrix-element equation on the restored path, including the first explicitly signed correction to conditional transport. It holds for every specified admissible triple, without selecting f based on the exterior. It does NOT imply a favorable sign for the last matrix element, even if a pointwise sign of V_beta were known, since f and R can be signed. For a physical band [r,1], q<=1-r. The usual limitations on growing area, time support, and closure from Stage259 remain.

### 3. Both signs occur on genuine weak-field Wilson exteriors with nonzero determinant

We next show the sign of the exact scalar correction in (6) is not uniformly negative even on very small original face deviations. This test is deterministic in the original exterior variables, not a statement that these configurations have a volume-independent probability in the vacuum.

Use the original Stage241 triple of three spatial elementary anchor faces at a common root o in planes (1,2), (1,3), (2,3) and its three private edges. The three private edges are in directions 1,3,2 respectively. Use spatial periods >=8 divisible by four and the restored window [-1,1]. All link variables needed by the triple and its six-staple detours lie in a bounded lifted neighborhood of the root, so assign the following values to all its REVEALED links using a consistent local coordinate lift. Other exterior links can be assigned arbitrarily. For a real c>0 let F_(12)=c i, F_(13)=c j, F_(23)=c k in the imaginary quaternion basis, and F_(0,j)=0 for temporal directions, extending antisymmetrically. On lifted positive links define the additive connection

    a_mu(x)=sum_(nu<mu) x_nu F_(nu,mu),

where x is measured relative to the root and 0 denotes time. On the finite local exterior set assign U_e=exp(epsilon a_e), using the inverse for reversed orientation. There is no global periodic affine background asserted; the local lift exists for this finite support and the chosen periods. These are allowed exterior values for the exact original finite-window conditional law. The omitted private links are not prescribed in evaluating its conditional mean.

For a fixed word in this finite neighborhood the first scaled imaginary coefficient is its additive oriented sum, by the finite product expansion of the quaternion exponentials. Its errors are O_c(epsilon) in scaled coordinates, uniformly over this fixed finite list. As in Stage259, for an anchor in plane p and a selected occurrence in direction mu, the six detours have first scaled imaginary coefficients

    t_l=F_p+v_l,   {v_l:l=1,...,6}={+F_(mu,nu),-F_(mu,nu):nu!=mu},

up to the common appropriate oriented sign convention; reversal of a selected edge changes the signs in pairs and not the multiset. The six v_l sum to zero. This also covers the cancelling detour of the anchor itself, whose first coefficient is zero. Consequently L_i tends to the corresponding F_p and R tends to det(c i,c j,c k)=c^3 with the stated ordered anchors. Each private spatial direction has precisely two nonzero transverse spatial flux vectors of magnitude c and zero temporal flux. Thus

    sum_l |v_l|^2=4 c^2,
    sum_(l<k)|v_l-v_k|^2=6 sum_l |v_l|^2=24 c^2

for each anchor. For the actual detour holonomies,

    beta sum_(l<k)|T_(i,l)-T_(i,k)|^2
                            =24 c^2+O_c(beta^(-1/2)).

This follows from T_l=I+epsilon t_l+O_c(epsilon^2) in ambient real quaternion coordinates, including its scalar coordinate. All six T are near I. By (5), Delta_i=O_c(beta^-1); the pointwise expansion (3) and elementary multiplication therefore give

    prod_i a_i
        =1+beta^-1(c^2-3/4)+O_c(beta^(-3/2)).           (9)

In particular choose c=1/2: the first coefficient is -1/2 and R tends to 1/8. Choose c=1: the first coefficient is +1/4 and R tends to 1. For all sufficiently large beta the exact predictable determinant has respectively smaller and larger magnitude than the leading exact detour average R, with strict inequalities:

    c=1/2: |E[D|Z]|<|R(Z)|,
    c=1:   |E[D|Z]|>|R(Z)|.                             (10)

The choice c is fixed as beta grows. Every prescribed local retained link approaches identity, and all affected detour loops have deviations of order beta^-1/2. Thus this sign reversal does not rely on frustrated, macroscopic-angle exteriors. The exterior assignments do not require a fictitious set of independently prescribed six staples: they come from one common assignment to the actual revealed link variables, so all overlap and plaquette consistency constraints are respected.

At fixed finite beta and spatial volume, the original restored finite-window measure has a strictly positive continuous density relative to product Haar, including the actual positive outer vacuum factors. Integrating out the three private variables preserves strict positivity. The detour holonomies, the multiplier with its continuous extension, and R depend continuously on the revealed links. Each strict inequality of (10) therefore holds on an open neighborhood of positive ACTUAL exterior probability at that cutoff. This excludes an almost-everywhere bound of the form prod_i a_i<=1 (or <=1-c_0/beta for c_0>0) uniformly on the full actual exterior, even if attention is restricted to this class of prescribed local weak-field neighborhoods. Neighborhood size and probability can depend on beta; we do not assert a uniform lower probability, a typical sign, or a signed integrated physical matrix element.

### 4. What is ruled out and what remains

Stage259's conserved functional applied to the leading replacement of additive curvatures; equations (7)-(9) compute the next correction arising specifically from the exact tilted-Haar conditional multiplier. The leading determinant R itself involves nonlinear loop holonomies. Their higher-order word expansions, and the possible coupling to other sectors or repeated changes of geometry, are not included in the scalar coefficient c^2-3/4. Consequently it would be incorrect to infer the sign of the full nonlinear drift of the Stage259 conserved functional from (9).

In particular, there are three distinct mathematical questions:
* Uniform pointwise attenuation of the scalar multiplier. This is false, by (10).
* A signed estimate for the actual matrix element of V_beta R in (8) on the true neutral low-energy states. This remains open; local moment bounds alone do not control its sign or its collective spatial covariance.
* An independent scale-dependent effective operator on the conserved linearized sector, including the nonlinear geometry of all detour words and accumulation of corrections. This remains open as well. A finite-order correction of size beta^-1 cannot simply be identified with the exponentially small physical scale expected from asymptotic freedom.

The candidate incremental results are (4)-(8), an actual stationary second-order remainder for the conditional determinant hierarchy with a specific thermal-versus-dispersion insertion, and (9)-(10), an explicit two-sign weak-field obstruction realized on one consistent original-Wilson exterior per test. The scalar tilted-sphere asymptotic, Euclidean dispersion identity and expansion of a finite holonomy word are standard; no originality claim is made for those ingredients. No new literature search or priority certification was performed. The inherited Stages35,53,233,251,258,259 and these arguments require independent review.

Next meaningful acceptance target: control the actual slow-state matrix elements of the signed dispersion insertion together with the nonlinear detour-word geometry, or change direction to an independent infrared mechanism. Do not iterate the leading area hierarchy or assume pointwise attenuation of the exact conditional multiplier. All six global continuum gates remain open. No numerical tests, formal verification, independent proof review, or mass-gap theorem claimed.

---

## YM-261 — Coherent four-edge variation and positive averaged dispersion correction

Source: [PROOF-261.md](PROOF-261.md), commit `8b00d4be000df868fa4e20fac6a5457e14408b2c`, blob `4f4bc28248b6b0459213ef7941b827ce6cdc5e5d`. **Candidate increment:** (1)-(5), (6)-(13), enhanced plaquette lower and its band-weighted sign consequence. **Prior art:** open; standard Haar integration by parts and known loop-equation frameworks distinguished. **Independent proof review:** open.

## Stage 261 — coherent four-edge integration by parts and positive averaged staple-dispersion correction

Baseline 4143aeebbe4635d997249e8966edd9c9af554843. Actual isotropic finite spatial SU(2) Wilson theory with stationary restored Euclidean path, spatial periods divisible by four, beta>=8 and bounded inherited entropy B_ent<=B0. In response to Stage260, determine the sign of its scalar conditional multiplier correction after averaging in the actual vacuum and with the squared amplitude of any sufficiently low physical band state. Establish a new coherent four-edge integration-by-parts lower on original plaquette defects, including a weighted version. Combine this with the exact six-staple conditional energy identity to show that the dispersion correction dominates the thermal attenuation in those averaged weights. This is not the sign of the signed off-diagonal matrix element in the determinant transport, and is not a mass-gap estimate. Independent correctness and priority reviews open.

### 1. A four-edge coherent variation of one original plaquette

Use the restored stationary finite-window law of Stage35 on a window containing a prescribed original spacetime elementary face p. Extend the window so that every spatial link of p is strictly interior in time. Its four oriented link variables q_1,...,q_4 are distinct. Negative orientation means the inverse of the positive variable; Haar on that coordinate is unchanged under inversion. Write Q=q_1 q_2 q_3 q_4 for the based plaquette holonomy, s_p=Re Q and d_p=1-s_p. Let S be the sum of original plaquette defects with coefficient one on interior spatial faces and original temporal faces; boundary-only factors are fixed under the variations below. The outer vacuum factors and spatial half weights are independent of every varied link. The actual density as a function of these variables is proportional to exp(-beta S) relative to product Haar.

For a fixed unit imaginary quaternion X put P_i=q_1...q_(i-1), P_1=I. On the i-th oriented coordinate define the left vector field with generator P_i^(-1) X P_i, and let D_X be the sum of the four fields. In positive-edge coordinates an inverse occurrence simply converts this field to a right-invariant derivative with the appropriate minus sign. Each field has zero divergence with respect to its own Haar variable because its generator depends only on preceding, distinct coordinates, never on its own. Their sum has zero product-Haar divergence. The coefficients are smooth on the compact group.

For each i, D_X q_i=P_i^(-1) X P_i q_i. Differentiating a product of the first i-1 factors, the contributions from its i-1 varied positions are all X P_i. Hence D_X P_i=(i-1) X P_i, and in particular
    D_X(P_i^(-1) X P_i)=0.
The chosen generators are therefore constant ALONG the simultaneous flow, even though they are not constant as functions of the configuration. This also follows from the explicit flow q_i(t)=exp(t P_i(0)^(-1) X P_i(0)) q_i(0), whose prefix products are exp((i-1)t X) P_i(0). It follows exactly that
    D_X Q=4 X Q,      D_X^2 Q=-16 Q.                    (1)
Every individual varied oriented quaternion, and its inverse, has second derivative equal to minus itself along this flow. This is crucial: replacing the adapted fields by independent variations without controlling their coefficient derivatives would not justify the next energy estimate.

On the specified tori, any distinct elementary face shares at most one edge with p; the periods at least four avoid the two-site periodic exceptions. At most twenty other original faces meet the four chosen edges (each of the four edges has five other incident faces). Each such face contains precisely one varying link, possibly in inverse orientation. Its scalar trace therefore has second derivative equal to minus that scalar trace. The chosen face has the factor sixteen in (1). All affected faces have coefficient one, since varied spatial links are interior, and any temporal link has only original temporal incident faces. Thus, pointwise,
    D_X^2 S =16 s_p+sum_(other faces meeting p) s_(p')
               <=36.                                   (2)
There is no small-field approximation, correlation assumption, or dependence on spatial volume in this bound. This is not a claim that the full action has positive Hessian in all directions; only an upper bound is needed.

### 2. A strengthened original plaquette defect lower, including weighted states

Let G>=0 be any integrable random weight of mean one in the original window law, depending only on the complement of the four varied links. Write E_G for expectation with this weight. The following integrations by parts remain valid with G even if it is merely measurable, by holding its variables fixed and integrating the smooth compact four-link fibers. The endpoint vacuum factors are fixed as described above. For a smooth real F of the varied links,
    E_G D_X F = beta E_G(F D_X S),
    beta E_G (D_X S)^2 = E_G D_X^2 S <=36.              (3)
The second equality follows by taking F=D_X S in the first. All integrands are bounded at fixed beta and geometry, so the weighted integrals exist. These identities use the actual stationary finite-window density, not a cyclic temporal-gauge substitute.

Set F_X=Im Q dot X. By (1), D_X F_X=4 Re Q: the imaginary cross product of X with Im Q is perpendicular to X. Weighted Cauchy-Schwarz in (3) gives
    16 (E_G s_p)^2 <=36 beta E_G F_X^2.
Sum over the three imaginary unit basis vectors, using the same weight G for all three. This gives
    beta E_G |Im Q|^2 >= (4/3)(E_G s_p)^2.
Since |Im Q|^2=(1-s_p)(1+s_p)<=2 d_p, we conclude
    beta E_G d_p >= (2/3)(1-E_G d_p)^2.                (4)

This is an exact inequality at finite beta for every such exterior weight. For G=1 it holds on any original spatial or temporal face of the actual stationary path. In particular with the inherited bounded-entropy Stage53 first-moment upper E d_p<=C0/beta, C0=(768 B0+32)/7, it gives
    beta E d_p >= 2/3 - (4 C0)/(3 beta).                (5)
This improves the single-link lower of Stage220, whose asymptotic coefficient was 1/4. It does not assert that 2/3 is sharp or compute the actual plaquette asymptotic. It is an estimate on a microscopic local action, not an independently set physical length or spectral energy.

### 3. Actual band weights at neighboring times

For the specific Stage260 anchor triple in the central spatial slice, use the larger original restored window [-2,2]. Its three private links are at time zero. All six incident original faces of each private link have their spatial edge variables at times -1,0,1. Thus the four-link variation of section 1 for any such face leaves the whole spatial slice at time -2 fixed. Let f be any normalized physical stationary orbit function in the spectral band E_r=1_[r,1](P), 1/2<=r<=1, where P is the actual positive normalized physical transfer. Define
    q=<f,(I-P)f>,   f_j=f(X_j),   G_j=|f_j|^2.
The norm of f_j in path L2 is one. G_-2 is an admissible weight of mean one for every four-edge estimate on the eighteen incident faces, and also for the private single-link conditional integrations used below. In particular no derivative of f is required. The function can be complex, centered or not, and need not be an individual eigenvector.

Here are the weighted upper moments needed to transfer (4). For any of these prescribed original faces p and k=1,2 we have
    E[G_s d_p^k] <= C_k (beta^(-k)+q),  s=-2 or 0.      (6)
The constants depend only on B0,k and the fixed time-window size. To justify this, for spatial p at time t use Stage61's actual band exponential moment for beta d_p, with r>=1/2. Integration of the resulting exponential tail gives E[G_t d_p^k]<=C_k beta^(-k). For a temporal face on a bond with endpoint t use Stage233's symmetric bond-event insertion estimate with repeated-history budget p_u=min(1,exp(C_ent-alpha u)), where C_ent=12 B_ent+1 and alpha=7 beta/64. It gives E[G_t 1_(d_p>=u)]<=p_u+q. Integrate against k u^(k-1) on [0,2] to obtain E[G_t d_p^k]<=C_k beta^(-k)+2^k q. The required probability estimates are inherited results for the actual stationary path and remain subject to independent review. There is no assumption of independence of the various original faces.

Finally transfer from t to s using |f_s|^2<=2|f_t|^2+2|f_s-f_t|^2 and d_p<=2. Stationarity, positivity of P, and the spectral inequality 1-lambda^n<=n(1-lambda) give
    E|f_s-f_t|^2=2<f,(I-P^|s-t|)f><=2 |s-t| q.
All time differences used here are at most three. This proves (6). Inserting its k=1 case into (4) with G=G_-2, and using (1-x)^2>=1-2x for all real x, proves uniformly over these faces
    beta E[G_-2 d_p] >= 2/3-C(beta^(-1)+q).              (7)
Notice the difference between this lower and simply substituting a vacuum defect average for the state-weighted average. The lower is obtained by integration by parts with a weight outside the varied links. The upper uses only the actual inherited band estimates and the physical temporal increment.

### 4. A six-staple energy identity and positive mean of the Stage260 correction

At one of the three private links use the anchored loop coordinate Q and the six original unit-quaternion staples T_l of Stage260, with S_Q=sum_l T_l and Delta=6-|S_Q|. These are functions of the original restored variables; Delta and all staples are independent of the private variables in the corresponding conditional fiber. For the six original incident defects,
    sum_(l=1)^6 d_(p_l)=6-Q dot S_Q.
Their exact conditional expectation over the private variables, with original tilted Haar law, is
    E[sum_l d_(p_l)|Z] = Delta+|S_Q|[1-r(beta |S_Q|)], (8)
where r(H) is the tilted scalar mean, r(0)=0. Here Z can include the enlarged exterior [-2,2] of all three private variables; their original conditional laws remain the same because the added variables do not enter their affected faces. G_-2 is Z-measurable. At zero field the second term is zero, so (8) needs no division by |S_Q|.

For H>=1, Stage260's proved elementary expansion gives H(1-r(H))=3/2+O(H^-1). It also gives a uniform finite upper on H(1-r(H)) on H>=1; for 0<=H<=1 use 0<=r<=1. Since 0<=Delta<=sum_l d_(p_l) pointwise and there are six faces, (6) gives
    E[G_s Delta^k]<=C_k(beta^(-k)+q), k=1,2, s=-2,0.
On |S_Q|>=3 the thermal term beta |S_Q|(1-r(beta|S_Q|)) is 3/2+O(beta^-1); on the complement it is bounded and the G_-2-weighted probability is <=E[G_-2 Delta^2]/9. We conclude
    |E[G_-2 beta |S_Q|(1-r(beta|S_Q|))]-3/2|
         <=C(beta^-1+q).
No field cutoff or unweighted replacement of the true conditional mean has been made.

Multiply (8) by beta G_-2 and average. Using (7) for ALL six faces,
    beta E[G_-2 Delta] >= 5/2-C(beta^-1+q).              (9)
Here the constant 5/2 is 6*(2/3)-3/2. It arises from the enhanced coherent plaquette lower and the exact local thermal contribution, rather than a guessed equipartition of the whole gauge field.

Recall the actual Stage260 correction for the triple of private links,
    V_beta=(beta/72) sum_(i=1)^3 sum_(l<k)
                        |T_(i,l)-T_(i,k)|^2 -3/4
          =(beta/6) sum_i Delta_i
                          -(beta/72) sum_i Delta_i^2 -3/4.            (10)
The second equality is the exact six-vector dispersion identity of Stage260. Using (9) for each private link and the k=2 bound (6) gives
    E[G_-2 V_beta] >= 1/2-C(beta^-1+beta q).              (11)
Indeed the positive leading contribution is (1/6)*3*(5/2)=5/4, and subtracting the thermal 3/4 leaves 1/2. The beta Delta_i^2 term is bounded above by C(beta^-1+beta q). This is an averaged sign on the actual original Wilson path, not a pointwise assertion at every exterior.

To transfer (11) to the central physical slice weight, use the uniform weighted second-moment bound
    E[G_s V_beta^2]<=C(1+beta^2 q), s=-2,0.
It follows from (10), Delta_i^2 moments (6), and 0<=Delta_i<=6 (or the upper on the sum of squared distances). Then
    |E[(G_0-G_-2)V_beta]|
       <= ||f_0-f_-2||_2 (||V_beta f_0||_2+||V_beta f_-2||_2)
       <= C(sqrt(q)+beta q)
       <= C'(beta^-1+beta q),
using 2 sqrt(q)<=beta^-1+beta q. Thus the main actual band-weighted sign estimate is
    E[|f(X_0)|^2 V_beta] >= 1/2-C(beta^-1+beta q).        (12)
It holds for every normalized band superposition under the stated assumptions, uniformly in spatial volume and beta above a sufficient threshold. It holds in particular in the neutral sector. If beta(1-r) tends to zero and B_ent remains bounded, its lower limit is at least 1/2, even if the band has additional light states. For the true stationary vacuum f=1, q=0, we obtain the simpler unconditional estimate
    E V_beta >= 1/2-C/beta.                              (13)
Hence the negative thermal correction is not dominant even after averaging in the actual Wilson vacuum. The constants are conservative; the exact limiting value of E V_beta is not derived.

### 5. What this sign resolves, and what it does not resolve

The preceding result directly answers a restricted version of the Stage260 sign question: for the real multiplication variable V_beta, its expectation against the vacuum or squared amplitudes of sufficiently slow physical states is positive at large beta under bounded inherited entropy. This uses all four edges coherently, not the weaker single-link bound, and requires no approximation of the true vacuum by a Gaussian. In particular a proposed universal negative expectation of this scalar correction on the low band is false.

However the actual Stage260 determinant hierarchy contains the SIGNED pairing E[conj(f_0) V_beta R(Z)], where R is the trilinear detour average. This is neither E[|f_0|^2 V_beta] nor E V_beta times E[conj(f_0) R]. The latter factorization has no justification. Even in the vacuum, the positivity of (13) does not determine the sign of a product with R. Equation (12) also does not determine the sign of the fully nonlinear word-geometry correction or its cumulative effect on the conserved additive-curvature functional of Stage259. The cutoff-scale correction is of order beta^-1 in the multiplier expansion; it is not itself a mass in physical units.

We therefore do not deduce attenuation or amplification of the actual neutral transfer spectrum from (12). A new collective estimate would need to control the correlation of the correction with the signed loop amplitudes, including their evolving geometry, or use a genuinely different spectral mechanism. The present result rules out using negative thermal dominance as an independent closure of the previous leading hierarchy. It supplies no mass-gap lower or counterexample to the Yang-Mills conjecture.

### 6. Provenance and review

Candidate incremental results: (1)-(5), the explicit synchronized four-edge divergence-free variation and enhanced actual plaquette lower; (6)-(13), its application to band-weighted staple-dispersion sign. Haar integration by parts, Cauchy-Schwarz, and scalar tilted-sphere moment identities are standard mathematical tools, and no originality is claimed for them. A limited related-work search on 2026-12-09 found Direct and indirect loop equations in lattice Yang-Mills theory, JHEP 04 (2026) 107, DOI https://doi.org/10.1007/JHEP04(2026)107, whose abstract describes plaquette-cut and subloop-cut constructions for SU(2) loop equations; also Makeenko–Migdal equations for lattice Yang–Mills–Higgs, DOI https://doi.org/10.1515/ans-2023-0226. These establish relevant existing loop-equation frameworks, not priority or absence of the particular inequality here. Only bibliographic and excerpt search was performed, no theorem-by-theorem originality review. Inherited Stages35,53,61,220,233,251,259,260 and the present argument require independent review.

All six continuum gates remain open: independent physical scale, infrared entrance, full spectral bridge, neutral weak gap, continuum reconstruction, and all-group construction. No numerical Wilson integration, numerical tests, formal verification or independent proof verification were performed. No mass-gap theorem claimed.

---

## YM-FIBRE-CRITICAL — All nonflat twisted fibre critical points are strict saddles

Source: [TWISTED-FIBRE-CRITICAL-CLASSIFICATION.md](TWISTED-FIBRE-CRITICAL-CLASSIFICATION.md), commit `4385e5570ffcce96fec7f6f547b282920c087604`, blob `0bb3f4ccdab8fbfb769d86e19e70b0aadaf8fff5`. **Candidate increment:** global strict-saddle classification (2)-(7) using winding and plaquette coordinates; fixed-cutoff probability consequence (8)-(9). **Prior art:** open; standard group identities and saddle-avoidance ingredients distinguished. **Independent proof review:** open.

## Magnetic twisted fibre flow: all nonflat critical points are strict saddles

Baseline c5caa89ea03c5bb493ba78a782de64dff25bd62c, 2026-12-09.
This follows the concurrently committed exact reducibility threshold and nonlinear basin theorem on the two-dimensional magnetic fibre. We prove a global finite-lattice classification of second-order critical points, rather than a local weak-field estimate. For the fibre-only flow, this yields almost-sure entry from arbitrary original Wilson initial data into the previously established flat relaxation basin at every fixed cutoff. No bound on the entry time in the joint refinement limit is proved. In particular this is not a classification of the full three-dimensional action, a physical mass gap, or a closure of the old six gates.

### 1. Exact global coordinates after a tree gauge

Consider the periodic N-by-N square fibre, N>=4, with one negative plaquette sign sigma_p at (N-1,N-1). The action is S=sum_p(1-Re Q_p), where Q_p is the oriented plaquette product multiplied by sigma_p. There are n=N^2 faces. The time normalization of the gradient flow has no beta factor.

Gauge-fix a tree consisting of all horizontal nonwrapping edges in every row and the nonwrapping vertical edges of column zero. This is a spanning tree: it has N(N-1)+(N-1)=n-1 edges and joins every vertex to (0,0). After gauge fixing, denote the horizontal wrap of row j by A_j, and the column-zero vertical wrap by B. The two based winding holonomies at (0,0) are A=A_0 and B. Denote the vertical links by V_{i,j}, so V_{0,j}=I for j<N-1 and V_{0,N-1}=B. Let P_{i,j}=sigma_{i,j} Q_{i,j} denote the uncorrected plaquette.

For i<N-1 the exact plaquette equation reads
    V_{i+1,j}=P_{i,j} V_{i,j}.
Put R_j=P_{N-1,j} ... P_{0,j}, ordered with decreasing first coordinate. The wrapping plaquette gives
    A_{j+1}=V_{0,j}^{-1} R_j^{-1} A_j V_{0,j}.
Periodicity of A_j therefore gives
    R_0 R_1 ... R_{N-1}= A B A^{-1} B^{-1}=C.
Equivalently, writing Q_1,...,Q_n in the order of this product,
    Q_1 ... Q_n = -C.                                  (1)

Conversely arbitrary A,B,Q_1,...,Q_{n-1} in SU(2) determine Q_n=(Q_1...Q_{n-1})^{-1}(-C). The preceding recursions determine every non-tree link and obey the periodic closing equation. All formulas are smooth group multiplications or inversions, so this is a global smooth parametrization of the tree-fixed configurations, with no division by curvature or winding angles. The remaining common root gauge need not be fixed. In particular EVERY smooth curve in these parameters is a smooth curve of legitimate fine link configurations. At a critical point the second derivative of S along such a curve equals its intrinsic Hessian quadratic form on the initial tangent, regardless of curve acceleration. An original configuration can be moved into the tree gauge by a fixed gauge transformation, which is an isometry of the action and its Hessian.

### 2. Necessary critical-point structure

Write F_{i,j}=Im Q_{i,j}. The preceding fibre flow result establishes the exact two-dimensional Wilson gradient identities, in left tangent coordinates:
    grad_1 S(x)=F(x)-Ad_(U_2(x-e_2)^(-1))F(x-e_2),
    grad_2 S(x)=Ad_(U_1(x-e_1)^(-1))F(x-e_1)-F(x).
The central signs commute with the transports, so these hold in the twisted case as well.

At any critical point F is a covariantly constant adjoint site field. In the tree gauge it is the SAME imaginary quaternion F at every site because all tree links are identity and the tree connects all vertices. If F is nonzero, every link, including both windings A,B, commutes with F. In particular C=I and (1) gives product Q_i=-I. Every Q_i has imaginary part F, although its scalar coordinate may have either sign. No small-curvature or convex-chamber assumption is used.

If F=0, every corrected plaquette is central, Q_i=+I or -I. Equation (1) still holds, with C central but not necessarily identity. The case of every Q_i=+I is exactly S=0. We now show every other critical configuration, including those with F nonzero, has a strictly negative Hessian direction.

### 3. Central nonflat configurations are strict saddles

Suppose F=0 and some Q_j=-I. Fix A,B and a unit imaginary X. Use curves
    Q_i(t)=exp(t c_i X) Q_i,
    c_j=1, c_i=-1/(n-1) for i!=j.
Because the original Q_i are central and the sum of c_i is zero, their ordered product is constant, so (1) holds exactly at all t. This defines a legitimate smooth link curve by section 1. The action second derivative is
    S''(0)=sum_i Re(Q_i) c_i^2
             <= -1+1/(n-1)<0.                         (2)
This excludes any nonflat central critical point from the second-order minima, irrespective of how many negative faces there are or whether C=I or -I. It also covers configurations with an isolated negative corrected face.

### 4. Noncentral critical points with a noncentral winding

Suppose F!=0 and at least one of A,B is noncentral. All Q_i,A,B commute with F, and C=I. Consider the smooth curve of configurations with A,B unchanged and every Q_i conjugated by the same quaternion g(t)=exp(tX):
    Q_i(t)=g(t) Q_i g(t)^(-1).
Their product remains -I, so it obeys (1). Their scalar traces are unchanged, so S is constant on this curve. Write v for its tangent at t=0. As the original point is critical,
    Hess S(v,v)=0.                                      (3)

We show that there exists another tangent w with Hess S(v,w)!=0. For clarity compute the differential with respect to a winding alone at points of this constant-action curve, holding Q_1,...,Q_{n-1} fixed in the coordinates of section 1. Let A(s)=exp(sY) A, B unchanged. At the commuting A,B the first-order derivative of C, left-trivialized at C=I, is
    c'_A=Y-Ad_B Y.
For B(s)=exp(sY)B, A unchanged, it is
    c'_B=Ad_A Y-Y.
These follow directly by differentiating the four-factor commutator. Both directions are independent of t on the constant-action curve, since A,B are held fixed. On varying only the winding, the dependent plaquette changes as Q_n(t,s)=Q_n(t) C(s), because the unvaried product of the other corrected plaquettes times Q_n(t) is -I. Therefore
    partial_s S(t,0)=Im Q_n(t) dot c'
                  =Ad_(g(t)) F dot c'.                (4)

If B is noncentral, I-Ad_B has range equal to F^perp in the imaginary quaternion space: B is in the common U(1) about F and its adjoint is a nonidentity rotation of that plane. If B is central but A noncentral, the same statement holds for Ad_A-I. Choose X perpendicular to F and nonzero. Its commutator [X,F]=2 X cross F is a nonzero vector in F^perp. Choose Y so the relevant c' equals [X,F]. This is possible by the range statement. Differentiate (4) at zero to obtain
    partial_t partial_s S(0,0)=|[X,F]|^2>0.              (5)
At the original critical point the mixed derivative is exactly Hess S(v,w) for the corresponding wind tangent w, since the connection/acceleration correction multiplies the zero first differential. Equations (3)-(5) exclude a positive semidefinite Hessian: a positive semidefinite real symmetric form annihilates all cross pairings with a vector of zero quadratic form. Equivalently take v plus a sufficiently small multiple of w with the opposite sign, obtaining a strictly negative quadratic value.

No positivity or invertibility of a reduced Hessian, spectral assumption on the winding, or arbitrary-background Poincare estimate was used. The result remains valid if a winding is very close to a central value; the construction does not assert a uniform negative eigenvalue bound in that limit.

### 5. Noncentral critical points with two central windings

It remains to consider F!=0 and A,B both central. Vary both winds:
    A(t)=exp(tX) A, B(t)=exp(tY) B,
and keep Q_1,...,Q_{n-1} fixed. Their commutator satisfies
    C(t)=I+t^2[X,Y]+O(t^3).
This is the ordinary finite quaternion product expansion; central factors cancel exactly. Again Q_n(t)=Q_n C(t). Hence only the last corrected plaquette contributes to the action difference and
    S''(0)=2 F dot [X,Y].
Choose orthogonal unit imaginary X,Y with X cross Y=-F/|F|. Then
    S''(0)=-4 |F|<0.                                  (6)
The curve is smooth in exact fine coordinates. Although the dependent plaquette has no first-order change, the windings have nonzero tangents, and the second-order relation (1) is precisely what makes the variation negative. The use of a commuting U(1) subspace alone would miss this direction.

Combining sections 2–5 proves the global finite-dimensional theorem:

    grad S(U)=0 and S(U)>0  =>  lambda_min(Hess S(U))<0. (7)

Every nonflat critical point is a strict saddle in the sense of having at least one strictly negative Hessian eigenvalue (this includes maxima). The only second-order critical points are the corrected-flat global minima S=0, which indeed have nonnegative Hessian by global minimality. The statement includes the exact reducibility-threshold configuration of the preceding commit. In fact the argument for the central and noncentral cases works also with other central plaquette sign assignments on the two-torus when the product sign is fixed; this proof uses the stated magnetic sign and does not generalize automatically to three-dimensional spatial actions.

### 6. Almost-sure relaxation and actual Wilson probability of basin entry

Apply the compact analytic gradient-flow argument already given in PROOF-212.md sections 1–2. Its hypotheses hold on (SU(2))^(2n) with the round analytic metric and the present signed analytic action. For completeness, the classical Lojasiewicz gradient inequality at a critical accumulation point gives finite remaining path length once a sufficiently late trajectory enters a suitable neighborhood, hence every trajectory converges to a critical point. The time-one gradient-flow map is a smooth diffeomorphism. Near a strict saddle its derivative has an expanding direction, and the local center-stable manifold (or the elementary expanding-cone survivor-set proof in Stage212) shows that the set remaining forever in a sufficiently small chart has Haar measure zero. A countable cover by smaller such charts and the countable inverse iterates of the diffeomorphism cover the trajectories converging to any strict saddle, including continuous critical manifolds. Thus their combined basin is Haar-null. These are finite-dimensional analytic facts; no uniform Lojasiewicz constant, chart radius or unstable exponent is assumed in N.

By (7), Haar-almost every fibre initial field converges to a corrected-flat connection. Let Phi_s be the exact fibre-only flow, and S_*(N)=n(1-cos(pi/n)) the positive threshold of the preceding commit. For any fixed 0<theta<1 set
    D_s={U:S(Phi_s U)>theta S_*(N)}.
Since S is nonincreasing, these events decrease with s. Their indicators tend to zero Haar-almost everywhere, so m(D_s)->0 as s->infinity at FIXED N. The earlier theorem then supplies exponential relaxation at rate gamma(theta)/N^2 after entry into the sublevel. This is now a theorem of eventual entry from arbitrary Haar-absolutely-continuous initial data at fixed lattice, not a condition that the raw initial field already lies in the small sublevel.

For the actual restored stationary three-slice Wilson path of Stage35, condition on every original variable except all 2N^2 compact spatial links of a prescribed fibre in the middle slice. Both neighboring slices and temporal links are revealed. The spatial and temporal incident original plaquette factors are precisely the only density factors depending on these variables; the true outer vacuum factors are fixed. At most 6(2N^2)=12N^2 original faces meet them, and each signed scalar trace lies in [-1,1]. Consequently the normalized conditional density relative to product Haar on the whole fibre is bounded above by exp(24 beta N^2), uniformly in the exterior. This deliberately crude bound needs no independence of the variables within the fibre. Hence
    Pr(D_s | exterior) <= p_s:=min(1,exp(24 beta N^2) m(D_s))
                        ->0 at fixed N,beta.            (8)
The same estimate holds conditional on the full neighboring physical orbit, by the tower property. With the actual positive normalized physical transfer P, the symmetric-pair compression argument of Stage212/216 gives, for every normalized f in the spectral band E_r=1_[r,1](P), r>0,
    E_mu[|f|^2 1_{D_s}] <= min(1,p_s/r).                 (9)
Here D_s is gauge invariant by equivariance of the fibre flow and invariance of S. To recall the argument: conditional probability at one endpoint bounds the operator norm of 1_D P 1_D by p_s using reversibility and the inequality 2|uv|<=|u|^2+|v|^2 on the two endpoints. Positivity gives P>=r E_r, and hence ||1_D E_r||^2<=p_s/r.

The bounds (8)-(9) are independent of the number of spatial base fibres for a PRESCRIBED fibre; the expected fraction still outside the basin is at most p_s (or p_s/r for the band weight), by summing indicators. At any fixed finite spatial box the probability that any fibre remains outside tends to zero by a union bound. There is no assertion of simultaneous entry at all fibres in an infinite base at a finite time. This is the original stationary Wilson law, including arbitrary base interactions; the deterministic evolution used in D_s is independently applied fibre-only flow, not full spatial gradient flow including mixed base plaquettes.

### 7. Exact limit still missing; provenance

The global classification (7) removes the previously unresolved fixed-lattice nonflat-minimum obstruction for the isolated magnetic two-dimensional fibre. It differs from the special flux instability results of Stages210,214 and the fixed-lattice second-order-critical convergence theorem of Stage212, which did not exclude all possible nonflat minima. The proof uses exact tree coordinates and the noncommutativity of SU(2), not an asymptotic expansion around flat data. Standard ingredients include compact Lie group identities and classical analytic gradient-flow convergence and strict-saddle avoidance; compare Absil, Mahony, Andrews, SIAM J. Optim. 16 (2005), DOI 10.1137/040605266; Panageas and Piliouras, ITCS 2017, DOI 10.4230/LIPIcs.ITCS.2017.2; Lee et al., Math. Program. 176 (2019), DOI 10.1007/s10107-019-01374-3. The latter two references concern general first-order methods; the continuous-time argument used here is the one explicitly supplied in Stage212. Their abstracts were checked, not an exhaustive search for the specific lattice classification. Scientific priority of (7) is not established.

The key unproved estimate is a bound on (8) at s=c N^2 with c independent of refinement, beta=O(log N), or at any other uniformly bounded physical flow time. The proof of (8) gives only convergence for each fixed N,beta, and the prefactor grows as exp(O(N^2 log N)) on the tuned trajectory. Thus no uniform physical entry rate follows, even though no other minima exist. One must not interchange the late-flow and refinement limits. Neither the fibre-only flow nor its limiting flat map is proved to preserve the physical low-energy information; the quantum collective effective-law estimate and decompactification are still missing. No strict IR-slab, cube or pressure bound has been obtained.

This is a finite-lattice classical theorem and a fixed-cutoff original-measure consequence, not a new numbered continuum milestone. No numerical tests or independent verification were performed. Archive the complete candidate classification in the original-proof dossier with priority and review open. All six historical independent gates remain open, and no quantum mass-gap claim is made.


---

# Uniform approximate critical-energy quantization on the magnetic fibre

Baseline 9500f8b6d4c49adf187acb3d1d542e5b1be7faf8, 2026-12-09. Follow TWISTED-FIBRE-CRITICAL-CLASSIFICATION.md and TWISTED-FIBRE-FLOW-BASIN.md. This gives a uniform diffusive-time dissipation bound away from quantized classical critical energies, conditional on entry into a bounded rescaled-action region. It is not a Wilson-measure entry theorem, a quantum spectral gap, or closure of a historical continuum gate.

## 1. Statement

Use the original signed two-dimensional SU(2) Wilson fibre with n=N^2 faces, S=sum_p (1-Re Q_p), F_p=Im Q_p, and the round product metric as in the two preceding notes. Put E=n S, g=||grad S||, h=n g. For every fixed K>0, consider E<=K and n>=max(16,8K). Define the limiting critical-energy set
    L={0} union { (m*pi)^2/2 : m positive odd integer }.
For every epsilon>0 and delta>0 there exist c>0 and n0 depending only on K,epsilon,delta such that
    epsilon<=E<=K and dist(sqrt(2E), {pi,3pi,5pi,...})>=delta
        => h>=c                                              (1)
for n>=n0. In particular any sequence with bounded E and h->0 as N->infinity has all its energy accumulation points in L. This is a uniform statement about ALL original link configurations in the indicated action range, with no chart assumption on individual links.

## 2. A root chosen by averaging, not by a long-tree maximum bound

The exact force identity from TWISTED-FIBRE-FLOW-BASIN.md is g^2=<F,L_U F>. For each root o use the translated tree from the critical-classification note: first move in positive vertical direction along the root column, then positive horizontal direction along the destination row, with offsets in {0,...,N-1}. Let T_{o,x} transport F_x back to o along this path; let W_i(o) be the two positive length-N winding holonomies. Define
    A_o=sum_x |T_{o,x}F_x-F_o|^2,
    B_o=sum_i |Ad_(W_i(o)) F_o-F_o|^2.
Telescoping each path and Cauchy-Schwarz bound the squared residual by its length times the sum of the squared covariant edge differences on it. For each fixed displacement, translating the path over all roots counts every directed edge of a given direction exactly the number of steps of that direction. Its length is at most 2(N-1), so summing over displacements and dividing by n gives
    average_o A_o <= 4 n g^2.
For the winding paths of length N, each directed edge in its direction occurs in N translated loops. Thus average_o B_o <= g^2. Choose a single root with A_o/n+B_o<=5g^2. At this root
    A_o<=5n g^2, B_o<=5g^2.
Move to the exact translated tree gauge, so the transported values are the actual imaginary parts of the corrected plaquettes in that gauge. In this gauge the global ordered relation from section 1 of TWISTED-FIBRE-CRITICAL-CLASSIFICATION.md holds: product Q_j=-C, where C=W_1 W_2 W_1^{-1} W_2^{-1}. The translated negative-face location is immaterial because the product of all central signs remains -1. Root windings and all norm estimates are unchanged up to conjugation.

## 3. Quantization estimate

Write r=n|F_o| and d_j=1-Re Q_j. Since S<=K/n, all scalar parts are positive and |F_j|<=sqrt(2K/n)<=1/2. Using sum |F_j|^2=2S-sum d_j^2 and sum d_j^2<=S^2, the reverse triangle inequality in the direct sum of n imaginary spaces gives
    |r-sqrt(2E)| <= sqrt(n A_o)+sqrt(n sum d_j^2)
                  <= sqrt(5) h+K/sqrt(n) =: eta.             (2)
For |v|<=1/2, a positive-scalar unit quaternion with imaginary part v has logarithm (arcsin|v|) v/|v|, with zero defined continuously. Its chord distance from exp(v) is at most arcsin|v|-|v|<=|v|^3 (integrate the derivative on [0,1/2]). The quaternion exponential on imaginary vectors is 1-Lipschitz in chord norm, by its differential or the integral derivative formula. Telescoping products of unit quaternions therefore gives
    |exp(n F_o)+C| <= sum_j (|F_j-F_o|+|F_j|^3)
                   <= sqrt(5) h+(2K/n)^(3/2) =: zeta.      (3)
Here all F_j refer to the tree gauge, and sum |F_j|^3 <= (sum |F_j|^2)^(3/2). No commutation of different Q_j is presumed.

If r>0, let u=F_o/|F_o| and v_i=Im W_i. The exact adjoint chord identity yields 2|v_i cross u|=|Ad_(W_i)F_o-F_o|/|F_o|. Decompose v_1 along and perpendicular to u; since |v_i|<=1, |v_1 cross v_2|<=|v_1 cross u|+|v_2 cross u|. Also |C-I|=|W_1 W_2-W_2 W_1|=2|v_1 cross v_2|. Consequently
    |C-I| <= sqrt(2 B_o)/|F_o| <= sqrt(10) h/r.             (4)
Combining (3)-(4),
    |exp(n F_o)+I| <= zeta+sqrt(10) h/r.
For any r>=0 the distance to the positive odd multiples of pi lies in [0,pi]; the chord from exp(nF_o) to -I equals 2 sin(distance/2). Hence distance <= (pi/2) times the chord. The distance function is 1-Lipschitz, so
    dist(sqrt(2E), odd*pi)
        <= eta+(pi/2)(zeta+sqrt(10) h/r)                    (5)
whenever r>0. If r=0, (2) already bounds sqrt(2E) by eta.

For E>=epsilon, put b=sqrt(2epsilon). Choose n0 sufficiently large that K/sqrt(n)<=min(b/4,delta/4) and (pi/2)(2K/n)^(3/2)<=delta/4. If h<b/(4 sqrt(5)), (2) gives r>=b/2. Then (5) is at most
    delta/2 + C_epsilon h,
    C_epsilon=sqrt(5)+(pi/2)(sqrt(5)+2 sqrt(10)/b).
Taking c=min(b/(4 sqrt(5)),delta/(2 C_epsilon)) proves (1), including its endpoints by the contrapositive with h<c. Compactness of bounded real energies and (1) prove the accumulation-point claim; no compactness of the link fields themselves is required.

## 4. Exact low-action critical values

At any critical point with S<1 every Q_j has positive real part. In the exact tree gauge the preceding classification shows either F=0 (so S=0) or all F_j equal a single nonzero F and both windings commute with F. In the latter case all Q_j=exp(alpha u), alpha=arcsin|F| in (0,pi/2), and their product is -I. Thus n alpha=m*pi with m positive odd, and
    E_m(N)=n^2(1-cos(m*pi/n)).
Every such value with S<1 is attained by the explicit commuting configuration in the basin note with its angle pi/n replaced by m*pi/n (the central corner sign works because m is odd). At fixed m, E_m(N)->(m*pi)^2/2. Quantization is therefore a real saddle obstruction, not an artifact of the inequality. The new statement (1) excludes even approximately critical configurations uniformly between these limiting energies.

## 5. Physical-time consequence and the remaining barrier

Along exact independent fibre-only gradient flow, use tau=s/n. Then dE/dtau=-h^2. Once E<=K it stays there. The total Lebesgue measure in tau of times with E>=epsilon and distance in (1) at least delta is at most K/c^2, even if the flow is followed forever. In particular it must reach either E<epsilon or a delta-neighborhood in sqrt(2E) of an odd multiple of pi by any tau>K/c^2, if it starts in E<=K. This is a uniform diffusive-time statement, or physical diffusion time sigma=(aN)^2 tau at fixed compact physical size aN.

It does NOT bound residence time inside a saddle neighborhood. For instance the explicit m=1 stationary configuration has E=E_1(N). For every fixed finite N and any prescribed finite T, continuous dependence on initial conditions gives an open neighborhood whose trajectories remain above theta E_1(N) until time T, for every fixed theta<1 (shrink the neighborhood as needed). By the previous almost-sure relaxation theorem, almost every member of that neighborhood nevertheless converges to a flat field eventually. This rules out any deterministic finite entry deadline on all eventually relaxing initial data. The open neighborhood has positive Haar and finite-beta Wilson probability at fixed N, with no useful uniform lower bound asserted. A probabilistic saddle-escape estimate is indispensable.

The exact open tasks are now separated: (a) show a bound on original-Wilson probability of E>K after bounded physical smoothing time; (b) bound the original-measure time spent near the finitely many relevant saddle levels, uniformly in N and tuned beta; (c) transfer the resulting flow observations to a nontrivial quantum low-energy retention/collective contraction estimate and decompactify. The deterministic bound here addresses the complementary time outside saddle neighborhoods only. It establishes none of (a)-(c), does not apply to full spatial flow with mixed base plaquettes, and does not prove a strict continuum IR inequality.

## 6. Prior art, diagnostics, handoff

The general idea of quantized Yang-Mills critical energies on surfaces is classical; see M. F. Atiyah and R. Bott, The Yang-Mills equations over Riemann surfaces, Phil. Trans. R. Soc. Lond. A 308 (1983), 523-615, DOI 10.1098/rsta.1983.0017. See also A. Ramos and S. Sint, Symanzik improvement of the gradient flow in lattice gauge theories, DOI 10.1140/epjc/s10052-015-3831-9, for standard lattice flow context. Preliminary search retrieved classical continuum critical-set literature and lattice flow descriptions, not an exact match to the finite magnetic Wilson approximate-critical estimate (1) with these uniform constants and averaged-root proof. Only publicly indexed excerpts/metadata were examined; novelty and independent correctness review remain open. No priority claim is made for exact critical-energy quantization itself.

Arithmetic diagnostics in the JS execution environment: 24 explicit finite-size critical-level evaluations across N=4,8,16,32,64,128, and 20,002 scalar checks of the arcsin and chord bounds passed. These checks are floating-point diagnostics of auxiliary identities, not tests of arbitrary link configurations, independent proof verification, or a full repository run. No executable source changed. Candidate result: (1)-(5) and the uniform complementary residence-time bound. Preserve this complete proof in ORIGINAL-PROOFS.md. No numbered milestone or historical gate closure; strict infrared inequality and mass gap remain open.


---

# Uniform diffusive-scale negative curvature at bounded magnetic saddle levels

Baseline bdbc25c1081d73739af1a082ca29daf4e66b9a43, 2026-12-09. Follow TWISTED-FIBRE-ENERGY-QUANTIZATION.md. We strengthen the qualitative strict-saddle classification at exact critical points of bounded positive rescaled energy. This is a deterministic classical statement, not a probability bound for escape or a quantum mass-gap theorem.

## 1. Theorem

Use the signed two-dimensional SU(2) Wilson fibre, round link product metric, n=N^2, S=sum(1-Re Q_p), and E=nS. For each fixed K>0 there exist N0(K) and c(K)>0 such that every critical configuration with 0<E<=K and N>=N0(K) satisfies
    lambda_min(Hess S) <= -c(K)/N^2.                   (1)
Equivalently, on each fixed positive odd flux level m the negative curvature is at least c_m/N^2 in magnitude. The result is uniform in the two Abelian winding phases. If the set of positive levels is empty the assertion is vacuous.

## 2. Selecting a root with almost central windings

Take N sufficiently large that S<1. The critical-classification and quantization notes give a common corrected plaquette Q=exp(alpha J), alpha=m*pi/n, J a unit imaginary quaternion, m positive odd, in the exact tree gauge. All links commute with J, both root windings A,B lie in its U(1), and Q^n=-I. Also E=n^2(1-cos(alpha)) >= 2 m^2 for alpha in [0,pi/2] by sin(t)>=2t/pi on [0,pi/2]. Thus m ranges over a finite set depending on K.

Use the earlier exact tree recursions, allowing central signs, with i,j from 0 to N-1: the horizontal nonwrapping links are I, horizontal wraps are +/-Q^(-Nj)A; vertical nonwrapping links are +/-Q^i and vertical wraps are +/-Q^i B. Consequently the horizontal winding phase in row j is the phase of A minus Nj alpha modulo pi, and the vertical winding phase in column i is that of B plus Ni alpha modulo pi. Because the points j*m*pi/N modulo pi form a grid of mesh gcd(m,N)*pi/N, one may select row and column independently so that the two winds at their intersection lie within angular distance m*pi/(2N) of a central element. All Abelian conjugations preserve the phase; central signs are irrelevant modulo pi. Translate the root there, and restore the negative-face corner convention if necessary by central sign changes of links along a dual path (each dual step toggles the two incident face signs). These translations/sign changes identify the corresponding signed Wilson actions isometrically; tree gauge is also an isometry when applied by a fixed vertex gauge at the given configuration. The corrected flux Q remains unchanged up to common conjugation. In the new coordinates assume
    |Im A|, |Im B| <= m*pi/(2N).                       (2)
No claim that these windings are central at a fixed predetermined root is needed.

## 3. Exact non-Abelian variation with distributed curvature

Choose orthogonal unit imaginary X,Y such that X cross Y=-J. Vary A(t)=exp(tX)A, B(t)=exp(tY)B, and set C(t)=A(t)B(t)A(t)^(-1)B(t)^(-1). At zero C=I. Write z(t)=log C(t) using the smooth local logarithm near I, k=|z'(0)|. The commutator derivative at commuting A,B is
    z'(0)=(I-Ad_B)X+(Ad_A-I)Y,
so (2) and |(Ad_W-I)V|<=2|Im W||V| imply k<=2m*pi/N. When A,B are central the expansion gives z''(0)=2[X,Y]=-4J. The derivatives of z at zero depend smoothly on A,B,X,Y on the compact set of commuting A,B and unit orthogonal X,Y (C(0)=I everywhere on that set), and multiplying A or B by a central element leaves C(t) identical. Thus (2) implies J dot z''(0)<=-3 uniformly for sufficiently large N at fixed m. This uses compact uniform continuity, not an estimate of higher derivatives growing with N.

Use the exact ordered plaquette relation of the classification note, Q_1 ... Q_n=-C(t), and set R(t)=exp(z(t)/n),
    Q_l(t)=Q * Q^(n-l) R(t) Q^(-(n-l)), l=1,...,n.
Telescoping the product gives Q^n R^n=-C(t) exactly. Hence by the global tree parametrization these are legitimate smooth original links, including the dependent last face. Each corrected plaquette has left tangent norm k/n at t=0. By cyclic invariance of the scalar quaternion part the action on the curve is precisely
    S(t)=n(1-Re(Q R(t))).
Differentiate twice at zero:
    S''(0)=cos(alpha) k^2/n + sin(alpha) J dot z''(0)
           <= k^2/n -3 sin(alpha) <= -2 sin(alpha)       (3)
for sufficiently large N at fixed m, since k^2/n=O_m(N^-4) and sin(alpha) is of order N^-2. Distributing the commutator error across all faces is essential; changing just one dependent face would have a positive term of order k^2, not k^2/n.

## 4. Controlling the actual link metric

Let v be the left tangent of the reconstructed tree-gauge link curve. Compare it to the ideal seam tangent v0: on the horizontal wrap in row j it equals Ad_(Q^(-Nj)) X, on the vertical wrap at column i it equals Ad_(Q^i) Y, and on all other links it is zero. Central signs do not affect left-trivialized variations or adjoint transports.

Indeed each row product R_j of raw faces has left derivative of norm <=N k/n=k/N by the product rule and orthogonal adjoints. The recursion A_j=R_(j-1)^(-1)...R_0^(-1) A for j<N implies that the derivative of each horizontal wrap differs from v0 by norm at most jk/N<=k. Vertical links V_(i,j)=P_(i-1,j)...P_(0,j) V_(0,j) similarly have derivative differing from v0 by at most ik/n<=k/N; the column-zero wrap is B(t), and other column-zero links are fixed. All horizontal nonwrap links are fixed. Therefore
    ||v-v0||^2 <= N k^2 + n(k/N)^2 = (N+1)k^2.          (4)
This bound alone leaves the ideal tangent concentrated on N links. Spread it by adding a pure infinitesimal vertex gauge D_U xi whose left edge tangent at x->y equals xi(x)-Ad_U(x,y) xi(y).

Define the periodic site values (using the fundamental indices)
    xi_X(i,j)=-(i/N) Ad_(Q^(-Nj)) X,
    xi_Y(i,j)=-(j/N) Ad_(Q^(i(N-j))) Y,
    xi=xi_X+xi_Y.
This is a globally legitimate vertex gauge tangent, with no division by small winding angles. The following explicit seam estimates use |Ad_(Q^p)V-Ad_(Q^q)V|<=2|p-q|alpha for unit V and Q^n=-I.

For the X part, the horizontal nonwrap differences have norm 1/N, and on the horizontal wrap adding v0_X leaves a residual of norm 1/N (the gauge value at i=0 is zero). The vertical nonwrap differences have norm <=2(N-i)alpha, since the two exponents differ by N-i. Across the vertical wrap the exponents compare -N(N-1), equivalent to N modulo n for adjoints, and i; the B phase costs <=2|Im B|. Thus the vertical wrap residual is <=2(N-i)alpha+2|Im B|<=3m*pi/N.

For the Y part, vertical nonwrap differences have norm 1/N because Ad_(Q^i) aligns the exponents exactly; across the vertical wrap adding v0_Y leaves norm 1/N because j=0 has zero gauge value and the top exponent is i. Horizontal nonwrap differences are <=2(N-j)alpha. Across the horizontal wrap compare (N-1)(N-j) to -Nj; the difference is n-N+j, equivalent to -(N-j) modulo n. The A phase costs <=2|Im A|. The residual is therefore <=3m*pi/N. These estimates include arbitrary near-central A,B satisfying (2); no exact central-winding assumption has been made.

Each edge of v0+D_U xi has norm <=(2+6m*pi)/N, a deliberately loose common bound. There are 2n edges, so using (4) and k<=2m*pi/N,
    ||v+D_U xi|| <= sqrt(2)(2+6m*pi)+sqrt(N+1) k
                  <= M_m := sqrt(2)(2+6m*pi)+4m*pi.
Compose the original curve with the vertex gauge exp(t xi(x)) at every site. This changes its tangent to w=v+D_U xi and preserves its entire action function exactly. Because the initial point is critical, Hess S(w,w)=S''(0). It follows from (3) that w is nonzero and
    lambda_min(Hess S) <= -2 sin(alpha)/M_m^2
                      <= -m*pi/(M_m^2 N^2)              (5)
for sufficiently large N at fixed m. Taking the minimum of these positive constants and the maximum of the required N0 over the finite permitted odd m proves (1).

## 5. Meaning and limitations

For fibre-only gradient flow in tau=s/N^2 the linearized generator at the exact stationary point is -N^2 Hess S, so it has a real eigenvalue >=c(K). At fixed compact physical size L=aN the positive linearized growth rate in physical diffusion time sigma=a^2 s is at least c(K)/L^2. This removes a possible degeneracy of the exact saddle exponent in the refinement limit.

It does NOT give a uniform nonlinear neighborhood radius, a uniform center-stable manifold/tube estimate, or a measure bound for initial projections onto the unstable directions. In particular approximate-critical energy quantization alone does not imply that fields are uniformly close to an exact critical configuration in a norm controlling Hessian variation. A saddle residence estimate for actual Wilson initial conditions needs those additional controls and a transported-law anti-concentration estimate at a physical smoothing time. Nor does (1) imply entry into E<=K from the original rough ensemble. The classical auxiliary exponent goes to zero as L grows and is not a quantum transfer spectral gap.

Next targets: use a covariant approximate-critical-to-saddle reconstruction in a physically normalized metric, and control unstable coordinates under the pushed-forward original Wilson measure rather than replace them with a uniform Haar density estimate. No new numbered milestone or closed historical continuum gate.

## 6. Prior art, checks and handoff

The general existence of negative directions at reducible Yang-Mills critical connections on surfaces is classical; M. F. Atiyah and R. Bott, The Yang-Mills equations over Riemann surfaces, Phil. Trans. R. Soc. Lond. A 308 (1983), DOI 10.1098/rsta.1983.0017. Related twisted finite-torus physics: Garcia Perez, Gonzalez-Arroyo and Okawa, Spatial volume dependence for 2+1 dimensional SU(N) Yang-Mills theory, JHEP 09 (2013) 003, DOI 10.1007/JHEP09(2013)003. Public abstracts/indexed descriptions were searched; no exact match was identified for the lattice averaged-root/seam-spreading Rayleigh estimate (5). This is not exhaustive prior-art review; no novelty certification or independent correctness review.

Diagnostics in JS: 36 combinations of m=1,3,5, N=16,32,64,128 and three near-central phase pairs satisfied the pointwise ideal seam metric estimate. Nine cases at N=128 satisfied the asymptotic second derivative inequality (3), using central finite differences of the commutator imaginary coordinate at step 1e-4. An initially tried N>=32 diagnostic threshold failed for m=5, so no numerical threshold at that size is claimed; the proof uses sufficiently large N depending on m. The checks do not test the entire reconstructed tangent, arbitrary fields, or Wilson integration and are not an independent proof or full repository test run. No executable files changed. Archive full candidate proof in ORIGINAL-PROOFS.md. The six historical continuum gates and strict infrared inequality remain open.


---

# Uniform gauge-L2 reconstruction of approximate magnetic fibre saddles

Baseline 7e4a34a9cd69744626cd82330188bb82776ed6e9, 2026-12-09. Follow the energy quantization and uniform saddle-curvature notes. We prove a deterministic, cutoff-uniform gauge-orbit distance bound to an exact positive critical point. The result is in the two-dimensional fibre-only model, not the full spatial flow. No probability of saddle escape or quantum gap is asserted.

## 1. Statement

Use the original signed N-by-N SU(2) fibre with n=N^2, round link product metric, S=sum(1-Re Q_p), E=n S, h=n||grad S||. Fix 0<epsilon<=K. There are C, h0>0 and N0 depending only on epsilon,K such that if epsilon<=E<=K, h<=h0, N>=N0, then an exact critical configuration U* of positive odd magnetic flux exists and
    inf_g (sum_e |g_x U_e g_y^(-1)-U*_e|^2)^(1/2)
          <= C (h+1/N).                               (1)
The sum is over positively oriented edges, chord norm in unit quaternions. The infimum is over vertex gauges. This unnormalized sum corresponds in two dimensions to the physical L2 norm of connection differences for smooth near-identity links; no smoothness of the original connection is assumed. The proof constructs a gauge, not a continuous global selection of gauges or saddles.

## 2. Curvature and winding approximation at one common root

Use the averaged-root estimates of TWISTED-FIBRE-ENERGY-QUANTIZATION.md:
    sum_p |F_p-F_o|^2<=5 h^2/n,
    sum_i |Ad_(W_i)F_o-F_o|^2<=5 h^2/n^2,
    |n|F_o|-sqrt(2E)|<=sqrt(5)h+K/sqrt(n).
Here the F_p are in the exact translated tree gauge, with paths along the root column then destination row. Write r=n|F_o|, J=F_o/|F_o|. By shrinking h0 and increasing N0, r>=sqrt(2epsilon)/2. Equations (3)-(5) of that note give
    dist(r, positive odd multiples of pi) <= C_(epsilon,K)(h+1/N).
Set t=h+1/N and choose a nearest odd m>=1. Since r is bounded, m belongs to a finite set depending only on K,epsilon (enlarge the upper bound by one fixed unit if necessary). Set alpha=m*pi/n, Q*=exp(alpha J). The estimate |r-n sin(alpha)|<=C t follows from |r-m*pi|<=C t and n|sin(alpha)-alpha|<= (m*pi)^3/(6 n^2). The scalar coordinates of all Q_p are positive and their imaginary norms <=1/2 when n is sufficiently large, by S<=K/n. The map v->sqrt(1-|v|^2)+v is uniformly Lipschitz there. Therefore
    sum_p |Q_p-Q*|^2 <= C t^2/n.                       (2)
Indeed the imaginary-part squared sum is bounded by twice the averaged-root variance plus 2n|F_o-sin(alpha)J|^2.

Let A=W_1(o), B=W_2(o). The adjoint estimate and r lower bound give |Im A cross J|+|Im B cross J|<=C h. Orthogonally project each quaternion onto span{1,J}, then normalize to unit norm (possible for sufficiently small h); denote the results A*, B*. Their chord errors satisfy
    |A-A*|+|B-B*|<=C h.                               (3)
They commute with Q*. Central signs can be moved to the standard corner by multiplying links by central signs along a dual path. This operation preserves chord distances when applied to both compared fields, identifies the signed actions isometrically, and commutes with all vertex gauges. Translating the root also preserves distances and action. Hence we work in the translated standard-corner tree gauge without loss; undo the common sign changes and translation at the end. Any change of winding sign from this relocation multiplies both the winding and its projection by that sign. The corrected plaquette values and adjoint errors are unchanged.

Use the global tree reconstruction with coordinates A*,B*,Q_p*=Q*. Since (Q*)^n=-I=-[A*,B*], these parameters satisfy the exact product constraint and specify a legitimate periodic U*. Its plaquette imaginary parts are constant, and all links commute with J, so the exact covariant force identity proves grad S(U*)=0. Its action is positive. We now compare to this specific saddle; merely bounding all tree-coordinate errors independently would give a spurious sqrt(N) loss from seam links.

## 3. A finite lattice reconstruction lemma

We prove a general comparison for the tree-gauge pair just constructed. Let P_p=sigma_p Q_p and P*_p=sigma_p Q*. The tree recursions use horizontal wrap H_j, vertical links V_(i,j), root-column vertical links T_j=V_(0,j) (I for j<N-1 and B for j=N-1), and row products R_j=P_(N-1,j)...P_(0,j):
    V_(i,j)=P_(i-1,j)...P_(0,j) T_j,
    H_(j+1)=T_j^(-1) R_j^(-1) H_j T_j
with row index modulo N. Horizontal nonwrap links are I. The reference has identical formulas, marked with *. Put
    e_j=sum_i |P_(i,j)-P*_(i,j)|.
By (2), Cauchy-Schwarz yields sum_j e_j^2<=C t^2/N and sum_j e_j<=C t. Telescoping products of unit quaternions gives |R_j-R*_j|<=e_j and
    |V_(i,j)-V*_(i,j)|<=e_j+|T_j-T*_j|.
The same product comparison along the row recursions for j<N-1 gives
    max_j |H_j-H*_j|<=|A-A*|+sum_j e_j<=C t.           (4)
Moreover R*_j=+/- (Q*)^N, and V*_(i,j)=(Q*)^i T*_j since only the corner face has negative sign and the partial product excludes it. Thus each R*_j is within C/N of its central sign, and |V*_(i,j)-T*_j|<=C/N.

We will use two elementary uniform inequalities. On a fixed small chord neighborhood of I, the quaternion logarithm is smooth with bounded derivative and conjugation equivariant. On bounded imaginary vectors the exponential is Lipschitz (in fact 1-Lipschitz in chord norm). Also |a b-b a|<=2|a-I||b-s I| for s=+/-1 and unit a,b, by expanding the commutator around the indicated central elements. All constants in what follows can depend on epsilon,K but not on N. Make t small enough that the logarithms below lie in a fixed such neighborhood.

## 4. First gauge: spread the vertical winding error

Let b=log(B* B^(-1)), so |b|<=C t. Apply the vertex gauge b_j=exp(j b/N) constant in each row. Write tilde H_j=b_j H_j b_j^(-1), tilde V_(i,j)=b_j V_(i,j)b_(j+1)^(-1), tilde T_j=b_j T_j b_(j+1)^(-1), tilde R_j=b_j R_j b_j^(-1); all row indices modulo N. Horizontal nonwrap links remain I. On nonwrap rows |tilde T_j-I|<=|b|/N. On the wrap, b_(N-1) B=exp(-b/N) B*; hence
    |tilde T_j-T*_j|<=C t/N for EVERY row.
For vertical links let L_(i,j)=P_(i-1,j)...P_(0,j), L*=(Q*)^i. Then tilde V=(b_j L b_j^(-1)) tilde T_j. Since |L-L*|<=e_j, |L*-I|<=C/N and |b_j-I|<=C t, the commutator inequality gives
    |tilde V_(i,j)-V*_(i,j)|<=C(e_j+t/N).             (5)
Likewise
    |tilde R_j-R*_j|<=C(e_j+t/N),                    (6)
using R*_j within C/N of a central element, including the corner row. By (4) and |b_j-I|<=C t, max_j |tilde H_j-H*_j|<=C t. These estimates do not require A*,B* near central elements.

## 5. Second gauge: spread the horizontal winding error

Put D_j=H*_j tilde H_j^(-1), d_j=log D_j. Then |D_j-I|+|d_j|<=C t. The exact row recurrence holds after the first gauge:
    tilde H_(j+1)=tilde T_j^(-1) tilde R_j^(-1) tilde H_j tilde T_j.
Compare this to the reference recurrence. Replace tilde T_j,tilde R_j in that identity by T*_j,R*_j; telescoping and (5)-(6) imply that the error in the resulting expression for tilde H_(j+1) is <=C(e_j+t/N). Taking the ratio with H*_(j+1) yields
    |D_(j+1)-(T*_j)^(-1)(R*_j)^(-1)D_j R*_j T*_j|
          <= C(e_j+t/N).
Since R*_j is within C/N of a central element and D_j within C t of I, its conjugation can be removed at cost C t/N. Since V*_(i,j)=(Q*)^i T*_j and |(Q*)^i-I|<=C/N, replacing T*_j by V*_(i,j) in the resulting adjoint comparison also costs C t/N (apply the commutator inequality to the near-identity conjugated D). Thus at every vertical edge, including the wrap,
    |D_j-Ad_(V*_(i,j)) D_(j+1)|<=C(e_j+t/N).
Here Ad on quaternions denotes conjugation, not only its imaginary restriction. Local logarithm Lipschitz continuity and equivariance give the corresponding estimate for d_j:
    |d_j-Ad_(V*_(i,j)) d_(j+1)|<=C(e_j+t/N).         (7)

Apply the additional periodic vertex gauge g_(i,j)=exp(i d_j/N). On horizontal nonwrap edges the new link is exp(-d_j/N) and differs from I by <=C t/N. On the wrap the new link is exp((N-1)d_j/N) tilde H_j=exp(-d_j/N) H*_j, with the same bound. At each vertical edge, compare g_(i,j) tilde V_(i,j) g_(i,j+1)^(-1) first to the analogous expression with V*; by (5) this costs <=C(e_j+t/N). The latter differs from V* by
    |g_(i,j)-Ad_(V*_(i,j)) g_(i,j+1)|
          <= (i/N)|d_j-Ad_(V*_(i,j)) d_(j+1)|
          <= C(e_j+t/N),
by exponential Lipschitz continuity. Therefore the squared horizontal link error sums to <=C t^2, and the squared vertical link error sums to
    C N sum_j (e_j+t/N)^2 <= C t^2.
This proves (1) after undoing the common sign and translation operations. Both gauges are legitimate periodic vertex assignments; their coordinate ramps need not extend continuously across the seam because the seam link is exactly accounted for.

## 6. Consequences and limitations

For sequences E bounded away from zero and infinity, h->0, N->infinity, (1) gives vanishing gauge-L2 distance to exact saddles of bounded odd flux. In conjunction with the preceding uniform saddle-curvature theorem it rules out a loss of compactness in this particular connection metric as an explanation of small force at positive energy. It does NOT prove that the Hessian at the approximate field has a uniform negative eigenvalue in physical units: a raw operator-norm Hessian perturbation bound from (1) does not generally control N^2 Hessian differences. Nor is the saddle reconstruction unique or differentiable; no global center-stable manifold or uniform neighborhood of attraction/repulsion has been constructed. The estimate is also not a probabilistic measure bound. Entry into E<=K under original Wilson smoothing and anti-concentration of unstable coordinates under the pushed-forward Wilson law remain open. No full spatial gradient-flow result, quantum-state retention, collective contraction, decompactification or continuum mass-gap claim.

Next target: use the constructed gauges and the curvature comparison (2) to transfer the negative Rayleigh direction by a covariant form estimate rather than raw matrix-norm continuity. Such a bound would still require an independent nonlinear escape and original-measure analysis.

## 7. Prior art, diagnostics, handoff

The general continuum compactness/gauge-fixing principle is classical (K. Uhlenbeck, Connections with Lp bounds on curvature, Commun. Math. Phys. 83 (1982), 31-42; M. Atiyah and R. Bott, The Yang-Mills equations over Riemann surfaces, Phil. Trans. R. Soc. Lond. A 308 (1983), 523-615). Preliminary web search for lattice axial gauges and surface approximate-critical compactness retrieved general lattice gauge descriptions and related continuum heat-flow work (e.g. A State Space for 3D Euclidean Yang-Mills Theories, DOI 10.1007/s00220-023-04870-y), not a direct match to the explicit two-seam bound (1). These are not exhaustive literature or independent correctness reviews, and no scientific priority is asserted.

JS diagnostic: 20 constructed exact periodic tree-coordinate pairs across N=4,8,16,32,64, m=1,3, two perturbation amplitudes, including a dependent last plaquette fixed by the exact commutator constraint. Applied both gauges explicitly; maximum closing chord residual 3.18e-13, maximum ratio of final gauge-L2 distance to sqrt(n sum |Q-Q*|^2)+|A-A*|+|B-B*| below 0.471. These check the reconstruction algebra, not the full approximate-critical hypothesis or theorem constants, random Wilson sampling, or analytic proof verification. No executable files changed and no full repository suite run. Archive the complete candidate result in ORIGINAL-PROOFS.md. No numbered milestone or historical gate closure.


---

# Robust negative curvature at positive-energy approximate magnetic fibre saddles

Baseline 0c7228250921d57ec67e1b95ddbe8d6a28c3ada0, 2026-12-09. Follow the three notes on approximate critical-energy quantization, uniform saddle curvature and gauge-L2 reconstruction. We transfer the explicit negative Rayleigh direction at a reconstructed exact saddle to the actual approximate-critical field. This is a deterministic fibre-only theorem, not a probability estimate or quantum mass gap.

## 1. Statement

Use the signed two-dimensional N-by-N SU(2) Wilson fibre with n=N^2, S=sum_p(1-Re Q_p), round link product metric, E=n S and h=n||grad S||. Fix 0<epsilon<=K. There exist h0,c>0 and N0 depending only on epsilon,K such that
    epsilon<=E<=K, h<=h0, N>=N0
         => lambda_min(Hess S(U)) <= -c/N^2.          (1)
The Hessian is the intrinsic Riemannian Hessian at the actual U, which need not be critical. Equivalently, on this action annulus there is a uniform alternative in physical units: either N^2||grad S||>h0 or N^2 Hess S has a negative eigenvalue <=-c. The proof uses a specific test direction rather than an operator-norm comparison of complete Hessians.

## 2. Simultaneous link and curvature closeness

Set t=h+1/N. The preceding reconstruction gives an exact critical field U*, of positive odd flux m in a finite set depending on epsilon,K, and a common coordinate system with
    ||U-U*||_(ell2 edges) <= C t.
We also need the stronger plaquette comparison
    ||Q-Q*||_(ell2 faces) <= C t/N.                   (2)
In the translated tree gauge this is precisely equation (2) of TWISTED-FIBRE-APPROXIMATE-SADDLE-RECONSTRUCTION.md. The two comparison gauges constructed there have vertex quaternions b_j and exp(i d_j/N), each uniformly within Ct of I. Applying them to U alone conjugates each Q by their product at its base vertex. Since the reference Q*=exp(m*pi J/n) obeys |Q*-I|<=m*pi/n, the additional per-face error is <=C t/n: write g Q g^(-1)-Q* as the conjugated original difference plus g Q* g^(-1)-Q*. Summing over n faces gives (2). Any subsequent common fixed vertex gauge conjugates the differences isometrically, so both comparison estimates survive. Root translation and simultaneous central sign relocation preserve the corresponding comparisons too.

Use those common transformations to put U* in the near-central root tree gauge of TWISTED-FIBRE-UNIFORM-SADDLE-CURVATURE.md. Its corrected plaquettes all equal q*=exp(alpha J), alpha=m*pi/n. In particular |Im q*|<=C/n. All constants below may depend on the finite permitted flux set.

## 3. Refined bounds on the exact saddle direction

Let w be the left tangent of the distributed commutator curve followed by the seam-spreading gauge from the uniform saddle curvature note, at U*. We record two local estimates, in addition to its negative quadratic form:
    max_e |w_e| <= C/N,
    max_p |Z*_p| <= C/n,                              (3)
where Z*_p is the left-trivialized first derivative of the corrected plaquette on this curve.

For the first bound, the ideal seam tangent plus gauge has per-edge norm <=(2+6m*pi)/N by the explicit estimates in section 4 of that note. The horizontal wrap reconstruction error is <=k, and the vertical error <=k/N, where k<=2m*pi/N. Horizontal nonwrap edges have zero reconstruction error. The bound follows without using only the coarser total norm estimate.

For the second bound, before the additional vertex gauge the distributed corrected plaquette curve has first derivative of norm k/n at each face. The added gauge exp(s xi(x)) conjugates the face quaternion at its base, adding a left tangent xi(x)-Ad_(q*) xi(x). The explicit gauge has max_x |xi(x)|<=2. The added derivative has norm <=2|Im q*||xi(x)|<=C/n. Thus (3) follows. The total norm obeys ||w||^2<=2 C^2, and the previously proved second derivative bound at the critical point gives
    Hess S(U*)[w,w] <= -2 sin(alpha) <= -m*pi/n       (4)
for sufficiently large N. Criticality is needed only for identifying the second derivative on that possibly accelerated curve with the intrinsic Hessian. We now use w as a fixed tangent in left-trivialized coordinates, with no derivative of a reconstruction map.

## 4. Exact local Hessian formula on arbitrary fields

On any field V, the geodesic in the product metric with left tangent w is V_e(s)=exp(s w_e)V_e. Write the four oriented factors of a face as G_1,...,G_4 (two direct links, two inverse links). The direct variation is exp(s w_e)G_i; an inverse variation is exp(-s Ad_(G_i) w_e)G_i. Transport each of those signed left tangents by the preceding unvaried factors G_1...G_(i-1). Call the resulting imaginary quaternion Y_i(V). By successive conjugation,
    Q_p(V(s))= exp(sY_1)...exp(sY_4) Q_p(V).
Central signs commute and have no effect on the transports. Define
    Z_p=sum_i Y_i, B_p=2 sum_(i<j) Y_i cross Y_j,
    c_p=Re Q_p, F_p=Im Q_p.
The second derivative of the product of exponentials at zero is -|Z_p|^2+B_p, since imaginary quaternion multiplication is xy=-x dot y+x cross y. Taking minus the scalar part after multiplication by Q_p yields the exact formula
    Hess S(V)[w,w]=sum_p (c_p |Z_p|^2+F_p dot B_p).  (5)
This holds for all V, critical or not, since the link curve used here is geodesic. The quantity Z_p is also the left-trivialized first derivative of the plaquette for any differentiable curve with the same initial link tangent.

## 5. Physical-scale form comparison

Let delta_e=|U_e-U*_e| and d_p=sum_(e in boundary p) delta_e, with each unoriented link counted twice over the complete two-dimensional fibre. Cauchy-Schwarz gives ||d||_2<=sqrt(8)||delta||_2<=Ct. Products of unit quaternions are Lipschitz under the sum of factor chord errors; conjugation of a tangent of norm b changes by at most 2b times the conjugator chord error. Applying these facts to the explicit transports in section 4 and (3), we get
    |Y_i(U)-Y_i(U*)|<=C d_p/N,
    ||Z-Z*||_2<=C t/N,
    max_p |B_p(U)|+max_p |B_p(U*)|<=C/n,
    |B_p(U)-B_p(U*)|<=C d_p/n.
From (3), ||Z*||_2<=C/N, and hence ||Z||_2<=C(1+t)/N. Also (2) implies ||c-c*||_2+||F-F*||_2<=Ct/N.

For the square term in (5), add and subtract c_p |Z*_p|^2. The first difference summed in absolute value is <=||Z-Z*||_2 (||Z||_2+||Z*||_2)<=C t(1+t)/n, because |c_p|<=1. The second difference is <=||c-c*||_2 || |Z*|^2 ||_2<=C t/n^2, using max |Z*|<=C/n and n faces.

For the cross-product term, add and subtract F*_p dot B_p(U). The first summed difference is <=||F-F*||_2 ||B(U)||_2<=Ct/n. The second is bounded by (C/n) sum_p |B_p(U)-B_p(U*)|<=C t N/n^2<=C t/n, since sum d_p<=N||d||_2. Thus for t<=1,
    |Hess S(U)[w,w]-Hess S(U*)[w,w]|<=C t/n.        (6)
The key gain is the small discrete covariant curl Z* and the small physical-scale curvature discrepancy, not raw Hessian continuity in the total link norm.

Choose h0 small and N0 large so that C(h0+1/N0)<=pi/2, in addition to the earlier hypotheses. From (4)-(6),
    Hess S(U)[w,w] <= -pi/(2n).
The nonzero tangent w has uniformly bounded norm by section 3. The Rayleigh quotient proves (1); common gauge and sign isometries transfer it back to the original U.

## 6. Consequences and unresolved tasks

In diffusive time tau=s/n, the gradient-flow vector field is -n grad S, whose covariant derivative at every small-force point in the positive action annulus has a positive eigenvalue bounded below. This is an instantaneous derivative statement at a nonstationary point, not an exponential expansion theorem for its trajectory: a moving negative direction need not generate sustained growth, and the covariant derivative must be transported along the flow. In particular the theorem alone does not bound the time spent near saddles. A uniform unstable tube estimate or a nonlinear mechanism must control the evolving direction and the measure of initial data with tiny unstable projections.

No uniform bound on the push-forward of the actual original Wilson measure has been obtained; no entry into E<=K from rough data has been proved. A fixed-cutoff analytic stable manifold theorem without quantitative constants cannot be used to exchange the refinement and large-time limits. The fibre-only evolution is not the full three-dimensional spatial evolution. The physical growth rate here scales as L^-2 at compact length L and does not imply a positive decompactified quantum mass gap. The historical six independent continuum gates and strict infrared criterion remain open.

Next target: obtain uniform physical-scale third-variation/trajectory estimates in the low-frequency negative directions and a transported-law anti-concentration bound, or an alternative collective mechanism that bypasses saddle escape. Keep classical flow and quantum spectral statements separate.

## 7. Prior art, diagnostics, handoff

The general Yang-Mills Morse theory and negative modes on surfaces are classical: Atiyah and Bott, The Yang-Mills equations over Riemann surfaces, Phil. Trans. R. Soc. Lond. A 308 (1983), DOI 10.1098/rsta.1983.0017. A preliminary web search also found a recent public preprint, A sharp Bakry–Émery threshold for lattice Yang–Mills: a corner inequality, the 4D SU(2) lattice mass gap for beta_Wilson < 1/8, and explicit purity certificates, https://rstation.ai/problems/yang_mills/papers/2, section 3, which explicitly uses a related local plaquette Hessian formula. That source was inspected only in indexed excerpts, and its other claims are not invoked. Formula (5) is elementary and not asserted original. The candidate contribution is the physical-scale comparison (6) and uniform approximate-critical negative Rayleigh bound (1) derived from the preceding specific reconstruction; no exhaustive prior-art audit or independent correctness review.

JS diagnostics: 120 arbitrary quaternion plaquette configurations with alternating central signs and arbitrary left tangents, comparing (5) to central second finite differences at step 1e-4; all passed absolute tolerance 2e-7, maximum discrepancy 8.92e-8. These test local algebra only, not the complete uniform estimate, an actual Wilson ensemble or an independent proof. No executable files changed; full repository suite not run. Archive the complete candidate result in ORIGINAL-PROOFS.md. No numbered milestone or historical gate closure.


---

# Uniform nonlinear two-sided descent near magnetic fibre saddles

Baseline ebe2dc6323a6bf44e95d80c8d6d19c23a42a9772, 2026-12-09. Follow TWISTED-FIBRE-ROBUST-NEGATIVE-CURVATURE.md. We establish finite-amplitude deterministic descent in a specific smooth, physically scaled direction. This is not a sustained expansion theorem for the differential of the original gradient flow, and does not assert spontaneous escape with high Wilson probability.

## 1. Statement

Use the signed two-dimensional SU(2) fibre with n=N^2, S=sum_p(1-Re Q_p), E=nS, h=n||grad S||, and round link product metric. Fix 0<epsilon<=K. For all sufficiently large N and every field U satisfying epsilon<=E(U)<=K and h(U)<=h0, for sufficiently small h0 depending only on epsilon,K, there is a left-trivialized tangent w and constants r,d,a,M>0 independent of N,U such that, for the product geodesic U(s)_e=exp(s w_e)U_e,
    ||w||_2<=M, max_e |w_e|<=M/N,
    d^2/ds^2 E(U(s))<=-a for -r<=s<=r,             (1)
    E(U(r)), E(U(-r))<=E(U)-d.                      (2)
In particular the entire geodesic segment has uniformly negative curvature in the chosen direction. Neither side in (2) is the original unperturbed gradient trajectory. The chosen tangent may depend discontinuously on U; no global selection is asserted.

## 2. Initial quantitative input

The robust negative-curvature proof, sections 2-5, constructs a specific w with per-edge bound M/N, total norm <=M (enlarge M as needed), and
    n Hess S(U)[w,w]<=-b,   ||Z(0)||_(ell2 faces)<=M/N
for a fixed b>0, where Z_p(0) is the left first derivative of the corrected plaquette. The latter follows from ||Z*||_2<=C/N and ||Z-Z*||_2<=C(h+1/N)/N in that proof. All comparisons are in a common transformed gauge and may be transported back by the action isometries. These estimates, not just existence of a negative eigenvalue, are essential.

## 3. Uniform control of the geodesic second derivative

For each face the exact formula from the preceding proof reads
    Q_p(s)=exp(sY_1)...exp(sY_4) Q_p(0),
where each fixed imaginary Y_i is a signed transported w_e and has norm <=M/N. For this face put
    P_i(s)=exp(sY_1)...exp(sY_(i-1)),
    V_i(s)=Ad_(P_i(s)) Y_i,
    Z(s)=sum_i V_i(s), B(s)=2 sum_(i<j) V_i(s) cross V_j(s).
These are the instantaneous transported left tangents at U(s): each edge still moves with the same left w_e, hence the factor formula applies also based at s. Direct differentiation gives Q'=Z Q and
    S_p''(s)=Re Q_p(s) |Z_p(s)|^2 + Im Q_p(s) dot B_p(s).
Indeed V_i'=[sum_(j<i)V_j,V_i], hence Z'=B. This also follows by the same quaternion product expansion as the previous Hessian formula. Consequently for |s|<=1, uniformly per face,
    |V_i(s)-V_i(0)|<=C |s|/n,
    |Z_p(s)-Z_p(0)|<=C |s|/n,
    |B_p(s)|<=C/n,
    |B_p(s)-B_p(0)|<=C |s|/N^3.                    (3)
Only boundedness of four factors and the commutator inequality are used. Summing over n faces and using the special initial curl estimate gives
    ||Z(s)-Z(0)||_2<=C |s|/N,  ||Z(s)||_2<=C/N,
    ||Q(s)-Q(0)||_2<=C |s|/N.
The last follows by integrating Q'=ZQ in the direct sum of quaternion spaces. Also max_p |Q_p(s)-Q_p(0)|<=C |s|/N by the elementary pointwise bound |Z_p(s)|<=4M/N. The initial energy bound gives ||Im Q(0)||_2<=sqrt(2K)/N.

For the square term in the face Hessian, insert and subtract Re Q(s)|Z(0)|^2. The difference summed in absolute value is bounded by
    ||Z(s)-Z(0)||_2 (||Z(s)||_2+||Z(0)||_2)
       + max |Re Q(s)-Re Q(0)| ||Z(0)||_2^2
    <= C |s|/n.
For the cross-product term insert and subtract Im Q(0) dot B(s). Its difference is bounded by
    ||Q(s)-Q(0)||_2 ||B(s)||_2
       + ||Im Q(0)||_2 ||B(s)-B(0)||_2
    <= C |s|/n,
using (3). Thus the exact scaled action f(s)=n S(U(s)) satisfies
    |f''(s)-f''(0)|<=C |s| for |s|<=1.              (4)
This is a uniform third-variation bound along this particular geodesic, not an operator bound on arbitrary third derivatives.

Choose r>0 so that r<=1 and Cr<=b/2, and set a=b/2. Then f''(s)<=-a throughout [-r,r]. At zero, |f'(0)|<=h M. Taylor's integral inequality on either side gives
    f(s)<=f(0)+h M |s|-(a/2)s^2.
Shrink h0 so that h0 M<=a r/4. The two endpoints satisfy (2) with d=a r^2/4. If needed choose a smaller r before shrinking h0, so that d<min(epsilon,pi^2/4). All choices are independent of N. The claim is nonvacuous only when U exists in the prescribed annulus.

## 4. A one-dimensional small-force width estimate

The same fixed geodesic has constant tangent norm <=M. For eta>=0, if n||grad S(U(s))||<=eta then |f'(s)|<=M eta. Because f''<=-a, for any two parameters s1<s2 satisfying that bound, a(s2-s1)<=f'(s1)-f'(s2)<=2M eta. Thus the set of small-force parameters has Lebesgue measure at most min(2r,2M eta/a). This gives a uniform transverse width along the selected arc. It is not a bound for Haar or Wilson probability: the direction is field-dependent, and no global chart, foliation, or conditional density of the pushed-forward law along this arc has been proved.

## 5. Consequence at the first positive saddle level

Let E_1(N)=n^2(1-cos(pi/n)), the first positive critical energy. Keep epsilon<=E<=K and assume additionally |E-E_1(N)|<=d/2. Then either of the endpoint perturbations satisfies
    E(U(+-r))<=E_1(N)-d/2<=theta E_1(N),
    theta=1-d/pi^2 in (0,1),
because E_1(N)<=pi^2/2. (If the assumed energy annulus does not meet the first-level neighborhood, this corollary has no instances.) The basin theorem in TWISTED-FIBRE-FLOW-BASIN.md therefore applies to the actual exact fibre-only gradient flow starting at either perturbed endpoint. In diffusive time tau=s_flow/n it gives
    E(tau)<=theta E_1(N) exp(-gamma(theta) tau).
In particular for 0<q<1 the time to reach E<=q theta E_1(N) is at most log(1/q)/gamma(theta), uniformly in N. The perturbation is an external, explicitly specified change of the starting field; it is not generated by the unperturbed flow. The estimate does not bound the probability of such a change under the original ensemble. A similar endpoint drop at higher critical levels does not automatically enter the first-level basin.

## 6. Why this is not yet a dynamical or quantum escape proof

A time-dependent direction of negative curvature cannot by itself be integrated into growth of a tangent perturbation along an evolving flow. Equation (4) gives control on a fixed geodesic, not on the moving unstable eigenspace or on the linearized gradient-flow propagator. Although (2) identifies two descent alternatives and section 4 controls a transverse small-force width, neither provides a transported-law anti-concentration estimate for the actual Wilson initial data at a physical smoothing time. We also do not know that the original ensemble enters E<=K with high probability. No probability of spontaneous escape, full spatial flow, quantum retention, collective contraction, decompactification or strict IR inequality has been proved. The historical six continuum gates remain open.

Next target: construct quantitative transverse charts with controlled conditional laws after smoothing, or obtain a uniform unstable cone/propagator bound and a separate original-measure estimate. Do not equate finite externally perturbed descent with autonomous stochastic or deterministic escape.

## 7. Prior art, diagnostics, handoff

The general Morse-theoretic picture is classical (Atiyah and Bott, The Yang-Mills equations over Riemann surfaces, Phil. Trans. R. Soc. Lond. A 308 (1983), 523-615, DOI 10.1098/rsta.1983.0017). A preliminary web search also retrieved Yamamura, The Yang-Mills gradient flow and lattice effective action, PTEP 2016, 073B10, https://academic.oup.com/ptep/article/2016/7/073B10/1752973, concerning the pushed-forward effective law. Indexed excerpts only were examined; they do not supply the conditional anti-concentration required here. We make no novelty claim for geodesic Taylor descent or quaternion differentiation separately. The candidate contribution is the uniform scaled estimate (4) in the specific reconstructed direction and its consequences (1)-(2), the transverse width and first-basin perturbation. No exhaustive prior-art audit or independent review.

JS diagnostics used 120 synthetic local face exponent-product configurations, each with transported tangent sizes O(1/N), initial sum O(1/N^2), and initial curvature O(1/N^2), for N=4,8,16,32,64,128. At five nonzero parameters per case, 600 checks of scaled face Hessian variation and second derivative passed; maximum N^4 |S_p''(s)-S_p''(0)|/|s| below 7.561, maximum derivative finite-difference discrepancy 7.01e-11. These are local synthetic tests, not a reconstruction or full Wilson flow simulation, theorem validation or full repository suite. No executable files changed. Archive full candidate proof in ORIGINAL-PROOFS.md; no numbered milestone or historical gate closure.


---

# Exact transported Wilson density and saddle-direction score

Baseline bb5da2478bb898c8c9139990ce62faa886a24073, 2026-12-09. Follow TWISTED-FIBRE-NONLINEAR-DESCENT.md. We now examine the true original conditional Wilson law transported by the independent magnetic fibre flow, not a surrogate uniform measure at the smoothed endpoint. We derive exact directional identities at stationary saddles and a quantitative early-time entrance obstruction. They do not prove uniform anti-concentration at diffusive time or the quantum mass gap.

## 1. Conditional original measure and exact flow Jacobian

Use the signed two-dimensional N-by-N SU(2) fibre with n=N^2, 2n oriented positive links, round product metric, S=sum_p(1-Re Q_p), and the fibre-only negative gradient flow Phi_s. Take N>=4. In the actual restored stationary three-slice Wilson path of Stage35, reveal every original variable except these fibre links in the middle slice. Write exterior as z. The conditional density rho_0^z relative to product Haar is smooth strictly positive; its log is a constant plus the sum of the signed original Wilson plaquette exponents incident to the fibre. In particular it includes the mixed/base and temporal faces, not just -beta S. For each link e, its conditional log gradient norm is at most 6 beta by the six-incident-face bound and round quaternion metric. Thus
    ||grad log rho_0^z|| <= 6 beta sqrt(2n).             (1)
These statements hold uniformly in the exterior; the outer vacuum factors are fixed by the conditioning. We use the density of the conditional fibre variable, not a new measure on independent fibres.

For each of the four distinct links of a face, with all others held fixed, the scalar trace of its signed plaquette is a linear function of that unit quaternion, including the inverse-link case because inversion is linear on quaternion coordinates. The round S^3 Laplacian on a linear coordinate is -3 times that coordinate. With the convention Delta=div grad this gives the exact identity
    Delta S=12 sum_p Re Q_p=12(n-S).                   (2)
The vector field -grad S is smooth complete on the compact product group, so Phi_s is a diffeomorphism for every finite signed time. The ordinary volume Jacobian J_s(V) of Phi_s obeys the Liouville identity
    log J_s(V)=-12 n s+12 int_0^s S(Phi_u V) du.
Here Haar differs from Riemannian volume only by a fixed normalization, which cancels in Jacobians. The conditional pushed-forward density is therefore
    rho_s^z(U)=rho_0^z(Phi_(-s) U)
      * exp(12 n s-12 int_0^s S(Phi_(-u) U) du).      (3)
This is exact at every finite N,s and every exterior. No backward gradient approximation or equilibrium assumption is made. The smoothing operation leaves the revealed variables fixed by definition; it is not the full spatial flow of the three-slice path.

## 2. Exact saddle score and Jacobian curvature

Let U* be any stationary configuration, H=Hess S(U*) as an intrinsic self-adjoint operator, and w a unit eigenvector with H w=lambda w. Since the trajectory of U* is constant, differentiation of the inverse flow at that point gives D Phi_(-u)=exp(u H). Because grad S(U*)=0, differentiation of the integral in (3) at U* has zero first derivative in every direction. Consequently
    D_w log rho_s^z(U*)=exp(s lambda) D_w log rho_0^z(U*).  (4)
For the Jacobian contribution alone put
    L_s(U)=log rho_s^z(U)-log rho_0^z(Phi_(-s)U).
It is independent of z. Its Hessian is particularly simple at U*: the second derivative of S composed with the inverse map has no acceleration term since its first differential at the stationary point vanishes. Therefore
    Hess L_s(U*)[w,w]=-12 int_0^s lambda exp(2u lambda) du
                     =6(1-exp(2s lambda)).            (5)
For lambda=0 the same formula gives zero. For lambda<0 this is a positive contribution to the LOG density curvature, not a negative one. It is not necessarily the curvature of the full conditional log density.

At positive stationary fields with bounded rescaled action, the preceding uniform curvature theorem supplies lambda<=-c/n with c>0 independent of N and the two winding phases. For tau=s/n, (4)-(5) give
    |D_w log rho_s^z(U*)|<=6 beta sqrt(2n) exp(-c tau),
    6(1-exp(-2c tau))<= Hess L_s(U*)[w,w] <=6.         (6)
In particular the initial score is exponentially suppressed at the exact saddle, but the explicit raw bound grows like beta N. It would take a time of order log(beta N) in tau for (6) alone to imply a bounded full score. No such growing time is allowed as a substitute for a uniform bounded physical time. The full log density Hessian also has the transported raw Hessian and raw score paired with the second differential of the inverse flow. Neither is estimated by (5); claiming a uniform anti-concentration bound from its positive sign would be incorrect.

For any finite endpoint arc U(v), the exact log density ratio from (3) is the difference of the original conditional log densities evaluated at the two backward endpoints, minus 12 times the difference of the accumulated reverse-history actions. The large common 12ns term cancels, but this cancellation alone does not bound either of the remaining differences. A controlled oscillation of those terms along the transverse arcs of the preceding note would yield a conditional width bound within an appropriate Haar flow box. We have not proved such a uniform oscillation or constructed a global disintegration in field-dependent directions.

## 3. Haar volume of the bounded rescaled-action region

There is nevertheless an actual probabilistic consequence of (3) at shorter times. Fix K>0 and let A_K={n S<=K}. Under product Haar, after exact tree gauge fixing, the remaining n+1 link coordinates are independent Haar. To verify this, condition on the tree links and use the unique root-fixed tree gauge; all non-tree links are then independent Haar multiplied by fixed quaternions on their two sides. The horizontal wrap A_0, vertical wrap B in the root column, and the n-1 plaquettes other than the corner are also independent Haar: convert the non-tree vertical links row by row to the N-1 nonwrapping plaquettes using the triangular recursion V_(i+1,j)=P_(i,j)V_(i,j); conditional on these and A_0, convert the other horizontal wraps to the first N-1 wrapping plaquettes by the triangular row recursion. Each conversion uses multiplication and/or inversion preserving Haar, and the omitted corner face is fixed by the winding commutator. Fixed central signs preserve Haar as well.

For n>=8K, A_K forces all these n-1 corrected plaquettes to have positive scalar coordinate and imaginary part F_j of norm <=1/2, with sum_j |F_j|^2<=2K/n. On the positive hemisphere the normalized Haar density in F coordinates is (2 pi^2 sqrt(1-|F|^2))^(-1), bounded by an absolute constant there. Thus Haar(A_K) is at most an absolute constant to the n-1 power times the Euclidean ball volume in dimension D=3(n-1) of squared radius R^2=2K/n. The elementary Gaussian bound on that volume is (2 pi e R^2/D)^(D/2): integrate exp(-t |x|^2) at t=D/(2R^2) and compare to its minimum on the ball. Hence for a constant C_K>=1,
    Haar(A_K)<= min(1,(C_K/n)^(3(n-1))).              (7)
The exact global product constraint on the omitted face can only decrease this upper. This is a joint all-face small-ball estimate, not a model that assumes independent physical Wilson plaquettes.

## 4. Actual early-time entrance obstruction

The inherited one-link conditional density bound of Stage164, with tilted Haar field length <=6 beta, is D_beta=16(1+6 beta)^(3/2). It holds conditioned on all other original variables. By the tower property it also bounds the one-link conditional density when only the exterior and any prefix of the remaining fibre links is revealed. The chain rule of conditional densities gives
    rho_0^z(U)<=D_beta^(2n)
almost everywhere. The density is continuous, so this also holds pointwise for the fixed exterior conditional density. Equation (3), S>=0 and (7) yield
    Pr_z(Phi_s U in A_K)
      <= p_s := min(1,D_beta^(2n) exp(12ns)
                           (C_K/n)^(3(n-1))).         (8)
The event is gauge invariant and fibre action decreases under the deterministic flow, so this is also a bound for entrance into A_K by time s. The estimate holds uniformly in the revealed exterior, and hence by averaging conditional on a neighboring physical orbit, as in TWISTED-FIBRE-FLOW-BASIN.md. The inherited positive-transfer rare-event compression of that note applies to the actual spectral band [r,1], r>0: the normalized band-weighted event probability is at most min(1,p_s/r). This uses the original transfer, with the event pulled back to the original slice, not a new transfer constructed from smoothed fields.

On a logarithmically tuned trajectory beta=O(log n), fix 0<delta<1/4 and s<=(1/4-delta) log n. Taking logs in (8) gives
    log p_s <= -12 delta n log n + O(n log log n)
for sufficiently large n, since 2n log D_beta=O(n log log n). In particular
    Pr_z(entrance by s)<= exp(-c_delta n log n)
eventually for some c_delta>0. This rules out entrance into bounded E=nS after only the indicated short smoothing time with high probability. The estimate is a lower bound on the time needed, not an upper bound; it is not sharp. The lower scale log n is negligible against n=N^2, so (8) neither proves nor refutes entry at fixed positive diffusive time. Indeed the exponential volume factor in (8) is then of order exp(O(n^2)) and the bound is vacuous. The same applies to the band-weighted consequence unless a nontrivial p_s/r is available.

## 5. Next obligations and research decision

We now know the actual transported density exactly and its Jacobian curvature at a fixed saddle. The conditional density comparison at finite physical time remains the principal obstruction: the raw endpoint and reverse-history terms in (3) must be controlled jointly, or bypassed using a different collective mechanism. Neither strict negative curvature nor the earlier deterministic two-sided descent supplies this measure control. We still have no upper bound for entrance into bounded E, uniform saddle residence probability, autonomous unstable propagation estimate, or a full spatial flow theorem. The classical fibre problem is only an intermediate route; no quantum-state retention, collective contraction, decompactification or continuum mass gap has been obtained.

The next useful target is an original-law estimate on the backward endpoint and accumulated-action differences along a transverse family, or a route to a direct physical-scale smoothing/collective estimate that avoids reverse-time density growth. Do not iterate merely on exact-saddle derivatives as if these were a probabilistic proof. No numbered milestone or historical gate closure.

## 6. Prior art, diagnostics, handoff

The general lattice gradient-flow effective-density evolution is established in R. Yamamura, The Yang-Mills gradient flow and lattice effective action, PTEP 2016, 073B10, DOI 10.1093/ptep/ptw097, https://academic.oup.com/ptep/article/2016/7/073B10/1752973 (see the exact flow-dependent action equation, including the Laplacian term). The indexed publisher text and abstract were checked in this stage. We make no originality claim for the general Liouville identity or the elementary Laplacian and volume estimates. The candidate incremental results are their combination for the actual conditioned magnetic fibre, the exact stationary-direction identities (4)-(5) with uniform negative-curvature input, and the explicit early-time probability and band consequence (8). No exhaustive prior-art audit or independent correctness review.

JS diagnostics used the exact one-plaquette four-link flow, for which the angle obeys theta'=-4 sin(theta). For 40 pairs of flow times and endpoint perturbations, the closed inverse-volume Jacobian was compared with numerical integration of the divergence; maximum discrepancy 4.12e-11. Eight additional finite-difference checks of the stationary negative-direction Jacobian curvature (5) passed, maximum discrepancy 1.00e-8. These are local consistency checks only; no original Wilson ensemble simulation, full repository tests or independent mathematical verification. No executable files changed. Archive full candidate proof in ORIGINAL-PROOFS.md. All six historical continuum gates remain open.


---

# Wilson directional score: volume-free moments, exact saddle cancellation and conditional obstruction

Baseline 4a632c0c9afae2cd165740f184496626ead5edfd, 2026-12-09. Follow TWISTED-FIBRE-TRANSPORTED-WILSON-DENSITY.md. We distinguish the integrated original conditional law, its gauge-invariant marginal, and a pointwise arbitrary-exterior density. This removes a volume loss for directional score moments and gives exact vanishing of the marginal score in negative directions at positive bounded-action stationary saddles. A separate actual exterior construction shows why the old all-exterior pointwise bound cannot be uniformly improved to a volume-free bound for the previously constructed smooth descent directions. No fixed-physical-time escape probability is proved.

## 1. Conditional original measure and a local Hessian bound

Use the signed two-dimensional N-by-N SU(2) fibre with n=N^2, 2n compact spatial links, round product metric, S=sum_p(1-Re Q_p), and the actual restored stationary Wilson path as in the previous density note. Reveal all other original variables z; write rho_0^z for the conditional density relative to product Haar. Its log is a constant plus the sum of original signed incident Wilson plaquette exponents with coupling beta>=0. Outer vacuum factors do not depend on these middle-slice variables. We require ordinary nondegenerate lattice extents so each incident face contains each participating link once, as in the inherited six-face bound.

Let w=(w_e) be any fixed left-trivialized collection of imaginary quaternions, and D the vector field generating left multiplication U_e -> exp(t w_e) U_e, with W^2=sum |w_e|^2. The direction is fixed independently of the random fibre U, although it can depend on the fixed exterior z when proving a conditional statement. D has zero Haar divergence. Along the product geodesic its action on one signed trace is the derivative of a four-factor quaternion product. The second derivative of that trace has magnitude at most (sum_(e in face and varied) |w_e|)^2: the diagonal terms are bounded by |w_e|^2 and the ordered cross terms by 2|w_e||w_f|, because unvaried unit factors and adjoints have norm one. By Cauchy-Schwarz and at most six faces per link,
    |D^2 log rho_0^z| <= 24 beta W^2 =: B.             (1)
This is a pointwise bound uniform in exterior and size. It also bounds the intrinsic Hessian in this direction because the product curve is a geodesic.

## 2. Volume-free directional score moments

Put X=D log rho_0^z and write E_z for expectation in this conditional law (not expectation over the exterior with U fixed). Haar integration by parts gives
    E_z[D f]=-E_z[f X]
for smooth f. In particular E_z X=0 and
    E_z X^2=-E_z D X<=B.
Taking f=X^(2k-1) gives for integers k>=1
    E_z X^(2k)=-(2k-1) E_z[X^(2k-2) D X]
                  <=(2k-1) B E_z X^(2k-2).
Therefore E_z X^(2k)<=(2k-1)!! B^k. A stronger two-sided moment-generating estimate follows directly: let M(t)=E_z exp(t X), then
    M'(t)=-t E_z[(D X) exp(t X)].
For t>=0, M'(t)<=t B M(t), and the same argument applies to -X by replacing D by -D. Since M(0)=1,
    E_z exp(t X)<=exp(B t^2/2) for every real t.        (2)
Consequently for B>0, Pr_z(|X|>=u)<=min(1,2 exp(-u^2/(2B))) for u>0, and for B=0 the score is identically zero by its second moment. For W=1 the root mean square is at most sqrt(24 beta), independent of N, not O(beta N). This is an averaged raw-law estimate, not a pointwise bound at a rare configuration.

The same assertions hold for any mixture of these conditional laws with a mixing measure independent of U in the integral representation rho(U)=int rho_0^z(U) nu(dz). For fixed w independent of z, differentiation under the integral shows D log rho is the posterior mean of X, so Jensen gives (2) and the moments for the marginal. The marginal directional log Hessian obeys
    D^2 log rho = posterior_mean(D X)+posterior_var(X)
                >= -B.                                (3)
In particular this applies to the actual unconditional fibre marginal. One may also condition on the neighboring physical orbit, with the conditional mixing law for z and a fixed w for each such orbit. The same mixture argument then applies for almost every such orbit. Compactness, the explicit uniform raw density/derivative bounds at each finite N,beta and dominated differentiation justify these formulas even if the mixing distribution is only a probability measure. No uniform upper bound for the marginal log Hessian follows from (3).

## 3. Exact score cancellation in every negative direction of a magnetic saddle

For the unconditioned actual fibre marginal, and also the marginal conditional on any neighboring physical orbit for almost every orbit, the density is invariant under all vertex gauges on the fibre. Indeed apply a gauge transformation at the middle-slice fibre vertices and change variables in the integrated exterior; the original measure and the neighboring physical orbit are invariant. The same is true for the conditional push-forward by the independent fibre-only flow Phi_s, since it is gauge equivariant and Haar is gauge invariant. Use the smooth positive representatives provided by the mixture and flow formulas. These invariance assertions are NOT generally true of the fully exterior-conditioned law rho_0^z with z held fixed.

Take a positive bounded-rescaled-action exact saddle U*, at sufficiently large N so all corrected plaquettes have positive real part. In the exact tree gauge the classification gives all links in a common U(1) about an imaginary unit J, and Q_p=exp(alpha J), alpha=m*pi/n in (0,pi/2), m positive odd. Constant gauge rotations exp(theta J) stabilize U* and act on its tangent space by edgewise adjoint rotations. The tangent decomposes orthogonally into neutral directions with w_e parallel J on every edge and charged directions with w_e perpendicular J. Gauge invariance implies the intrinsic Hessian H of S at U* commutes with the stabilizer action. It preserves the neutral space and its orthogonal complement. On neutral tangents the product geodesic stays in the common Abelian subgroup, so
    H[w,w]=cos(alpha) sum_p (sum_(e in boundary p) signed w_e along J)^2>=0.
Hence every negative eigenvector of H is entirely charged. For any smooth gauge-invariant scalar density r, its differential at U* is invariant under the stabilizer. The rotation exp(pi J/2) acts as minus identity on every charged direction, so D_w log r(U*)=0 there. Apply this to the actual smoothed marginal:
    D_w log rho_s(U*)=0 for every w in the negative spectral space of H,
                         every finite s>=0.           (4)
The same result holds for the indicated neighboring-orbit conditional marginal, not for individual revealed exteriors. The exact negative eigenvalue bound of the previous stages therefore supplies at least one such direction with an instability rate bounded below in physical units. The cancellation is independent of beta,N and time, and does not rely on waiting log(beta N) in rescaled flow time. It does not imply a bound on the second derivative of the full smoothed log density. In fact at a fixed saddle the second derivative of a stabilizer-invariant scalar function on a charged plane is symmetry-allowed and may be arbitrarily large or small; the first derivative cancellation cannot constrain it.

## 4. Sharpness of the all-exterior raw pointwise bound for smooth descent directions

The previous all-exterior estimate |D log rho_0^z|<=6 beta sum_e |w_e| is not just a loose use of Cauchy-Schwarz for the smooth delocalized directions used in the saddle construction. We demonstrate this on actual allowed Wilson exteriors, not on abstract product distributions.

Use a stationary magnetic fibre U* as above, and a base lattice with at least three spatial fibres and two distinct neighboring time slices, as in the restored three-slice path. Prescribe the other variables as follows. In the middle time slice choose all base links identity and adjacent compact fibres identical to U* in their raw periodic link coordinates. Then every mixed base/compact plaquette meeting the chosen fibre equals I and contributes zero first derivative under any fibre link tangent. The signed compact plaquette sum is stationary by definition. Choose temporal links between the three slices identity. For every compact edge e of the chosen fibre, in each of the two neighboring time slices prescribe its corresponding link
    V_e=exp((pi/2) w_e/|w_e|) U*_e if w_e!=0,
        U*_e if w_e=0.
There is no constraint requiring those neighboring slice configurations to be flat or mutually related; other raw links may be arbitrary. The magnetic sign is on compact plaquettes, not mixed temporal ones. Both temporal plaquette exponents involving e have scalar trace equal, up to cyclic permutation/inversion, to Re(U_e V_e^(-1)). Thus their derivatives at U* along w_e each equal |w_e|: explicitly Re(exp(t w_e) exp(-(pi/2) w_e/|w_e|))=sin(t |w_e|). Outer vacuum factors remain constant when the middle fibre varies. At this exterior z* the exact conditional score is
    D_w log rho_0^(z*)(U*)=2 beta sum_e |w_e|.         (5)
For each fixed finite lattice the raw fields are admissible and every sufficiently small exterior neighborhood preserves a strictly positive fraction of this derivative by continuity; the original stationary path has strictly positive density on admissible finite configurations (the positive transfer kernel and vacuum give positive weights). No volume-uniform lower bound on the probability of those neighborhoods is asserted. If needed (5) may be read as a supremum over exterior values, or an essential supremum via such neighborhoods.

For the specific negative Rayleigh tangent w of TWISTED-FIBRE-UNIFORM-SADDLE-CURVATURE.md at fixed odd m and sufficiently large N, we have max_e |w_e|<=M_m/N and H[w,w]<=-m*pi/n. Its squared norm is bounded below independently of N: by the exact local Hessian formula in TWISTED-FIBRE-ROBUST-NEGATIVE-CURVATURE.md, Re Q*=cos(alpha)>0, |F*|=sin(alpha), and |B_p|<=3 sum_(e in boundary p)|w_e|^2. Summing faces counts each edge twice, so H[w,w]>=-6 sin(alpha) ||w||^2. Since sin(alpha)<=m*pi/n, the negative Rayleigh inequality implies ||w||^2>=1/6. Hence sum |w_e|>=||w||^2/max |w_e|>=N/(6 M_m). Equation (5) gives a raw score >=beta N/(3 M_m). The same order holds after unit normalization because the total norm is also bounded above. This result is for the constructed negative Rayleigh directions, which need not be exact Hessian eigenvectors. It does not prove a corresponding lower for every negative eigenvector or for the typical exterior. In particular it rules out a uniform O(sqrt(beta)) raw POINTWISE all-exterior score bound for these directions. Averaging over the actual gauge-invariant law, not refining the worst-case triangle inequality, is essential.

## 5. A transported integration-by-parts identity and its limitation

Let T=Phi_s and mu_s=T_*mu_0 for any one of the raw laws above. Transport the fixed raw vector field D by T, denoting the resulting smooth vector field by V_s. For any smooth f, the chain rule and the raw integration-by-parts identity give
    int V_s f dmu_s = -int f (X composed with T^(-1)) dmu_s.
Thus the divergence relative to the transported probability measure (defined by the negative integration-by-parts functional) satisfies
    div_(mu_s) V_s = X composed with T^(-1).
Its moment-generating bound is exactly (2), for all finite s. Equivalently if rho_s is relative to Haar,
    V_s log rho_s + div_Haar V_s = X composed with T^(-1).
This transports a volume-free directional score PLUS divergence bound, not a bound for V_s log rho_s separately. The norm, geometry and Haar divergence of V_s at diffusive time remain uncontrolled. At an exact stationary point an initial negative eigenvector expands under the forward differential, but the preceding identity gives no control at nearby random endpoints or for normalized, adaptively selected directions. Thus neither (2), (4) nor this identity is a conditional anti-concentration estimate for the actual smoothed saddle tubes.

## 6. Prior art, diagnostics and research decision

Haar integration by parts is standard in lattice Schwinger-Dyson identities; see Chatterjee, Frasca, Ghoshal and Groote, Exact Lattice Identities and Continuum-Limit Dyson-Schwinger Equations for Yang-Mills Theory, arXiv:2608.05415 (2026), and Vercauteren, Schwinger-Dyson equations for manifestly gauge invariant correlators, PoS(QCD-TNT-II)049, https://pos.sissa.it/136/049. The conditional score/Hessian decomposition is the standard missing-data or Louis identity; the public search also retrieved https://www.tandfonline.com/doi/full/10.1080/02664763.2024.2383284. The stabilizer argument is an elementary invariance consequence in the classical Yang-Mills Morse-theory setting. No originality claim is made for these general tools. Candidate incremental results are the explicit actual Wilson conditional score moment bound, the exact cancellation for the smoothed gauge-invariant magnetic saddle marginal and the matching-order worst-exterior example for the reconstructed smooth directions. Only public abstracts/indexed excerpts were checked; no exhaustive priority review or independent correctness review.

Diagnostics: 84 numerical moment-recursion checks on smooth circular test densities exp(a cos x+b cos 2x), with a=0,0.1,1,3,10,30,100 and b=0,0.3,1.1, four even moments each, passed. Maximum integration-by-parts residual 4.37e-13. These are toy scalar consistency checks of the general score argument, not lattice Wilson simulations, theorem verification or full repository tests. No executable files changed. Archive full candidate proof in ORIGINAL-PROOFS.md.

The next meaningful question is control of the full transported marginal log density curvature or of a transverse conditional law after physical-time smoothing. The all-exterior pointwise strategy is obstructed by (5); the integrated moment bound cannot simply be conditioned on a rare saddle neighborhood or applied to a field-adapted tangent. Bounded-energy entrance remains unproved. No uniform saddle escape, autonomous propagator control, quantum collective contraction, decompactification or mass gap has been obtained. No numbered milestone or historical gate closure.


---

# Transported log-density Hessian at magnetic saddles: exact neutral acceleration and conditional obstruction

Baseline 315d8ca4a28aadcbcbdbb61b052bdf7ae0f3a595, 2026-12-09. Follow TWISTED-FIBRE-WILSON-SCORE-CANCELLATION.md. We compute the full transported log-density Hessian in negative eigen-directions of an exact positive bounded-action magnetic fibre saddle. We isolate the neutral acceleration and posterior exterior terms, establish a lower bound along a specially transported geodesic, and construct actual allowed original Wilson exteriors where the intrinsic log-density curvature tends to minus infinity at every fixed diffusive time as beta grows. This excludes a uniform all-exterior curvature lower bound, not an actual marginal escape theorem.

## 1. Full intrinsic Hessian identity

Use the signed two-dimensional SU(2) fibre, n=N^2, round product metric, S=sum_p(1-Re Q_p), and fibre-only negative gradient flow Phi_s. For any one of the raw positive smooth conditional or marginal densities from the previous notes put ell_0=log rho_0. The exact Liouville identity is
    ell_s(U)=ell_0(Phi_(-s) U)+L_s(U),
    L_s(U)=12ns-12 int_0^s S(Phi_(-u) U) du.
In particular L_s is independent of the exterior and grad L_s(U*)=0 at every stationary U*. Write H=Hess S(U*) as an operator, let w be a unit eigenvector with H w=lambda w, lambda<0, and let G=grad ell_0(U*).

Use normal coordinates at U* and the endpoint geodesic c(t)=Exp_(U*) (t w). Denote by A_s the covariant second derivative at t=0 of Phi_(-s)(c(t)). The backward flow solves the positive gradient equation. Its base trajectory is constant at U*, hence the first variation is exp(sH)w=exp(s lambda)w. The normal-coordinate second variational equation gives
    A'_s=H A_s+exp(2s lambda) T,    A_0=0,
    T=(nabla_w Hess S)(w) at U*,
and therefore
    A_s=int_0^s exp((s-u)H) T exp(2u lambda) du.     (1)
Here T is the vector obtained by raising the final index of the third covariant derivative of S on w,w. At a stationary point that third derivative is symmetric. For a direct justification, in normal coordinates the Christoffel symbols vanish at the stationary point; derivatives of Christoffel symbols or inverse metric multiplying grad S vanish there as well, so differentiating the coordinate positive gradient vector field twice gives exactly T. The initial geodesic has zero coordinate acceleration at zero. No nonlinear flow estimate away from U* is asserted.

By the covariant chain rule, and the exact Jacobian Hessian from the density note,
    Hess ell_s(U*)[w,w]
       = exp(2s lambda) Hess ell_0(U*)[w,w]
         + <G,A_s> + 6(1-exp(2s lambda)).             (2)
The last positive contribution follows by integrating the stationary Hessian of S along the inverse differential, as in the earlier note. Formula (2) holds whether the raw density is gauge invariant or not. Even for a gauge-invariant density with D_w ell_0=0, it is generally invalid to omit <G,A_s>.

## 2. Neutral structure and the backward amplification issue

At a positive bounded-rescaled-action exact saddle and sufficiently large N, use the tree gauge of the classification: all links commute with J, a unit imaginary quaternion, Q_p=exp(alpha J), alpha=m*pi/n, m positive odd, alpha<pi/2. Under the stabilizer rotation exp(pi J/2) the neutral tangents (parallel to J on each edge) are fixed and charged tangents (perpendicular to J) are negated. As proved in the score-cancellation note, H preserves both subspaces and is nonnegative on the neutral subspace, so every negative eigenvector w is charged. Equivariance of the third derivative and the fact that its first two arguments are both w imply that T is neutral. Consequently A_s is also neutral. The raw gauge-invariant marginal G is neutral and orthogonal to infinitesimal gauge orbit directions, but need not vanish in the remaining neutral directions.

In neutral edge angle coordinates the Hessian is precisely cos(alpha) times the discrete curl quadratic form, since neutral product geodesics stay Abelian. In particular its eigenvalues are nonnegative and may be of order one rather than n^(-1). For example the nonzero neutral Fourier eigenvalues for a periodic square are
    nu(k,l)=4 cos(alpha) [sin^2(pi k/N)+sin^2(pi l/N)],
with one transverse polarization at each nonzero momentum; the other polarization has zero curl. This follows by diagonalizing the forward difference curl on the two edge orientations. The constant harmonic modes have zero curl as well. If T_nu is the projection onto an eigenspace of the neutral Hessian, (1) gives exactly
    (A_s)_nu = ((exp(s nu)-exp(2s lambda))/(nu-2lambda)) T_nu.
The denominator is positive because nu>=0>lambda. For s=tau*n and a fixed positive tau, the positive neutral eigenvalues of order one have exponentially growing backward factors. We do not claim that T_nu or its pairing with G is necessarily nonzero on such high modes in the actual saddle. The point is that the earlier stabilizer cancellation controls the charged score only and does not provide estimates on these neutral coefficients or their pairings. Bounding A_s by an unrestricted backward operator norm does not give a useful physical-time estimate.

## 3. Exact posterior exterior formula

For the actual fibre marginal, write rho_0(U)=int rho_0^z(U) mu(dz) as in the score-cancellation note, with exterior mixing law mu; the same reasoning works for the neighboring-orbit conditional marginal for almost every such orbit. Define the probability pi_* on exteriors by
    pi_*(dz)=rho_0^z(U*) mu(dz)/rho_0(U*).
Since Phi_(-s)(U*)=U* and exp(L_s(U*)) is independent of z, the posterior pi_* at the saddle is EXACTLY THE SAME for every s. At each finite N,beta, smooth positive density and uniform raw derivative bounds justify differentiating under the exterior integral. Let G_z=grad log rho_0^z(U*) and X_z=<G_z,w>. The Hessian-of-log-mixture identity gives the raw marginal Hessian as the posterior mean of conditional Hessians plus Var_(pi_*)(X_z). Combining with (2) yields
    Hess ell_s(U*)[w,w]
      = exp(2s lambda) (E_(pi_*) Hess ell_0^z[w,w] + Var_(pi_*)(X_z))
        + <E_(pi_*) G_z,A_s> + 6(1-exp(2s lambda)).    (3)
For the gauge-invariant marginal E_(pi_*) X_z=0 by the preceding stabilizer argument. However the raw-law score moment bound from the preceding note integrates U under rho_0^z, not z under pi_* at this particular fixed U*. It cannot be substituted for an estimate of Var_(pi_*)(X_z). Formula (3) identifies a concrete required collective quantity: a posterior exterior response at the saddle together with the neutral acceleration pairing. Neither a favorable sign for the total Hessian nor a uniform lower bound follows from the earlier score cancellation alone.

## 4. A true original-Wilson aligned-exterior obstruction

Assume a nondegenerate spatial base with at least three fibres, the distinct neighboring time slices of the restored stationary three-slice path, and the same magnetic signs on compact plaquettes. Fix one exact bounded positive flux saddle U* of the middle compact fibre. Choose the revealed exterior as follows: all incident base and temporal links are identity, and in the two adjacent spatial fibres and two adjacent time slices the corresponding compact links equal U* in their raw periodic link coordinates. These are allowed original link assignments; no requirement that those exterior fields be minima or typical under the Wilson law is used. Each of the four noncompact incident faces per chosen compact link has signed scalar trace Re(U_e (U*_e)^(-1)), up to cyclic permutation or inversion. The two compact incident faces per link are accounted for by the compact action itself. The magnetic sign is on compact faces, not mixed ones. The outer vacuum factors are fixed under the conditional middle-fibre variation. Thus the original conditional log density, up to a constant independent of U, is exactly
    ell_0^z(U)=-beta S(U)+4 beta sum_e Re(U_e (U*_e)^(-1)).
In particular its full gradient vanishes at U*, and its intrinsic Hessian there is
    Hess ell_0^z(U*)=-beta (H+4 I).
The identity follows because the second derivative of Re(exp(t v_e)) at zero is -|v_e|^2. In (2) the nonlinear acceleration term therefore vanishes exactly for this exterior, giving
    Hess ell_s^z(U*)[w,w]
      =6(1-exp(2s lambda))-beta(4+lambda) exp(2s lambda). (4)

The earlier uniform negative curvature proof ensures a negative eigenvalue <=-c_m/n at every fixed positive odd flux m for sufficiently large N. We also have a lower bound on ALL negative eigenvalues. In the exact local Hessian formula, the square term has coefficient cos(alpha)>0, and the cross term B_p=2 sum_(i<j) Y_i cross Y_j obeys |B_p|<=3 sum_(e in boundary p)|w_e|^2. Each edge occurs in two compact faces. Therefore
    H >= -6 sin(alpha) I >= -(6 m*pi/n) I.
For a unit negative eigenvector and large N, 4+lambda>=3. Thus at s=tau*n for any fixed finite tau>=0,
    Hess ell_(tau*n)^z(U*)[w,w] <= 6-3 beta exp(-12 m*pi*tau).  (5)
Along any beta->infinity refinement with fixed m and tau, the right side tends to minus infinity. The obstruction holds even though the entire raw conditional score vanishes at U*, so the problematic term in this example is not a first derivative or inverse-flow acceleration.

For each fixed finite N,beta,s the formula depends continuously on the revealed links (normalizing constants do not affect its derivatives in U); thus a neighborhood of the displayed exterior preserves any strictly relaxed inequality. The original finite stationary path has strictly positive density on these admissible raw link configurations, as in the previous score obstruction. Hence this is also an obstruction to an essential all-exterior lower bound, not merely an isolated invalid exterior. We do not assert a uniform lower probability for these neighborhoods. In particular (5) does NOT prove that the actual gauge-invariant marginal has diverging negative curvature, that the typical conditional exterior does so, or that saddle escape in the true law fails.

## 5. A transported geodesic that removes acceleration exactly

There is a useful exact limited positive statement. Instead of the endpoint geodesic, choose the curve
    c_s(v)=Phi_s(Exp_(U*) (exp(s lambda) v w)).
Its initial point is U*, its tangent at zero is w, because D Phi_s(U*) w=exp(-s lambda)w, and its backward image is precisely the raw geodesic with scaled parameter. The Jacobian term L_s has zero first derivative at U*, so its second derivative along c_s is the same as its intrinsic Hessian along w, independently of the acceleration of this chosen curve. Thus for any original conditional density or gauge-invariant mixture,
    (ell_s o c_s)''(0)
       =exp(2s lambda) Hess ell_0(U*)[w,w]
           +6(1-exp(2s lambda))
       >=6-(6+24 beta) exp(2s lambda).                 (6)
The lower bound uses the raw directional log-Hessian lower from the previous note, valid for conditional laws and mixtures. This is a curvature of the log density along a specifically transported curve, NOT a lower bound for its intrinsic Hessian when grad ell_s is nonzero. Nor is it a bound on a conditional one-dimensional density along the curve with its own transverse Jacobian. At s=tau*n the negative term is bounded in magnitude by (6+24 beta) exp(-2 c_m tau); to guarantee a positive lower bound by (6) alone requires tau growing at least of logarithmic order in beta in this sufficient estimate. No uniform finite-length geometry of c_s, quantitative transverse foliation, or actual transported-law anti-concentration has been shown. The aligned exterior example explains why one cannot remove the growing beta in (6) uniformly over all raw exteriors at a fixed diffusive time.

## 6. Handoff and decision

The exact second derivative formula and actual aligned exterior counterexample reject the proposed uniform all-exterior curvature strategy at bounded physical time. The marginal problem is distinct and remains open; posterior response (3) and neutral acceleration pairing are not controlled. Even a saddle-point curvature bound would require a neighborhood estimate before implying a probability bound. Entry into E<=K from rough original fields, autonomous unstable propagation or saddle escape, and quantum collective retention/contraction remain unproved. The independent fibre action is not the full spatial flow, and decompactification remains missing. Do not iterate worst-exterior curvature refinements as progress on a quantum mass gap; any continuation must use the actual joint law or a genuinely different mechanism.

Prior art: R. Yamamura, The Yang-Mills gradient flow and lattice effective action, PTEP 2016, 073B10, DOI 10.1093/ptep/ptw097, https://academic.oup.com/ptep/article/2016/7/073B10/1752973 (publisher article text checked, including the general exact effective-action equation). The general variational, Hessian-chain-rule and mixture identities are classical; no priority is asserted for them. The specific application to the bounded magnetic saddles and the conditional aligned Wilson obstruction (4)-(5) are candidate incremental contributions; no exhaustive prior-art search or independent correctness review.

Diagnostics in JS: 48 directional finite-difference checks of the exact raw aligned-exterior log Hessian shift and vanishing score on explicit periodic signed flux fields with N=4,8,16,32 and m=1,3; max score residual 1.61e-7, max Hessian-shift residual 4.74e-7. 45 numerical integration checks of the second-variation spectral coefficient in (1), with negative lambda and nonnegative nu, max relative-or-absolute residual 7.20e-13. These are arithmetic and local consistency checks only, not a complete original measure simulation, proof verification, or full repository suite. No executable files changed. Archive full candidate proof in ORIGINAL-PROOFS.md. No numbered milestone or historical gate closure; all six independent continuum gates and strict infrared criterion remain open.


---

# Collective posterior response from the four adjacent Wilson fibres

Baseline 142a2d8023c844f6ae0bc2654a8620a2a7c8bc84, 2026-12-09. Follow TWISTED-FIBRE-TRANSPORTED-HESSIAN-OBSTRUCTION.md. The previous all-exterior intrinsic curvature strategy is false. Here we integrate the actual surrounding Wilson fields and bound a definite portion of the posterior score variance that enters the marginal log-density Hessian. This is a genuine unconditional-marginal estimate, not a typical-exterior assumption, but the improvement is only in the coefficient of beta. It does not remove that factor, bound the neutral acceleration, or prove an escape probability or quantum mass gap.

## 1. Statement

Use the original signed compact N-by-N SU(2) fibre in the middle spatial slice, with n=N^2, compact Wilson action S, and round link product metric. Take N>=4, a periodic remaining spatial base direction of length at least four, and the actual restored stationary path on time slices -2,-1,0,1,2. Magnetic signs are on compact plaquettes, with the same twist on all compact fibres. Let rho(U) be the actual unconditional middle-fibre density relative to product Haar. Fix any central compact field U, not necessarily a saddle, and any fixed left tangent w=(w_e) of squared norm W^2=sum |w_e|^2.

For each central compact edge e there are four mixed incident faces, indexed by j=1,2,3,4 (the two base directions and two time directions). Let a_(e,j) in [-1,1] be the expectation of the scalar mixed plaquette trace in the actual posterior exterior law conditional on this fixed U. Define X as the raw conditional log-density directional score at U, considered now as a random function of that exterior. We prove
    Var(X | U) >= beta sum_(e,j) |w_e|^2 a_(e,j)^2/(11+a_(e,j)).   (1)
In particular the actual marginal intrinsic log-Hessian satisfies
    Hess log rho(U)[w,w]
      >= -beta Hess S(U)[w,w]
         -beta sum_(e,j) |w_e|^2 11 a_(e,j)/(11+a_(e,j))
      >= -beta Hess S(U)[w,w] -(11/3) beta W^2.       (2)
The coefficient 11/3 improves the direct conditional all-exterior coefficient 4 after exterior integration. It is not a uniform-in-beta lower bound. No assumption on posterior mixed-face alignment, independence, concentration, or small fluctuations is made.

## 2. Actual posterior and a coordinated exterior variation

Use the restored stationary finite-window law of PROOF-35.md, translated and extended to the five consecutive slices stated above. This is allowed because that law is the restriction of the full stationary path with independent vertex gauges at each slice. Its density relative to product spatial and temporal Haar is the original signed Wilson plaquette factors in the interior, together with the two exterior endpoint vacuum/half-action weights. Those endpoint weights depend only on slices -2 and 2, and are unchanged by every variation below. No surrogate independent-fibre model or perturbative approximation is used.

Condition on the chosen middle fibre U. Denote the posterior on all other links by pi_U, with positive density p_U(z). The unconditional rho is smooth and positive as discussed in the previous score note. Its conditional central score X(z) is the derivative of the joint log density with respect to the central direction w. Equivalently it is the derivative of the raw exterior-conditioned central log density, since the latter's normalization depends on z but not on U.

Each central positive compact edge e from x to y has one corresponding parallel compact edge V_(e,j) in each of the four adjacent fibres. Let K_x,K_y be the base or temporal transports from x,y to that adjacent fibre, using inverse links for a negative direction. The real trace of the mixed face can be written
    M_(e,j)=Re(U_e K_y V_(e,j)^(-1) K_x^(-1)).
Cyclic permutation and inversion preserve its scalar trace, so this expression works for either side. Each such face contains exactly one central edge and one corresponding adjacent compact edge. Set a_(e,j)=E_(pi_U) M_(e,j).

Let D be the central vector field with left tangents w_e. For any deterministic real coefficients b_(e,j), define a posterior exterior vector field V_b changing only those adjacent compact edges by
    V_(e,j)(t)=exp(t b_(e,j) Ad_(K_x^(-1)) w_e) V_(e,j).
The connecting base and temporal links are fixed. The varied edges are distinct, none is a connecting link, and none lies at a time-window endpoint. In particular V_b is Haar-divergence-free: conditioned on all other variables, it is a collection of left multiplications with constant generators in the varied coordinates. Its second derivatives involve no derivatives of those coefficients. It commutes with D because the coefficients depend on neither the varied central nor adjacent compact edges. These properties hold globally on the raw link product, without choosing a gauge.

For a single mixed face, the combined variation with b_(e,j)=1 conjugates its product by exp(t w_e) and preserves its scalar trace exactly. More generally the mixed face scalar trace with central parameter t and adjacent parameter v is Re(exp((t-b_(e,j) v) w_e) U_e K_y V_(e,j)^(-1) K_x^(-1)). Thus
    D^2 M_(e,j)=-|w_e|^2 M_(e,j),
    V_b D M_(e,j)=b_(e,j)|w_e|^2 M_(e,j).
The remaining contribution to X is -beta D S(U), deterministic under pi_U. We obtain the exact collective response identity
    E_(pi_U) V_b X = beta sum_(e,j) b_(e,j)|w_e|^2 a_(e,j).      (3)

## 3. Exterior Fisher cost with the same face alignment

Put Y_b=V_b log p_U. Exterior Haar integration by parts gives E Y_b=0,
    Cov(X,Y_b)=-E V_b X,
    E Y_b^2=-E V_b^2 log p_U.                         (4)
All integrals in this proof are under pi_U. These identities are justified by integrating first in the adjacent compact links with all other variables fixed, since the endpoint vacuum factors and the generators do not depend on these varied variables. The finite Wilson plaquette factors are smooth positive there. Uniform finite-size derivative bounds and compactness justify averaging. No derivative of the vacuum factors is required.

The cost in (4) has a particularly simple bound. Each varied adjacent compact edge participates in six original faces in four dimensions: two compact faces and four mixed faces. Exactly one of the mixed faces connects to the central fibre, contributing
    beta b_(e,j)^2 |w_e|^2 a_(e,j)
to -E V_b^2 log p_U, by the preceding single-face identity. The other three mixed faces each contain at most one varied adjacent compact edge. To see the latter, the four adjacent fibres in the two-dimensional base-time grid are the four distinct neighbors of the center; no two are adjacent to one another when the spatial base extent is at least four and time is the stated nonperiodic window. Their corresponding edges can share a compact face only within the same fibre. Thus the other mixed faces contribute at most 3 beta times the sum of b^2|w|^2. For each compact face the magnitude of the second derivative of its signed trace is at most (sum of varied edge tangent norms in that face)^2 <=4 times the sum of those squares, by the product rule and unit quaternion norm. Since each varied edge occurs in two such faces, this contribution is at most 8 beta times that sum. No endpoint factor changes. Altogether
    E Y_b^2 <= beta sum_(e,j) (11+a_(e,j)) b_(e,j)^2 |w_e|^2.  (5)
This cost does not assume any independence of the exterior scores. The denominators 11+a_(e,j) are between 10 and 12.

For beta>0 choose b_(e,j)=a_(e,j)/(11+a_(e,j)), deterministic given the fixed U and its posterior. Write B=sum |w_e|^2 a_(e,j)^2/(11+a_(e,j)). Then (3)-(5) give |Cov(X,Y_b)|=beta B and Var Y_b<=beta B. If B>0, Cauchy-Schwarz proves Var X>=beta B; if B=0 or beta=0 the same lower is trivial. This proves (1).

More generally the family Y_b gives a finite-dimensional projection lower bound for Var X from its exact cross-covariance vector in (3) and its full exterior Fisher Gram matrix. On its range the bound is c^T G^+ c, with G^+ the Moore-Penrose inverse, by orthogonal projection in posterior L2; the covariance vector annihilates the kernel of G. Inequality (5) is a diagonal upper for that matrix, avoiding its inversion. The full Gram matrix or larger exterior families could improve the estimate, but no such improvement is asserted here.

## 4. Marginal log-Hessian and interpretation

The exact log-mixture Hessian identity gives, along the central product geodesic,
    Hess log rho(U)[w,w]=E_(pi_U) D^2 log rho_0^z(U)+Var_(pi_U) X.
The raw central second derivative is exactly
    D^2 log rho_0^z(U)=-beta Hess S(U)[w,w]
                            -beta sum_(e,j) |w_e|^2 M_(e,j).
There is only one varied central edge in each mixed face, so no mixed-face cross terms between central edge tangents have been omitted. The compact action accounts for all compact face terms. Combining this formula with (1) gives the alignment-resolved first inequality in (2). The scalar function a->11 a/(11+a) increases on [-1,1] and has maximum 11/12. Each central edge has four mixed faces. Hence the second inequality in (2) follows.

For a face with positive posterior alignment a, the variance lower cancels at least the fraction a/(11+a) of its negative expected conditional log-Hessian contribution in this aggregate inequality. At perfect alignment this fraction is 1/12; no positive fraction uniform down to a=0 is claimed. Without any alignment estimate the worst-case coefficient 4 is reduced to 11/3. This is a coefficient improvement, not elimination of O(beta). The posterior variance in (1) is the actual exterior variance with U fixed, not a raw-law score moment averaged over U.

The conclusion applies to the actual unconditional fibre marginal. It is not automatically valid for a marginal conditioned on a neighboring physical orbit, because the exterior variations used here change neighboring slice data. In particular no transfer-band probability estimate follows from (2).

## 5. Consequence for the transported density at a saddle

Take a positive bounded-rescaled-action exact saddle U*, and a unit negative eigenvector w of H=Hess S(U*) with eigenvalue lambda<0. The earlier transported-geodesic construction
    c_s(v)=Phi_s(Exp_(U*)(exp(s lambda) v w))
has tangent w at zero and removes the inverse-flow acceleration term from the second derivative along that curve. Substituting (2) into the exact transported identity gives the unconditional-marginal bound
    (log rho_s o c_s)''(0)
        >= 6(1-exp(2s lambda))
                 -beta (lambda+11/3) exp(2s lambda).   (6)
The corresponding alignment-resolved version uses the a_(e,j) at U* in (2). This improves the beta coefficient but still fails to supply a nonnegative uniform lower at fixed diffusive time s=tau*n when beta diverges. In particular it is only a sufficient lower bound; no sign for the true curvature is inferred. The intrinsic endpoint Hessian additionally contains the neutral acceleration pairing of the preceding note, which is not bounded by (1). The exterior posterior at U* is unchanged under fibre flow, but this alone does not control its neutral response or probability of neighborhoods.

## 6. Handoff and research decision

A collective posterior fluctuation now compensates a rigorously quantified part of the mixed-plaquette log-curvature. The natural next target is a genuinely multilevel exterior response: exploit the full Fisher Gram matrix or a spatial/temporal extension whose energy cost becomes small relative to the mixed-face response, or derive an independent physical-scale correlation estimate. Simply repeating diagonal finite-neighbor bounds without a mechanism eliminating the O(beta) coefficient will not close the problem. A bounded-action entry theorem, a uniform saddle-neighborhood probability bound, autonomous escape, quantum state retention/collective contraction and decompactification remain open. No historical continuum gate or strict IR inequality is closed.

Prior art: the log-mixture Hessian is the standard Louis missing-information identity (T. A. Louis, Finding the observed information matrix when using the EM algorithm, J. R. Stat. Soc. B 44 (1982), 226-233); score covariance and Fisher bounds use the classical information inequality, e.g. https://stat210a.berkeley.edu/fall-2025/reader/score-fisher.html and https://link.springer.com/article/10.1007/s11222-026-10991-w. Background-field Ward identities are also established (Freire and Wetterich, arXiv:hep-th/9601081). Public indexed excerpts/abstracts were searched; these general identities are not novelty claims. Candidate incremental contribution: the actual original-Wilson neighboring-fibre transport variation, face-sensitive Fisher cost (5), and posterior compensation (1)-(2). No exhaustive prior-art audit or independent correctness review.

Diagnostics in JS: 48 tilted-Haar SU(2) single-link cases, beta=.01,.1,1,3,10,30,100,300 and six real two-coordinate field pairs of norm <=6. The actual S^3 moments were integrated by a one-dimensional angular quadrature (transverse second moments obtained by sphere symmetry). Checked the local mixed-score integration-by-parts identity and Fisher identity, absolute residuals at most 1.41e-10 and 7.01e-10, respectively, and the conservative variance lower in (1) in this single-link setting. All passed. These are local numerical consistency checks, not a full five-slice correlated Wilson calculation, independent analytic verification or repository suite. No executable files changed. Archive full candidate proof in ORIGINAL-PROOFS.md. No numbered milestone or historical gate closure.


---

# Multilayer posterior response: logarithmic transverse capacity and the coherence cost

Baseline 37724b928e511df8939087020fdb73b7d664ca28, 2026-12-09. Follow TWISTED-FIBRE-POSTERIOR-RESPONSE.md. We give an exact original-Wilson change-of-variables inequality for coordinated variations over an arbitrary square of adjacent compact fibres, isolate its scalar two-dimensional capacity term, and state explicitly the remaining weighted posterior coherence estimate. The logarithmic capacity mechanism is classical and not a novelty claim. We do not establish that the actual posterior meets the coherence estimate, a bounded-in-beta marginal Hessian lower, or saddle escape.

## 1. Geometry and actual posterior

Use the original signed compact N-by-N SU(2) fibre of n=N^2 faces, at origin of the transverse (remaining spatial base, Euclidean time) plane. Take an integer R>=2, spatial base circumference >=2R+3, and a restored stationary time window with endpoints outside [-R,R], as in PROOF-35.md. All variations have zero support on the endpoint slices, so the positive vacuum endpoint weights are fixed. Every compact fibre has the same magnetic sign convention. Fix the central compact field U and a left tangent w=(w_e) of squared norm W^2. The original unconditional marginal density rho(U) is obtained by integrating the other links, with posterior pi_U at the prescribed U. No neighboring physical orbit is held fixed.

For each compact vertex x and transverse fibre v choose a deterministic nearest-neighbor path from (x,0) to (x,v), and let K_x(v) be its oriented transporter using ONLY transverse links (K_x(0)=I). For the compact edge e=(x,y) at v define its root-frame coordinate
    V_(e,v)=K_x(v) U_(e,v) K_y(v)^(-1).
This is a coordinate transformation for compact links conditional on the transverse links, preserving Haar. For the central fibre V_(e,0)=U_e. On each nearest-neighbor transverse edge (v,z), let B_x(v,z) be its original transporter from (x,v) to (x,z) and define
    L_x(v,z)=K_x(v) B_x(v,z) K_x(z)^(-1).
These are closed-path holonomies in the root frame; no flatness, independence, or small-angle assumption is made. Compact corrected plaquettes in V coordinates are conjugates of the original ones by the corresponding K, so their scalar actions are unchanged.

Choose a deterministic profile a_v in [0,1], a_0=1, zero for ||v||_infinity>=R. Consider the simultaneous variation of all compact links, including the prescribed central ones:
    U_(e,v)(t)=exp(t a_v Ad_(K_x(v)^(-1)) w_e) U_(e,v).
In root-frame coordinates this is V_(e,v)(t)=exp(t a_v w_e)V_(e,v). Transverse links are unchanged. For fixed central field and t this is a bijective Haar-preserving change of all varied exterior compact coordinates, since the generators depend only on the unvaried transverse links, not on any varied compact link. It leaves the vacuum endpoint weights unchanged. In particular it works for arbitrary correlations of the original surrounding links.

## 2. Exact collective response by a change of integration variables

Let S_all be the sum of all signed plaquette defects in the interior restored window including mixed temporal faces (plus any spatial endpoint terms, which do not vary). Let S_all(t) be the value on the simultaneous variation. The joint density is proportional to exp(-beta S_all) times the endpoint factors. Change the exterior compact integration variables by the preceding bijection. The central curve U(t)=exp(t w) U then has marginal ratio
    rho(U(t))/rho(U) = E_(pi_U) exp[-beta (S_all(t)-S_all(0))].
This exact finite-amplitude identity holds for all real t and any chosen profile. Differentiating twice at zero is justified by finite volume and the bounded local derivatives of the changed factors; no differentiability of the vacuum factors is required. Since the central curve is a product geodesic,
    Hess log rho(U)[w,w]
        = -beta E_(pi_U) S_all''(0)
            + beta^2 Var_(pi_U)(S_all'(0))
        >= -beta E_(pi_U) S_all''(0).                  (1)
Jensen likewise gives a finite-amplitude log-ratio lower by minus beta times the mean action change. This recasts the response problem as construction of a low-cost extension in the actual posterior. Unlike a diagonal Fisher estimate it permits cancellation on every mixed face throughout the extended region. The variance term is not estimated here.

## 3. Exact mixed-face form and its defect bound

For a compact edge e=(x,y) and an oriented transverse nearest-neighbor pair v,z, in root frames write the mixed face product
    M=V_(e,v) L_y(v,z) V_(e,z)^(-1) L_x(v,z)^(-1).
Its scalar part is the original mixed trace (choose one orientation per undirected transverse edge); no central twist sign occurs on mixed faces. With a=a_v w_e and b=a_z Ad_(L_x(v,z)) w_e, its varied scalar trace equals Re(exp(t a) M exp(-t b)), or cyclically Re(exp(-t b) exp(t a) M). Expanding the last two exponentials shows that the second derivative of the DEFECT 1-Re M is
    Re(M) |a-b|^2 + 2 Im(M) dot (a cross b).         (2)
Indeed the second derivative of exp(-t b) exp(t a) is -|a-b|^2+2 a cross b. Define delta_(e,vz)=|Ad_(L_x(v,z)) w_e-w_e|. Since a_v,a_z are nonnegative and adjoints preserve norms,
    |a-b|^2=(a_v-a_z)^2 |w_e|^2 + a_v a_z delta_(e,vz)^2,
    |a cross b|<=a_v a_z |w_e| delta_(e,vz).
Using Re(M)<=1 in (2), its upper is therefore
    (a_v-a_z)^2 |w_e|^2
       + a_v a_z [delta_(e,vz)^2 + 2 |Im M| |w_e| delta_(e,vz)].
Set
    D_(vz)=E_(pi_U) sum_e [delta_(e,vz)^2
                            +2 |Im M_(e,vz)| |w_e| delta_(e,vz)] >=0.
The mixed-face cost depends on actual joint posterior holonomies, not on a free Gaussian law. In particular if a transporter is central, delta=0 even when the mixed plaquette is rough.

## 4. Compact cost and the exact upper

For v define k_v=E_(pi_U) Hess S_fibre(V_v)[w,w], with the compact signed action and left direction w in root coordinates. At v=0 this is simply Hess S(U)[w,w]. Since the root-frame variation is a product geodesic in the compact links conditional on transverse links, the compact contribution to the simultaneous second derivative is a_v^2 times that Hessian. Pure transverse faces do not change. Summing (2) and applying (1) gives the actual marginal bound
    Hess log rho(U)[w,w] >= -beta [
        W^2 sum_(v~z) (a_v-a_z)^2
        + sum_v a_v^2 k_v
        + sum_(v~z) a_v a_z D_(vz)].                 (3)
Each undirected transverse edge is counted once, including those leaving the support. All quantities are finite, and (3) is valid even if some k_v are negative. For a sufficient upper cost one may replace k_v by its positive part. No assertion that this is the optimal joint Hessian or that the discarded variance is negligible is made.

For clarity a useful estimate on compact cost at a bounded-action central saddle is as follows. Use the constructed direction w of TWISTED-FIBRE-ROBUST-NEGATIVE-CURVATURE.md at an exact saddle U*, with max |w_e|<=C/N, ||Z(U*)||_2<=C/N for the covariant plaquette first-variation Z, and W<=C. Put d_v=E_(pi_U) sum_e |V_(e,v)-U*_e|^2 and f_v=E_(pi_U) sum_p |Im Q_p(V_v)|. The local Hessian formula of that note, transport Lipschitz bounds, and the per-edge bound give
    k_v <= C/n (1+d_v+f_v).                         (4)
In detail ||Z(V_v)-Z(U*)||_2^2<=C/n sum_e |V_(e,v)-U*_e|^2 by the four-factor transport comparison and bounded incidence. Thus ||Z(V_v)||_2^2<=C/n times (1+the squared link discrepancy); the second term of the Hessian is bounded above by max |B_p| times the sum of |Im Q_p|, with max |B_p|<=C/n. Averaging proves (4). This is only an upper, not a proof of coherence; the posterior d_v,f_v can grow with n under the elementary all-field bounds. The choice of paths K may affect all these quantities.

## 5. Logarithmic profile and the exact sufficient condition

On the integer transverse square put r(v)=max(|v_1|,|v_2|), and choose
    a_v=max(0,1-log(max(1,r(v)))/log R).
Then a_0=1 and a_v=0 for r>=R. A nearest-neighbor edge joins either equal shells or consecutive shells. Between shells r and r+1 for r>=1 there are exactly 8r+4 such edges. The profile difference has magnitude log(1+1/r)/log R<=1/(r log R). The shell 0 to shell 1 contributes zero. Therefore
    sum_(v~z) (a_v-a_z)^2
      <= (12/(log R)^2) sum_(r=1)^(R-1) 1/r
      <= C/log R
for an absolute C and R>=2. Also sum_v a_v^2 <=(2R+1)^2<=9R^2. These are standard two-dimensional logarithmic-capacity bounds.

In the coherent reference calculation in which D_(vz)=0 and all positive compact costs are <=C/n, (3) gives
    Hess log rho[w,w] >= -C beta (1/log R + R^2/n).
Here this is an implication of the specified coefficients, NOT a claim about their actual values. At R=floor(N^p) for any fixed 0<p<1 and beta=O(log N), the right-hand magnitude is bounded. More generally the precise sufficient additional original-posterior estimate for this profile, with W bounded, is
    sum_v a_v^2 max(k_v,0)
      + sum_(v~z) a_v a_z D_(vz) <= C/beta.          (5)
Under (5), (3) would give the desired uniform lower bound for the raw marginal log-Hessian in the smooth reconstructed direction, on boxes allowing this R. We have NOT proved (5). Even (5) would only give a raw-direction bound and the corresponding transported-curve bound from the earlier note; it would not by itself control the intrinsic transported neutral acceleration or give saddle-neighborhood probabilities.

Why a generic order-one local compact cost bound is not enough: for a hypothetical nonnegative coefficient k_z>=kappa>0 at one nearest neighbor z, the scalar upper-cost functional including W^2(1-a_z)^2+kappa a_z^2 has minimum W^2 kappa/(W^2+kappa) over a_z in [0,1], for W>0. Hence a constant-order positive cost model cannot guarantee a vanishing extension cost just by enlarging R. This is an obstruction to using that crude bound in the sufficient variational strategy, NOT a lower bound on the actual marginal Hessian, nor proof that the actual posterior has such a positive cost. The discarded variance and possible negative k_v can also help.

## 6. Handoff and decision

We now have an exact actual-Wilson extension variational inequality whose geometry provides the required 1/log R factor without treating surrounding fibres as independent. The unproved part is explicit: weighted posterior holonomy and compact response in (5), or another mechanism controlling the full right side of the exact identity (1). The logarithmic profile alone does not remove beta. The bound is for the unconditional marginal, not for the neighboring-orbit conditional law, so no transfer-band probability claim is made. Bounded-energy entrance, actual uniform escape, quantum state retention/collective contraction, decompactification and the strict infrared criterion remain open. No numbered stage or historical gate closure.

Prior art: the change-of-variables/variance identity and logarithmic capacity are classical. For related lattice background-field effective actions see arXiv:1506.04529 (background gauge transformation and effective action, indexed excerpts); for the planar logarithmic electrical resistance mechanism see the discussion in Free boundary dimers: random walk representation and scaling limit, DOI 10.1007/s00440-023-01203-x (indexed excerpts). The present explicit path-dependent response decomposition (2)-(3) and its weighted posterior target are candidate incremental results; no exhaustive priority or independent correctness review.

Diagnostics in JS: seven logarithmic profiles at R=4,8,16,32,64,128,256,512; computed all nearest-neighbor squared differences and squared profile masses. All passed the checks energy*log R<=16 and mass<=9R^2; observed scaled energies between 8.048 and 8.203. These are scalar geometric checks only, not a Wilson integration, proof verification or full repository test suite. No executable files changed. Archive full candidate proof in ORIGINAL-PROOFS.md. All six historical continuum gates remain open.


---

# Quenched transverse covariant capacity: an obstruction to positive-cost extension

Baseline cbcdf482d8720efaf67d38cc8f4088bbb1336fbb, 2026-12-09. Follow TWISTED-FIBRE-LOGARITHMIC-RESPONSE.md. We allow the entire adjoint extension field to depend arbitrarily on the frozen surrounding links. In the actual Wilson posterior, the expected optimal positive transverse covariant energy is bounded BELOW by a constant divided by log(2+beta), on a transverse square of polynomial radius in beta. Therefore its contribution multiplied by beta cannot be bounded at weak coupling. This does not lower-bound the signed action Hessian or the full marginal log-Hessian, and does not disprove the marginal approach using cancellations.

## 1. Statement and setting

Use the original signed compact N-by-N SU(2) fibre in the base-time plane of the restored stationary path, as in the previous response note. Fix the central compact field U, and integrate its actual exterior posterior pi_U. All links used below lie strictly inside the restored time window, with no spatial wrap in the chosen transverse box. For every sufficiently large beta there is an odd integer L comparable to (1+beta)^3 such that the following holds uniformly in U and the other lattice extents, provided the transverse square of side L centered at the origin embeds and is interior to the time window.

For each compact edge e=(x,y) let psi_e(v) be any imaginary quaternion at the transverse vertex (x,v), with psi_e(0)=w_e prescribed. Here the raw gauge coordinate is used; in the root frames of the previous note the expression is unitarily identical. With B_x(v,z) the original transverse transporter, define
    E_x(psi_e)=sum_(v~z in square) |psi_e(v)-Ad_(B_x(v,z)) psi_e(z)|^2.
The boundary away from the origin may be entirely free; imposing zero or additional boundary values only increases the infimum. For any deterministic central tangent w,
    E_(pi_U) inf_(psi(0)=w) sum_e E_x(psi_e)
        >= c ||w||_2^2 / log(2+beta).                 (1)
The same lower holds on any larger transverse region containing this square, because discarding additional edges only decreases the positive energy. The infimum is over ALL fields, including fields depending arbitrarily on the frozen exterior. Thus restrictions required for an admissible Haar-preserving variation cannot evade this lower. This is a result about an auxiliary positive squared residual, NOT the full Wilson Hessian or quantum Hamiltonian.

## 2. Two disjoint transverse anchor loops and conditional anti-concentration

Fix a compact vertex x. The following construction is entirely on its two-dimensional transverse plane. At a root o take the northeast and southwest elementary squares sharing just the vertex o, oriented as loops based there. Leave free the upper horizontal edge of the northeast square and the lower horizontal edge of the southwest square. They are distinct parallel links separated by two in the other transverse coordinate; they share no original plaquette, even in four dimensions. Neither is a central compact link. Condition on U and every other original variable. Both private links are then independent tilted Haar variables with field lengths <=6 beta. This follows directly from the original Wilson factors in the restored path: no endpoint factor depends on a varied link, each is in at most six original faces, and no such face contains both private links. Their based plaquette holonomies A,B are independent orthogonal transforms of those variables. We use the density bound D=16(1+6 beta)^(3/2) relative to Haar inherited from FROZEN-COVARIANT-DIFFUSION.md, section 2. The same geometry works for roots in a coordinate grid of spacing four: their private links remain plaquette-independent and do not occur in any other selected anchor. For roots separated in the first coordinate, the private horizontal starting coordinates differ by at least three, and for roots separated only in the second coordinate the private links differ in that coordinate by at least two.

Exactly as in the frozen-diffusion proof, if a=Im A, b=Im B, then for 0<eta<=1
    Pr(|a cross b|<=eta | revealed variables)<=2D eta.
For Haar S^3 the orthogonal projection onto a real two-plane is uniform on the unit disk; if |a|<=sqrt(eta), a fixed imaginary two-plane projection is in that disk of radius sqrt(eta). Otherwise the projection of b onto the plane perpendicular to a has norm <=sqrt(eta); conditional independence and the density bound apply. Thus a union bound gives the stated 2D eta. For k separated anchor pairs the probability that all are bad is <=(2D eta)^k by conditional independence, then averaging. This estimate is uniform conditional on the fixed central U and uses neither a Wilson weak-field expansion nor a claim that all raw plaquettes are small.

Choose eta=1/(8D), so the bad probability is <=1/4.

## 3. High-probability positive form coercivity on a polynomial box

Choose L to be the least odd integer >=100 D^2, and b=4 ceil(sqrt(log(4 L^2)/log 4)). For sufficiently large beta, L>=2b. Partition each coordinate of the L by L square into intervals of lengths in [b,2b-1] by taking b-sized intervals and merging the last short remainder into the previous one. In each rectangular box take k=(b/4)^2 roots at local coordinates (1+4i,1+4j), i,j=0,...,b/4-1. Both squares of every pair lie inside the box. There are at most L^2 boxes, so the probability that any box lacks a pair with |Im A cross Im B|>eta is at most
    L^2 4^(-k)<=1/4.
Call the complement G_x. No independence across boxes or across compact vertices x is required.

For every fixed configuration in G_x, at a good root in a box the adjoint holonomy identity from FROZEN-COVARIANT-DIFFUSION.md gives
    |(Ad_A-I) psi(o)|^2+|(Ad_B-I) psi(o)|^2 >= 2 eta^2 |psi(o)|^2.
Indeed |(Ad_Q-I) z|^2=4|Im Q cross z|^2; the smaller eigenvalue of the two-vector Gram matrix is at least its determinant/trace >=eta^2/2. Telescoping along each four-edge loop and Cauchy-Schwarz bound the left side by 8 times the box energy E_C (in this particular geometry the loops even have disjoint edges). Therefore |psi(o)|^2<=4 eta^(-2) E_C. From o to any other vertex in the box a coordinate path has length at most 4b. Telescoping again gives |psi(v)|^2<=(8 eta^(-2)+8b) E_C. Summing over boxes, each with at most (2b)^2 vertices and disjoint internal edges, proves the simultaneous all-field inequality
    ||psi||_2^2 <= K_b E_x(psi),
    K_b=(2b)^2(8 eta^(-2)+8b).                       (2)
In particular this holds even for the minimizing field chosen after all links are observed. Since D is of order (1+beta)^(3/2), K_b=O((1+beta)^3 log(2+beta)) whereas L^2 is of order (1+beta)^6. For sufficiently large beta K_b<=L^2. The proof does not need a simultaneous good event over all compact vertices x.

## 4. Scalar point evaluation and covariant capacity

Let f(v)=|psi(v)|. The triangle inequality and orthogonality of adjoints give the discrete diamagnetic inequality
    sum_(v~z) (f(v)-f(z))^2 <= E_x(psi).
On G_x, (2) also gives L^(-2) sum_v f(v)^2<= E_x(psi).

For completeness, on any L by L scalar square with free outer boundary and any vertex o, we have
    |f(o)|^2 <= C log(2L) [
       sum_internal_edges |f(v)-f(z)|^2 + L^(-2) sum_v |f(v)|^2].   (3)
One elementary proof duplicates and reflects each coordinate to a periodic 2L by 2L torus: the index sequence is 0,1,...,L-1,L-1,...,1,0, so no extra difference occurs at either duplicated endpoint. The extended squared norm and gradient energy are exactly four times their square values. On the torus of side M=2L, use the unitary discrete Fourier transform. At any vertex Cauchy-Schwarz with weights L^(-2)+lambda(k,l), where lambda=4 sin^2(pi k/M)+4 sin^2(pi l/M), bounds point evaluation squared by the periodic massive energy times
    (1/M^2) sum_(k,l) 1/(L^(-2)+lambda(k,l)).
Represent frequencies by centered integers. The zero term is 1/4; the other terms are bounded by C/(1+k^2+l^2) using sin(pi |k|/M)>=2 |k|/M for |k|<=M/2. Shell counting in the maximum norm (at most 8r per shell) bounds the sum by C log(2L). This proves (3) without assuming a boundary condition on f.

For psi(0)=w_e, (3) and (2) imply on G_x
    E_x(psi) >= |w_e|^2/(C' log(2L)).
The bound is simultaneous for all fields with the prescribed value. For any collection of fields, apply this inequality for each edge on the event G_x of its own starting compact vertex and use nonnegativity on the complement. Taking the infimum first and then expectation gives a lower of (3/4) sum_e |w_e|^2/(C' log(2L)); no intersection of events over e is needed. Since L is polynomial in 1+beta, this proves (1).

## 5. Relation to the exact collective response and its limitation

The previous logarithmic-response note expresses the second derivative of an actual mixed-face defect for general coordinated compact tangent vectors a,b at the two transverse endpoints, transported to a common frame, as
    Re(M) |a-b|^2 + 2 Im(M) dot (a cross b).
Its first positive squared residual in the sufficient absolute upper-cost estimate (obtained by replacing Re M by 1) is precisely the energy in (1). Thus no optimization of that positive term alone on the frozen original transverse connection can give an expected extension cost O(1/beta) at beta->infinity for a unit boundary direction. Even allowing the optimal random covariant field instead of a deterministic logarithmic profile leaves beta/log(2+beta) diverging. For the smooth negative Rayleigh directions the prior uniform saddle proof and subsequent Hessian lower show their norm is bounded below (see WILSON-SCORE-CANCELLATION.md); hence this is not avoided by their normalization. The same observation holds along beta=O(log N) with beta->infinity on transverse boxes of polynomial N size, which eventually contain the required polynomial-beta square.

This is an obstruction ONLY to the termwise-positive sufficient upper-cost strategy. It is not a lower bound on E S_all'' or on the exact response. The actual Re(M) may be negative, the imaginary cross term and compact Hessian may cancel, and the exact exterior score variance is subtracted from the action cost in the marginal log-Hessian identity. These can be decisive. Also the adaptive minimizer for the positive capacity need not generate a divergence-free exterior change of variables, but our lower bound applies even before that restriction; no change of variables depending on varied links is being used in this theorem. The frozen auxiliary connection is not a renormalized connection, and the estimate says nothing about variations of transverse links themselves.

## 6. Handoff and research decision

The original positive covariant extension strategy is now obstructed even with arbitrary optimization. Do not iterate improvements of scalar profiles or of frozen covariant positive energy as a route to the uniform marginal curvature lower. A genuinely different next direction must retain the exact signed Hessian and posterior variance together (e.g. a Ward-identity cancellation using simultaneous transverse and compact variations), or use a renormalized joint law with a proved physical-state retention property. No bounded marginal log-Hessian, bounded-action entry, uniform saddle escape, quantum collective contraction, decompactification or strict infrared inequality has been proved. The historical six continuum gates remain open.

Prior art: the local adjoint holonomy pinning and tilted-Haar estimates are explicitly inherited from FROZEN-COVARIANT-DIFFUSION.md, not new here; the scalar discrete diamagnetic and Fourier Green-function arguments are elementary. Related numerical studies of adjoint covariant Laplacian localization are Greensite et al., Phys. Rev. D 71, 114507 (2005), DOI 10.1103/PhysRevD.71.114507 and Phys. Rev. D 74, 094507 (2006), DOI 10.1103/PhysRevD.74.094507. For related magnetic frustration bounds see Lange, Liu, Peyerimhoff and Post, Calc. Var. 54 (2015), 4165-4196, DOI 10.1007/s00526-015-0935-x (cyclic signatures and magnetic Laplacians). Public abstracts checked; none is invoked as a proof of (1). Candidate incremental result is the actual posterior transverse capacity obstruction, using per-compact-vertex events and the free-boundary logarithmic point evaluation. No exhaustive novelty audit or independent correctness review.

Diagnostics: 8 explicit periodic scalar massive Green-function sums at sides 4,8,16,32,64,128,256,512 (mass side^(-2)), with observed G/log(2 side) <=0.608; 8 anchor layout checks at b=4,8,12,16,20,24,28,32 for containment and no shared plaquette among private horizontal edges. These are geometry/scalar checks only, not a Wilson integration, full repository suite, or proof verification. No executable files changed. Archive full candidate proof in ORIGINAL-PROOFS.md. No numbered stage or historical gate closure.


---

# Exact gauge-orbit response decomposition and a symmetry-only counterexample

Baseline 872ba8e4cb78d6aeda2b2400da400c2780595095, 2026-12-09. Follow TWISTED-FIBRE-COVARIANT-CAPACITY-OBSTRUCTION.md. We keep the signed Hessian and posterior variance together and separate the integration over gauge copies of an exterior from the integration over physically distinct exteriors. We derive an exact decomposition for the actual Wilson marginal. An explicit gauge-invariant mixture of admissible aligned conditional Wilson laws shows that averaging over gauge copies alone need not cancel the negative curvature in a physical saddle direction. This is a fixed-cutoff weak-coupling counterexample to a symmetry-only strategy, not an actual tuned four-dimensional Wilson marginal counterexample or a mass-gap result.

## 1. Exact gauge-orbit decomposition of the actual posterior response

Use the original magnetic compact SU(2) fibre in the middle slice of the restored stationary finite window (PROOF-35.md). Denote its link product by M=(SU(2))^(2n), its compact action by S, and the exterior by z. Let p_z(U) denote the normalized original conditional density of the compact fibre relative to Haar and nu the actual exterior marginal before fixing U. Thus rho(U)=int p_z(U) nu(dz). Use smooth positive representatives as in the previous score and Hessian notes. The exterior includes the mixed and temporal incident links.

Let G be the product of vertex gauge groups at the vertices of the chosen compact fibre, acting on both U and the appropriate exterior links. Its action on the exterior coordinates does not require the values of U. The actual joint law is invariant, the marginal nu is invariant, and the conditional density satisfies p_(g.z)(g.U)=p_z(U). This follows by the invariant joint law and preservation of product Haar in the compact coordinates; conditional normalization is unchanged. For almost every z define the orbit-averaged conditional density
    q_z(U)=int_G p_(g.z)(U) dg.
It is positive, smooth, gauge invariant in U and constant in z on each gauge orbit, by Haar invariance and equivariance. By invariance of nu,
    rho(U)=int q_z(U) nu(dz).                        (1)
Equivalently the last integration can be over the quotient of exteriors by G, with the pushforward of nu. We use this integral representation, so no gauge section or coordinates on the exterior quotient are needed. At finite N,beta the earlier uniform derivative bounds for the conditional density and compactness justify all differentiations below.

Fix a central product-geodesic tangent w, and write X_(z,g)=D_w log p_(g.z)(U), H_(z,g)=Hess log p_(g.z)(U)[w,w]. For fixed z,U let the orbit posterior be
    d eta_(z,U)(g)=p_(g.z)(U) dg/q_z(U).
Define Xbar_z=E_eta X_(z,g) and Hbar_z=E_eta H_(z,g)+Var_eta X_(z,g). The exact log-mixture identity yields
    D_w log q_z=Xbar_z,   Hess log q_z[w,w]=Hbar_z.
Let d pi^orb_U(z)=q_z(U) nu(dz)/rho(U). A second application gives the exact actual marginal identity
    Hess log rho(U)[w,w]
      = E_(pi^orb_U) Hbar_z + Var_(pi^orb_U) Xbar_z.  (2)
Equivalently this is the law of total variance applied to the score in the joint posterior with measure p_(g.z)(U) dg nu(dz)/rho(U). It separates within-orbit cancellation from between-orbit response without replacing any Wilson probabilities or assuming independence.

At the bounded positive magnetic saddle U*, choose the tree gauge so that all links commute with a unit imaginary J. Every negative eigenvector w of Hess S(U*) is charged, perpendicular to J on each edge (previous score-cancellation note). The stabilizer exp(pi J/2) fixes U* and negates w. Each q_z is gauge invariant, so Xbar_z=0 individually at U*, not merely after the outer averaging. Thus in THIS charged direction the between-orbit SCORE variance in (2) is exactly zero at the exact saddle:
    Hess log rho(U*)[w,w]=E_(pi^orb_(U*)) Hbar_z.    (3)
This is important: simply appealing to a positive between-orbit first-score variance cannot repair the saddle curvature there. Physically distinct exteriors affect the result through their actual orbit-level curvatures and their posterior weights. Away from the exact symmetric saddle the last variance in (2) need not vanish. The orbit decomposition does not itself bound Hbar_z for typical z.

## 2. Ward identity and physical negative directions

For any smooth gauge-invariant scalar f, the infinitesimal gauge Killing field K generated by a fixed vertex Lie algebra assignment satisfies df(K)=0 everywhere. Differentiating this identity along w gives
    Hess f(w,K) = -df(nabla_w K).
This exact Ward identity applies separately to log q_z, log rho, and their independently fibre-flowed densities, since the flow is gauge equivariant. Along a gauge-orbit curve the scalar density is constant; the Hessian on its tangent must be combined with the acceleration term of the orbit curve. At a critical point of f that term vanishes. We do not infer that an intrinsic Hessian in a gauge tangent is zero at a general noncritical f.

Since U* is a critical point of the gauge-invariant action S, the same identity gives H K=0 for H=Hess S(U*). Every eigenvector of H of nonzero eigenvalue is therefore orthogonal to the gauge-orbit tangent space in the round product metric. In particular the previously proved negative eigenvectors are physical directions in this specific sense of being transverse to the gauge orbit. This does not identify them with physical quantum transfer eigenstates.

## 3. An actual admissible orbit of aligned Wilson exteriors

Fix a sufficiently large but FINITE N and a positive odd flux saddle U* with all corrected scalar plaquettes positive. Choose a unit negative eigenvector w of H, with lambda<0. We can require -4<lambda<0 by the earlier bound H>=-6 sin(m*pi/n) I at fixed m and large N.

Take exactly the aligned admissible exterior z* from TWISTED-FIBRE-TRANSPORTED-HESSIAN-OBSTRUCTION.md: the incident temporal and base transport links are identity, and the corresponding compact links in the four neighboring fibres are copies of U*. The normalized raw conditional density is proportional to
    exp[-beta S(U)+4 beta sum_e Re(U_e (U*_e)^(-1))].
Its gauge copies have exactly the same normalizing constant (apply a gauge change of U); each is an admissible conditional law of the original Wilson finite window. Consider just their normalized Haar mixture q_*(U)=int_G p_(g.z*)(U) dg. It is an explicitly chosen mixture supported on this single exterior gauge orbit; it is NOT the actual distribution nu of exteriors. Equivariance and the action's gauge invariance give
    q_*(U)=C_beta exp(-beta S(U))
       int_G exp[kappa sum_e Re(U_e (g.U*)_e^(-1))] dg,
       kappa=4 beta.                                (4)
Here C_beta is independent of U. Thus this mixture has exact gauge invariance and all its Ward identities and is made of actual allowed Wilson conditional factors. It is an appropriate control for what can be deduced from gauge symmetry and those factors alone, not from their physical weights.

## 4. Fixed-cutoff orbit Laplace bound, including the score variance

View the product of unit quaternion spheres M as an embedded submanifold of Euclidean space with its induced metric. Let O=G.U* be the compact embedded smooth orbit, with normalized induced Riemannian volume d sigma. The pushforward of Haar is d sigma: the action is by ambient isometries, and the transitive compact orbit has a unique invariant probability. Its dimension d may be less than the dimension of G because of stabilizers; no freeness assumption is needed.

Write V in O, x=U*, r=||V-x||_ell2 in ambient quaternion chord norm. At U=x the orbit posterior induced by the kernel integral in (4) has density proportional to exp(-kappa r^2/2) on O, since sum_e Re(x_e V_e^(-1))=2n-r^2/2. For every fixed N,U*, and kappa>=1,
    E r^2 <= C_N/kappa,   E r^4 <= C_N/kappa^2.      (5)
For completeness choose a smooth graph chart at x over the tangent space of O. On a sufficiently small chart the chord distance is comparable to the Euclidean coordinate norm and the volume Jacobian is bounded above and below by positive constants. The denominator of the posterior integral is at least c kappa^(-d/2) for large kappa by integrating a coordinate ball of radius kappa^(-1/2). Numerators for r^j on the chart are at most C_j kappa^(-(d+j)/2) by Gaussian radial integration. Outside a smaller such chart compactness gives a strictly positive minimum chord distance from x, hence an exponentially small bound. This proves (5), with constants allowed to depend on the fixed orbit. In dimension zero the same conclusion follows from the point mass at x and exponential bounds on other points.

For the product geodesic U(t)=exp(t w) U* let F(t,V)=sum_e Re(U_e(t) V_e^(-1)). The derivative at zero is the ambient Euclidean pairing of the tangent vector (w_e x_e)_e with V-x. Because w is orthogonal to the tangent of O, the local graph chart yields
    |F'(0,V)| <= C_N r^2.
The bound extends to all V in O by compactness, since r is bounded away from zero outside the chart. The second derivative is
    F''(0,V)=-sum_e |w_e|^2 Re(x_e V_e^(-1)).
In particular |F''(0,V)+1|<=r^2/2, using ||w||=1 and |w_e|<=1. Thus (5) gives E F''=-1+O_N(kappa^(-1)) and Var F'<=C_N kappa^(-2). Applying the exact log-mixture Hessian identity to the integral in (4),
    Hess log q_*(U*)[w,w]
       = -beta lambda + kappa E F'' + kappa^2 Var F'
       = -beta(4+lambda)+O_N(1).                   (6)
In a gauge-transverse direction the orbit score variance is bounded in this fixed-N limit, rather than canceling the order-beta negative curvature. This is a signed Hessian and variance calculation, not the termwise-positive capacity estimate rejected in the previous note.

The full gradient of the log integral in (4) at x is also O_N(1). Indeed it annihilates the gauge tangents by invariance; the same graph estimate for F' holds for every unit normal tangent, uniformly at fixed N, so the first derivative is bounded by kappa C_N E r^2. The compact action is stationary, hence
    ||grad log q_*(U*)||<=C_N.
This strengthens the already exact vanishing of the charged first derivative by controlling the possible neutral gradient in this fixed-cutoff control.

## 5. The same obstruction after fixed-cutoff smoothing

Transport this chosen mixture by the independent fibre gradient flow Phi_s. Apply the full transported Hessian identity of TWISTED-FIBRE-TRANSPORTED-HESSIAN-OBSTRUCTION.md:
    Hess log (Phi_s)_*q_*(U*)[w,w]
      =exp(2s lambda) Hess log q_*(U*)[w,w]
       + <grad log q_*(U*), A_s> + 6(1-exp(2s lambda)).
Here density notation means density relative to Haar, and A_s is the inverse-flow covariant acceleration at the fixed point, independent of beta because the fibre flow uses the action without beta. At fixed N and any fixed finite s, A_s is a finite deterministic vector. Equation (6) and the gradient bound therefore give
    Hess log (Phi_s)_*q_*(U*)[w,w]
       = -beta(4+lambda) exp(2s lambda)+O_(N,s)(1).
It tends to minus infinity as beta increases. In particular taking s=tau N^2 with N fixed and tau finite does not remove this effect. Constants in the orbit estimates have not been controlled as N increases; this is NOT a counterexample along the logarithmically tuned continuum sequence, nor is q_* the actual Wilson marginal. It excludes a bound uniform over arbitrary gauge-invariant mixtures of admissible conditionals at all cutoffs merely on account of Ward identities. It does not exclude estimates using the true exterior distribution, or a method specifically exploiting the tuned joint limit.

## 6. Consequences and next research decision

We have an exact actual-marginal orbit response identity and an exact fixed-cutoff obstruction to the claim that gauge averaging alone supplies a bounded weak-coupling curvature in physical negative directions. At U* the between-orbit score vanishes in the charged direction, so the actual new requirement is control of the posterior average of Hbar_z in (3), including the within-orbit Hessian/variance cancellation for physically distinct exterior orbits. The actual aligned-orbit weight and its neighborhood probabilities are not estimated; the counterexample does not predict the sign of (3). No estimate of the intrinsic neutral acceleration for the true marginal is obtained. Bounded-energy entrance, autonomous uniform saddle escape, quantum state retention/collective contraction and decompactification remain open.

Avoid further Ward-only or frozen positive-cost refinements. A meaningful continuation needs an estimate of the actual posterior orbit-level curvatures, or a direct infrared mechanism avoiding the auxiliary fibre escape program. None of the six historical continuum gates or the strict infrared criterion is closed.

Prior art: the log-mixture identity and information decomposition are classical (T. A. Louis, Finding the Observed Information Matrix When Using the EM Algorithm, JRSS B 44 (1982), 226-233, DOI 10.1111/j.2517-6161.1982.tb01203.x; publisher abstract checked). The orbit geometry, Ward differentiation and local Laplace estimates are standard tools and not novelty claims. Candidate incremental result is the actual gauge-orbit response decomposition, its exact charged-score cancellation, and the aligned-orbit conditional Wilson mixture estimate (6). No exhaustive novelty search or independent correctness review.

Diagnostics: six one-dimensional orbit integrals on a circle embedded as the equator of a sphere, kappa=1,4,16,64,256,1024, evaluated by periodic quadrature. Checked exact tangential Ward cancellation (maximum absolute residual 2.39e-12); the normal log-curvature divided by kappa approached -1, from -0.44639 to -0.999512. These are illustrative toy scalar checks of the cancellation mechanism, not Wilson simulations, a verification of the full orbit theorem, or a full repository suite. No executable files changed. Archive full candidate proof in ORIGINAL-PROOFS.md. No numbered stage or historical gate closure.


---

# Unique flat magnetic orbit and finite-precision observation loss on the actual physical band

Baseline cc2893363c72f7da2e21f2adbcb4d8205ec44e5c, 2026-12-09. The branch advanced beyond 872ba8e4 to the orbit-response obstruction. Rather than iterate symmetry-only posterior bounds, test a separate necessary interface of the fibre-relaxation programme: whether regular observations of compact links after relaxation can retain physical quantum information. We prove a conditional uniform estimate and a fixed-cutoff unconditional large-flow-time result for an explicitly specified noisy observation channel, not for arbitrary renormalized probes or the exact noiseless finite-time flow. No quantum mass gap or continuum gate is proved.

## 1. The corrected-flat set is one gauge orbit

Use the original signed N-by-N SU(2) compact fibre, n=N^2, round link product metric and compact action S. In the exact tree gauge of TWISTED-FIBRE-CRITICAL-CLASSIFICATION.md the coordinates are the two based windings A,B and the corrected plaquettes Q_1,...,Q_(n-1), with the final plaquette determined by product Q_i=-[A,B]. Corrected flatness means every Q_i=I and hence [A,B]=-I, equivalent to AB=-BA.

Write A=a+u, B=b+v in unit quaternions. Conjugation by B takes A to -A, so scalar invariance implies a=0. Similarly b=0. Their anticommutator is then -2 u dot v, so u,v are perpendicular unit imaginary vectors. Every such ordered pair is related to the fixed ordered pair (i,j) by an orientation-preserving rotation of imaginary space, realized by conjugation by a unit quaternion. By the exact tree reconstruction this common root conjugation identifies all corrected-flat configurations in the tree gauge. Undoing the tree gauges proves the flat set F_N is exactly one orbit of the full periodic vertex gauge group. Existence also follows from the same reconstruction with A=i,B=j,Q_i=I. This does not claim that full three-dimensional flat connections or data involving transverse/base links have only one orbit.

Use ambient chord distance on the product of quaternions, and choose one flat representative F. Define d(U,F_N)=inf_g ||g.U-F||_ell2. Chord distance is bounded by the Riemannian product distance; gauge actions are ambient isometries.

## 2. Uniform collapse of regular single-fibre observations after entry

Let S_*(N)=n(1-cos(pi/n)) and 0<theta<1, with gamma=4(1-sin(pi sqrt(theta)/2))>0 from TWISTED-FIBRE-FLOW-BASIN.md. If S(U)<=theta S_*, its exact independent fibre flow Phi_s stays in that sublevel, obeys S(Phi_s U)<=S(U) exp(-gamma s/n), and has remaining Riemannian path length at most 2 N sqrt(S(Phi_s U)/gamma). Its limit is flat, hence belongs to F_N. With tau=s/n, n S_*<=pi^2/2 gives
    d(Phi_(n tau) U,F_N) <= D_theta exp(-gamma tau/2),
    D_theta=2 sqrt(theta pi^2/(2 gamma)).             (1)
If the initial field enters that basin at some earlier time s0, the same statement applies with s=n tau of additional flow after s0. No bound on s0 at physical scale is assumed. The uniqueness of the flat orbit now implies for every gauge-invariant observable O with chord-Lipschitz constant L_O on the link product,
    |O(Phi_(n tau) U)-O(F)| <= L_O D_theta exp(-gamma tau/2).
Uniform regularity of an N-dependent family of observables is an extra hypothesis. This is not a statement for arbitrary rescaled, unbounded, or increasingly ill-conditioned observables.

At every finite N and finite s, Phi_s is a smooth bijection with inverse Phi_(-s), equivariant under vertex gauges. Thus the exact noiseless full compact observation preserves its sigma algebra, including its gauge-invariant part. It cannot be declared information-losing merely because (1) holds; an inverse-flow observable can have very large Lipschitz constant. The following result makes the precision assumption explicit.

## 3. A dimension-independent noisy gauge-invariant observation theorem

For a compact fibre field V let Z=V+sigma xi in the ambient real quaternion space R^(8n), where xi has independent standard normal real coordinates and sigma>0 is a specified per-real-coordinate standard deviation. Let Y be the orbit of Z under the same vertex gauge group, acting linearly and orthogonally on the ambient space by left and right unit quaternion multiplications. One may equivalently use any measurable gauge-invariant function of Z; the bounds below remain valid by data processing. This is an auxiliary finite-precision observation model, not an assertion that physical Wilson smearing includes additive Gaussian noise. Compactness of the acting group on the finite-dimensional ambient space ensures its quotient has a standard Borel structure. The quotient law conditional on V is unchanged by replacing V by any gauge copy.

Let X be any original random physical state or configuration, and V(X) a specified compact-link observation. Suppose on a measurable event G determined by X the orbit distance d(V(X),F_N)<=d. For every pair x,x' in G, choose gauge copies of their observed means each within d of F (the infimum is attained by compactness). Their difference has Euclidean norm <=2d. The Gaussian laws of these two ambient observations have chi-square divergence
    chi2(N(m,sigma^2 I)||N(m',sigma^2 I))
        = exp(||m-m'||^2/sigma^2)-1.
This follows by completing the square in the exact likelihood-ratio second moment. By the data-processing inequality for chi-square divergence (conditional Jensen on the likelihood ratio), the orbit-valued conditional laws Q_x,Q_x' have
    chi2(Q_x||Q_x') <= q := exp(4 d^2/sigma^2)-1.    (2)
This argument uses independently chosen gauge copies for the pair; no measurable global gauge selection is needed.

Assume P(G)>0 and write P_G for the law of X conditional on G. Let Q_G=int Q_x P_G(dx). Convexity of chi-square in its second measure gives
    chi2(Q_x||Q_G) <= int chi2(Q_x||Q_x') P_G(dx') <= q.
For example one may take the image of the centered nondegenerate Gaussian as a common dominating probability; each Q_x has positive density relative to it, and convexity follows from that of the reciprocal. Integrating over x proves
    chi2(law_G(X,Y)||P_G tensor Q_G)<=q.
By Cauchy-Schwarz for the joint density minus one relative to the product, for all square-integrable real or complex functions f(X),g(Y),
    |Cov_G(f,g)| <= min(1,sqrt(q))
                    sqrt(Var_G f Var_G g).           (3)
For complex variables use the conjugated covariance; the same proof works. Equation (3) is a maximal-correlation estimate for all observables of this specified noisy gauge quotient, not just for a few chosen bounded probes. Its constant is independent of the ambient dimension and the conditional law of X on G. It requires the pairwise orbit-distance control; no claim of independence on the complement of G is made.

## 4. Actual low-band overlap conditional on the basin-entry probability

Use the original stationary physical slice law mu and normalized positive physical transfer P from the earlier magnetic fibre investigations; f is a centered normalized physical slice function in its spectral band E_r=1_[r,1](P), 0<r<=1. Independently of the original path sample the Gaussian observation noise. Let
    G={S(Phi_(s0) U)<=theta S_*}
for the prescribed fibre of the original slice, and V=Phi_(s0+n tau) U. This is a gauge-invariant event on the original slice. By (1), on G the observed means satisfy the hypothesis of section 3 with d=D_theta exp(-gamma tau/2).

Suppose the actual conditional probability of G^c given a neighboring physical orbit is at most p0 uniformly (almost surely in that orbit), and put p=mu(G^c)<=p0. The positive-transfer rare-event compression from TWISTED-FIBRE-CRITICAL-CLASSIFICATION.md gives
    E_mu |f|^2 1_(G^c)<=b:=min(1,p0/r).
Recall that this bound follows from reversibility, ||1_(G^c) P 1_(G^c)||<=p0 and P>=r E_r; it is not obtained by treating the excited-state law as the vacuum law.

For any centered g(Y) with unconditional second moment one, Cauchy-Schwarz bounds the contribution to E[f conjugate(g)] on G^c by sqrt(b). If p<=1/2, the conditional covariance on G contributes at most min(1,sqrt(q)): indeed multiply (3) by 1-p and bound each conditional variance by its conditional uncentered second moment, at most 1/(1-p). The conditional means term on G has magnitude at most p sqrt(b)/(1-p) <=sqrt(b). To see this, centering gives E[f 1_G]=-E[f 1_(G^c)] and the latter has modulus <=sqrt(p b); similarly |E[g 1_G]|<=sqrt(p). Divide their product by 1-p. Thus
    |E f conjugate(g)| <= min(1, sqrt(q)+2 sqrt(b)),   (4)
    q=exp(4 D_theta^2 exp(-gamma tau)/sigma^2)-1.
The bound also holds trivially with right-hand side 1 when p0>1/2 (then 2 sqrt(b)>=1). By Hilbert-space duality it bounds the L2 norm of the conditional expectation E[f|Y] uniformly over these unit centered band functions. If the band contains no nonconstant vector the statement is vacuous. It is an upper on overlap, NOT a proof of absence of band states. Observations involving base links, arbitrarily many other fibres, or revealing the original data are not covered by this estimate.

## 5. Two different limit statements

At fixed finite N,beta, the strict-saddle classification and absolute continuity in TWISTED-FIBRE-CRITICAL-CLASSIFICATION.md gave a uniform-exterior upper p0(s0)->0 as s0->infinity for failure to enter this basin. That estimate also holds given the neighboring physical orbit by averaging. Hence at every fixed cutoff, sigma>0 and r>0, take s0 large and then tau large in (4): the overlap of all centered physical-band functions with all noisy gauge-invariant single-fibre observations tends uniformly to zero as the total flow time tends to infinity. More explicitly take s0 half the total time, with the remaining half n tau; both terms in (4) tend to zero. This uses the genuine original measure.

In a joint refinement limit the earlier uniform physical entry problem is still open. IF one obtains p0(s0)->0 along a sequence with s0=O(n), r bounded away from zero, then for any desired positive error and fixed sigma>0 one can choose an additional diffusive duration tau independent of N to make (4) small. Alternatively if sigma decreases, the required condition for the first term to vanish is exp(-gamma tau)/sigma^2->0. A fixed finite tau and fixed sigma in this estimate only give a constant upper, not necessarily a vanishing overlap as N grows. No uniform conditional basin-entry bound or noise scale appropriate to actual renormalized physical probes is proved. Per-coordinate fixed noise is a specified observation precision, not the physical lattice spacing; different precisions must be analyzed explicitly.

This establishes a separate warning about the auxiliary classical relaxation programme: reaching the unique flat orbit at high precision cannot be used as evidence that the resulting regular compact-only observables faithfully represent the quantum infrared sector. Proving retention for the intended observation class is an independent obligation. In particular do not combine this loss estimate with a hypothetical relaxation theorem to assert a mass gap: missing overlap could be due to the observation channel rather than absence of physical excitations. Full compact plus base data, exact invertible observations, and appropriately renormalized probes may evade the obstruction.

## 6. Handoff, literature and diagnostics

The twisted-torus holonomy relation and twist-eater constructions are classical, e.g. Appendix C of arXiv:hep-th/0204037, JHEP 05 (2002) 025, and Appendix A of JHEP 11 (2014) 101 (twisted gradient-flow coupling); public indexed excerpts checked. Yamamura, The Yang-Mills gradient flow and lattice effective action, DOI 10.1093/ptep/ptw097, discusses finite-flow effective laws; public publisher text checked. These are not sources for a quantum retention theorem of the present kind. Gaussian likelihood ratios, chi-square data processing, and the inherited basin and band compression are standard or previously proved inputs. Candidate incremental result is (4), combining unique magnetic flat orbit, uniform basin path length, a precise finite-precision gauge-quotient channel and actual physical-band rare-event compression. No exhaustive novelty audit or independent correctness review.

Diagnostics: 30 numerical quadratures for two scalar Gaussian means +-d, d=.01,.05,.1,.25,.5,1 and mixture weights .1,.25,.5,.75,.9, checking joint chi-square divergence against exp(4d^2)-1. All passed, maximal ratio <=.250. The first attempted script had a JS unary-minus/exponent syntax error before any calculation; corrected and reran. The diagnostics are scalar examples, not Wilson simulations or analytic verification of the full theorem. No executable files changed; full repository tests not run.

Next research decision: pause the unproved saddle-posterior approach unless it supplies both actual conditional physical-time entrance and retention of a specified nontrivial physical observation. The preceding orbit-response obstruction already excludes a Ward-only solution. A direct IR-slab, fixed-cube or collective effective-law route with a genuine spectral estimate remains preferable to additional auxiliary relaxation refinements. No numbered stage or historical continuum gate closure; strict infrared inequality and mass gap remain open.


---

## Review correction — 2026-12-09, after cabd54c8

STANDARD / RELATED: The uniqueness of the corrected-flat SU(2) magnetic orbit in TWISTED-FIBRE-REGULAR-OBSERVATION-LOSS.md section 1 is the standard irreducible twist-eater / holonomy fact; see the earlier cited twisted-torus sources. It is not a candidate original theorem. Local exponential relaxation is standard in a nondegenerate transverse Morse setting. The explicit basin estimate and conditional noisy-observation estimate are at most auxiliary candidate technical results, not advances on the 4D quantum mass gap. Pause the classical fibre route. The cube-defect quadratic ascent in FOUR-DIMENSIONAL-CUBE-DEFECT-PROPAGATION.md is classified STANDARD / RELATED (Sussman–Alpöge programme and subsequent 4D work). The conditional finite-periodic insertion bounds are preserved in that note pending prior-art review; no new candidate originality entry or proof milestone is asserted. All six historical gates remain open.


---

# Weak-coupling obstruction for the periodic four-dimensional Wilson cube seed

Baseline f4821e918537a25a2bc07961c4850c03f7b75246, 2026-12-09. Follow FOUR-DIMENSIONAL-CUBE-DEFECT-PROPAGATION.md. We analyze the actual untwisted four-dimensional periodic SU(2) Wilson integral at fixed lattice size, and track a crude uniform error for slowly growing lattice sizes. The result is negative for such seeds: their doubling defect grows at weak coupling. It neither proves nor refutes SEED on the physically tuned sequence, where the side grows far faster. No mass gap or new continuum gate closure.

## 1. Statement

Let N>=4, V=N^4, and use normalized Haar on every oriented positive link of the periodic lattice. Define
    S(U)=sum_p(1-Re U_p), Z_N(beta)=integral exp(-beta S(U)) dU,
    Delta_N(beta)=16 log Z_N(beta)-log Z_(2N)(beta).
There are absolute C,c>0 and a fixed power p (p=20 suffices after increasing C) such that for beta>=C(2N)^p,
    |log Z_N(beta)+(9V-3)/2 log beta-log log beta|
        <= C V log(2N).                              (1)
In particular at fixed N,
    Delta_N(beta)=(45/2) log beta+15 log log beta+O_N(1).
More quantitatively in the range beta>=C(2N)^p,
    |Delta_N(beta)-(45/2) log beta-15 log log beta|
        <= C' N^4 log(2N).                           (2)
Consequently Delta_N tends to infinity on any sequence beta->infinity with N^4 log(2N)=o(log beta), including every bounded sequence of N>=4. This excludes the small-defect seed on those sequences, not when beta=O(log N).

## 2. Tree gauge and a global comparison with four winding variables

Use the fundamental vertex cube with coordinates 0,...,N-1. Pick a spanning tree consisting of nonwrapping links, choosing for each nonzero vertex its parent by subtracting a unit coordinate from one nonzero coordinate, according to a fixed order. The root is zero. Tree paths have length <=4(N-1); paths to a coordinate-axis vertex lie along that axis. Conditional on the original tree links, the unique root-fixed tree gauge transforms all other links by fixed left and right multiplications. Their joint reference law remains independent normalized Haar, and the action is invariant. Thus the original integral equals the integral on the 3V+1 non-tree link variables with all tree links identity. There is no gauge-volume prefactor. Four of these non-tree variables A_i are the wrap links at the end of the positive root coordinate axes, exactly the based fundamental windings.

For arbitrary values of the A_i define a reference field W(A) with every nonwrapping link I and every positive wrap in direction i equal to A_i. On the chosen tree and the four selected links this agrees with the gauge convention. Write
    E(U)=sum_(other non-tree e) |U_e-W_e(A)|^2
             + sum_(i<j) |A_i A_j-A_j A_i|^2.
The chord norm is the real quaternion Euclidean norm. We show absolute polynomial comparisons
    c N^(-8) E(U) <= S(U) <= C N^2 E(U).             (3)

For the lower inequality, the rooted loop associated to any non-tree link (tree path to its tail, positive link, inverse tree path from its head) has holonomy U_e in tree gauge, length <=8N+1 and winding zero if nonwrapping or the unit winding in its direction if wrapping. In the latter case concatenate the inverse selected axis loop of length N, with holonomy A_i^(-1), making the total winding zero; in the former case do not append anything. Each of these resulting loops has length <=10N and zero total displacement in its lift to the infinite cubic lattice. Likewise the commutator of two selected axis loops has length 4N and winding zero.

For every such zero-winding loop of length l, interchange adjacent steps in distinct coordinate directions to group the coordinate directions (at most l^2 swaps). Each interchange compares the two paths around a single original elementary plaquette, possibly translated, inverted or conjugated; the difference of the full products in chord norm is exactly the plaquette chord from I. Cancel adjacent opposite steps of the same axis. Since each coordinate has zero signed displacement, after grouping the entire word cancels. All swaps project to legitimate elementary plaquettes on the original periodic lattice; the bound does not require distinct plaquettes. Hence the chord of the original loop holonomy from I is <=l^2 max_p |U_p-I|<=l^2 sqrt(2S). For the non-tree discrepancy this chord is |U_e-W_e(A)|; for the commutator it is |A_i A_j-A_j A_i|. Squaring and summing over at most 3V+7 terms proves E<=C N^8 S.

For the upper inequality, compare each plaquette holonomy to the one built from W by telescoping the four unit factors, using inversion isometry and product norm invariance. The squared chord difference is <=4 times the sum of squared edge discrepancies on that face. Each link belongs to six faces. In W all plaquettes are identity except faces in directions i,j crossing both seams, where the holonomy is a commutator (up to orientation); for each pair there are N^2 such faces. Thus sum_p |W_p-I|^2=N^2 sum_(i<j)|A_i A_j-A_j A_i|^2. The squared triangle bound and S=half the sum of squared plaquette chords prove the second part of (3). These comparisons hold globally for every configuration, not just in a chart near a regular flat connection.

## 3. Factorization of the comparison integrals

For t>0 put
    J(t)=integral_SU(2) exp(-t |q-I|^2) dq,
    I(t)=integral_SU(2)^4 exp[-t sum_(i<j)|A_i A_j-A_j A_i|^2] dA.
Given A, the remaining 3V-3 non-tree links are independent Haar in the comparison integral; translation by their respective W_e(A)^(-1) preserves Haar. Therefore
    integral exp(-t E(U)) dU = J(t)^(3V-3) I(t)
in tree gauge. In particular (3) brackets Z_N(beta) between this product at t=C N^2 beta (lower) and t=c N^(-8) beta (upper), using appropriate absolute constants. There is no assertion of independence under the actual interacting Wilson law.

The elementary cap estimate on S^3 gives J(t) comparable, with absolute positive constants, to t^(-3/2) for t>=2. For example in polar angle theta about I, the Haar radial density is (2/pi) sin^2(theta) on [0,pi], and |q-I|=2 sin(theta/2); comparison to a Gaussian on [0,pi/2] and an exponential bound on its complement give both inequalities. The four-variable integral needs a separate treatment because the commuting locus is singular.

## 4. A critical logarithmic integral for four compact SU(2) matrices

We prove with absolute constants, for t sufficiently large,
    c t^(-3) log t <= I(t) <= C t^(-3) log t.       (4)
Write A_i=a_i+v_i as unit quaternion, v_i imaginary, so
    |A_i A_j-A_j A_i|^2=4 |v_i cross v_j|^2.
The distribution of v_i in the unit ball has density pi^(-2)(1-|v_i|^2)^(-1/2), accounting for both scalar signs. On |v_i|<=1/2 this density is bounded above and below by absolute positive constants. Projection of the Haar quaternion onto any two real coordinate dimensions (in particular two imaginary coordinates) is uniform on the unit disk; this follows either by rotational symmetry of the two remaining coordinates or by the Gaussian representation of Haar S^3.

Upper bound: split according to which of the four |v_i| is largest, and by permutation symmetry multiply the bound for one such region by four. Fix the anchor v_1 of magnitude r. Drop the nonnegative interactions among v_2,v_3,v_4; their interactions with v_1 are 4r^2|z_j|^2, where z_j is their perpendicular two-coordinate projection. For r<=1/2, in the region |v_j|<=r, integrate their parallel coordinate over length <=2r and their perpendicular coordinate over a disk of radius r. By the bounded density their single-variable integral is <=C r min(r^2,1/(t r^2)). The anchor radial density is <=C r^2. Thus the integral over 0<r<=1/2 is bounded by
    C integral_0^(1/2) r^2 [r min(r^2,1/(t r^2))]^3 dr.
Split at r=t^(-1/4). Below this point the integrand is r^11 and contributes O(t^(-3)); above it the integrand is t^(-3)/r and contributes O(t^(-3) log t). If r>=1/2, the uniform disk projection bound gives each of the other three integrals <=C/t, even without the magnitude restriction; integrate the anchor against its full probability law. This contributes O(t^(-3)). The upper bound follows.

Lower bound: take anchor magnitudes r in [2t^(-1/4),1/4], nonempty for sufficiently large t, with arbitrary orientation. In the other three imaginary vectors write v_j=u_j v_1/r+z_j with z_j perpendicular to v_1. Restrict |u_j|<=r/4 and |z_j|<=1/(sqrt(t) r). Then all |v_j|<=1/2; indeed at the lower r threshold |z_j|<=r/4. The anchor interactions are <=1/t before the factor 4, and interactions between any two other vectors are <=C/t in squared cross norm, since
    |v_j cross v_k|<=|u_j||z_k|+|u_k||z_j|+|z_j||z_k|
                        <= C/sqrt(t).
Thus the integrand is bounded below by an absolute positive constant on this set. For each of the three other vectors the Haar volume is >=c r/(t r^2)=c/(t r); the anchor radial density is >=c r^2. Integrating gives >=c t^(-3) integral_(2t^(-1/4))^(1/4) dr/r >=c' t^(-3) log t for sufficiently large t. This proves (4). In particular ignoring the singular central commuting quadruples in an ordinary Gaussian expansion would miss the logarithmic factor. No exact multiplicative asymptotic constant is asserted.

## 5. Partition asymptotics and the actual defect obstruction

Combining (4) and the J bound yields
    log [J(t)^(3V-3) I(t)]
      =-[(3/2)(3V-3)+3] log t+log log t+O(V)
      =-(9V-3)/2 log t+log log t+O(V),
with an absolute O(V) bound for t sufficiently large. The upper and lower comparison parameters in section 3 satisfy |log t-log beta|<=C+8 log N. For beta>=C(2N)^20 with sufficiently large absolute C, both t are in the validity range and their log t are bounded above and below by fixed positive multiples of log beta. Thus log log t differs from log log beta by at most an absolute constant. The change in the leading term is O(V log(2N)), proving (1).

Apply (1) at N and 2N. The extensive leading -(9/2)V log beta cancels exactly under the factor 16 in Delta_N. The remaining +3/2 log beta has coefficient 16-1, as does log log beta. The errors sum to at most C' N^4 log(2N). This proves (2). In the slow-growth regime stated in section 1 the error is o(log beta) and the condition beta>=C(2N)^20 holds eventually. Hence Delta_N/log beta tends to 45/2 there. The result does not assume any spectral gap, any small-field approximation in the full lattice, or an order-of-limits exchange. It concerns the original Wilson partition functions in the precise normalization of the preceding cube-defect route. Changing the plaquette weight from exp[-beta(1-Re)] to exp(beta Re) only adds an extensive constant to log Z and cancels in Delta_N.

## 6. Consequence for research, and limits of this result

This is a genuine weak-coupling obstruction on fixed and very slowly growing periodic lattices. It excludes proving a uniformly small seed by first taking beta large at a fixed lattice size and then applying the earlier quadratic ascent in N. The asymptotic includes the nonextensive logarithmic contribution of the commuting winding variables; a bulk free-energy estimate that discards such terms is inadequate to control the cube defect.

However the actual proposed physical seed has beta of logarithmic order in N, with N growing at least exponentially in beta along a fixed positive physical length in the usual tuning. Our tree comparison errors of order N^4 log N are enormous on that sequence and the condition beta>=C(2N)^20 fails. No upper or lower useful there follows from this theorem. This is not a refutation of SEED in that regime or of a continuum mass gap. In particular it would be incorrect to insert N=N(beta) in the fixed-N asymptotic and ignore the N-dependent error. We have not proved the needed nonperturbative cancellation of finite-size free-energy contributions at physical scales, nor closed any of the six historical continuum gates. Keep this as a negative control for the next method, not as evidence of progress toward the gap itself. The next work must avoid fixed-size weak-coupling expansions and seek a volume-uniform interacting estimate of the actual defect.

## 7. Literature and handoff

The critical four-matrix zero-mode phenomenon is closely related to classical Yang-Mills matrix integral convergence work: P. Austing and J. F. Wheater, The convergence of Yang-Mills integrals, JHEP 02 (2001) 028, DOI 10.1088/1126-6708/2001/02/028 (the abstract reports that the SU(2) bosonic integral requires at least five matrices). A. Denbleyker et al., Series expansions of the density of states in SU(2) lattice gauge theory, Phys. Rev. D 78, 054503 (2008), DOI 10.1103/PhysRevD.78.054503, section discussing finite-volume weak-coupling coefficients and zero modes, treats related finite-volume corrections. V. Bonzom and M. Smerlak, Bubble divergences from twisted cohomology, arXiv:1008.1476, treats singular flat-connection loci in lattice heat-kernel regularized integrals. We inspected public abstracts and the relevant indexed finite-volume excerpts, not a complete specialist comparison of their derivations. Do not claim originality of the singularity mechanism. The candidate incremental result is the explicit global Wilson comparison (3), the compact four-holonomy estimate (4), and the controlled cube-defect consequence (2). Novelty and independent correctness review are open. No simulations, executable changes, full test run or numerical mass estimate performed. Archive the full candidate derivation in ORIGINAL-PROOFS.md as a negative result, not a numbered milestone or closed gate.


---

# Complex-coupling transport of exact four-dimensional cube-defect cancellations

Baseline 95b302d038b7bd319625349f97505586c5426bd2, 2026-12-09. Follow FOUR-DIMENSIONAL-CUBE-DEFECT-PROPAGATION.md and FOUR-DIMENSIONAL-WEAK-COUPLING-DEFECT-OBSTRUCTION.md. We try to move the extensive cancellation in the actual Wilson cube defect to the logarithmically tuned weak-coupling range using analytic continuation in the coupling. We prove an exact Taylor cancellation and a sufficient quantitative zero-free-region criterion with explicit constants. The required zero-free region is NOT established. No claim of a physical SEED, new continuum milestone, or mass-gap proof.

## 1. Actual partition functions and statement

Use the original isotropic untwisted four-dimensional periodic SU(2) Wilson integral on the side N torus, N>=4. For this investigation use trace-action normalization
    Z_N(z)=integral exp(z W_N(U)) dHaar(U),
    W_N=sum_p Re U_p, |W_N|<=6 N^4,
where each positive plaquette is counted once. This defines an entire function of the complex coupling z with Z_N(0)=1 and Z_N(beta)>0 for real beta. Replacing the trace weight by exp[-z sum_p(1-Re U_p)] multiplies Z_N by exp(-6N^4 z); it changes neither its zeros nor the cube defect.

Near zero choose the analytic log with value zero, and set
    D_N(z)=16 log Z_N(z)-log Z_(2N)(z).
For real beta its analytic continuation along the real line is precisely the original cube defect Delta_N(beta), with real logs.

We prove the unconditional cancellation
    D_N^(k)(0)=0 for 0<=k<=floor(N/4).                (1)
Then fix beta>=0 and h>0. Suppose BOTH original entire partition functions Z_N and Z_(2N) are nonzero in the open rectangle
    R_(beta,h)={z: |Re z|<beta+2h, |Im z|<h}.       (ZF)
Under this additional hypothesis,
    0<=Delta_N(beta)
       <=1536 N^4 (beta+2h) exp(u)
                * exp[-N exp(-u)/8],
    u=pi beta/(2h).                                (2)
In particular on a sequence beta_N<=kappa log N, with kappa fixed positive and a fixed h>pi kappa/2, if (ZF) holds for each pair of boxes, then Delta_N(beta_N)->0. This would give the earlier physical SEED provided the side lengths in physical units are bounded. Neither (ZF) nor that physical SEED is asserted.

## 2. Connected cumulants and exact finite-size cancellation

At z=0 the raw link variables are independent Haar. The k-th derivative of log Z_N at zero equals the k-th cumulant of W_N, namely the sum over ordered tuples of k positive plaquettes (repetitions allowed) of their joint trace cumulants. This follows by the multivariate power series of log E exp(sum t_p Re U_p), or directly by differentiating it after setting every t_p equal to z. The finite bounded variables justify these expansions in a neighborhood of zero.

Given a tuple of plaquettes, put a graph on its k labeled occurrences, joining any pair that share an underlying positive link variable, regardless of its orientation in the trace. If the graph is disconnected, the variables in its different components depend on disjoint sets of independent Haar links. Their multivariate generating function factors, so the mixed derivative of its logarithm is zero. Only connected tuples contribute.

For each of the six possible plane types of the first plaquette, use periodic translation invariance to place its base at zero, paying a factor N^4. A connected tuple on the N-torus with k<=floor(N/4) has a unique connected lift to the infinite cubic lattice once the first plaquette is fixed at that base and orientation. Here is a detailed justification. Choose a deterministic rooted spanning tree of the adjacency graph on labeled occurrences. Whenever a child shares a link with its parent, lift it using that same geometric positive link. The base coordinates of adjacent lifted positive plaquettes differ by at most one in each direction; this remains true if an orientation along the common link is reversed. At graph distance at most k-1 from the root, all vertices of the lifted plaquette have coordinates in [-k,k] in each direction. The total coordinate width is at most 2k<N. Consequently two lifted vertices congruent modulo N are identical; this also identifies all shared oriented or unoriented link variables correctly. Non-tree shared-link incidences, repeated plaquettes and repeated edges are therefore preserved. The lift does not depend on the choice of spanning tree: any adjacent plaquette matching the same shared torus link has a unique lift sharing the already lifted link, and all overlaps hold in the constructed lift. Conversely any rooted connected tuple in the infinite lattice has the same width bound and projects to a connected tuple on the torus without introducing any new identifications. These operations are inverse.

The same bijection holds on the 2N-torus for these values of k. For any fixed lifted tuple, its joint trace law under independent Haar depends only on the incidence and orientations of the finitely many distinct positive link variables, and is identical in the two finite tori. In particular every joint cumulant agrees. Summing over the same finite collection of rooted connected tuples and the six plane types yields
    (log Z_N)^(k)(0)/N^4
        = (log Z_(2N))^(k)(0)/(2N)^4.
This proves (1) for k>=1, and the k=0 case is Z_N(0)=1. No convergence of a strong-coupling expansion at the target beta or estimate on the higher connected clusters is assumed. The order floor(N/4) is deliberately conservative, not a sharp first wrapping coefficient.

## 3. Analytic transport through the rectangle

Under (ZF), choose analytic logs of both functions on the simply connected rectangle with value zero at z=0. Their real parts satisfy the elementary upper
    Re log Z_M(z)=log|Z_M(z)|<=6 M^4 |Re z|,
for M=N,2N, since |W_M|<=6M^4. A lower modulus is not assumed; the zero-free hypothesis permits use of Borel-Caratheodory.

Let
    phi(w)=(4h/pi) artanh(w),
where artanh(w)=(1/2) log((1+w)/(1-w)) on the unit disk with value zero at zero. This maps that disk into the strip |Im z|<h: (1+w)/(1-w) is in the right half-plane, so its argument is in (-pi/2,pi/2). Put
    s=tanh(pi beta/(4h)), d=1-s=2/(exp(u)+1),
    r=(1+s)/2=1-d/2, R=(1+r)/2=1-d/4.
Then phi(s)=beta, 0<=s<r<R<1. For |w|<=R,
    |Re phi(w)| <= (2h/pi) log((1+R)/(1-R))
      = beta+(2h/pi) log((7+s)/(1+s))
      <= beta+(2h/pi) log 7 < beta+2h.
The image of the closed disk of radius R lies strictly inside (ZF), including in the imaginary direction. The functions F_M(w)=log Z_M(phi(w)) are analytic on a neighborhood of that closed disk and F_M(0)=0. The Borel-Caratheodory estimate gives
    max_(|w|<=r) |F_M(w)|
        <= [2r/(R-r)] max_(|w|<=R) Re F_M(w)
        <= (8/d) * 6 M^4 (beta+2h).
For clarity this elementary version follows by applying Schwarz to F/(2A-F), with A=max Re F>0 and F(0)=0; the case A=0 is constant by the maximum principle. In particular it uses only the one-sided upper of log modulus, not an unproved bound on the reciprocal of the partition function.

Put G(w)=16 F_N(w)-F_(2N)(w). By (1) and phi(0)=0 its zero at zero has order at least q=floor(N/4)+1>=N/4. The maximum bound just established gives
    max_(|w|<=r) |G(w)|<=1536 N^4 (beta+2h)/d.
Apply the maximum principle to G(w)/w^q (with the removable singularity filled), obtaining
    |G(s)| <=1536 N^4 (beta+2h)/d * (s/r)^q
          <=1536 N^4 (beta+2h)/d * exp(-q d/2).
The last inequality uses 1-s/r=d/(2r)>=d/2, and also holds at s=0 where G(0)=0. Since exp(-u)<=d<=2 exp(-u) for u>=0, this proves the upper in (2). The lower Delta_N(beta)>=0 is the actual positive-transfer directional doubling identity of FOUR-DIMENSIONAL-CUBE-DEFECT-PROPAGATION.md. The analytic branch along the segment from zero to beta agrees with the real logarithm because both partition functions are positive there and the chosen log starts at zero.

## 4. Consequence at logarithmic tuning and exact scope

If beta_N<=kappa log N and h is fixed with alpha=pi kappa/(2h)<1, the upper in (2) is bounded by
    1536 N^(4+alpha) (kappa log N+2h)
        * exp[-N^(1-alpha)/8],
which tends to zero. This is a sufficient criterion for the actual four-dimensional cube-defect SEED, not for a twisted ratio or a free-field approximation. Given bounded physical side a_N N<=ell, the earlier ascent and finite physical transfer theorem then apply for all sufficiently large N. To infer a continuum theorem one must in addition check the actual tuning and probe convergence hypotheses of the chosen reconstruction. No exchange of limits is implied by (2).

The criterion has a useful contrapositive: if the actual cube defect fails to tend to zero along a logarithmically tuned sequence, then for every fixed h>pi kappa/2, on the subsequence where the defect stays bounded below, at least one of the two partition functions has a complex zero in the specified rectangle for all sufficiently large N. This is a statement about what failure of this seed would require, not proof that such zeros exist. Conversely the presence of a zero in the rectangle does not imply failure of SEED; (ZF) is sufficient, not necessary. There is no claim of an optimal critical strip width.

The unconditional elementary zero-free strip is much smaller. For real x and |y|<pi/(12 M^4),
    Re Z_M(x+iy)=integral exp(x W_M) cos(y W_M) dHaar>0
by the bound on W_M. For the pair M=N,2N this gives h_N=pi/(192 N^4), far too small to make (2) useful at logarithmic beta. Centering W_M and using cos t>=1-t^2/2 gives a real-coupling specific-heat strip, but an extensive variance estimate alone also does not give the fixed positive width required here. We have no improved actual zero-free domain across the growing weak-coupling rectangle. Nonvanishing of each finite partition function on the real axis does not suffice.

## 5. Prior art, tests and decision

Connected-cumulant locality and analytic transport through a zero-free region are established tools: see Strong coupling methods in QCD thermodynamics, DOI 10.1007/s12648-021-02164-4, and Correlation decay and the absence of zeros property of partition functions, DOI 10.1002/rsa.21083; publisher text/abstracts inspected on 2026-12-09. The public README of anaxia-research/4Y-M (https://github.com/anaxia-research/4Y-M, QuasiLeeYang.lean module descriptions, inspected today) already advertises Borel-Caratheodory/Schwarz transport for TWISTED partition ratios and elementary zero-free strips. Its 8 December 2026 version-4 preprint (DOI 10.20944/preprints202611.1282.v4) still leaves the weak-coupling box estimate open. We do not import its unverified analytic hypotheses or claim a new complex-analytic method. The present explicit ordinary periodic cube-defect application, with the direct cluster lifting, finite rectangle and threshold h>pi kappa/2, is preserved as a candidate technical conditional result pending detailed comparison; no certified originality and no independent proof review.

JS diagnostics: 100426 rooted connected growing plaquette tuples in the infinite lattice up to depth min(4,floor(N/4)) for N=4,8,12,16,20,32, including repeated plaquettes; 200852 projection checks to both N and 2N preserved the number of distinct link variables, and 50 scalar checks of conformal-radius and exponential inequalities passed. These checks cover geometric/scalar identities only, not the higher cumulants, partition-function zeros, actual weak-coupling seed, full test suite or formal proof. No executable files changed.

Research decision: the exact cancellation at zero is genuine, but it does not yield the desired weak-coupling bound without a strong new zero-free estimate. Do not mark the conditional transport as closing the physical SEED, or count further complex-analysis constants as progress toward it. A useful next task is to prove an actual growing-coupling zero-free region via interacting Wilson estimates, or use a different direct nonperturbative mechanism for finite-size cancellation. No numbered stage or historical gate closure; 4D quantum mass gap remains open.


---

## Prior-art and scope correction — complex coupling, after 89eb6d56

STANDARD / RELATED: The conformal-map, Borel-Caratheodory and high-order cancellation transport in FOUR-DIMENSIONAL-CUBE-ZERO-FREE-CRITERION.md is an established analytic interpolation methodology, not an original proof of the physical seed. Fisher-zero numerical studies (arXiv:0710.5771, arXiv:1005.1993) make the proposed broad constant strip doubtful. The conditional replacement in FOUR-DIMENSIONAL-PARABOLIC-ZERO-FREE-CRITERION.md is auxiliary, not a certified original theorem or an actual zero-free estimate. Preserve the earlier derivations, but do not increment the progress ledger. All six historical gates remain open.


---

# Positive plaquette expansion: quantitative wrapping obstruction in the actual 4D Wilson law

Baseline cc211fcfdb53f84b047591bb4f08b37aaade2475, 2026-12-09. Follow the unsuccessful complex-coupling investigation. We test a real-positive factor decomposition of the ORIGINAL four-dimensional periodic SU(2) partition function as a possible way to cancel finite connected components when comparing volumes. We obtain a nonperturbative negative result on the logarithmically tuned weak-coupling trajectory: the auxiliary interacting plaquette clusters wrap with overwhelming probability. This does not lower-bound the cube defect, disprove a mass gap, or exclude other expansions or cancellation mechanisms.

## 1. Exact positive constant splitting

Use the original untwisted isotropic Wilson probability mu_(N,beta) on the periodic side-N four-dimensional lattice, with N>=4 a multiple of four, beta>=8 and normalized fundamental scalar traces s_p=Re U_p. Let d_p=1-s_p in [0,2]. For the partition function we may use the plaquette factor

    K_p(U)=exp(beta(1+s_p))=exp(beta(2-d_p)) >=1.

This multiplies the usual defect-action weight by exp(2 beta) per plaquette, which cancels in the ordinary cube doubling defect. For arbitrary deterministic constants 0<=c_p<=1, split K_p=c_p+(K_p-c_p), both terms nonnegative. Expanding the product and integrating the link variables gives an exact nonnegative sum indexed by active plaquette sets A, with weights

    weight(A)= integral [prod_(p notin A) c_p]
                        [prod_(p in A)(K_p-c_p)] dHaar(U).

For every A the integral factors over the connected components of its active plaquettes under adjacency by a common original link: different components depend on disjoint sets of independent Haar variables, and unused variables integrate to one. This identity holds at all couplings, not only in a convergent small-coupling polymer expansion.

Under the joint law of U and A normalized by the partition function, U has EXACTLY the original Wilson law. Given U, the active marks are independent, with

    Pr(p inactive | U)=c_p exp[-beta(2-d_p)].

The maximal deterministic constant permitted by this nonnegative decomposition is c_p=1. It maximizes the inactive marks conditional on U (couple the marks using independent uniform variables). We will prove an obstruction even for this maximal deletion, and uniformly for all smaller constants. This is a particular auxiliary expansion, not a claim that every random-cluster representation has the same connectivity.

## 2. A joint inactive-plaquette bound

Use the established derivation in PROOF-53.md sections 1-2, itself dependent on the original Wilson partition bounds and reflection-positive chessboard argument of PROOF-18.md and PROOF-19.md. No new proof of those inherited estimates is claimed; independent review remains necessary. In the present isotropic geometry their weighted exponential-moment upper, with weights one on a finite set J of distinct plaquettes and zero otherwise, reads

    E_mu exp(alpha sum_(p in J) d_p)
         <= exp[(12 B+1)|J|],
    alpha=7 beta/64,
    B=1+(6+2/N^4) log 2 + log(beta/8)/N.

It is a joint moment estimate without independence of the original plaquettes. This input applies to the actual periodic law, not to an arbitrary frozen boundary or a smoothed auxiliary field.

Since 2-d_p>=0 and beta>=alpha, for every set J the conditional mark formula and the moment upper give

    Pr(J all inactive)
      = E_mu prod_(p in J) c_p exp[-beta(2-d_p)]
      <= E_mu exp[-alpha sum_(p in J)(2-d_p)]
      <= exp[-q |J|],
    q=7 beta/32 - 12 B - 1.                        (1)

We may take the minimum with one if q is negative. The bound is valid for each set of distinct plaquettes, no matter how they overlap or how large J is. In particular it controls the probability of prescribed long inactive chains; no independence or stochastic domination of arbitrary nonmonotone events is inferred.

## 3. Embed an actual periodic bond graph in the plaquette adjacency graph

Fix coordinates x_3=x_4=0 in the four-dimensional periodic lattice. Take the square bond torus of coordinates (x_1,x_2) modulo N. Map each positive direction-1 bond based at (i,j) to the original positive (1,3) plaquette at (i,j,0,0), and each positive direction-2 bond to the (2,3) plaquette at that base. These are 2N^2 distinct original plaquettes. Give a bond the active or inactive mark of its image. At a shared vertex of any two bonds their image plaquettes share the same positive direction-3 link based at that vertex in the embedded plane. Hence each connected active bond cluster maps into a single connected active plaquette component. A horizontal cycle of odd winding on the bond torus corresponds to a noncontractible path in the union of edges of this component: every embedded bond is itself a side of its corresponding plaquette at x_3=0. Thus existence of such a cycle certifies an original active component winding in direction 1. Its set of vertices cannot be contained in a box of coordinate width less than N/2 (in fact it meets every direction-1 coordinate).

For completeness, the following elementary torus duality makes a quantitative statement possible even though the marks are correlated. Work over the field F_2. On primal bonds define c(e)=1 exactly on positive horizontal seam bonds from (N-1,j) to (0,j), and 0 otherwise. Its value on any bond cycle is the horizontal winding parity, and it is a cocycle: its sum on the boundary of each elementary square is zero. Suppose the active graph contains NO cycle of odd horizontal winding. Then c restricted to every active connected component is exact. Indeed choose a root in each component and define f(v) as the sum of c along any active path from its root to v; the absence of odd cycles makes this path-independent. Isolated vertices can have f=0. Thus c+df vanishes on all active bonds. It is still a cocycle on the entire primal torus and has odd sum on each horizontal coordinate cycle.

Pass to the dual square torus, with a dual bond crossing each primal bond. The dual bonds corresponding to the support of c+df form an even-degree subgraph because c+df is a cocycle. Every dual bond in it crosses an inactive primal bond. Decompose the even subgraph into edge-disjoint simple cycles (split closed trails at repeated vertices). Its total mod-2 intersection with any fixed primal horizontal coordinate cycle is odd. At least one constituent dual cycle consequently has odd vertical winding and length >=N. This last assertion also follows by lifting a cycle to the infinite square lattice, whose vertical endpoint displacement is an odd multiple of N. The corresponding crossed original plaquettes are distinct and inactive. No statement about conditional independence of dual edges was used.

## 4. Wrapping bound on the actual logarithmic trajectory

For any length l>=N, the number of oriented self-avoiding dual cycles of that length is bounded by the number of nonbacktracking walks starting at any vertex, at most 4 N^2 3^(l-1). This overcounts all choices of orientation and start, which is harmless. By (1) the probability of any specified such cycle of inactive bonds is <= exp(-q l). A union bound and the preceding exact duality therefore give, whenever q>log 3,

    Pr(no active odd-horizontal winding cycle on the embedded plane)
      <= (4/3) N^2 exp[-(q-log 3) N]/(1-exp[-(q-log 3)]).   (2)

The event that the full active plaquette graph contains no winding component is contained in this event, so the same upper applies to it. In particular along any sequence N divisible by four, beta_N->infinity, beta_N=O(log N), the inherited B stays bounded. Eventually q-log 3>=7 beta_N/64 and exp[-(q-log 3)]<=1/2. Hence

    Pr(no winding component in the full positive plaquette expansion)
         <= (8/3) N^2 exp[-(7/64) beta_N N].         (3)

For beta_N asymptotic to a positive constant times log N this decays at least exponentially in N log N. The proof does not treat the original gauge variables as independent, and applies to the maximal constant deletion c_p=1 as well as every smaller deterministic splitting. This is a genuine bound on an auxiliary representation of the original finite-volume 4D Wilson integral at logarithmic tuning, conditional only on the inherited reflection-positive estimates, not on the continuum gap.

## 5. What the bound rules out, and what it does not

The motivation for the constant splitting was to obtain a positive expansion whose connected factors could be identified between the N and 2N tori whenever they do not wrap. If the total normalized partition weight of all winding configurations were small, their effect might be bounded without estimating them individually. Equation (3) shows that in this specific expansion the opposite is true: the fraction of total partition weight represented by configurations without winding components is extremely small at the desired tuning. Restricting to those configurations has an extensive or larger logarithmic error, rather than a small correction (indeed at least (7/64) beta_N N - log[(8/3)N^2] if that restricted partition function is positive).

This only rules out a sufficient argument based on neglecting winding components or on a uniformly short-cluster description of this expansion. It is NOT a lower bound on Delta_N, and large clusters may have compensating contributions to the normalized logarithms in the two volumes. The exact connected-component factorization does not itself make their gas independent; compatible components cannot share links. In particular no claim that percolation implies masslessness, confinement or deconfinement is made. A different signed expansion, a loop/representation reorganization, or a method treating the macroscopic component exactly could evade the obstruction. Nor does (3) establish absence of Fisher zeros, an upper on SEED, or an infrared spectral inequality.

## 6. Literature, diagnostics, and decision

Prior art: U. Wolff, Lattice field theory as a percolation process, Phys. Rev. Lett. 60, 1461 (1988), DOI 10.1103/PhysRevLett.60.1461, already constructs associated correlated bond/plaquette percolation processes for lattice spin and gauge theories (publisher abstract inspected). Positive factor splitting, torus cohomology and Peierls counting are standard tools. The 4D Wilson mixed-threshold moment bound is inherited, not new in this note. The candidate incremental negative result is the specific quantitative wrapping estimate (2)-(3) in the maximal constant-splitting representation, using that actual moment bound. No exhaustive comparison with all random-cluster literature or independent correctness review.

Diagnostics in JS: 1856 graph instances, including all 256 bond subsets on the side-two diagnostic torus and 1600 deterministic pseudorandom subsets at N=3,4,8,16. There were 922 cases without odd horizontal active cycles; each satisfied the exact inactive dual support, even-degree and odd-intersection tests. Another 672 plaquette-image identity checks verified the embedded bond graph counts for N=4,8,16. These are finite combinatorial consistency checks, NOT a Wilson integration, numerical evaluation of (3), a full test run or independent proof verification. No executable files changed. Archive full candidate negative derivation in ORIGINAL-PROOFS.md.

Research decision: do not pursue positive constant-deletion cluster truncation as a route to the weak-coupling seed. The prior complex zero-free route also lacks an actual zero exclusion. A meaningful continuation must exploit cancellations of the interacting macroscopic contribution or obtain a direct uniform physical transfer bound. We have not proved SEED on the actual physical trajectory, made progress on the independent continuum gates, or proved the mass gap. No numbered stage or historical gate closure.


---

# Raw temporal seam reconnection: exponentially small overlap and exact seam marginalization

Baseline 1dc171b59f02529c768b1cd44c55153cf7e07723, 2026-12-09. Follow FOUR-DIMENSIONAL-POSITIVE-CLUSTER-OBSTRUCTION.md. Test whether direct reconnection of two ordinary periodic Wilson integrals permits control of their directional doubling defect without discarding macroscopic active clusters. We find a quantitative obstruction to raw-coordinate overlap/reweighting and identify precisely which gauge-variable integration must precede any physical comparison. This is a negative result about a specified representation, not a bound on the physical seed.

## 1. Common raw link space and exact partition ratio

Take N>=4 divisible by four. Use untwisted four-dimensional isotropic SU(2) Wilson weights exp(beta sum_p Re U_p), beta>=8. Use two labeled slabs A,B, each with N time slices and the same periodic spatial N^3 torus. Label all spatial links and each temporal link by its slab and starting time/vertex. Put independent normalized Haar on these labels. Define P as the gluing with each last slice joined to its own first slice and Q as the gluing with the two last slices joined to the OTHER first slices. All link labels and the number of faces are unchanged. Only the six N^3 temporal-spatial seam plaquettes (three orientations on each of two seams) change their spatial upper link. Their weights are ordinary Wilson weights in each respective graph.

Let W_P,W_Q be the sums of all scalar plaquette traces in the two gluings, let Z_P=Z(N^3,N)^2 and Z_Q=Z(N^3,2N), with the same plaquette normalization. Write p=exp(beta W_P)/Z_P, q=exp(beta W_Q)/Z_Q for the two densities with respect to the common product Haar reference. Thus
    d=log Z_P-log Z_Q>=0,
    q/p=exp(d+beta(W_Q-W_P)).
The sign of d follows from positive physical transfer, as in FOUR-DIMENSIONAL-CUBE-DEFECT-PROPAGATION.md. The exact raw reweighting identity does not assert concentration of its likelihood ratio.

## 2. A distinguishing seam event on the actual laws

In the A-to-B seam of Q choose all spatial direction-1 edges whose starting first spatial coordinate is even, allowing every value of the remaining two coordinates. There are m=N^3/2 such edges e=(x,y); their endpoints in slice B,0 are disjoint. The corresponding Q seam plaquette is
    H_e=U_A(N-1,e) T_A(N-1,y) U_B(0,e)^(-1) T_A(N-1,x)^(-1).
Here temporal link labels remain those of their source slab. Define d_e=1-Re H_e.

Under P these m quaternion products are independent Haar. Indeed start with any fixed original configuration in the two disconnected graphs and perform independent Haar gauge rotations at the m starting vertices x of the chosen edges in slice B,0, leaving other gauges identity. Each of these gauges acts on precisely one of the selected substituted spatial links and on no other factor of any H_e: the other factors belong to A. Disjoint endpoints ensure no additional action on the other selected spatial links. Conditional on the original field, the resulting H_e are independent unitary left/right translates or inverses of independent Haar variables, hence jointly product Haar. The original P law is invariant under these vertex gauge rotations, so averaging proves the assertion. This does not claim that P's own plaquettes are independent.

Under Q these H_e are genuine distinct elementary plaquettes of the original periodic rectangular Wilson measure. Apply the inherited mixed-threshold moment bound of PROOF-53.md, sections 1-2, on the rectangle of extents N,N,N,2N. Its assumptions (all extents divisible by four, beta>=8) hold. Denote its entropy parameter by
    B=1+(6+2/V)log 2+(1/4)sum_i (1/L_i) log(beta/8),
    V=2N^4, (L_1,L_2,L_3,L_4)=(N,N,N,2N).
For alpha=7 beta/64, that bound gives
    E_Q exp(alpha sum_e d_e)<=exp((12 B+1)m).
This is an inherited actual-Wilson estimate whose proof requires independent review. It does not impose independence under Q.

Let u=64 log(beta)/beta, and A={sum_e d_e<=m u}. For sufficiently large beta, u<1. Under P, Markov's inequality with t=1/u and the Haar Laplace bound of PROOF-18.md (integrate the scalar density (2/pi)sqrt(2d-d^2) and extend to infinity) gives
    P(A)<=exp(m) [E_Haar exp(-d_e/u)]^m
         <= exp(m) u^(3m/2).
Under Q the inherited moment bound gives
    Q(A^c)<=exp[-m(7 log(beta)-12B-1)].
Along any beta->infinity, beta=O(log N) sequence, B is bounded. Consequently both probabilities are at most exp(-m log beta) for sufficiently large beta: 1+(3/2)log(64 log beta)-(3/2)log beta<=-log beta eventually, and 7 log beta-12B-1>=log beta eventually. All threshold constants are deliberately conservative; no claim of a sharp beta threshold is made.

## 3. Affinity, direct likelihood variance, and midpoint free energy

For the common raw-coordinate Hellinger affinity H=int sqrt(p q) dHaar, splitting on A and using Cauchy-Schwarz proves
    H <= sqrt(P(A) Q(A)) + sqrt(P(A^c) Q(A^c))
      <= 2 exp[-(m/2)log beta]
      = 2 exp[-(N^3/4)log beta].                       (1)
In particular the total variation separation is at least 1-2 exp(-m log beta), using the event A. The likelihood L=q/p satisfies E_P L=1 and E_P sqrt(L)=H. Hölder gives
    1=E_P L <= (E_P sqrt(L))^(2/3)(E_P L^2)^(1/3).
Thus the relative variance of the direct (single-step, unnormalized) seam reweighting estimator exp(beta(W_Q-W_P)) under P satisfies
    Var_P(L)=E_P L^2-1 >= (1/4) beta^m-1.             (2)
This is a variance bound for independent samples from the specified raw measure, not a lower bound on complexity of all possible estimators, intermediate ensembles, or algorithms.

Define F(t)=log int exp(beta[(1-t)W_P+t W_Q]) dHaar for 0<=t<=1. This interpolation is not claimed to be an ordinary Wilson measure at intermediate t. Equation (1) is exactly the free-energy midpoint deficit:
    (F(0)+F(1))/2-F(1/2)=-log H
      >= (N^3/4)log beta-log 2.                      (3)
Since F''(t)=beta^2 Var_t(W_Q-W_P), integration of the second derivative on the two half intervals implies
    sup_(0<=t<=1) F''(t) >= 8[(F(0)+F(1))/2-F(1/2)].
For example subtract F from the quadratic function with second derivative sup F'', then apply convexity at the midpoint. Thus this raw straight interpolation necessarily has a large curvature somewhere. It need not have a large ENDPOINT defect d=F(0)-F(1); (3) gives no lower bound for d.

## 4. Exact seam marginalization removes the specific raw mismatch

An essential limitation of (1)-(3) is that the two graph gauge actions are different on the temporal seam link labels. In particular A is invariant under Q gauges but not generally P gauges. These results are not bounds on the overlap of physical orbit measures after integrating the seam variables.

One can exactly eliminate the two sets of seam temporal links before comparing the two distributions. For spatial slice fields X,Y put
    K(X,Y)=int prod_(vertices x) dg_x
           exp[beta sum_(positive spatial edges e=(x,y))
                      Re(X_e g_y Y_e^(-1) g_x^(-1))].
K is a positive gauge-invariant function separately in each of X,Y. This follows by the change of temporal variables g_x -> h_x g_x k_x^(-1) under independent spatial gauges h,k. The same kernel appears in the standard physical Wilson transfer after multiplication by the spatial half weights. For fixed values of all non-seam variables, the P density integrates the seam factors to K(A_last,A_first) K(B_last,B_first), while the Q density integrates them to K(A_last,B_first) K(B_last,A_first). All other factors coincide. If mathcal G is the sigma algebra of all retained non-seam variables, the exact conditional likelihood is therefore
    E_P[L | mathcal G]
      = exp(d) K(A_last,B_first) K(B_last,A_first)
                    /[K(A_last,A_first) K(B_last,B_first)].
All denominators are strictly positive. This conditional likelihood is a gauge-invariant physical seam ratio; the integrated spatial half weights would cancel from the same ratio. By conditional Jensen its second moment is at most the raw second moment, and the affinity of the two marginalized measures is at least the raw affinity (concavity of square root). Neither inequality supplies a useful upper on the marginal variance or a lower on the physical affinity. In particular the independent-Haar argument from section 2 no longer applies after this marginalization. Do not infer a physical mismatch from the raw-coordinate bound. The exact conditional likelihood also does not by itself estimate d or establish the desired seed.

## 5. Relation to the earlier obstruction and research decision

CUBE-GLUING-INVESTIGATION.md previously found a large relative entropy cost for independent gauge-invariant blocks by considering crossing plaquettes. The present argument specializes the same gauge-mismatch mechanism to an exact temporal replica reconnection, with a quantitative affinity, likelihood variance and midpoint free-energy bound for the actual pair of Wilson partition integrals. These are incremental negative estimates, not an independent mechanism for mass generation. The proof uses the inherited joint exponential moments rather than only a one-face mean. No bound on the seed at beta=O(log N), no uniform spectral estimate, no continuum bridge and no historical gate closure are obtained. Do not pursue further raw-coordinate seam interpolation or raw overlap bounds as evidence for the gap.

A useful continuation must exploit the true marginalized seam ratio or a different direct nonperturbative physical-transfer mechanism, rather than compare raw configurations with different gauge actions. Whether the spatial-slice marginal comparison itself gives a new uniform estimate remains open.

Prior art: Caselle, Costagliola, Nada, Panero and Toniato, Jarzynski's theorem for lattice gauge theory, Phys. Rev. D 94, 034503 (2016), DOI 10.1103/PhysRevD.94.034503, arXiv:1604.05544, discusses reweighting/poor-overlap problems and interface free energies. The abstract and indexed text were inspected; no numerical results or theorem of that paper are used. Hellinger inequalities, conditional averaging, seam transfer kernels and free-energy interpolation are standard. The explicit estimates (1)-(3) in the actual 4D temporal reconnection are candidate technical negative results, closely related to our earlier independent-block obstruction. No exhaustive novelty or independent correctness review.

Diagnostics in JS: six perfect-matching geometry/count checks at N=4,8,12,16,24,32; 256 quaternion checks of the single substituted-link gauge rotation identity, maximum absolute chord discrepancy 7.93e-16; nine scalar large-beta checks satisfying the conservative probability thresholds. The scalar checks were filtered to the asymptotic validity range, not a finite numerical beta threshold certificate. These are algebra/geometry checks, not sampling of the Wilson law or independent proof verification. No executable files changed or full repository suite run. Archive the complete candidate negative derivation in ORIGINAL-PROOFS.md, without increasing the numbered proof counter. No mass gap or historical gate closure.


# Infrared inequality relative to the Sussman YM4 limit: a.e.-phase reduction, one-box reduction, degree-1 counterexample, U(1) no-go

Source: IR-WEAKEST-FORM.md (research/yang-mills, 2026-12-09, after 92b7b39). Not numbered as a proof stage. No (IR), no mass gap, no gate closure.

Statuses:
- Theorem A (gap in a.e. phase without full support or continuity of the phase measure; Lemma A0 density of separated tensor words): STANDARD / RELATED techniques (spectral calculus, monotone class, OS density); the specific removal of the full-support hypothesis for the Sussman decomposition is a CANDIDATE increment of minor size. PROOF REVIEW OPEN (in particular Lemma A0(a), the flat-cutoff approximation).
- Theorem B (dense class suffices, no shift invariance) : STANDARD (bounded quadratic forms). Corollary B1 (one fixed box suffices): conditional on Euclidean Reeh-Schlieder for the exact test spaces; STANDARD-EXPECTED, PROOF REVIEW OPEN.
- Proposition C (one-scalar OS theory with exponentially decaying 2-point function but no gap; Phi = chi psi): CANDIDATE / PRIOR ART OPEN (likely folklore in the generalized-free-field literature). PROOF REVIEW OPEN. Negative result.
- Proposition D (U(1) no-go): logical remark + cited theorems (Guth 1980; Froehlich-Spencer CMP 83 (1982) 411). STANDARD / RELATED.

Full text, including proofs, copied from IR-WEAKEST-FORM.md sections 0-6:

### 0. Exact external input (Challenge.lean)

`YangMills.wilson_subsequence : Wilson.ContinuumLimitFor (specialUnitary 2)` provides, for every admissible odd `L`, small `g0 in (0, delta)`, a subsequence `K_j` and a family `S = (S_n)` of complex functionals on tests of `n` points in R^4 such that:

1. (field) `S_n(f_1 ⊗ ... ⊗ f_n)` is the limit of the **centered** moments of the smeared plaquette energy `Phi(f) = sum_p (1 - Re tr U_p / 2) f(barycentre p)` for **Separated** tensor tests (smooth, compact, pairwise disjoint supports), both along the infinite-volume-then-`j` order (`v j t -> infinity`, then `j`) and along a joint sequence `m j`. Physically `Phi ≈ g^2 tr F^2 / ...` (no further field renormalization). This is the ONLY field.
2. (`EuclideanAxioms S`) normalization, linearity, the OS **linear growth** bound `|S_{n+1}(f)| <= c C^{n+1} ((n+1)!)^s |f|_{k(n+1)}` on collision-flat tests, full Euclidean `O(4) ⋉ R^4` invariance, permutation symmetry, reality and **reflection positivity** of the mixture `S` itself, all on collision-flat tests.
3. (`HasOSDecomposition S`) a measurable space `Xi`, a probability measure `mu` on it, components `T xi` each satisfying the full `WilsonOS.Axioms` (2. plus **spatial clustering**), with `xi -> T xi n (tensor f)` integrable and `S_n(tensor f) = ∫ T xi n (tensor f) dmu(xi)` **only for Separated tensor tests**; and a.e. component has a nonzero connected 4-point function.
4. Asymptotic freedom `g(K_j)^2 K_j log L -> 24 pi^2 / (11 C_adj) = 3 pi^2/11`; positive separated 2-point function; positive separated 4th cumulant.

No continuity of `xi -> T xi`, no topology on `Xi`, no full support of `mu`, no uniqueness, no other field (no Wilson loops, no `F_{mu nu}`), no gap.

### 1. Exact statement of (IR) relative to this input

**Test class W.** Let `W` be the set of finite complex linear combinations `F = sum_a c_a w_a` of words `w_a = f_{a,1} ⊗ ... ⊗ f_{a,n_a}` where each word is Separated and every `f_{a,i}` is supported at strictly positive Euclidean time `x_3 > 0` (Challenge.lean uses coordinate 3 as time). For `t >= 0` let `tau_t` shift all supports by `t` in time and set

    C_F(t)     = sum_{a,b} conj(c_a) c_b S_{n_a+n_b}( reflectConj(w_a) ⊗ tau_t w_b ),
    C_{xi,F}(t) = same with S replaced by T xi.

Each summand is a Separated tensor test (reflected supports lie at negative times), so `C_F(t)` is a limit of the actual lattice Wilson integrals and `C_F(t) = ∫ C_{xi,F}(t) dmu`. For each component, OS reconstruction gives a Hilbert space `H_xi`, a vector `psi_{xi,F}`, a self-adjoint `H_xi >= 0` with `C_{xi,F}(t) = <psi_{xi,F}, exp(-t H_xi) psi_{xi,F}>`. Fix a physical time `tau > 0` and set `D_F(t) = C_F(t) - C_F(t + tau)`.

    (IR)   there is rho < 1 with  D_F(tau) <= rho D_F(0)  for all F in W.

This is exactly stage 262's inequality, specialized to the only field Sussman provides. Note that "mass gap" relative to this input necessarily means the gap of `H_xi` on the OS space generated by `tr F^2` alone; this is a weaker statement than the Clay gap for the full gauge-invariant field content, which Sussman does not construct.

### 2. Theorem A — (IR) gives a gap in a.e. phase, with NO full support or continuity

Stage 262 used continuity of `xi -> C_{xi,F}` and full support of `mu` to pass from the mixture to every phase. Sussman gives neither. They are not needed for an almost-everywhere statement.

**Theorem A.** Assume the external input of section 0. If (IR) holds with `rho < 1`, then for `mu`-almost every `xi`

    spec(H_xi) ∩ (0, m) = ∅,     m = -log(rho)/tau,

and `ker H_xi = C Omega_xi`; i.e. a.e. pure component has mass gap at least `m` on its `tr F^2` OS space. Conversely, if a.e. component has `spec(H_xi) ∩ (0,m) = ∅`, then (IR) holds with `rho = exp(-m tau)`.

*Proof.* (i) Shift invariance: `tau_s W ⊂ W` for `s >= 0` and `C_{tau_{s/2}F}(t) = C_F(t+s)` (Euclidean invariance of each `S_n`), so (IR) applied to shifted words gives `D_F(n tau) <= rho^n D_F(0)` for all `n`.

(ii) Phase spectral measures. Put `A_xi = exp(-tau H_xi)` and let `mu_{xi,F}` be the spectral measure of `psi_{xi,F}` for `A_xi` on `[0,1]`; its moments are `C_{xi,F}(k tau)`, which are measurable in `xi` (integrability in `HasOSDecomposition`). Polynomials are uniformly dense in `C[0,1]`, so `xi -> ∫ phi dmu_{xi,F}` is measurable for continuous `phi`, and by a monotone-class argument `xi -> mu_{xi,F}(B)` is measurable for Borel `B`. Hence `mu_F := ∫ mu_{xi,F} dmu(xi)` is a finite positive measure (mass `C_F(0)`) with moments `C_F(k tau)`.

(iii) `D_F(n tau) = ∫ x^n (1-x) dmu_F(x)`. For `rho < b < 1`, `b^n ∫_{[b,1)} (1-x) dmu_F <= rho^n D_F(0)`; let `n -> infinity`: `(1-x) dmu_F` has no mass on `[b,1)`, hence `mu_F((rho,1)) = 0`. Since `mu_F((rho,1)) = ∫ mu_{xi,F}((rho,1)) dmu` with nonnegative integrand, `mu_{xi,F}((rho,1)) = 0` for `xi` outside a null set `N_F`.

(iv) Countable reduction. By Lemma A0 below there is a countable `W_0 ⊂ W`, independent of `xi`, such that for every `xi` the vectors `{psi_{xi,F} : F in W_0}` are total in `H_xi`. Off the null set `N = ∪_{F in W_0} N_F` the spectral projection `E_xi((rho,1))` kills a total set: for `F, G in W_0` the polarization of `<psi_{xi,F+cG}, E psi_{xi,F+cG}> = 0` is not available directly (sums of elements of `W_0` need not lie in `W_0`), so take `W_0` closed under finite rational-complex linear combinations (still countable). Then `E_xi((rho,1)) psi = 0` for a dense set of `psi`, hence `E_xi((rho,1)) = 0`. Under `x = exp(-tau E)` this is `spec(H_xi) ∩ (0,m) = ∅`.

(v) Vacuum. Each `T xi` satisfies spatial clustering and full `O(4)` invariance; rotating a spatial direction into time gives temporal clustering, which forces `ker H_xi = C Omega_xi` (standard: a second invariant vector orthogonal to `Omega` would violate clustering of `<psi, exp(-tH) phi>` as `t -> infinity`).

(vi) Converse: if a.e. `spec(A_xi) ⊂ [0, rho] ∪ {1}`, then `x(1-x) <= rho(1-x)` on the support of each `mu_{xi,F}`; integrate in `x` and in `xi`. QED.

**Lemma A0 (density of separated tensor words).** For each component, `{psi_{xi,F} : F in W}` is dense in `H_xi`, and one countable `W_0 ⊂ W` works for all `xi`. *Proof sketch.* `H_xi` is the completion of admissible sequences of tests that are flat outside `U_n = {x injective, all x_i3 > 0}`. (a) A Schwartz function flat outside the open set `U_n` is a limit, in every Schwartz seminorm, of functions in `C_c^infinity(U_n)` (cut off with `1 - chi(dist(x, ∂U_n)/eps)` and at infinity; flatness kills the derivative blow-up of the cutoff; standard Whitney-type argument). (b) Every point of `U_n` has a product neighbourhood `B_1 × ... × B_n` with pairwise disjoint compact closures at positive time; with a finite partition of unity, a `C_c^infinity(U_n)` function is a finite sum of functions supported in such product boxes, each of which is a `C^infinity`-limit of finite sums of tensor products `f_1 ⊗ ... ⊗ f_n` supported in slightly larger boxes, still disjoint (Fourier series on a box times product cutoffs). These are Separated tensor words. (c) `|psi_{xi,F} - psi_{xi,G}|^2` is a Schwinger function of `reflectedProduct(F-G, F-G)`, bounded by the OS growth axiom of `T xi` in terms of finitely many Schwartz seminorms of `F - G`. So convergence in all seminorms implies convergence in `H_xi` for every `xi` simultaneously; a countable seminorm-dense subset (rational-coefficient Fourier tensor words on a countable family of rational boxes) gives `W_0`. *Status: standard ingredients; written proof sketch, reviewer check needed for the flatness cutoff in (a).*

**Consequence.** The caveat in EXTERNAL-SUSSMAN-YM4.md section 2.1 ("with this input only the averaged statement follows") is removed: with the Sussman input, (IR) on `W` already yields a gap of at least `m` in almost every pure phase. Only "every" (rather than a.e.) phase would need continuity/full support, and nothing physical depends on a null set of phases.

### 3. Theorem B — it suffices to verify (IR) on ONE fixed physical box

(IR) is a statement about all of `W`. Since it is a bounded quadratic-form inequality, it suffices on any dense set of vectors, and the shift invariance used in step (i) is not needed.

**Theorem B.** Work with the OS reconstruction `(H_S, H_S >= 0)` of the mixture `S` itself (allowed: `EuclideanAxioms S` includes reflection positivity, Euclidean invariance and linear growth). Let `V ⊂ W` be any class such that `{psi^S_F : F in V}` is dense in `H_S`. If there is `rho < 1` with `D_F(tau) <= rho D_F(0)` for all `F in V`, then (IR) holds on all of `W` with the same `rho`, and the conclusions of Theorem A follow.

*Proof.* With `A = exp(-tau H_S)`, the hypothesis is `<psi, (A - A^2) psi> <= rho <psi, (1 - A) psi>` for `psi` in a dense set. Both sides are bounded quadratic forms, so the inequality holds for all `psi in H_S`, i.e. `(A - rho)(1 - A) <= 0`, i.e. `spec(A) ⊂ [0, rho] ∪ {1}`. Then for every `F in W`, `D_F(tau) - rho D_F(0) = ∫ (x - rho)(1 - x) dmu^S_F <= 0`. Apply Theorem A. QED.

**Corollary B1 (one-box form; conditional on Euclidean Reeh–Schlieder).** Fix any box `K = (a, b) × B_R` with `0 < a < b`, `R > 0`, and let `W(K)` be the words of `W` with all supports in `K`. If `{psi^S_F : F in W(K)}` is dense in `H_S` (Euclidean Reeh–Schlieder property, ERS), then

    (IR_K)  D_F(tau) <= rho D_F(0)  for all F in W(K)

is equivalent to (IR). *Sketch of ERS.* The linear growth axiom gives Wightman reconstruction (OS II). Schwinger functions of time-ordered words are Laplace transforms in each successive time difference, hence analytic in the right half planes; a vector orthogonal to all words in `(a,b) × B_R` is orthogonal to the analytic continuation, i.e. to Wightman fields smeared in the timelike tube `R × B_R`, which contains a double cone; Minkowski Reeh–Schlieder makes these dense. *Status: standard-expected, not yet written out against the exact `Flat`/`Separated` test spaces; PROOF REVIEW OPEN.*

**Lattice form.** By the Sussman convergence for Separated tensor tests, a sufficient lattice statement is: for each `F in W(K)`,

    limsup_j limsup_t  Re[ D^{(j,t)}_F(tau) - rho D^{(j,t)}_F(0) ] <= 0

with one `rho < 1`, where `D^{(j,t)}_F` is built from the actual centered Wilson moments at bare coupling `g(K_j)`, lattice spacing `L^(-K_j)`, torus `2 L^(v j t)`. Only observables in one fixed physical box enter (plus their time translates by `tau`, `2 tau`); no uniformity in `F` is needed beyond the common `rho`. This is the same shape as the external "one cube estimate" criterion (Bhattacharjee et al., unaudited, see IR-INVESTIGATION.md section 5) and it inherits the same difficulty: the box contains `(L^{K_j})^4 -> infinity` lattice cells at couplings `g(K_j)^2 ~ 3 pi^2 / (11 K_j log L) -> 0`, i.e. deep weak coupling, where nothing is controlled (RESEARCH-AUDIT-230.md section 4).

### 4. Proposition C — the 2-point function of tr F^2 is NOT enough

The usual physical definition of the glueball mass is the exponential decay rate of `<tr F^2(x) tr F^2(0)>`, i.e. (IR) restricted to words of degree 1. This is strictly weaker than (IR), even for a theory generated by a single real scalar field satisfying every axiom Sussman proves for a component.

**Proposition C.** There is a family of Schwinger functions `S^C` of ONE real scalar field `Phi` in four dimensions such that: (1) all `WilsonOS.Axioms` hold (linear growth, Euclidean invariance, permutation symmetry, reality, reflection positivity, spatial clustering) together with positive separated 2-point function and positive separated connected 4-point function; (2) the Källén–Lehmann measure of `Phi` is supported in `[M^2, infinity)` for a given `M > 0`, so the separated 2-point function decays like `exp(-M r)` and every degree-1 `F` satisfies (IR) with `rho = exp(-M tau)`; (3) nevertheless the OS Hamiltonian on the space generated by `Phi` has `spec(H) ∩ (0, eps) ≠ ∅` for every `eps > 0` and a unique vacuum: there is no mass gap, and (IR) fails for some degree-2 words.

*Construction.* Let `chi` be the free scalar field of mass `M` and `psi` an independent generalized free scalar field with Källén–Lehmann density `h(s) = 1_(0,1](s)` (construction and axioms as in IR-INVESTIGATION.md section 2). Set `Phi(x) = chi(x) psi(x)`. On separated configurations its moments are `S^C_n(x_1..x_n) = <chi(x_1)...chi(x_n)> <psi(x_1)...psi(x_n)>`, products of Gaussian (Wick) moments with covariances `G_M` and `C_h`; only separated (collision-flat) tests are required by the axioms, so no renormalization of the product is needed.

*Proof.* (1) The joint law of `(chi, psi)` is a product of reflection-positive, Euclidean-invariant Gaussian laws, hence reflection positive and invariant; `Phi` is a local polynomial in them, so its moments inherit RP, invariance, symmetry and reality. Growth: Wick moments of degree `n` are bounded by `(n-1)!!` products of covariances, giving the `((n+1)!)^s` bound with `s = 1` on collision-flat tests. Clustering: both covariances tend to zero at large separation. The separated 2-point function `G_M(r) C_h(r) > 0`. The connected 4-point function equals `sum over ordered pairs of distinct pairings (pi, sigma) of G_M[pi] C_h[sigma] > 0`, because the diagonal terms `pi = sigma` are exactly the products of 2-point functions subtracted by the cumulant formula and all covariances are positive.
(2) The OS space of `Phi` embeds isometrically into `Fock_chi ⊗ Fock_psi` with `H = H_chi ⊗ 1 + 1 ⊗ H_psi`. A degree-1 vector `Phi_E(f) Omega` lies in (one-chi) ⊗ (one-psi), where energy `>= sqrt(p^2 + M^2) >= M`. Hence its spectral measure lives on `[M, infinity)`, the 2-point function is the Källén–Lehmann transform of a measure on `[M^2, infinity)` (the two-body threshold of `chi` and `psi`), and decays like `exp(-M r)` up to powers.
(3) Take `f, g >= 0`, nonzero, with disjoint compact supports at positive time, and the degree-2 word `f ⊗ g`. By Wick's theorem for `chi`, its OS vector has the component `∫∫ f(x) g(y) G_M(x - y) dx dy` -weighted vector in `Omega_chi ⊗ (two-psi sector)`, whose two-particle wavefunction at momenta `k_1, k_2` and masses `s_1, s_2` is `∫∫ f(x) g(y) G_M(x-y) exp(-x_3 w_1 + i k_1·x) exp(-y_3 w_2 + i k_2·y) dx dy`, `w_i = sqrt(k_i^2 + s_i)`. As `k_i, s_i -> 0` it tends to `∫∫ f g G_M > 0` and is continuous, while `h > 0` on `(0,1]`; so the spectral measure of this vector gives positive mass to energies `w_1 + w_2 < eps` for every `eps`. This vector is in the `Phi`-generated space, the sectors are `H`-invariant, so `spec(H) ∩ (0, eps) ≠ ∅`. Uniqueness of the vacuum: all nonvacuum Fock energies are `> 0` a.e. By the spectral argument of IR-INVESTIGATION.md section 4, `D_F(t + tau) / D_F(t) -> 1` for this `F` and its time translates, so (IR) fails. QED.

**Consequence for the weakest version.** A proof of exponential decay of the `tr F^2` correlator (degree-1 (IR)) would not give the gap in the Sussman limit; the test class must contain at least degree-2 words. Whether degree `<= 2` always suffices for a theory generated by one real scalar field is open (Q1 below): in every variant of the above construction we tried (`Phi = chi A` with `A` neutral or complex-charged), the low states already show up at degree 2, because `Phi^2` contains the contraction `<chi chi> A A`.

### 5. Proposition D — the U(1) no-go for classical tools, and the tool audit

**Proposition D (meta-statement).** Any argument that derives a uniform-in-cutoff lattice version of (IR) for gauge-invariant local observables from properties that hold equally for the four-dimensional compact U(1) lattice gauge theory (Villain or Wilson action) at all sufficiently large `beta` cannot be correct. Reason: at large `beta` that theory is in the Coulomb phase with a massless photon (Guth, Phys. Rev. D 21 (1980) 2291; Fröhlich–Spencer, Comm. Math. Phys. 83 (1982) 411, "Massless phases and symmetry restoration in abelian gauge theories and spin systems"), so gauge-invariant local correlations decay by a power law and the analogue of (IR) is false. Since the Sussman continuum limit is taken at `beta = 1/g(K_j)^2 -> infinity`, the relevant lattice estimates are exactly in the regime where U(1) is gapless. *Status: logical remark plus cited theorems; we checked the bibliographic record of Fröhlich–Spencer, not the full proof.*

Among the outputs listed in section 0, the only property that distinguishes SU(2) from U(1) is asymptotic freedom (item 4). Positivity, nontriviality (positive 4th cumulant: also true for the U(1) photon's `F^2`), Euclidean invariance and clustering all hold in the massless U(1) theory. **So a proof of (IR) from the Sussman limit must use the nonperturbative running of the coupling (dimensional transmutation) and cannot follow from the axioms alone.** Proposition C and IR-ALL-ORDERS-OBSTRUCTION.md make the same point at the level of abstract OS theories.

Tool audit (what each known method gives and exactly where it stops):

| Tool | What it gives | Where it breaks for (IR) |
|---|---|---|
| Reflection positivity (Osterwalder–Seiler) | OS reconstruction, `H >= 0`, the spectral formula used in Theorems A/B; strict `D_F(tau) < D_F(0)` for each single `F` | gives only `rho = 1` uniformly; holds for U(1) (Prop. D) |
| Chessboard / RP iterated bounds | bounds of local expectations by partition-function ratios; used for phase transitions | upper bounds on correlations of *large* local events, no decay rate; U(1)-valid |
| Fröhlich–Simon–Spencer infrared bounds (Gaussian domination) | `<|phî(p)|^2> <= C/|p|^2` for models quadratic in RP-variables | wrong direction: an upper bound by a massless propagator, the tool for *proving* long-range order/masslessness; Gaussian domination is not available for the non-abelian Wilson action; in abelian gauge theory the same circle of ideas proves the photon is massless |
| GKS / Ginibre correlation inequalities | monotonicity in `beta`, positivity of correlations (abelian; for SU(2) only partial results such as positivity of character coefficients) | give lower bounds (correlations are large), i.e. the opposite of decay; second GKS fails for non-abelian groups; U(1)-valid where they hold |
| Center symmetry, 't Hooft vortices (Tomboulis–Yaffe inequality; Chatterjee 2021: decay of correlations + unbroken center => confinement) | statements about center-charged observables (Wilson loops, flux sectors on a torus) | (IR) concerns the center-neutral `tr F^2` sector, which is all Sussman constructs; no theorem "string tension => neutral gap" is known; Chatterjee's implication runs gap => confinement, not back; Tomboulis's all-beta confinement claim (2007) is not accepted |
| Strong-coupling expansions (Osterwalder–Seiler gap; Cao–Nissim–Sheffield area law, `beta < 1/6` in our units) | genuine lattice gap / area law at strong coupling | continuum limit needs `beta -> infinity`; regimes do not overlap (audit 230) |
| Balaban UV RG / Sussman's limit itself | control at small effective coupling, the continuum limit | stops at small physical `g0`; never enters the strong-coupling regime where the gap would be visible |
| UV information (leading or all-order scalar OPE) | normalization, asymptotic freedom | does not constrain the lower edge of the spectrum (IR-INVESTIGATION, IR-ALL-ORDERS-OBSTRUCTION) |
| One-cube criteria (Bhattacharjee et al., external, unaudited) | reduce the gap to one physical-box estimate | same as our Corollary B1; the box estimate along the tuned trajectory is open |

### 6. Summary: the weakest sufficient version, and open questions

Relative to the Sussman input, the following is sufficient for a gap `>= m = -log(rho)/tau` in a.e. pure phase of the `tr F^2` theory, and is in fact equivalent to it:

    (IR_K)  for one fixed box K = (a,b) × B_R, one tau > 0, one rho < 1:
            C_F(tau) - C_F(2 tau) <= rho [C_F(0) - C_F(tau)]  for all F in W(K),

with `C_F` the reflected correlation of separated `tr F^2` words in `K` (Theorems A, B; Corollary B1 conditional on ERS). No full support, no continuity in the phase, no uniqueness of the limit, no vacuum subtraction and no shift-invariant test class are needed. Two weakenings are **not** sufficient: degree-1 words only (Proposition C), and any input shared with weakly coupled U(1) (Proposition D).

Open questions recorded for the next step:
- Q1. For an OS theory generated by one real scalar field, does (IR) on words of degree `<= 2` imply (IR)? (Counterexample search failed so far; see end of section 4.)
- Q2. Write out ERS for the exact `Flat`/`Separated` test spaces of Challenge.lean (closes the conditional in B1), possibly in Lean using Sussman's SpectralTheory modules.
- Q3. The only SU(2)-specific input is asymptotic freedom. Is there ANY inequality of the form "(running of `g` across scales) => (IR_K)" that is not equivalent to controlling the strong-coupling crossover of audit 230? We have none; this is the Clay problem itself.

No (IR), no mass gap, no gate closure is claimed. No numerical tests were run (none are relevant to these statements).


# Addendum (second pass, 2026-12-09): Euclidean Reeh-Schlieder (Theorem E), flat cut-off (Lemma A0 a), Q1 status

Source: IR-WEAKEST-FORM.md sections 7-9. Theorem E: STANDARD / RELATED (assembled from OS II, spectrum-condition analyticity, Reeh-Schlieder; candidate increment = checking it against the exact Challenge.lean test spaces). Lemma A0(a): STANDARD. Q1: OPEN, negative/heuristic notes only. PROOF REVIEW OPEN for all. Corollary B1 is now unconditional relative to the external input.

### 7. Theorem E — Euclidean Reeh–Schlieder for the Sussman test spaces (closes Q2)

**Theorem E.** Let `S` be any family satisfying `WilsonOS.EuclideanAxioms` of Challenge.lean (no clustering needed; this covers the mixture `S` and every component `T xi`). Let `O = (a,b) × B` with `0 < a < b` and `B ⊂ R^3` a nonempty open ball. Let `W(O)` be the separated positive-time tensor words with all supports in `O`, plus the empty word (vacuum). Then `{psi_F : F in W(O)}` is dense in the OS Hilbert space `H` of `S`.

*Inputs (standard, cited, not re-proved).*
(I1) Osterwalder–Schrader II (CMP 42 (1975) 281, Theorem E→R): Schwinger distributions on the collision-flat space `^0S(R^{4n})` that satisfy E0' (`|S_n(f)| <= sigma_n |f|_{C n}`, `sigma_n <= alpha (n!)^beta`), Euclidean invariance E1, reflection positivity E2 and symmetry E3 are the Schwinger functions of a unique Wightman theory satisfying W0–W3 (clustering is not needed for this part). The reconstructed Wightman Hilbert space is the OS space `H`, the vacuum is `Omega`, and the field polynomial vectors are dense in `H`. Challenge.lean's `growth` is E0' with `sigma_n = c C^n (n!)^s` and seminorm order `k n`; `Flat` is exactly vanishing to infinite order on all coincidences; `euclidean`, `permutation`, `reflectionPositive` are E1–E3.
(I2) Spectrum condition (Streater–Wightman, PCT, Spin and Statistics and All That, §3.3–3.4): for the Wightman field `phi` there is a vector-valued function `Psi_n(z_1,...,z_n)`, holomorphic in the forward tube `T_n = { z in C^{4n} : Im(z_{k} - z_{k+1}) in V_+ (k<n), Im z_n in V_+ }` (with the convention that `z_n` is the argument of the field acting first on `Omega`), whose boundary value as `Im z -> 0` inside the tube is `phi(x_1)...phi(x_n) Omega` in the sense of vector-valued tempered distributions.
(I3) OS reconstruction formula (OS I §4 / OS II): for a positive-time test `F` whose support lies in the time-ordered region `t_1 > t_2 > ... > t_n > 0` (Challenge time coordinate = index 3), `psi_F = ∫ F(t, x) Psi_n((i t_1, x_1), ..., (i t_n, x_n)) dt dx`, the integrand being evaluated at Euclidean points, which lie in `T_n` (real spatial parts, imaginary times ordered and positive). This is the statement that Schwinger functions at ordered Euclidean points are the analytic continuation of the Wightman functions, applied with the reflected test `Theta G` on the left for every `G`; since such `psi_G` are dense, the vector identity follows.

*Proof.* Let `chi in H` be orthogonal to all `psi_F`, `F in W(O)`. Fix `n >= 1` and define `h(z) = <chi, Psi_n(z)>`, holomorphic on `T_n`.

Step 1 (vanishing at Euclidean points). Let `O^n_> = { (t,x) in O^n : b > t_1 > ... > t_n > a }`. Tensor products `f_1 ⊗ ... ⊗ f_n` with `f_k in C_c^infinity(O)` and pairwise disjoint time supports, ordered as above, are Separated positive-time words in `W(O)`, and their linear span is dense in `C_c^infinity(O^n_>)` (Stone–Weierstrass on products of disjoint time intervals times spatial boxes, then a partition of unity). By (I3), `∫ F(t,x) h((i t_1,x_1),...,(i t_n,x_n)) dt dx = <chi, psi_F> = 0` for all of them; `h` is continuous at these interior points of the tube, so `h((i t_k, x_k)_k) = 0` for all `(t,x) in O^n_>`.

Step 2 (continuation in time). Fix `x = (x_1..x_n) in B^n`. The function `w -> g_x(w) = h((w_1,x_1),...,(w_n,x_n))`, `w in C^n`, is holomorphic on `D = { Im w_1 > Im w_2 > ... > Im w_n > 0 }` (the slice of `T_n` with real spatial parts: `Im z_k - Im z_{k+1} = (Im w_k - Im w_{k+1}, 0)` lies in `V_+` iff the time part is positive). `D` is a tube over an open convex cone, hence connected. By Step 1, `g_x` vanishes on `{ i t : t in (a,b)^n ordered }`, an open subset of the totally real subspace `i R^n` of `C^n`. A holomorphic function vanishing on a nonempty open subset of a maximal totally real subspace vanishes identically on the connected domain (expand in a power series at an interior point of that set: all coefficients are derivatives along `i R^n`, hence zero). So `g_x ≡ 0` on `D` for every `x in B^n`.

Step 3 (boundary values). For `f in S(R^{4n})` with support in `(R × B)^n`, take the approach direction `eta = (eta_k)` with time components `eta_1 > ... > eta_n > 0` and zero spatial components; `eta` lies in the cone defining `T_n`. By (I2), `<chi, phi(f_1)...phi(f_n) Omega> = lim_{eps -> 0} ∫ f(s,x) h((s_k + i eps eta_k, x_k)_k) ds dx`, and the integrand vanishes identically by Step 2 because the spatial arguments lie in `B`. Hence `chi ⊥ phi(f_1)...phi(f_n) Omega` for all `f_k` supported in the timelike cylinder `Z = R × B`.

Step 4 (Minkowski Reeh–Schlieder). `Z` is open and nonempty, so by the Reeh–Schlieder theorem (Streater–Wightman Thm 4-2; it uses only the spectrum condition, translation covariance and the cyclicity of `Omega` for the full polynomial algebra, all from (I1)–(I2)) the vectors `phi(f_1)...phi(f_n) Omega`, `supp f_k ⊂ Z`, together with `Omega`, are dense in `H`. Thus `chi = 0`. QED.

**Consequence.** Corollary B1 holds without the ERS proviso: for the Sussman input, (IR) is equivalent to (IR_K) on one fixed physical box `K`, for any choice of `K = (a,b) × B_R`, `0 < a < b`, `R > 0`.

### 8. Lemma A0 step (a) in full (cut-off of flat tests)

**Claim.** Let `U ⊂ R^m` be open, `Z = R^m \ U`, and `f` a Schwartz function all of whose derivatives vanish on `Z`. Then there are `f_j in C_c^infinity(U)` with `f_j -> f` in every Schwartz seminorm.

*Proof.* (i) Cut-off at infinity: with `theta in C_c^infinity`, `theta = 1` near 0, `f theta(·/R) -> f` in every Schwartz seminorm as `R -> infinity` (standard; derivatives of `theta(·/R)` are `O(R^{-1})` and supported where `|x| >= R`, where `f` decays faster than any power). So assume `supp f` compact; `f` is still flat on `Z`. If `Z` is empty there is nothing to do.
(ii) Let `d(x) = dist(x, Z)` and `rho` a regularized distance (Stein, Singular Integrals, Ch. VI §2.1): smooth on `U`, `c_1 d <= rho <= c_2 d`, `|∂^alpha rho| <= B_alpha d^{1-|alpha|}`. Take `eta in C^infinity(R)`, `eta = 0` on `(-infinity, 1]`, `eta = 1` on `[2, infinity)`, and set `f_eps = f · eta(rho/eps)`, extended by 0 on `Z`. Then `f_eps in C_c^infinity(U)` (it vanishes where `rho < eps`, a neighbourhood of `Z` intersected with the compact support).
(iii) Estimate. `f - f_eps = f (1 - eta(rho/eps))` is supported in `{ d <= 2 eps / c_1 }`. By the chain rule and the bounds on `rho`, on the set `{ eps <= rho <= 2 eps }` (where `d ≈ eps`), `|∂^beta (1 - eta(rho/eps))| <= C_beta eps^{-|beta|}`, and it vanishes elsewhere except where it equals 1 identically. For `x` with `d(x) = delta`, pick `z in Z` with `|x - z| = delta`; all derivatives of `f` vanish at `z`, so Taylor's formula of order `N` along the segment `[z, x]` gives `|∂^gamma f(x)| <= C_{gamma,N} delta^N` with `C_{gamma,N}` depending on `sup |∂^{gamma+kappa} f|`, `|kappa| = N`. By Leibniz, for each multi-index `beta` and each `N`, `sup |∂^beta (f - f_eps)| <= C (eps^N + sum_{gamma<beta} eps^N eps^{-|beta - gamma|}) -> 0` as `eps -> 0` (take `N > |beta|`). The polynomial weights are harmless on the fixed compact support. QED.

With step (a) as stated, Lemma A0 (and so Theorem A) has a complete written proof modulo standard facts (Stone–Weierstrass / Fourier tensor approximation on boxes, Leibniz bound for seminorms of `reflectedProduct`).

### 9. Q1 — is degree <= 2 enough? Status after the second pass

**Not needed for the main chain.** Theorems A, B, E use the full word class (all degrees) and are complete. Q1 would only make the verification target smaller (degree-2 words in one box instead of all words in one box). The lattice side has to control all degrees in any case if Q1 is false.

**What we can say.**
1. Gaussian / generalized free theories: degree 1 already suffices (Fock energies are additive, so a gap on the one-particle space is a gap everywhere).
2. Proposition C shows degree 1 is not enough in general.
3. "Square mechanism". In every model of the form `Phi = sum_j a_j ⊗ b_j` on `H_X ⊗ H_Y` with `X` gapped (all dressed / tensor constructions, including the `Z_3`, `U(1)`-charged, pseudoscalar-with-epsilon-tensor variants we tried), the term `a_j(x) b_j(y)` occurs in `Phi(x) Phi(y)` with the `X`-vacuum coefficient `<a_j(x) a_j(y)>`, which is a positive-definite kernel and cannot vanish for all smearings. So any low `Y`-content of `b_j b_j` is seen at degree 2, and the attempted counterexamples collapse to degree 2. A real field cannot carry a charge that would make its own square neutral-free.
4. A Lorentz selection rule (a pseudoscalar one-particle amplitude needs four independent 4-vectors, so `<p, 0^- | phi(x_1)...phi(x_k)|0>` vanishes for `k <= 3`) hides *one-particle* states from low degrees. In every Fock-type model, though, their two-particle states are reached at degree 2 by the square mechanism. A counterexample would need a non-Fock theory with low one-particle states and no low two-particle states, which clashes with the expected existence of scattering states.

**Verdict.** Q1 remains OPEN in general. No counterexample is known; a positive answer would need a structural theorem about OS theories, which we do not have. It is recorded as a possible weakening, not an obstacle.


---

# BP-01/02 — sharp-order Maxwell block gap and Gaussian color-singlet obstruction

Baseline 35606b4eae07c0b4bc26811ad89f6c80f5d5d811, 2026-12-09. Follow TEN-IDEAS-TRIAGE.md and the user's selection of block Poincare (idea 07). We prove a two-sided sharp-order benchmark for the exact noncompact Gaussian curvature law, including its globally color-invariant sector. These are control results, not estimates of the interacting compact Wilson law. BP-03 onward and the quantum gap remain open.

## 1. Precise comparison model and conditioning

Let Lambda=(Z/NZ)^4, N>=4, and 2<=n<=N/2 integers. Real positive edge cochains A have four components at each base, and real face cochains have six components. Write (dA)_(ij)(x)=A_j(x+e_i)-A_j(x)-A_i(x+e_j)+A_i(x), i<j. All norms are unweighted Euclidean sums over oriented positive edges or faces. Let H=im d in the face space. The Gaussian Maxwell law is the probability on H with density proportional to exp[-beta ||F||^2/2], beta>0. Equivalently use potentials modulo ker d, which removes pure gauges and harmonic potentials. We do not include compact holonomy or quantized flux sectors. This is the free noncompact zero-flux model, not an equality of this model with the compact U(1) Wilson law at finite beta.

For each translated half-open n^4 cube B of link bases let L_B be the space of edge cochains supported on those positive links. Put H_B=d L_B and let P_B be the orthogonal projection in H onto H_B, Q_B=I-P_B. The retained exterior in the quotient model is precisely the potential restricted outside B modulo the restrictions of ker d. In detail the map from the quotient potentials to exterior potentials modulo those restrictions is well-defined; its kernel consists of classes having a representative supported on B. Under the isomorphism [A]->dA its kernel is H_B. Hence conditioning on that exterior is equivalent to conditioning on Q_B F (the quotient by H_B). This choice avoids imposing an artificial nonlocal gauge-fixing constraint on individual exterior potential coordinates. It also equals conditioning on all linear functionals of exterior potentials invariant under the removed null directions. Other conditioning conventions must be checked separately. For three colors take three independent copies, with the same removal of null directions per color.

Define E_B f=E[f | Q_B F] and
    D(f)= n^(-4) sum_B ||f-E_B f||_2^2.
The normalized block constant omega is the infimum D(f)/Var(f) over nonconstant square-integrable functions. This is the same translation-sum normalization as the main Wilson BP target, not a random-scan normalization dividing by N^4.

## 2. Exact reduction of the entire Gaussian gap to first chaos

Rescale F by sqrt(beta), so it is standard Gaussian in H. Write X_h=<h,sqrt(beta) F> for h in H. Its variance is ||h||^2; its projection on the exterior is X_(Q_B h), and its conditional variance is ||P_B h||^2. The independence of P_B F and Q_B F follows from orthogonality and the isotropic Gaussian law. Thus the first-chaos Dirichlet operator is
    M=n^(-4) sum_B P_B,
with first-chaos gap lambda_min(M).

For completeness all higher chaoses have at least the same gap. The real Gaussian L2 space decomposes orthogonally into homogeneous Hermite chaoses, with the degree-k chaos isometrically identified with the symmetric k-fold tensor power of H up to a common normalization. This follows by choosing an orthonormal basis and products of one-dimensional Hermite polynomials. Conditional expectation onto the Q_B subspace on chaos k is Q_B^(tensor k): choose a basis adapted to the projection, in which integrating a positive-degree Hermite factor in a removed coordinate gives zero. This also follows from the Gaussian exponential generating function. For k>=1, on the full tensor product
    I-Q_B^(tensor k) >= P_B tensor I^(tensor(k-1)),
since the range of Q_B^(tensor k) is contained in the range of Q_B tensor I. Restrict its quadratic form to symmetric tensors. Summing B yields a lower by lambda_min(M) times the squared norm of every positive-degree chaos vector. Summing the orthogonal chaoses, using boundedness of the finite sum of conditional expectations at fixed N, gives the lower on all centered L2 functions. First chaos attains equality by choosing a minimal eigenvector. Hence
    omega= lambda_min(M).                            (1)
This classical Gaussian sampler mechanism is not asserted original.

## 3. Upper bound: exact long-wave flux test

Let h be the unit face cochain with only component 12 nonzero,
    h_12(x)=sqrt(2)/N^2 cos(2 pi x_1/N).
It belongs to H: solve the periodic forward difference of a direction-2 potential depending only on x_1, possible because the cosine has zero mean. Its norm is one because the sum of cosine squares over Lambda is N^4/2.

Every u in H_B has u_12 supported on the union of B, B-e_1, B-e_2 (face bases), of cardinality <=3 n^4, and sum_x u_12(x)=0 by telescoping the periodic differences. On this union the x_1 coordinate has a lift to an interval of n+1 consecutive integers even for a wrapping block. Subtract the value of h_12 at one endpoint of that interval in its inner product with u_12; the subtracted constant contributes zero. The remaining pointwise amplitude is <=sqrt(2)/N^2 * 2 pi n/N. Thus for every u in H_B
    |<h,u>| <= sqrt(24 pi^2 n^4/N^4) (n/N) ||u||.
By orthogonal projection,
    p_B=||P_B h||^2 <= 24 pi^2 (n^4/N^4)(n/N)^2.
Summing the N^4 translated cubes with normalization n^(-4), (1) gives
    omega <=24 pi^2 (n/N)^2.                         (2)
This is the discrete Stokes obstruction, including wrap cubes and quotient conditioning. It has no beta dependence.

## 4. Lower bound: stable decomposition into supported potentials

For any F in H choose the unique minimum-norm potential A solving dA=F, namely A perpendicular to ker d. On nonzero Fourier momentum k, the differential is exterior multiplication by the complex forward-difference vector v_i=exp(2 pi i k_i/N)-1. Orthogonality to its kernel for edge vectors is v* A=0. The elementary exterior-product identity gives ||dA(k)||^2=|v|^2||A(k)||^2. The constant mode of A vanishes. Since |v|^2>=4 sin^2(pi/N)>=16/N^2 at all nonzero momenta,
    ||A||^2 <= N^2/16 ||F||^2.                       (3)

Construct an explicit partition of unity over all translated n^4 cubes. On the cyclic one-dimensional coordinate let t(j)=min(j+1,n-j) on j=0,...,n-1 and zero elsewhere. Set b(j)=t(j)/sum_j t(j). The denominator >=n^2/4, max t<=n, and successive differences (including boundary) have magnitude <=1. Therefore sum b=1, sum b^2<=4/n, and sum_j |b(j+1)-b(j)|^2<=32/n^3: there are at most n+1<=2n nonzero differences. For a cube based at z define chi_z(x)=prod_(i=1)^4 b(x_i-z_i). Then chi_z is supported on that cube and sum_z chi_z(x)=1. Translation invariance gives at every x
    sum_z chi_z(x)^2 <=4^4/n^4,
    sum_z |chi_z(x+e_i)-chi_z(x)|^2 <=32*4^3/n^6.     (4)

Set A_z(x,i)=chi_z(x) A_i(x) and F_z=dA_z. Each F_z lies in H_B for B based at z, and sum_z F_z=F exactly. The discrete product rule on a positive ij face is
    (F_z)_ij(x)=chi_z(x) F_ij(x)
      +[chi_z(x+e_i)-chi_z(x)] A_j(x+e_i)
      -[chi_z(x+e_j)-chi_z(x)] A_i(x+e_j).
Squaring by the three-term inequality, summing over z and faces and using (4) gives
    sum_z ||F_z||^2
       <=3*4^4 n^(-4)||F||^2
          +9*32*4^3 n^(-6)||A||^2.
Indeed each component A_j occurs in three difference terms, counting both index positions across the six face types; spatial translations in the sum do not change its norm. By (3), this is at most
    C n^(-4) (1+N^2/n^2)||F||^2
with an absolute constant, e.g. C=2000 suffices (the coefficients are 768 and 1152 after (3)).

For F!=0 use the exact decomposition and orthogonality,
    ||F||^2=sum_z <F,F_z>=sum_z <P_B F,F_z>
       <=(sum_z ||P_B F||^2)^(1/2)(sum_z ||F_z||^2)^(1/2).
Consequently M>= [2000(1+N^2/n^2)]^(-1) I. Together with (1)-(2) and n<=N/2,
    (1/2500)(n/N)^2 <= omega <=24 pi^2 (n/N)^2.      (5)
Constants are deliberately not optimized. This is a sharp order estimate, not the exact numerical optimal constant at every n,N. There is no assumption of independence of block updates, no boundary gap input, and no removal of a physical infrared mode beyond the explicitly removed ker d.

## 5. BP-02: exact color-singlet test

For three independent curvature colors F^a, a=1,2,3, define standard Gaussian X_a=<h,sqrt(beta)F^a> with ||h||=1 and
    f=(sum_a (X_a^2-1))/sqrt(6).
This is invariant under the global SO(3) color rotations (adjoint SU(2)), is centered, and has variance one. The independent linearized abelian gauge symmetries per color are already removed by using curvature. It is not invariant under the full nonlinear local SU(2) gauge action on interacting compact links; the result concerns the specified free comparison only.

For a fixed cube decompose X_a=Y_a+Z_a with exterior Y_a=X_(Q_B h)^a, independent centered Z_a of variance p_B=||P_B h||^2. The conditional expectation of f equals sum_a (Y_a^2-(1-p_B))/sqrt(6), so its squared norm is (1-p_B)^2. Thus exactly
    ||f-E_B f||^2 =2 p_B-p_B^2.
Choose h attaining the minimum in (1). The infimum of the block quotient over globally color-invariant functions in the three-color Gaussian law, omega_singlet, obeys
    omega <= omega_singlet <=2 omega.                (6)
The lower follows from section 2 on H direct-sum H direct-sum H, whose first-chaos operator is three identical copies of M; restricting the function class cannot reduce the gap. This proves matching-order vanishing in the color-neutral free comparison, not just for a single color-charged observable. Both constants scale as (ell/L)^2 for block physical side ell=a n and torus side L=a N. In particular removing all colored first-chaos functions does not cure the all-function BP failure in the Gaussian theory.

## 6. BP-03 acceptance target and limitations

The target remains the original interacting compact SU(2) Wilson law, normalized exactly as in CUBE-JOINT-LIMIT.md. The above benchmark is a rigorous filter for a proposed mechanism: a proof that transfers unchanged to the free Gaussian color-singlet problem cannot give an all-function BP constant uniform in physical volume at bounded physical block side. It does NOT prove failure of BP for compact SU(2), or for compact U(1) at a specified finite coupling. The test observables use the global lowest Fourier mode; the argument does not by itself establish the quantitative failure of every restricted local-cyclic criterion. The statement of the nonlinear compact problem must be checked independently.

The stable decomposition identifies a specific loss: reconstructing curvature by a global potential costs the inverse derivative N, and the block cutoff differentiates at scale 1/n. A successful SU(2) argument must replace or bypass this factor for the full interacting physical function space. Noncommutative terms in a covariant curl and spin-network recoupling (idea 05) may enter, but simply replacing d by a covariant derivative with a frozen adjoint gap is not sufficient: the earlier frozen-connection bounds concerned auxiliary color variables, not the physical measure or its conditional expectations. No nonlinear stable decomposition, conditional variance lower, uniform block gap, or new continuum bridge is claimed. Next BP-03: derive an interacting exact conditional variance/response identity with a genuinely non-Abelian term and check explicitly what is left uncontrolled; ultimately obtain the uniform original-measure BP rather than additional Gaussian estimates.

## 7. Literature and diagnostics

The Gaussian random-scan Gibbs gap being attained on linear functions is established in Y. Amit, Convergence properties of the Gibbs sampler for perturbations of Gaussians, Ann. Statist. 24 (1996), 122–140, DOI 10.1214/aos/1033066202, and G. O. Roberts and S. K. Sahu, Updating schemes, correlation structure, blocking and parameterization for the Gibbs sampler, JRSS B 59 (1997), 291–317. Public abstract and indexed formula/lemma excerpts were consulted; we use the elementary chaos proof above instead of invoking their general assumptions. Additive Schwarz stable decomposition and partitions of unity are classical numerical analysis tools. The external One Cube Estimate Implies the Yang–Mills Mass Gap (https://hexagonmath.org/2610.00341v7) reports the cube criterion and an open full-tuning estimate; earlier version 3 overview explicitly mentions a Gaussian massive/massless cube calculation. The PDF itself was not opened or independently audited at this stage. No novelty is claimed for the general Gaussian sampler or massless obstruction. The exact quotient-curvature benchmark and singlet factor-two bound are archived as candidate technical control calculations with priority and independent review open, not as advances on the interacting gap.

Diagnostics in JS: 73 one-dimensional tent normalization/energy checks over N=4,8,12,16,24,32,64 and all n=2,...,N/2; seven scalar singlet quotient checks. All passed. These check elementary ingredients only, not a full matrix computation of the BP constants or original compact Wilson sampling. No executable files changed, full suite not run. BP-01/02 completed in the precisely specified Gaussian comparison; BP-03 through BP-07, original physical BP and all six historical continuum gates remain open.
# Block Poincare inequality implies (IR) for the Sussman limit (implication only)

Source: BLOCK-POINCARE-TO-IR.md (2026-12-09). Status: Lemma 1 / Proposition 2: STANDARD / RELATED (Glauber-gap => decay of correlations, here in L^2 coupling form with physical-size blocks). Theorem 3 (exact lattice spectral step removing UV prefactors, passage to the Sussman limit): CANDIDATE / PRIOR ART OPEN. PROOF REVIEW OPEN. Hypothesis (BP) is NOT proved and is false for weakly coupled U(1).

### 1. Setting and hypothesis

Lattice: the periodic 4D torus `Λ` of Challenge.lean at stage `j` (mesh `a_j = L^{-K_j}`, coupling `g(K_j)`, `beta_j = 1/g(K_j)^2`), side `2 L^{v}` in physical units, Wilson probability `mu = mu_{j,v}` on link variables `U = (U_e)`, `U_e in SU(2)`. Plaquettes touching a link set `X` form its Markov neighbourhood: for a link set `B`, the conditional law of `U_B` given `U_{B^c}` depends only on the links of `B^c` sharing a plaquette with `B` (call this set `∂B`). This is immediate from the product form of the Wilson density.

Blocks: fix a physical side `ell > 0`. A block is the set of links inside a lattice cube of side `ell/a_j` (rounded), and `𝔅` is the family of such cubes translated by multiples of `ell/(2 a_j)` in each direction. Two blocks are *adjacent* if `B' ∩ (B ∪ ∂B) ≠ ∅`. Let `z` be the maximal number of blocks adjacent to a given one, `M` the maximal number of blocks containing a given link, and `r` the maximal physical distance between points of two adjacent blocks. `z`, `M` and `r/ell` are geometric constants independent of `j` and the volume (for `ell/a_j >= 2`).

Write `E_B f = E_mu[f | U_{B^c}]`, `Var_B f = E_B|f - E_B f|^2`.

**(BP)** There is `C < infinity`, independent of `j` and `v`, such that for every `f in L^2(mu_{j,v})`

    Var_mu(f) <= C sum_{B in 𝔅} E_mu[ Var_B f ].

Equivalently: the *block heat-bath dynamics* (each block carries an independent rate-1 Poisson clock; at a ring, `U_B` is resampled from `mu(· | U_{B^c})`) has generator `L = sum_B (E_B - I)`, self-adjoint and `<= 0` on `L^2(mu)`, Dirichlet form `𝓔(f,g) = sum_B E[(f - E_B f) conj(g - E_B g)]`, and (BP) says `spec(-L) ∩ (0, 1/C) = ∅` on mean-zero functions. In particular `|| P_t f - E f ||_2 <= e^{-t/C} sd(f)`, `P_t = e^{tL}`, `sd(f) = Var(f)^{1/2}`.

### 2. Lemma 1 (finite speed of propagation)

Let `f` depend only on links in a set `X_f`, let `B_0` be a block with physical distance `delta` from `X_f`, and put `k_0 = floor(delta / r)`. Then for every `s >= 0`

    || (I - E_{B_0}) P_s f ||_2 <= 2 sd(f) eps(s)^{1/2},
    eps(s) = sum_{k >= k_0} (z s)^k / k!.

*Proof.* Choose for each block a measurable update map `Phi_B(U_{∂B}, r)` with `r` uniform on `[0,1]` such that `Phi_B(·, r)` has law `mu(U_B in · | U_{∂B})` (possible: compact metric state spaces, continuous Wilson kernel). Realize the dynamics from any initial `eta` by the clocks `omega` and the uniforms; call it `eta_s`. Given `eta`, draw `xi_B0 ~ mu(· | eta_{B_0^c})` and let `eta' ` be `eta` with `U_{B_0}` replaced by `xi`. Run both dynamics with the same clocks and uniforms. If at a ring of block `B` the two configurations agree on `∂B`, they agree on `B` afterwards. Hence the disagreement set at time `s` is contained in the union of blocks `B_k` reachable from `B_0` by a chain `B_0, B_1, ..., B_k` of successively adjacent blocks whose clocks ring at increasing times in `(0, s]`. To reach `X_f` such a chain needs `k >= k_0`. There are at most `z^k` chains of length `k`, and the probability that `k` given independent rate-1 clocks ring in increasing order within `(0,s]` is `s^k / k!`. So the event `R` "disagreement reaches `X_f` by time `s`" depends only on the clocks and has `P(R) <= eps(s)`, uniformly in `eta, xi`.

Now `(I - E_{B_0}) P_s f (eta) = E_{xi, omega}[ f(eta_s) - f(eta'_s) ] = E_{xi,omega}[ (f(eta_s) - f(eta'_s)) 1_R ]`. Cauchy–Schwarz in `(xi, omega)` gives `|...|^2 <= eps(s) E_{xi,omega}|f(eta_s) - f(eta'_s)|^2`. Integrate over `eta ~ mu`. Replace `f` by `f - E f` (this changes neither side). Since `eta' ~ mu` when `eta ~ mu` and the dynamics preserves `mu`, `E|f(eta_s) - f(eta'_s)|^2 <= 2 E|f(eta_s)|^2 + 2 E|f(eta'_s)|^2 = 4 Var f`. QED.

### 3. Proposition 2 (BP ⇒ exponential decay of covariances, L^2 form)

Let `f, g in L^2(mu)` depend on link sets `X_f, X_g` at physical distance `d`, and let `n_g` be the number of blocks meeting `X_g`. Under (BP),

    |Cov_mu(f, g)| <= (2 n_g T + 1) sd(f) sd(g) e^{-kappa k_0},
    k_0 = floor((d - r)/r),  T = k_0/(e^2 z),
    kappa = min( (1 - e^{-2})/2 , 1/(e^2 z C) ).

*Proof.* `d/ds <P_s f, g> = <L P_s f, g> = -𝓔(P_s f, g)`, so for every `T`

    Cov(f,g) = int_0^T 𝓔(P_s f, g) ds + Cov(P_T f, g).

The last term is at most `e^{-T/C} sd(f) sd(g)`. In `𝓔(P_s f, g) = sum_B E[((I - E_B) P_s f) conj((I - E_B) g)]` only the `n_g` blocks meeting `X_g` contribute (`(I - E_B) g = 0` otherwise). For such `B`, the distance to `X_f` is at least `d - r`, and by Lemma 1 and `||(I - E_B) g||_2 <= sd(g)` each term is at most `2 sd(f) sd(g) eps(s)^{1/2}`. For `s <= T = k_0/(e^2 z)`: `eps(s) <= e^{zT} (zT)^{k_0}/k_0! <= e^{zT} (e z T/k_0)^{k_0} = e^{-(1 - e^{-2}) k_0}`. Hence the integral is at most `2 n_g T sd(f) sd(g) e^{-(1 - e^{-2}) k_0 / 2}`, and `e^{-T/C} = e^{-k_0/(e^2 z C)}`. QED.

The rate `kappa/r` per unit physical distance is independent of `j` and the volume. The prefactor contains `n_g` and `sd(f) sd(g)`; for smeared `tr F^2` words these blow up as `a_j -> 0` (contact terms make `sd ~ a_j^{-2}`). The next step shows this does not matter.

### 4. Theorem 3 (BP ⇒ (IR) on the external limit)

**Theorem 3.** Assume Challenge.lean's `wilson_subsequence` (the external input of IR-WEAKEST-FORM.md section 0), and assume (BP) with constants `C, ell` (hence `z`, `r`) independent of `j` and of the torus size `v`, for the measures `mu_{j,v}` along Sussman's sequence. Put `m_* = kappa / r` (physical units). Then for every `tau > 0` that is a multiple of `2 a_j` for all large `j` (e.g. `tau = 2 L^{-k}`, any `k`), (IR) holds for the limit `S` with `rho = exp(-m_* tau)`. Consequently (Theorem A of IR-WEAKEST-FORM.md; the restriction on `tau` is harmless since (IR) at one `tau` suffices) almost every pure phase has mass gap `>= m_*`.

*Proof.* Fix `F in W` (finite combination of separated positive-time tensor words of smeared plaquette energies, supports in times `(a, b)`, `a > 0`). At stage `(j, v)` let `F^{(j,v)}` be its lattice version as in Challenge.lean (`smear` with periodization, centred). It is a bounded function of finitely many links.

Step 1 (covariance decay at fixed `j`). Let `Theta` be the time reflection `x_3 -> -x_3`; on the lattice it maps the site plane `x_3 = 0` to itself (Challenge.lean's sites are at integer multiples of `a_j`, plaquette barycentres at half-integers). Put `G_n = tau_{n a_j} F`, `n` even. `conj(Theta F)` lives at times in `(-b, -a)` and `G_n` at `(a + n a_j, b + n a_j)`, so their supports are at physical distance at least `n a_j + 2a`, also across the periodic wrap once `v` is large. Proposition 2 gives

    |E_{mu_{j,v}}[conj(Theta F) G_n] - E[conj(Theta F)] E[G_n]| <= K_j(F) (1 + n a_j) e^{-m_* n a_j}

with `K_j(F)` depending on `j` and `F` but not on `v` or `n` (`n_g` is bounded by the fixed box of `F`, and `sd` of the lattice words is bounded uniformly in `v` because they are bounded functions; we also used `T ∝ k_0 ∝ n a_j`).

Step 2 (infinite volume at fixed `j`). Along Sussman's sequence `v = v_j(t) -> infinity`, the separated centred moments converge (`z j` in Challenge.lean). The expressions in Step 1 are finite combinations of such moments with separated tensor tests (`conj(Theta F) ⊗ G_n` is separated). Passing to the limit in `v`, the limiting lattice functional `C^j_F(n) = lim_v E[conj(Theta F) G_n]` satisfies

    |C^j_F(n) - c^j_F| <= K_j(F)(1 + n a_j) e^{-m_* n a_j},   c^j_F = lim_v E[conj(Theta F)] E[F].

Step 3 (exact spectral inequality at fixed `j`). The Wilson measure is reflection positive for reflections through site planes (Osterwalder–Seiler, Ann. Phys. 110 (1978) 440), and so are its periodic finite-volume versions, uniformly; positivity passes to the limit, as does time-translation invariance. By the standard lattice OS construction (RP + translation invariance), `C^j_F(n) = <psi, A^{n/2} psi>` for `n` even, with `A = T_j^2 >= 0` a self-adjoint contraction (`T_j` the normalized one-step transfer operator of the limit; using two steps avoids any sign question for `T_j`) and `psi` the OS vector of `F`. Let `nu` be the spectral measure of `psi` for `A` on `[0,1]`. Then `int x^k dnu -> nu({1})` as `k -> infinity`, and Step 2 says `int x^k dnu -> c^j_F`; so `nu({1}) = c^j_F` and

    int_{[0,1)} x^k dnu(x) <= K_j(F)(1 + 2k a_j) e^{-2 m_* k a_j}   for all k.

For any `b in (e^{-2 m_* a_j}, 1)`, `b^k nu([b,1)) <=` the right side; letting `k -> infinity` gives `nu([b,1)) = 0`. Hence `nu` is carried by `[0, e^{-2 m_* a_j}] ∪ {1}`. With `p = tau/(2 a_j)` (an integer) and `y = x^p`, the measure `nu∘(x -> x^p)^{-1}` is carried by `[0, rho] ∪ {1}`, `rho = e^{-m_* tau}`, and on that set `y(1 - y) <= rho (1 - y)`. Integrating,

    D^j_F(tau) := C^j_F(tau) - C^j_F(2 tau) <= rho [C^j_F(0) - C^j_F(tau)] = rho D^j_F(0),

where `C^j_F(t)` denotes `C^j_F(t/a_j)`. The constant `K_j(F)` has disappeared: the inequality is exact at every `j`, with the same `rho`.

Step 4 (continuum). By Challenge.lean, `C^j_F(t) -> C_F(t)` as `j -> infinity` for `t in {0, tau, 2 tau}` (separated tensor tests; the iterated limit `v` then `j` is exactly the `z`-sequence of the statement). The inequality `D^j_F(tau) <= rho D^j_F(0)` passes to the limit: `D_F(tau) <= rho D_F(0)` for every `F in W`, which is (IR). QED.

### 5. Remarks

1. **What is uniform and what is not.** Only the *rate* `m_* = kappa/r` must be uniform in `j`; it is determined by `C`, the physical block size `ell` and the geometric constant `z`. All ultraviolet growth (contact terms, number of plaquettes in a box) sits in `K_j(F)` and is removed exactly by the spectral step at fixed `j`. This is the point where the earlier worry about `sd ~ a^{-2}` is resolved.
2. **Constant.** `m_* = min((1 - e^{-2})/2, 1/(e^2 z C)) / r` with `r ≈ 2 sqrt(4) ell + O(a)` for overlapping cubes. For large `C` this is `m_* ≈ 1/(e^2 z C r)`: the mass is of order `1/(C · ell)`, as expected.
3. **U(1) consistency.** For the free photon, block Gibbs samplers have `C ~ (L/ell)^2` (Gaussian precision-matrix condition number), so (BP) fails with uniform `C`, in agreement with the photon being massless. (BP) is therefore a genuinely non-abelian hypothesis, consistent with Proposition D.
4. **Relation to the cube-defect programme.** (BP) is formulated for the infinite-volume-limit measures through uniformity in `v`; it does not require the cube defect `Delta_N` to be small, and it bypasses the finite-temperature question entirely (Step 2 takes the volume to infinity at fixed `j` before the spectral step).
5. **Literature.** "Uniform spectral gap of a local reversible dynamics ⇒ exponential decay of correlations" is classical for lattice spin systems (Martinelli, Lectures on Glauber dynamics for discrete spin models, Saint-Flour 1997; Stroock–Zegarlinski 1992), usually with `L^infinity` norms. The `L^2` coupling form of Lemma 1, its use with physical-size blocks, and Steps 3–4 (exact lattice spectral step removing UV prefactors, landing on the Sussman limit) are the assembled increment here. The external "one cube estimate" preprint (Bhattacharjee et al., unaudited) states a related sufficient criterion; we did not compare the exact hypotheses.

Status: implication proved here (PROOF REVIEW OPEN). Hypothesis (BP) for SU(2) along the tuned trajectory: OPEN, and it is the remaining core problem.


---

# BP-03 — fixed-boundary non-Abelian commutator conditional variance

Baseline 3575aa2df220f74ab0cf0f199defee6465d63f57, 2026-12-09. Follow BP-01-02-GAUSSIAN-CONTROL.md. We isolate an exact gauge-invariant local non-Abelian response in the original four-dimensional Wilson measure with fixed rectangle boundary, and obtain an extensive block Dirichlet form lower for a separated family. This differs from PROOF-257.md in that the two holonomies share a single resampled edge, their ordered product is fixed, and the variance lower is uniform in the remaining single-link tilt after factoring out the fixed boundary amplitude. The collective covariance upper and full physical BP remain open. No mass gap.

## 1. Statement

Use the original untwisted four-dimensional isotropic periodic SU(2) Wilson law mu on side N divisible by four, beta>=8, normalized fundamental trace. Assume the inherited PROOF-53 entropy parameter B=1+(6+2/N^4)log 2+log(beta/8)/N is bounded by B0. This holds along beta=O(log N) with beta diverging. The lower estimates below do not need B0; upper moments use it.

Choose two adjacent coplanar elementary plaquettes sharing a positive edge e from x to y. Orient their based holonomies P,Q at x so that P=A U_e^(-1), Q=U_e B, where A is the three-edge outer path from x to y and B the other three-edge outer path from y to x. Then C=PQ=AB is the outer rectangle holonomy, independent of U_e. Reversal of orientation leaves each scalar Wilson trace unchanged. Define
    J=|PQ-QP|^2,   O=beta^2 J.
Here unit quaternions use the real Euclidean norm. This is a genuine gauge-invariant center-even scalar of the original links: both based products are conjugated by the same root gauge. It vanishes identically for commuting group elements, hence in U(1).

Let E_e be conditional expectation given all links except e. There are absolute constants c1,c2>0 (the upper constant may depend on B0) such that
    c1 <= E_mu Var(O | outside e) <= Var_mu(O) <= c2.       (1)
More precisely at every fixed exterior, writing b=Im C,
    Var(J | outside e) >= c |b|^4/(1+beta)^2.              (2)
For a family of the same two-face rectangles at roots on the four-spaced coordinate grid, with their shared edges as private links, write O_i for their observables and f=sum_i a_i (O_i-E_mu O_i). Then for the exact translated n-cube block Dirichlet form of the main BP target, n integer 1<=n<=N,
    D_n(f):=n^(-4) sum_B E_mu Var(f | outside B)
              >= c1 sum_i |a_i|^2.                        (3)
This is not a bound proportional to Var_mu(f) for arbitrary coefficients: the unconditional collective covariance Gram is not controlled in operator norm.

## 2. Exact fixed-product identity

Write P=p0+v and C=c0+b. Since Q=P^(-1) C,
    PQ=C,   QP=P^(-1) C P.
Multiplying their difference by P on the left preserves its norm, and PC-CP=2 v cross b as imaginary quaternion. Therefore
    J=4 |v cross b|^2.
If b!=0, this is 4 |b|^2 |Pi P|^2, with Pi the rank-two real orthogonal projection in R^4 onto the imaginary plane perpendicular to b. If b=0 both sides of (2) vanish. This identity exhibits variation of a noncommutative split even though its boundary product is held fixed. No expansion of the group product or curvature is used.

Condition on all links except e. Every incident Wilson trace is linear in the quaternion U_e (inversion is also real linear). Consequently its conditional law, and the orthogonally transformed law of P=A U_e^(-1), has density exp(H m dot q)/Z(H) with H<=6 beta, |m|=1 (choose any m if H=0). This is the exact original one-link tilted Haar law, even at frustrated exteriors.

## 3. Uniform angular variance for every rank-two projection

For any unit mode m and rank-two orthogonal projection Pi in R^4, write the tilted quaternion q=t m+sqrt(1-t^2) xi, with t=q dot m. Conditional on t, xi is uniform on the unit S^2 in m-perpendicular, because the tilted density depends on t alone. Let M denote the compression of Pi to that three-dimensional space. It has an eigenvalue 0 and an eigenvalue 1: the kernel and range of Pi are two-dimensional, and each intersects the three-dimensional space in at least one dimension. The third eigenvalue a lies in [0,1]. For uniform xi on S^2, the usual second/fourth moments E xi_i^2=1/3, E xi_i^4=1/5, E xi_i^2 xi_j^2=1/15 yield
    Var(xi^T M xi) = (2/15)[1+a^2-(1+a)^2/3] >=1/15.
The linear and centered quadratic parts of
    |Pi q|^2=t^2 |Pi m|^2
           +2 t sqrt(1-t^2) <Pi m,xi>
           +(1-t^2) xi^T M xi
are uncorrelated at fixed t by the sign symmetry of xi. Thus conditional variance given t is at least (1-t^2)^2/15.

We use only the inherited density upper D_beta=16(1+6 beta)^(3/2) for tilted Haar with H<=6 beta (FROZEN-COVARIANT-DIFFUSION.md). For any axis m and 0<delta<=1/2, the two spherical caps sqrt(1-(q dot m)^2)<delta have total Haar probability <=4 delta^3. Indeed their perpendicular three-coordinate chart is a ball of radius delta on each hemisphere, with Haar density 1/(2 pi^2 sqrt(1-|z|^2)), bounded there, so the claimed deliberately loose constant follows by ball volume. Choose delta=(8 D_beta)^(-1/3)<=1/2. The tilted probability of the two caps is at most 1/2. Therefore E (1-t^2)^2>=delta^4/2>=c/(1+beta)^2. Taking the expected angular variance proves
    Var(|Pi q|^2) >= c/(1+beta)^2.
This bound is uniform in the mode, tilt and projection, including the case of arbitrary exterior alignment. With the exact identity of section 2 it proves (2).

## 4. Actual boundary-amplitude lower and matching upper

For the outer rectangle C choose any one of its six distinct outer edges e' (different from e). The rectangle product contains that quaternion exactly once or its inverse. Condition on all other original links, including e. Again the conditional law of C is an orthogonal image of a single tilted Haar variable with field at most 6 beta. The same two-cap argument now with axis equal to the real unit I gives
    E_mu |Im C|^4 >= c/(1+beta)^2
uniformly in volume. No independence of C and the free-edge tilt is needed: the lower (2) is pointwise in the exterior and its boundary amplitude is measured by this separate integration. Hence
    E_mu Var(J | outside e)>=c/(1+beta)^4.
Multiplication by beta^4 gives the lower in (1), since beta>=8.

For the matching upper write d_P=1-Re P, d_Q=1-Re Q. Direct quaternion multiplication also gives J=4 |Im P cross Im Q|^2 <=16 d_P d_Q. PROOF-53.md section 1 implies uniformly bounded fourth moments of beta d_p under B<=B0: integrate the single-face tail exp[-(7/32)(beta d_p-768 B0/7)_+]. Cauchy-Schwarz therefore gives
    E_mu O^2 <=256 E_mu[(beta d_P)^2(beta d_Q)^2] <=C(B0).
This proves (1) by total variance. No weak-field Gaussian approximation or assumption of independent plaquettes is made. The natural variance scale beta^-4 for J is matched after averaging, rather than a bound only on a worst exterior.

## 5. Extensive block conditional variance

For definiteness choose e_i in positive direction 1 at each root x with all four coordinates multiples of four, with the two adjacent (1,2) faces lying above and below that edge in direction 2. Their six outer edges and shared edge are within x_1 offsets [0,1], x_2 offsets [-1,1], and fixed other coordinates. Distinct such rectangles have disjoint link sets and the private edges cannot occur together in an elementary plaquette (parallel links sharing one face must have starting positions separated by a single transverse unit). The same properties hold periodically at N divisible by four, N>=4.

For each translated half-open n^4 cube B of positive link bases, let I_B be the indices with e_i in B. Reveal all original links except those private edges. The revealed sigma algebra contains outside B. The remaining variables are conditionally independent tilted Haar because each original face contains at most one free edge. Each O_i for i in I_B depends only on its own free edge given the revealed variables; the other O_i are measurable. Thus conditional variance of the complex or real linear combination f given these revealed variables is exactly the sum of |a_i|^2 times the individual conditional variances. Conditioning on the full complement of just e_i would give the same one-edge conditional law, since no other free edge occurs in any incident plaquette or in O_i. By the law of total variance and (1),
    E Var(f | outside B) >= c1 sum_(i in I_B) |a_i|^2.
Each private edge is contained in exactly n^4 translated cubes by periodic translation, including wrapping cubes. Summing and dividing by n^4 proves (3). The proof needs neither a simultaneous good exterior nor an independence assumption on the actual unconditioned O_i.

The diagonal conditional response lower controls the coefficient Euclidean norm, not the physical variance of f. In fact (1) and Cauchy-Schwarz give only Var f<=C M sum |a_i|^2 for M roots without a collective covariance estimate; this loses volume. Even if an actual uniform covariance Gram upper were proved on this family, that would give BP only on its linear span, not on all gauge-invariant functions. There are many other local and nonlocal physical observables. The free three-color Gaussian model can also have nonzero cross-square polynomial observables with local innovations while its collective singlet BP gap vanishes; having a nonzero commutator probe is not by itself a gap mechanism. In the actual U(1) group the exact observable J is identically zero. These distinctions are essential.

## 6. Handoff and next target

The precise BP-03 local mechanism is a variance of a noncommutative factorization with boundary product fixed. Equation (3) is an actual original-measure block Dirichlet lower on a specified extensive family, not a proof of BP-03 in an all-function or collective sense. Next test whether fixed-boundary responses of such probes can control their predictable/exterior components at physical scales; a meaningful advance must control the full covariance or construct a genuine comparison covering all physical functions. Do not iterate independent local probe estimates as progress on the infrared gap. The earlier Stage257 already exposed the distinction between innovations and the unscreened Gram; that issue is not resolved here. No BP-04 through BP-07, historical gate closure or continuum quantum mass gap.

Prior art: the quaternion commutator and exact ordered face multiplication are elementary group identities; tilted Haar is the classical von Mises–Fisher law, see Hillen et al., Moments of von Mises and Fisher distributions and applications, DOI 10.3934/mbe.2017038, and First and Second Moments of Spherical Distributions That Are Relevant for Biological Applications, DOI 10.3390/axioms14100743 (public abstracts/excerpts inspected). General angular-moment formula and conditional variance arguments are standard. Internal PROOF-241.md and PROOF-257.md contain related commutator/determinant probes and local innovation Grams with different private-edge geometry. Candidate increment is the fixed-boundary factorization variance (2) and its actual averaged scale and block lower. No exhaustive novelty audit or independent correctness review.

Diagnostics: 1000 deterministic quaternion product checks of J=4|Im P cross Im C|^2 with Q=P^(-1)C, maximum discrepancy 2.67e-15; 101 scalar angular variance checks over a=0,.01,...,1, minimum 1/15. All passed. These are local algebra diagnostics, not the full Wilson simulation, complete BP theorem validation, or repository suite. No executable files changed. Preserve candidate derivation in ORIGINAL-PROOFS.md; no new numbered continuum milestone.


---

# BP-03 collective filter: uniform local covariance and block response can coexist with a vanishing singlet gap

Baseline c9ee2f886e5650f0e9aa7d1ac8384380848378bf, 2026-12-09. Follow BP-01-02-GAUSSIAN-CONTROL.md and BP-03-FIXED-BOUNDARY-COMMUTATOR.md. We explicitly test the proposed next step of bounding the unconditional covariance Gram of the separated commutator observables. The complete desired Gram and block-Dirichlet estimates on that span hold in a massless three-color Gaussian control. In addition, uniform covariance synthesis holds for arbitrary centered L2 functions of fixed local curvature sets in this control; localized singlet slow probes have asymptotically vanishing overlap with the indicated commutator span. This is a negative filter for a restricted-family strategy, not an interacting SU(2) estimate or a mass-gap result. The actual BP-03 shared-edge Wilson estimate remains valid subject to independent review.

## 1. Setting and normalization

Use the zero-flux noncompact Maxwell curvature law of BP-01-02: H=im d in the real face cochains on the four-dimensional periodic side-N lattice, all norms unweighted Euclidean sums, with potentials modulo ker d. Take three independent copies, rescaled by sqrt(beta), so the random curvature F is a standard Gaussian vector in H^3. This is the free linearized three-color model with global SO(3) color symmetry, not the nonlinear local SU(2) gauge theory. Exterior conditioning on a link-base set B is the quotient-exterior conditioning of BP-01-02: its retained Gaussian subspace is the orthogonal complement of H_B=d L_B in each color. Here L_B comprises edge cochains supported in B. Let P_B denote projection onto H_B in H, and let D_n denote the translation-summed block Dirichlet form normalized by n^(-4).

We use an oriented face pair with common edge, as in the actual Wilson BP-03 note. For the Gaussian control write P and Q for its two oriented face curvature vectors in R^3 (choose signs so the common-edge variations are opposite). Define
    O=4 |P cross Q|^2.
This is the polynomial analogue of beta^2 |PQ-QP|^2 in the actual quaternion model. It is invariant under global color rotations and under the removed linearized gauge freedoms. It is NOT a group commutator in an Abelian group; this distinction is necessary because cross products of distinct free colors can be nonzero even when no non-Abelian interaction is present.

## 2. A covariance synthesis bound for arbitrary local functions

Let S_i be translates of a fixed finite set of positive face coordinates, with multiplicity of overlap at most m0. Allow finitely many fixed shapes by taking the smallest of the constants below. Take N sufficiently large that the shape and the incident-edge geometry have no periodic identifications beyond their fixed open-lattice geometry. Let I_i denote the orthogonal coordinate projection onto the face set S_i (in the ambient face cochains). Write Pi_H for projection onto H, K_i=ran(Pi_H I_i), and R_i for the orthogonal projection in H onto K_i. The sigma algebra of F restricted to S_i is generated by the Gaussian linear forms in K_i^3: a coordinate evaluation against delta_p is exactly the form against Pi_H delta_p.

The nonzero eigenvalues of the local covariance matrix I_i Pi_H I_i restricted to the support are bounded below by a positive constant kappa depending only on the fixed shape. To see this, for an ambient face vector q supported on S_i,
    ||Pi_H q||^2 >= ||d* q||^2 / 16.
Indeed d* annihilates H-perpendicular, and ||d||^2<=16 by the Fourier forward-difference formula of BP-01-02 (four directions, each squared difference <=4). The local matrix for d* on vectors supported in S_i is a fixed finite incidence matrix up to translations, so its least positive squared singular value has a strictly positive lower independent of N. The kernel of that local matrix is exactly the kernel of Pi_H on the supported vectors. The claimed positive bound follows; for a shape with no nonconstant Gaussian coordinates the corresponding centered local space is zero and can be omitted.

By the singular-value decomposition of the map from supported face vectors to H,
    R_i <= kappa^(-1) Pi_H I_i Pi_H,
hence
    sum_i R_i <= (m0/kappa) I_H.                    (1)
Also, for any h in H,
    ||R_i h||^2 <= kappa^(-1) ||I_i h||^2.           (2)
Both statements hold on H^3 with the direct sums of the projections and coordinate maps.

On each positive Gaussian Hermite chaos of degree k, conditional expectation onto the sigma algebra of F in S_i is the symmetric tensor restriction of R_i^(tensor k), with the three-color direct sum understood. This is the same exact Gaussian chaos identity as in BP-01-02: choose orthogonal coordinates adapted to the local Gaussian subspace. On the full tensor product R_i^(tensor k)<=R_i tensor I^(tensor(k-1)), so (1) gives a uniform bound m0/kappa on the sum of those conditional expectation projections on every positive chaos. Constants are omitted throughout this bound. Orthogonal summation over k proves
    sum_i || E[g | F_(S_i)] ||_2^2 <= (m0/kappa) ||g||_2^2
for every centered L2 function g. By duality, for arbitrary centered local L2 functions g_i measurable in F_(S_i),
    ||sum_i g_i||_2^2 <= (m0/kappa) sum_i ||g_i||_2^2. (3)
Indeed pair the sum with a unit centered g, replace g in each pairing by its local conditional expectation, and apply Cauchy-Schwarz over i. No polynomial restriction, pointwise covariance decay assumption, or gap of the full Gaussian block sampler is needed. This is a covariance synthesis bound for a fixed-scale local dictionary, not a lower frame bound on the physical Hilbert space.

For the disjoint two-face rectangle shapes below one can take kappa=1/16, m0=1: for any q supported on the two faces, an outer edge unique to each face has d* q component equal, up to sign, to the corresponding face coefficient. Therefore ||d* q||^2>=||q||^2. This argument also verifies that the two local face coordinates are nonsingular.

## 3. Exact Gaussian analogue of fixed-boundary commutator response

Use the separated rectangle family and private shared edges e_i of BP-03-FIXED-BOUNDARY-COMMUTATOR.md, with roots separated by four in the periodic positive-link-base grid. Assume N divisible by four. A rectangle has two distinct faces; rectangles have disjoint face and link supports, and the private edges do not share a face. Denote the local observable by O_i=4 |P_i cross Q_i|^2.

For a fixed rectangle, the unit one-edge curvature direction is h_e=d delta_e/sqrt(6) (six incident faces in four dimensions), and the quotient-exterior conditional projection for the private edge is the projection onto its span in each color. Given the exterior, the conditional curvature is its fixed exterior component plus three independent standard normals times h_e. Thus with sigma=1/sqrt(6) one may write
    P=x+sigma xi,  Q=C-P,
where xi is standard Gaussian in R^3, x and the boundary sum C=P+Q are exterior-measurable. The sign of xi can absorb the shared orientation sign. Consequently O=4 |P cross C|^2. For C!=0 let R be the rank-two projection on C-perpendicular. For standard Gaussian xi the exact variance formula is
    Var(|R(x+sigma xi)|^2)=4 sigma^4+4 sigma^2 |R x|^2
        >=4 sigma^4.
The centered linear and quadratic terms have zero covariance by Gaussian sign symmetry; the two projected independent normal coordinates have squared variances 2 each. It follows that
    Var(O | outside e) >=64 sigma^4 |C|^4=(16/9)|C|^4.
The inequality holds also for C=0.

For each color the unconditional C is a centered Gaussian of variance v>=1/6. Indeed the linear form associated to the oriented sum of the two faces has inner product of magnitude 1/sqrt(6) with the unit vector d delta_(e')/sqrt(6) for an outer edge e' unique to one of the two faces. Its projection onto H has norm at least that magnitude. The colors are independent, so E|C|^4=15 v^2>=15/36. Hence
    E Var(O | outside e) >=20/27.                   (4)
No conditioning of a curvature coordinate on all other curvature coordinates is substituted for the quotient-exterior link update.

The unconditional variance of O is bounded by an absolute constant: each component of P and Q has variance at most one, the three colors of each vector are independent, and
    E O^2 <=16 E |P|^4 |Q|^4
            <=16 sqrt(E|P|^8 E|Q|^8) <=16*945.
The last bound uses the fourth moment of a chi-square variable of dimension three, 3*5*7*9=945. No independence of P and Q is required.

For every block B retain only the private edges e_i it contains as free coordinates, conditioning on the quotient exterior of this smaller set. The corresponding curvature subspace is the span of their mutually orthogonal directions h_(e_i) in each color, since the incident face sets are disjoint. The conditional Gaussian variables for those edges are independent, and each rectangle observable depends on just its own private coordinate. Hence for any coefficients a_i and f=sum_i a_i (O_i-E O_i), conditional variance and the nested projection inequality give
    E Var(f | outside B) >= (20/27) sum_(i:e_i in B) |a_i|^2.
Each private edge lies in exactly n^4 translated n-cubes. Thus
    (20/27) sum |a_i|^2 <= D_n(f).                  (5)
Conditioning on the union of all private edges likewise gives Var(f)>=(20/27) sum |a_i|^2. Finally the uniform local synthesis bound (3), with kappa=1/16, gives
    Var(f) <= 16*16*945 sum |a_i|^2.                 (6)
All constants are independent of N, n and the rescaling beta. Therefore the exact desired covariance-Gram upper for this local probe family, as well as a positive uniform block Poincare bound on its linear span, coexist with the vanishing all-function singlet gap of BP-01-02. This does not refute a proof on that family for the actual Wilson theory; it refutes treating such a proof alone as evidence for a specifically non-Abelian mass mechanism.

## 4. Localized slow singlets, not only global Fourier modes

We strengthen the previous Gaussian benchmark by constructing slow functions supported in a box of growing side R. Take integers R sufficiently large, 2<=n<=R, and N>=4(R+2). Use a coordinate lift for a box in the torus. Fix a nonzero C^2 bump b on the real line supported in [0,1] with nonzero derivative somewhere; for instance b(t)=t^3(1-t)^3 inside [0,1] and zero outside. Define the real potential
    A_2(x)=prod_(j=1)^4 b(x_j/R),  A_i(x)=0 for i!=2,
and h_R=dA/||dA||. It is supported within the chosen R-box enlarged by one lattice step, and belongs to H. Riemann sums and uniform convergence of the rescaled finite differences to b' give
    c_b R <= ||dA|| <= C_b R
for sufficiently large R. Explicitly the norm squared is three times the product of the one-dimensional squared difference sum (asymptotic to R^(-1) integral |b'|^2) and three squared bump sums (each asymptotic to R integral b^2). Bounded first and second derivatives therefore imply
    max_(x,i,j) |(h_R)_ij(x)| <= C/R^2,
    max_(x,i,j,k) |(h_R)_ij(x+e_k)-(h_R)_ij(x)| <= C/R^3.
For the diagnostic one may use the C^(1,1) polynomial t^2(1-t)^2 instead; its bounded weak second derivative suffices for the same elementary finite-difference inequalities. The proof uses the stated C^2 choice.

For any u in H_B for an n-cube B, each face component has zero sum on the entire torus by telescoping the exact differential, and support contained in B union B-e_i union B-e_j for component ij. This union has at most 3 n^4 positions, contained in the local coordinate lift of a box of side n+1 even if B wraps. Subtract the value of the corresponding h_R component at one reference vertex of that box; the constant term pairs to zero. The remaining amplitude is bounded by C n/R^3 by the finite-difference estimate above (using at most four coordinate paths). Cauchy-Schwarz over the six face components gives
    ||P_B h_R||^2 <= C n^6/R^6.
If the affected face support of B does not intersect the support of h_R, this projection is zero by orthogonality. There are at most C(R+n+3)^4 <= C' R^4 translated cubes that can intersect that support. Thus
    n^(-4) sum_B ||P_B h_R||^2 <= C (n/R)^2.

Now define the centered unit-variance singlet
    f_R=(sum_(a=1)^3 (<h_R,F^a>^2-1))/sqrt(6).
This is a quadratic function of curvature data supported in the same R+2 box, not a global Fourier-mode test. Using the exact conditional variance formula of BP-01-02, with p_B=||P_B h_R||^2, yields
    D_n(f_R)=n^(-4) sum_B (2p_B-p_B^2)
                  <= C (n/R)^2.                     (7)
Thus restricting the test functions to ones supported in a single box does not eliminate the massless obstruction if the allowed supports include arbitrarily large physical boxes (for example R<=N/4 with the above harmless margins). We do not identify this with every particular local-cyclic criterion without checking its exact support conventions. For fixed R a the estimate does not by itself force a vanishing quotient as a->0 at fixed physical n a. The relevant degeneration is R/n->infinity.

## 5. Quantified invisibility of the localized singlet to the commutator dictionary

For each separated two-face set S_i define p_i=||R_i h_R||^2. Equations (1)-(2) and the uniform amplitude bound yield
    sum_i p_i <=16,   max_i p_i <= C/R^4.
For the three-color singlet the centered conditional expectation onto F_(S_i) has squared norm exactly p_i^2, as in BP-01-02 (replace the exterior projection there by the local first-chaos projection R_i). Hence
    sum_i || E[f_R | F_(S_i)] ||_2^2 <= C/R^4.
Cauchy-Schwarz shows for arbitrary centered local g_i measurable in F_(S_i) that
    |< f_R, sum_i g_i >| <= C R^(-2) (sum_i ||g_i||_2^2)^(1/2).
In particular with g_i=a_i(O_i-E O_i), the uniform local variance upper and the unconditional lower Var(f)>=(20/27)sum_i |a_i|^2 from section 3 give
    |< f_R, f >| <= C R^(-2)||f||_2
for all f in the separated commutator span. Orthogonal projection of f_R onto that span has norm at most C R^(-2), even when all rectangles in the full periodic volume are included. This is an explicit quantitative failure of a lower observation frame for these local probes on the slow neutral sector. It is not a statement that every arbitrary local dictionary has a uniform lower coefficient bound, or a proof of invisibility for the actual interacting SU(2) theory.

## 6. Research decision and scope

The proposed next step of bounding the covariance Gram on the separated BP-03 family is insufficient as a gap mechanism: sections 2-3 prove the corresponding entire Gram upper and uniform restricted BP in a massless control, while sections 4-5 supply localized slow singlets nearly orthogonal to that family. The actual compact Wilson commutator vanishes identically in U(1); nevertheless the same resampling mechanism for its free three-color polynomial analogue cannot eliminate the long-wavelength neutral sector. Nonzero local response, global color invariance and bounded collective covariance of fixed local probes are not enough.

Retain the actual Wilson BP-03 local variance result. Do not spend further stages establishing only its fixed-family static covariance as the main target. To pass the strengthened filter, an interacting argument must provide a volume-uniform lower frame/coverage of the low-Dirichlet physical sector by block-scale observables, or a genuine all-function multiscale conditional variance comparison that uses non-Abelian interactions. In particular a frozen adjoint Laplacian or a Gaussian local covariance bound cannot be substituted for it. No such input is proved here. The result is a control and negative test, not completion of collective BP-03, BP-04, or any of the historical six continuum gates. No interacting quantum mass gap.

Prior art: the Gaussian Gibbs sampler gap and blocking are classical (Y. Amit, Ann. Statist. 24 (1996), 122–140, DOI 10.1214/aos/1033066202; G. O. Roberts and S. K. Sahu, JRSS B 59 (1997), 291–317, DOI 10.1111/1467-9868.00070; abstracts read in this stage). Gaussian chaos and covariance matrix projection arguments are standard tools. Candidate technical control is their explicit combination for this curvature dictionary and the quantitative localized slow-singlet separation. No exhaustive prior-art search or claim of originality. Independent analytic review remains open.

Diagnostics: 5 finite-difference bump checks at R=8,12,16,24,32 using the C^(1,1) diagnostic bump, checking the rescaled amplitude and difference bounds, and 25 scalar noncentral squared Gaussian variance identity checks, maximum residual about 1.01e-13. These are checks of elementary ingredients, not direct evaluations of the full covariance Gram or a simulation of the actual Wilson measure. No executable files changed and no full repository suite run. Archive this negative control with explicit scope in ORIGINAL-PROOFS.md; no numbered continuum milestone.


---

# BP-03 — exact center/quotient decomposition and a conditional topological obstruction

Baseline 0ba63611982c4300e25022f3b85b76f66fd39d2b, 2026-12-09. Follow BP-03-GAUSSIAN-COLLECTIVE-FILTER.md. Test an all-function two-level variance approach based on the exact SU(2) -> SO(3) quotient, rather than a fixed dictionary of local probes. We show that the frozen-quotient center block form cannot uniformly control even the actual physical conditional residual on the tuned trajectory. This rules out a particular order of elimination by a conditional center Poincare estimate. It is not a failure of the original full Wilson block inequality, since full block updates also change the quotient. It does not cover the center-even subspace or a coupled two-level method. No mass gap.

## 1. Exact conditional center law

Use the original untwisted four-dimensional isotropic periodic SU(2) Wilson law mu on side N even, N>=4, with weight exp(beta sum_p Re U_p), beta>0. Positive links are indexed by their bases and directions. Let V_e=Ad U_e in SO(3). Choose a measurable SU(2) lift L_e(V_e) and write U_e=s_e L_e, s_e in {+1,-1}. Normalized Haar disintegrates as SO(3) Haar times uniform signs: for each quotient element the two lifts are equiprobable by center invariance. Applying this independently on raw links gives the exact conditional law of all signs at fixed V:

    pi_V(s) proportional to exp(beta sum_p r_p(V) (d s)_p),
    r_p(V)=Re L_p(V),    (d s)_p=product_(e in boundary p) s_e.

Here inverses have no effect on a central sign; d is the cellular coboundary written multiplicatively. All statements are independent of changing lifts (relabel the signs). This is the standard center/quotient formulation, with the exact plaquette constraints automatically enforced by using link signs. The conditional law is invariant under ordinary Z2 vertex gauges and under multiplication by every closed sign cochain, including a nontrivial seam cocycle that reverses a winding sign.

Fix 0<t<1. Call a quotient field aligned if lifts can be chosen with r_p>=t on every plaquette. Equivalently, all |r_p|>=t and the cochain of negative lift-plaquette signs is a coboundary. This latter condition is essential: a large absolute trace alone is insufficient on a frustrated background. For an aligned V use such lifts. Let F denote the event that the sign cochain is flat, i.e. (d s)_p=+1 on every face. The following estimates hold uniformly for every such V, with no assertion that aligned backgrounds are typical.

## 2. Low-temperature estimate in the exact conditional law

Put D(s)={p:(d s)_p=-1}. Every such defect cochain is exact, hence closed. Under four-dimensional cellular duality its support is a union of dual plaquettes with even incidence at every dual edge. In particular every connected component under adjacency by a common dual edge is itself an even-incidence surface. A nonempty component contains at least six dual plaquettes: pick one face; each of its four edges requires at least one other face, and distinct faces share at most one edge on the stipulated torus, giving at least five faces. Every closed dual surface has even cardinality for even N. To see the parity, in additive F2 notation use the dual link cochain a_i(x)=sum_(j<i) x_j mod 2. It is periodic because N is even, and its coboundary equals 1 on every elementary dual face. Pairing this exact cochain with the closed dual surface gives zero, so its cardinality is even. This proves the claimed minimum, without needing each component to be individually a boundary.

For every allowed exact defect set D the number of sign preimages is the same |ker d|, by the homomorphism property. Thus after dividing the conditional partition function by the contribution of D=empty, its value is
    Z'=sum_(D exact) exp[-2 beta sum_(p in D) r_p],
including a term 1 for the empty set. Each connected component S of D has activity bounded above by exp(-2 beta t |S|). There are 6 N^4 dual faces and the face adjacency graph has maximum degree at most 20, since four edges each belong to six faces. Connected subsets of size k containing a specified face number at most 20^(2(k-1)): choose a deterministic spanning tree and a traversal of length 2(k-1) starting there, which records all visited vertices. Summing over roots overcounts harmlessly.

Ignore all compatibility and exactness restrictions on the component collections to upper-bound Z' by the product over all nonempty connected face sets S of size >=6 of (1+exp(-2 beta t |S|)). Taking logs gives
    0<=log Z'<= 6 N^4 sum_(k>=6) 20^(2(k-1)) exp(-2 beta t k)
              <= C N^4 exp(-12 beta t)               (1)
when 400 exp(-2 beta t)<=1/2, with an absolute C. In particular
    p(V):=pi_V(F^c)=1-1/Z'<=log Z'<=C N^4 exp(-12 beta t).
This is an elementary finite-volume upper, potentially vacuous if the right side is large. It does not assume independent plaquettes or apply the small-surface estimate to the actual unconditional SO(3) marginal.

## 3. Topological witness for the frozen-quotient block sampler

Fix one positive winding loop in direction 1, W(s)=product of s_e on that loop. A seam cochain in direction 1 is closed and reverses W, so E_pi W=0 and Var_pi W=1 exactly, at every aligned field (indeed for arbitrary coefficients r_p). It is invariant under Z2 vertex gauges.

For a half-open translated n^4 cube B of positive link bases with 1<=n<N, sample s and s' independently conditionally on their identical outside-B signs, with stationary marginal pi_V. If both are flat, then s/s' is closed and equals +1 on the exterior. There exists a parallel direction-1 winding loop entirely outside B: choose a value of coordinate 2 outside the block's cyclic coordinate-2 interval. The ratio has winding sign +1 along that loop and hence also along the original loop, since a closed sign cochain has identical products on homologous winding loops. One can verify the homology assertion by multiplying the elementary plaquette constraints in the strip between parallel loops. Therefore W(s)=W(s') if both are flat. The conditional variance formula yields
    E_pi Var_pi(W | signs outside B)
      = (1/2) E |W(s)-W(s')|^2
      <=2 Pr(s or s' nonflat)<=4 p(V).
There are N^4 block translations. The optimal frozen-quotient constant, with the same n^(-4) normalization as the original BP, therefore obeys
    omega_center(V;n,N)
       <=4 (N/n)^4 p(V)
       <=C (N/n)^4 N^4 exp(-12 beta t).             (2)
This is a variational upper on the full center gauge-invariant sign sector, using a center-odd winding observable. It is not a bound for the center-even subspace; winding signs are invariant under local gauges but transform under the global one-form center symmetries.

At beta=(kappa+o(1))log N, kappa=11/(3 pi^2), any fixed t>1/(3 kappa) makes N^4 exp(-12 beta t) tend to zero. For t=.95 the exponent is 4-12 t kappa approximately -.235225. For any sequence n/N bounded below by a positive constant and n<N the bound tends to zero. Thus even when the ratio of physical box sizes is held fixed, the frozen-quotient constant cannot be bounded below uniformly in the cutoff on aligned backgrounds. We use the conventional normalized Wilson trace coupling; the assumption about tuning is explicit, not derived here. The restriction even N poses no obstacle to this conditional counterexample along such a sequence.

## 4. An actual Wilson residual counterexample, not merely a measure-zero exterior

Write V=(Ad U_e)_e, H=sigma(V), and define the actual center-only block form
    D_n^cent(f)=n^(-4) sum_B E_mu Var_mu(f | V, original U outside B).
Consider the following open set of quotient fields: there exists a lift of every link within a sufficiently small chord cap about I, say radius min((1-t)/16,1/(8N)). Require this for all links and take its saturation under all SO(3) vertex gauges. Call the resulting measurable open set A. It has strictly positive quotient probability at every finite N,beta since the original density is strictly positive relative to product Haar. There is no lower bound asserted on that probability as N grows. For a field in A choose the corresponding lifts, including vertex gauge copies if needed. Telescoping the four face factors and the N winding factors shows r_p>=t on all faces and the real trace of the chosen lifted winding loop is strictly positive. These properties survive common vertex gauge rotations (lift the quotient vertex gauges to SU(2)); hence A satisfies the alignment assumption. All sign configurations above A have nonzero real winding trace.

Define a globally gauge-invariant bounded physical function on the actual original compact links
    f(U)=1_(V in A) sign(Re U_wind),
using zero at a vanishing trace if needed. On A its sign equals W(s) in the aligned lift coordinates, and off A f=0. The sign of a Wilson loop trace is gauge invariant at its root. The quotient event is gauge invariant by construction, and multiplying by a closed sign seam leaves V and A unchanged while reversing the loop trace. Hence
    E[f|V]=0,    Var_mu(f)=mu(V in A)>0.
Conditioning on V and outside-B U is exactly the same as fixing V and outside-B signs in any chosen lift. Apply section 3 pointwise on A and use zero variance off A:
    D_n^cent(f) <= C (N/n)^4 N^4 exp(-12 beta t) ||f||_2^2.   (3)
Thus no volume/cutoff-uniform comparison
    E_mu Var(f|V) <= C0 D_n^cent(f)
can hold for ALL original gauge-invariant L2 functions along the indicated trajectory. This conclusion integrates against the true Wilson measure, not a law supported on one prescribed exterior. The rare-event localization is legitimate for an all-function inequality: normalization cancels the positive probability of A exactly. There is no typicality conclusion for A.

## 5. What is and is not ruled out

The original block form is
    D_n(f)=n^(-4) sum_B E_mu Var(f | original U outside B).
The frozen-quotient form is smaller than D_n by nested conditional expectation. Equation (3) therefore does not upper-bound D_n(f). Full block updates can change V and leave A, and the term lost in freezing V may be decisive. In particular the center-fibre residual inequality with D_n on the right, instead of D_n^cent, is NOT disproved. The conditional witness is also nonlocal (winds around the whole box) and center-odd, so it is not a counterexample to a local-cyclic criterion restricted to bounded-support or center-even probes. The same center mechanism can occur in Abelian theories with a Z2 subgroup; it is not a non-Abelian origin of the gap.

There is a useful exact all-function variance identity behind the distinction. For each B let O_B=sigma(U outside B), C_B=sigma(V, U outside B). Then O_B subset C_B and
    D_n(f)=D_n^cent(f)
          + n^(-4) sum_B ||E[f|C_B]-E[f|O_B]||_2^2.
Both terms are nonnegative, by orthogonal conditional projections. The missing second term is the exact place where quotient changes enter, including their coupling to center-odd functions. It is not equal in general to the block form of E[f|V] on the quotient marginal. Treating them as equal, or assuming a uniform frozen center inequality first, loses the required coupled response. The formula is standard total variance, not a new gap estimate.

A possible next step is a coupled decomposition using updates of V and the signs in the same block, or focusing on the original local-cyclic observable class with an explicit quantum bridge, instead of requiring a uniform conditional mixing constant for all sign fibres. Center variables may be useful for spin-foam/representation reorganizations, but this negative result supplies no positive collective BP. Do not iterate center-only barrier estimates as progress on the mass gap. BP-03 collective, BP-04 through BP-07, original BP and the six historical continuum gates remain open.

## 6. Literature and diagnostics

The SO(3) x Z2 decomposition and the global periodic constraints are established, e.g. A. Alexandru and R. W. Haymaker, Vortices in SO(3) x Z(2) simulations, arXiv:hep-lat/0009012, and Vortices and monopole distributions in Z(2) x SO(3) lattice gauge theory, Nucl. Phys. B Proc. Suppl. 94 (2001), 543-545, DOI 10.1016/S0920-5632(01)00862-3. Low-temperature topological ground-state degeneracy of Z2 gauge theory is classical; see Yokomizo, Teotonio-Sobrinho and Barata, Phys. Rev. D 75, 125009 (2007), DOI 10.1103/PhysRevD.75.125009. Public abstracts/indexed excerpts consulted, not a full priority audit. No originality claim for the quotient decomposition, low-temperature expansion, topological obstruction, or elementary total variance. Candidate technical negative increment: the explicit tuned block constant (2), and its actual gauge-invariant L2 residual realization (3) with positive-probability localization and precise distinction from full-block energy. Independent proof review and exact prior-art comparison remain open.

JS diagnostics: 150740 parity, incidence and parallel-loop existence checks at N=4,8,12, and numerical check of the exponent at t=.95. These test geometry and scalar arithmetic, not simulation of the original measure or estimation of typical quotient fields. No executable files changed or full repository suite run. Archive full candidate negative derivation in ORIGINAL-PROOFS.md. No numbered continuum milestone or gate closure.


---

# BP-03 — local neutral sector and quantitative quotient recovery

Baseline 5a063a06c630a53e0042de97827259fb2170174a, 2026-12-09. Follow BP-03-CENTER-FIBRE-OBSTRUCTION.md. The global center-odd counterexample in that note does not automatically obstruct local center-neutral probes. Here we prove a recovery estimate on the actual original Wilson measure for regular local observables given only the local SO(3) links, and quantify its error in the original normalized block form. This does not give a collective block gap, nor recovery of arbitrary normalized L2 functions at fixed physical support.

## 1. Setting and exact local identification

Use the original periodic four-dimensional isotropic SU(2) Wilson law mu on side N divisible by four, beta>=8. Assume the PROOF-18/19 entropy parameter B=1+(6+2/N^4)log 2+log(beta/8)/N is bounded by B0. This holds on the logarithmically tuned sequence. Inherit the single-face bad-defect bound of PROOF-19 section 3, at defect threshold d=1:

    mu(Re U_p<=0) <= exp[-(7 beta/8-96 B)_+]
                     <= exp(96 B0-7 beta/8).                 (1)

The last upper may exceed one. The single-face use of the ceiling in PROOF-19 is important: no extra factor 1/4 is needed. No independent proof of the inherited reflection-positive estimates is claimed.

Let C be an embedded closed coordinate cube with R unit steps in each direction, 1<=R<N; its vertex coordinates are 0,...,R in a coordinate lift, and we use only edges and elementary faces internal to that open-boundary cubical complex (no seam identifications within the complex). To avoid ambiguity at R=N-1 we take R<=N-2. Let V_C=(Ad U_e) for those edges. A local physical observable f is a measurable function of these edges invariant under the original vertex SU(2) gauges. All gauge transformations on the cube extend to the periodic lattice by arbitrary choices outside the cube.

Write G_C={Re U_p>0 for every internal face p of C}. If two original local link assignments U,U' have identical V_C and both belong to G_C, then U'_e=s_e U_e with signs s_e in Z2. On each face, Re U'_p=(d s)_p Re U_p, so d s=1 on every internal face. A closed sign cochain on the ordinary cube is exact. Explicitly define g_x by multiplying signs along a root-to-x coordinate path. Products do not depend on path because any two such paths differ by elementary square interchanges and cancellation of opposite steps, or by filling their closed difference with elementary faces of the cube. One may use the monotone coordinate paths and commute the last extra step to its proper coordinate position to check each edge. Thus s_e=g_x g_y for e=(x,y); multiplying U by these vertex center gauges produces U'. Consequently f(U)=f(U').

This is local lifting uniqueness for positive traces, not a claim of global flatness. The same proof shows that for arbitrary local fields, the pair consisting of V_C and the signs of all local plaquette traces determines every local gauge-invariant observable, up to measure-zero zero traces. Indeed equality of trace signs suffices for d s=1. The zero-trace events have zero measure by conditioning on any one face edge and using its absolutely continuous tilted Haar law. The local sign data are necessary in general; no assumption that all quotient configurations admit all-positive lifts is made.

Every gauge-invariant observable supported in C is also center-neutral under global closed Z2 link multiplications: their restriction to C is exact, regardless of curvature. Thus the previous nonlocal center-odd winding witness cannot be realized by these functions. This is the familiar local/topological distinction of center symmetry.

## 2. Actual Wilson recovery bound

There are exactly M_R=6 R^2 (R+1)^2 internal elementary faces, at most 24 R^4 for R>=1. Let p_C=mu(G_C^c). A union bound using (1) gives

    p_C <= min(1,M_R exp(96 B0-7 beta/8)).              (2)

Define the local quotient proxy g=E_mu[f|V_C]. This is a local gauge-invariant function of the quotient links: joint gauge invariance gives equivariance of conditional expectations, and averaging a representative over the compact vertex gauge group gives an invariant representative if necessary. The law of V_C need not be a Wilson SO(3) law or have any simple density.

Disintegrate the actual local U_C law over V_C, and sample X,X' conditionally independently given this quotient. Each has the original local marginal. By the conditional variance identity for real or complex functions,

    ||f-g||_2^2 = (1/2) E |f(X)-f(X')|^2.

On the event that both belong to G_C the difference is zero by section 1. The complementary event has probability <=2p_C, with no conditional independence of plaquettes assumed. For bounded f this proves

    ||f-g||_2^2 <=4 ||f||_infty^2 p_C
                <=96 exp(96 B0) ||f||_infty^2 R^4 exp(-7 beta/8).  (3)

More generally for p>2, Holder and Minkowski give

    ||f-g||_2 <= sqrt(2) ||f||_p min(1,2p_C)^(1/2-1/p).  (4)

Also E g=E f and ||g||_p<=||f||_p. These bounds require a control on the observable norms. They are unconditional estimates for the actual original Wilson law, including its nontrivial center constraints; they do not impose an arbitrary fixed exterior alignment or assert a uniform conditional probability of G_C.

For beta=(kappa+o(1))log N, kappa=11/(3 pi^2), and R=O(N^alpha), (2) tends to zero if

    alpha < 7 kappa/32 = 77/(96 pi^2) = approximately 0.081268.

For a fixed p>2 and bounded Lp family, (4) then gives vanishing L2 recovery error. This is a lattice-mesoscopic region that shrinks in physical size on the usual tuning. In particular no recovery statement for R proportional to N follows. If observable norms grow, their growth must be charged explicitly to (3) or (4).

## 3. Stability of the original block form under local recovery

Let D_n(h)=n^(-4) sum_B ||(I-E_B)h||_2^2 be the original normalized translated n-cube form, where E_B conditions on all original links outside B, using the positive-link-base membership. This notation does NOT refer to a quotient-only sampler.

Both f and g depend only on links within C. Therefore h=f-g is measurable in the exterior for every block whose positive-link bases do not intersect those of C. The number of potentially intersecting translated blocks is at most min(N,n+R)^4: in each coordinate the bases of C lie in an interval of R+1 consecutive vertices, and an n-position cyclic interval can intersect it for at most min(N,n+R) translations. Counting all vertices rather than actual edges only increases this bound. Since each I-E_B is an orthogonal projection,

    D_n(f-g) <= (1+R/n)^4 ||f-g||_2^2.

The square root of D_n is the norm of the direct-sum linear map h -> (n^(-2)(I-E_B)h)_B, so the triangle inequality gives

    |sqrt(D_n(f))-sqrt(D_n(g))|
        <= (1+R/n)^2 ||f-g||_2.                      (5)

The orthogonal projection identity also gives

    Var(f)=Var(g)+||f-g||_2^2.                       (6)

In particular, for centered unit L2 probes with a bounded Lp norm, a support side R<=C n and R in the mesoscopic regime above, both their variance and square-root block energy are approximated by those of their local quotient proxy. No sum over all N^4 blocks is lost in the error. This is a positive local observation comparison, but not a lower bound on D_n(g).

Caution: if one defines the natural quotient-only block form D_n^V(g)=n^(-4) sum_B E Var(g|V outside B) for a function of V, the original outside-U sigma algebra contains outside-V. Thus D_n(g)<=D_n^V(g), not the direction that would lift a lower Poincare bound for the quotient marginal to the original form. The exact difference consists of the squared norms of the differences of those two conditional means. Control of that difference would require an actual comparison of conditional laws. It is not furnished by (3), which is local and involves the observable rather than the entire exterior. In particular replacing the coupled dynamics by the marginal SO(3) sampler at this stage is unjustified.

## 4. Why the norm condition cannot be dropped even in the local neutral sector

Fix one elementary plaquette p inside C and put X=sgn(Re U_p), ignoring its measure-zero zeros. Define the local centered residual f_0=X-E[X|V_C]. This is invariant under vertex gauges and global closed center flips. It has strictly positive variance at every finite N,beta. Indeed at each quotient configuration outside a null set there is positive conditional probability for each sign assignment on the cube, since the finite Wilson marginal density on the local link product relative to Haar is everywhere strictly positive (integrate the strictly positive continuous global density), and Haar disintegrates into equiprobable lifts. Flipping one edge of p while holding the quotient fixed changes X, so neither value has conditional probability zero. Therefore E Var(X|V_C)>0.

After dividing by ||f_0||_2, this is a local unit-variance physical function with E[f_0|V_C]=0. Its relative quotient recovery error is exactly one, independent of beta. There is no contradiction with (3)-(4): its normalized Lp norms need not stay bounded as beta grows. Thus one cannot obtain an all-function relative variance approximation by simply deleting the discrete center information, even after excluding winding observables. This counterexample concerns local recovery, not slow dynamics or failure of BP. It also shows why the proposed all-function multilevel closure cannot follow from a mere absolute estimate of rare defects.

## 5. Decision and next acceptance condition

We have separated the global center-odd witness from local neutral observables and obtained a quantitative original-measure mesoscopic recovery and block-energy comparison for regular probes. The center/quotient decomposition is standard, and this result also has no distinctly non-Abelian gap-generating content: a corresponding central lifting argument works for suitable Abelian covering groups. It is an auxiliary reduction, not a passage of the strengthened U(1) mass-gap filter. The remaining targets are a coupled comparison of the actual block conditional means, recovery or a different treatment of rare normalized functions, a block-scale estimate with a genuinely non-Abelian ingredient, and control at fixed physical support. None is proved. We must not treat a small absolute probability of bad plaquettes as a uniform functional inequality. Nor can an independently established lower bound for the SO(3) marginal block form be substituted for an original Wilson BP without the missing direction of comparison.

BP-03 collective, BP-04 through BP-07 and all six historical continuum gates remain open. Do not iterate local center estimates as main-proof progress. A useful next test is a coupled SU(2) block variance mechanism on the original conditional kernel, retaining the non-Abelian variables and covering the actual slow physical sector.

## 6. Prior art and diagnostics

The quotient/plaquette-sign description is established, e.g. Alexandru and Haymaker, Vortices in SO(3) x Z(2) simulations, arXiv:hep-lat/0009012, and Vortices and monopole distributions in Z(2) x SO(3) lattice gauge theory, arXiv:hep-lat/0009013. The public abstracts were checked on 2026-12-09; no complete specialist comparison was made. Local cochain exactness and conditional variance identities are elementary. Candidate technical increment is the actual-Wilson local recovery and original block-form stability (3)-(6), with explicit tuned support restriction and the normalized neutral counterexample. No claim of scientific novelty or independent correctness review.

Diagnostics in JS: 79,768 cochain reconstruction and face incidence checks at R=1,2,3,4,6,8 using exact sign coboundaries; 1,984 cyclic interval intersection counts at N=4,8,12,16,24,32; scalar computation of the exponent 77/(96 pi^2). These are geometry/arithmetic checks only, not a proof review, Wilson simulation, or full repository suite. No executable files changed. Preserve the candidate technical result and limitation in ORIGINAL-PROOFS.md without incrementing the continuum progress ledger.


---

# BP-03 — sharp overlapping-slab Gaussian control and conditional physical angle

Baseline f51b7b573e59fef23b879f936b083495794d5ba2, 2026-12-09. Follow BP-03-LOCAL-QUOTIENT-RECOVERY.md. Complete the interrupted overlapping-block calculation. We prove sharp-order two-slab gap estimates including the free color-singlet sector and specify the conditional maximal-correlation estimate needed for an interacting all-function argument. The latter is not proved for the original SU(2) Wilson law. This is a control calculation and a conditional reduction, not a physical mass-gap advance.

## 1. Statement

Use the zero-flux noncompact Gaussian curvature law on H=im d of BP-01-02-GAUSSIAN-CONTROL.md, with its quotient-exterior conditioning on link bases. Rescale curvature to standard Gaussian in H. Take N even, N>=8, and integer 1<=s<=floor(N/4). Write j=x_1 in 0,...,N-1. Let A include all positive links with j in [0,N/2+s), and B include those with j in [N/2,N) union [0,s). Both extend through all three transverse coordinates. Their union is the full torus and their overlap consists of two slabs of width s.

Let E_A,E_B denote conditional expectations on the corresponding exteriors, and let
    D_pair(f)=||f-E_A f||_2^2+||f-E_B f||_2^2.
This two-update normalization is intentional. For the translated-cube BP normalization see BP-01-02. Let omega_pair denote the infimum of D_pair(f)/Var(f) over nonconstant Gaussian L2 functions. Then
    (s+1)/(20 N) <= omega_pair <= 4(s+1)/N.          (1)
For three independent curvature colors the globally SO(3)-invariant sector has gap between omega_pair and 2 omega_pair. These are statements about the specified Gaussian control, not compact Wilson SU(2).

## 2. Lower: a stable decomposition with energy localized on the overlap

For F in H choose its minimum Euclidean norm potential a satisfying da=F (a perpendicular to ker d). Fourier diagonalization, as in BP-01-02, gives
    ||a||^2 <= N^2/16 ||F||^2,
    sum_i ||partial_i a||^2=||F||^2.
Here partial_i are forward periodic differences, and the zero Fourier mode of a is removed. Regard a as a function of j with values in the Hilbert space of the other coordinates and four edge components. At some j0 its squared slice norm is at most ||a||^2/N. Telescoping along the cycle and Cauchy-Schwarz imply
    max_j ||a(j)||^2 <= 2||a||^2/N + 2N||partial_1 a||^2
                      <= (17/8) N ||F||^2.         (2)
No pointwise-in-transverse-coordinate bound is claimed.

Define chi(j)=(j+1)/(s+1) for 0<=j<s, chi=1 for s<=j<N/2, chi=1-(j-N/2+1)/(s+1) for N/2<=j<N/2+s, and chi=0 otherwise. Its support is in A and the support of 1-chi is in B. There are exactly 2(s+1) nonzero forward differences (including seams), each of absolute value 1/(s+1). Split a=chi a+(1-chi)a, and F=F_A+F_B by applying d. These two curvatures lie in H_A=d L_A and H_B=d L_B.

The product rule for a positive 1i face is
    d(chi a)_(1i)(x)=chi(j) F_(1i)(x)
                      +[chi(j+1)-chi(j)] a_i(x+e_1).
Other face orientations have only the first term. For 1-chi the extra term has opposite sign. Squaring with |u+v|^2<=2|u|^2+2|v|^2, using chi^2+(1-chi)^2<=1 and (2), gives
    ||F_A||^2+||F_B||^2
        <= 2||F||^2+4 sum_j |partial_1 chi(j)|^2 ||a(j+1)||^2
        <= (2+17 N/(s+1)) ||F||^2
        <= 20 N/(s+1) ||F||^2.
If P_A,P_B project onto H_A,H_B in H, orthogonality and Cauchy-Schwarz applied to <F,F_A+F_B> yield
    ||P_A F||^2+||P_B F||^2 >= (s+1)/(20 N) ||F||^2.
As in BP-01-02, the first-chaos Dirichlet operator is P_A+P_B. On positive Gaussian chaos k the exterior projections are Q_A^(tensor k),Q_B^(tensor k), with Q_i=I-P_i. Since I-Q_i^(tensor k)>=P_i tensor I^(tensor(k-1)), the same lower holds on every centered Gaussian L2 function. Conversely first chaos attains the minimal eigenvalue of P_A+P_B. This proves the lower in (1).

## 3. Upper: two exterior fluxes with large negative covariance

Set l=N/2-s-1>0. Choose the 12-face cochain e_A whose only nonzero component is 1 on bases j=N/2+s,...,N-2 (all transverse coordinates), and e_B with the corresponding component on j=s,...,N/2-2. Every boundary edge of these respective faces has its base outside A or outside B, because both j and j+1 lie in that exterior interval. Thus <e_A,da>=0 for any a supported in A, and similarly for B. Their projections h_A,h_B onto H lie in H_A-perpendicular and H_B-perpendicular respectively.

For a face cochain depending only on j in component 12, projection onto H just subtracts the mean in j. Indeed all zero-mean arrays in that component are forward differences of periodic direction-2 potentials depending only on j, while the constant component is orthogonal to im d. Therefore h_A and h_B are the corresponding disjoint interval indicators minus l/N, with
    ||h_A||^2=||h_B||^2=N^3 l (1-l/N),
    <h_A,h_B>=-N^3 l^2/N.
Normalize h_A,h_B to unit vectors u,v; their correlation is -r=-l/(N-l). On h=(u-v)/sqrt(2+2r) the sum of exterior projection quadratic forms is at least
    ||Q_A h||^2+||Q_B h||^2 >= |<u,h>|^2+|<v,h>|^2=1+r.
Hence the first-chaos quotient of P_A+P_B is at most 1-r=2(s+1)/(N/2+s+1)<=4(s+1)/N. Together with section 2 this proves (1).

For three independent colors the unrestricted gap is unchanged (the first-chaos operator is the direct sum of three copies). If h is a unit minimizing first-chaos vector, the centered unit-variance singlet sum_a(X_a^2-1)/sqrt(6), with X_a=<h,F^a>, has conditional variance for update i equal to 2 p_i-p_i^2, p_i=||P_i h||^2. This is the identity proved in BP-01-02. Thus its pair quotient is at most twice omega_pair. Restriction to singlets cannot decrease the gap. This proves the asserted singlet bounds.

In particular overlap s proportional to N gives a nonvanishing two-slab gap even though the translated fixed-physical-size cube gap vanishes as the physical volume grows. Thin relative overlap makes the pair gap vanish linearly. One successful macroscopic subdivision is not evidence of mass generation. The proof does not identify this periodic pair geometry with a particular recursive cube decomposition under arbitrary boundary conditions.

## 4. Exact conditional two-block comparison for the original Wilson measure

Now use the actual finite periodic SU(2) Wilson probability mu, with no Gaussian replacement. For arbitrary deterministic link sets A,B put C=A union B and write E_D for conditional expectation given U outside D. Let P=E_C, Q_A=E_A, Q_B=E_B. All are orthogonal L2 projections, and P is nested in Q_A,Q_B. At finite beta the strictly positive continuous Wilson density is equivalent to product Haar. The intersection of the two exterior measurable subspaces equals the exterior-C subspace modulo null sets: for product Haar this follows by integrating the independent exclusive coordinates, and equivalence transfers the equality. Thus ran Q_A intersect ran Q_B=ran P. The same intersection equality holds on the gauge-invariant subspace, which is preserved by these projections because the exterior link observations are gauge equivariant.

On the centered relative subspace ker P define the cosine
    r=||(Q_A-P)(Q_B-P)||.
One may take the operator norm restricted to globally gauge-invariant L2, or use the stronger raw norm. If r<1, the elementary two-projection bound yields for every function in the chosen space
    (1-r) ||f-P f||^2
         <= ||f-Q_A f||^2+||f-Q_B f||^2.             (3)
For a direct proof on ker P, for u in ran(Q_A-P), v in ran(Q_B-P) one has |<u,v>|<=r||u||||v||. The map (u,v)->u+v from their Hilbert direct sum consequently has norm squared <=1+r. Its adjoint is the pair of projections, so their sum has operator upper <=1+r. Subtract from 2I and apply to f-Pf. No independence of the actual block interiors or small-field hypothesis is invoked.

In raw L2 the norm r is precisely the essential supremum over exterior-C data z of the conditional maximal correlation between the two exclusive link sets A minus B and B minus A after integrating A intersect B. To justify this, disintegrate mu over z. Relative exterior projections act fiberwise as the conditional expectations onto functions of the respective exclusive variables with the conditional constants removed. Each conditional measure has a positive density relative to product Haar, obtained by normalizing the actual finite Wilson factors with the exterior fixed. For the upper norm use the pointwise bound on each centered fiber and integrate. For the reverse equality use countable dense collections of bounded continuous functions of the exclusive variables (compact metrizable product group). Subtract their conditional means, normalize by conditional norms when nonzero, and localize the resulting pair of functions on the measurable sets of exterior data where their correlation exceeds a chosen threshold. Density and a countable union show that these witnesses attain the essential supremum arbitrarily closely. This is a statement on raw L2. The physical norm may be smaller: arbitrary witnesses selected in a fixed exterior need not be gauge invariant. We do not equate the raw essential supremum with the restricted physical one.

Even on physical L2, localization by a gauge-invariant exterior event commutes with both updates. Thus if a physical witness has a poor conditional ratio on a positive-probability invariant exterior event, its normalized localization has the same poor ratio, regardless of the probability of the event. A typical-exterior bound alone is not an all-function estimate. This does not construct an interacting bad-exterior witness for (3).

## 5. Recursive budget and the actual open step

Inequality (3) is a useful exact all-function conditional comparison, but is standard projection geometry. If a parent conditional variance is recursively bounded by the sum of two child variances via (3), a depth-k binary refinement gives a coefficient at most the product of the inverse factors (1-r_j) along its levels, bounding each level by its worst factor. This elementary iteration follows by substitution; geometric multiplicity/normalization of overlapping leaves is a separate cost. A sufficient way to prevent divergence of the angle factor is a bound sum_j r_j<infinity with sup_j r_j<1, since -log(1-r_j)<=r_j/(1-sup_j r_j). A constant r_j<1 at every level is not enough for this product argument. The Gaussian control (1) shows directly that a one-level bounded gap at proportional overlap is compatible with a vanishing final cube gap. One must not assume a summable physical angle bound merely from the existence of the individual pair gaps.

The actual missing input is a quantitative estimate of the conditional correlation of the exclusive physical data after integrating the intervening overlap in the interacting Wilson law, at the relevant physical scales and with a justified cumulative comparison. No such estimate has been obtained here. In particular neither an auxiliary frozen adjoint Laplacian nor the local commutator dictionary supplies it. We have not proved any new collective interacting SU(2) inequality or closed BP-03, BP-04 through BP-07, or any of the historical six continuum gates. Keep the Gaussian calculation as a strengthened filter, not evidence for the desired mass gap. Next target: an original-measure non-Abelian mechanism that bounds the physical angle beyond this Gaussian benchmark, rather than a further reformulation of (3).

## 6. Prior art and diagnostics

Two-projection geometry and Friedrichs angles are classical; see A. Bottcher and I. M. Spitkovsky, A gentle guide to the basics of two projections theory, Linear Algebra Appl. 432 (2010), 1412-1459, especially Example 3.10 (public indexed excerpt inspected). Gaussian Gibbs sampler gap and additive Schwarz stable decomposition are established tools, as in BP-01-02. No originality claim is made for (3), maximal correlation, or recursive substitution. The explicit two-sided discrete curvature-slab estimate and singlet version are archived as auxiliary candidate control calculations with priority and independent correctness review open. No exhaustive literature search or independent verification.

JS diagnostics: 5636 coordinate support and ramp checks over N=8,12,16,24,32,64,128 and all 1<=s<=floor(N/4); also the two disjoint indicator correlation and upper-bound constants at each pair. The measured ratio of 1-r to (s+1)/N lay between 2.2857 and 3.8788. These test the explicit scalar ingredients, not the full multidimensional spectrum, an actual Wilson ensemble or independent proof verification. No executable files changed or full repository suite run. Archive the candidate control, not a new numbered continuum milestone.


---

# BP-03 — non-Abelian anchor density on the full block low-energy space

Baseline a8b28539c8374cce5597d40e1317433f358d488a, 2026-12-09. Follow BP-03-OVERLAPPING-BLOCK-ANGLE-FILTER.md. We have not proved the interacting conditional angle across a physical overlap. Instead we address a concrete prerequisite of a typical-field argument: excluding concentration of arbitrary low-block-energy physical functions on configurations lacking the natural-scale noncommuting plaquette fluctuations. We transfer the inherited exact tilted-Haar small-ball estimate of PROOF-242 to the actual four-dimensional Wilson block form. We also show that the particular rare localized center-fibre witness constructed earlier has LARGE full coupled block energy. This is an all-function estimate for specified events, not a collective gap theorem.

## 1. Original measure and block conventions

Use the original isotropic periodic SU(2) Wilson law mu on side N divisible by four, N>=4, beta>=0, with weight proportional to exp(beta sum_p Re U_p) relative to product Haar. Positive links are indexed by their base and direction. An update cube B of side b consists of the links with bases in a translated half-open b^4 vertex cube, including all four directions. Define
    E_B f = E_mu[f | U outside B],
    D_n(f) = n^(-4) sum_(translated n-cubes C) ||f-E_C f||_2^2.
This is the actual full conditional SU(2) update, not a frozen quotient or auxiliary color sampler. All estimates below hold on raw L2 and hence also on the physical gauge-invariant subspace, which the forms and event multiplications preserve. No uniform bound on the physical angle or assumption of the desired BP is used.

## 2. Conditional natural-scale noncommuting pair events

Put M=1+6 beta. The inherited PROOF-242.md section 2 proves for every tilted Haar quaternion with field length <=6 beta and every real two-plane E in R^4,
    Pr(|Proj_E q|<=a) <= min(1,1200 M a^2).
We explicitly reuse this result, rather than claim a new tilted-distribution theorem. Its proof uses the disk projection density and elementary circle integral bounds. It holds for arbitrary orientations of the external field, including frustrated fields, and needs independent review as part of the inherited derivation.

Choose a root o and the two positive based plaquette holonomies A_o and B_o in planes (1,2) and (1,3). Leave free the positive direction-1 links at o+e_2 and o+e_3 respectively. They are distinct parallel edges whose transverse displacement is e_2-e_3; they share no original elementary face. Each anchor contains exactly its own private edge and no other private edge. With all remaining original links fixed, both holonomies are therefore independent tilted Haar quaternions with fields of magnitude <=6 beta (left/right multiplication and inversion are orthogonal transformations). This is an exact conditional property of the original 4D Gibbs density, without a ground-state window or independence approximation.

Let u=Im A_o, v=Im B_o. Define the invariant noncommutativity amplitude
    J_o=M |u cross v|=(M/2)|A_o B_o-B_o A_o|.
For t>0, the event J_o<=t implies either |u|<=sqrt(t/M) or the norm of the projection of v onto the imaginary plane perpendicular to u is <=sqrt(t/M). Bound the first event by projection of u onto any fixed imaginary two-plane; condition on u for the second and use the exact independence of the second quaternion. The inherited projection estimate gives
    Pr(J_o<=t | all nonprivate links) <= min(1,2400 t).       (1)
At u=0 the first event already covers the exceptional case. This uses the natural product scale M^(-1), rather than the older full-Haar-density estimate at scale M^(-3/2). No uniform lower on an individual holonomy angle is assumed. The projection lemma and the noncommutativity identity are not new; the use of (1) for the actual four-dimensional block low-energy space below is the intended increment.

## 3. Uniform probability of a whole anchor-poor block

Fix a translated b-cube B, 4<=b<=N. In its coordinate lift put roots at offsets (4i_1,...,4i_4), i_j=0,...,floor(b/4)-1. There are k=floor(b/4)^4 roots. The anchors are internal to the cube, including all their private link bases. Distinct roots differ by at least four periodically in some coordinate; the private parallel edges at different roots cannot share a face, and no selected anchor contains another root's private link. Thus reveal all original links except the 2k private links. Given them, all free quaternions and in particular the root pairs are independent tilted Haar. This statement remains true at b=N with the periodic seam, because the first and last selected roots in each coordinate are at least four steps apart across the seam.

Fix t0=1/38400. By (1) the probability of J_o<=t0 at any root is at most 1/16 at every revealed exterior. Call D_B the event that at least ceil(k/2) roots in this prescribed collection have J_o<=t0. A union bound over subsets of roots and conditional product independence give
    Pr(D_B | all nonprivate links)
       <= 2^k (1/16)^(ceil(k/2)) <= 2^(-k)=:p_b.
Since the revealed variables include the exterior of B, conditional averaging gives the actual uniform bound
    E_B 1_(D_B) <= p_b.                              (2)
In particular it holds conditional on the exterior of every larger cube C containing B in link bases. No independence of markers on different translated blocks, or of unconditioned plaquettes, is asserted. The event is gauge invariant and center-neutral because the two based holonomies transform by a common conjugation and are contractible. In U(1) the genuine group commutator is identically zero, so (1)-(2) cannot hold with a positive threshold in that theory.

## 4. All-function event-weight bounds from the original full block form

For any f in L2(mu), real or complex, and every C containing B, equation (2) gives
    ||1_(D_B) E_C f||_2^2
       = E[ |E_C f|^2 E_C 1_(D_B)] <= p_b ||E_C f||_2^2.
The triangle inequality and projection contraction therefore imply
    ||1_(D_B) f||_2 <= sqrt(p_b)||f||_2+||f-E_C f||_2.
For b<=n<=N there are at least (n-b+1)^4 translated n-cubes containing B: take each coordinate start from the b-cube start minus 0,...,n-b. Periodicity gives distinct starts, even at n=N, and the inclusion remains valid. Average the last estimate over those C and use Cauchy-Schwarz, with the original normalization of D_n, to obtain
    ||1_(D_B) f||_2
       <= sqrt(p_b)||f||_2 + [n/(n-b+1)]^2 sqrt(D_n(f)).     (3)
For n>=2b the bracket squared is at most 4. The estimate requires no upper Lp or sup-norm assumption on f, unlike the local quotient-recovery estimate. It is an absolute event-weight bound with a full-block energy correction.

For a second, collective version take D_C of section 3 for each translated n-cube, n>=4, and define the random fraction
    a(U)=N^(-4) sum_C 1_(D_C)(U),   0<=a<=1.
Use the triangle inequality in the direct sum of the N^4 L2 spaces with normalized counting measure on the cubes, and (2) at each C, to get
    (E_mu[a |f|^2])^(1/2)
        <= sqrt(p_n)||f||_2 + (n/N)^2 sqrt(D_n(f)).         (4)
Here the left side means the square root of the expectation of the product a(U)|f(U)|^2, not a conditional expectation. No union bound over all cubes appears. As a result any f supported on {a>=eta}, eta>p_n, satisfies
    D_n(f) >= (N/n)^4 (sqrt(eta)-sqrt(p_n))^2 ||f||_2^2.
This is a genuine lower for ALL such original-measure functions.

One may express (3)-(4) in spectral terms. At each finite volume the normalized block generator L_n=n^(-4) sum_C (I-E_C) is a bounded positive selfadjoint operator, with form D_n, preserving the invariant sector. For its spectral projection P_epsilon=1_[0,epsilon](L_n), (3) implies
    ||1_(D_B) P_epsilon||^2
         <= min(1,(sqrt(p_b)+4 sqrt(epsilon))^2) for n>=2b.
Similarly (4) and Markov's inequality give
    ||1_(a>=eta) P_epsilon||^2
         <= min(1, (sqrt(p_n)+(n/N)^2 sqrt(epsilon))^2/eta).
These include the constants and the entire low-energy subspace; they are not statements about a guessed individual eigenfunction or a finite family of probes. This is a block-generator band, NOT the quantum physical transfer band of the earlier stationary-path proofs. No relation between the two bands is assumed. The bounds show that hypothetical slow block modes cannot be concentrated on the specified locally near-commuting sets at natural scale. They do not prove that the slow modes do not exist.

## 5. The previous frozen-center rare witness is not slow for full blocks

Recall the actual quotient event A of BP-03-CENTER-FIBRE-OBSTRUCTION.md section 4. It was the gauge saturation of the quotient fields admitting lifts of all links within delta=min((1-t)/16,1/(8N)) of I, with fixed t=.95. Its probability is positive at every finite volume. The earlier witness f=1_A sign(Re U_wind) has vanishing conditional mean given the full quotient and small FROZEN-center block energy on logarithmic tuning.

On A, every original plaquette is a conjugate of one of the chosen lift products up to a center sign. Its imaginary norm is at most the chord distance of that lift product from I, hence at most 4 delta<=1/(2N), by the telescoping unit-quaternion product inequality. In particular every anchor pair satisfies
    J_o <= M/(4 N^2).
Along beta=O(log N) this is <=t0 for all sufficiently large N. Thus A is contained in D_C for EVERY translated n-cube C with n>=4. By (2), E_C 1_A<=p_n at every C, uniformly conditional on its exterior.

For every f supported on A, conditional Cauchy-Schwarz gives
    |E_C f|^2=|E_C(1_A f)|^2
        <= E_C 1_A E_C |f|^2,
so ||E_C f||_2^2<=p_n ||f||_2^2. By orthogonality the stronger support-specific estimate is therefore
    D_n(f) >= (N/n)^4 (1-p_n) ||f||_2^2.             (5)
In particular for the centered earlier winding witness the full block Rayleigh quotient is at least (N/n)^4(1-p_n), despite the small frozen-center quotient. This proves that the PARTICULAR localized counterexample is cured by coupled updates, without assuming the quotient event is typical or introducing a lower bound on its probability. It neither proves that all center-odd functions have a gap nor eliminates other topological slow functions. The construction was already nonlocal; the new estimate addresses its full block energy, not its quantum transfer energy.

## 6. Research decision and limitations

Equations (2)-(5) are actual original-Wilson bounds at logarithmic tuning, and (3)-(5) cover arbitrary normalized L2 functions in their stated event/energy sense. They provide a tool for checking exceptional configurations and resolve the status of the earlier particular center-localized witness under full updates. They do not bound conditional maximal correlation between the exclusive fields of the overlapping-block decomposition. In particular the event that noncommuting anchors are present does not imply a positive collective gap, or even a good conditional angle, and the bounds on state weights are not relative bounds on an arbitrarily small conditional energy concentrated at bad exteriors. A proof of an angle estimate on good events and a compatible all-function exceptional-energy estimate, or another truly collective mechanism, is still needed. The free three-color Gaussian comparison also has nonparallel local curvature vectors; the present theorem's genuine group commutator is absent in U(1), but that alone does not pass the stronger massless-singlet sufficiency filter. Microscopic noncommutativity does not by itself prove a finite physical mass.

Do not infer a uniform bound for the full physical block gap, or assert BP-03 collective completion, BP-04, or any of the six historical continuum gates. No mass gap. This result is an incremental event-control tool rather than the requested final non-Abelian mechanism.

## 7. Literature, diagnostics, handoff

The tilted Haar law is the von Mises–Fisher distribution (general density and normalization: https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.vonmises_fisher.html ; related general spherical density treatment https://pmc.ncbi.nlm.nih.gov/articles/PMC7514149/ ; inspected web excerpts). The actual projection bound is inherited from PROOF-242.md section 2, its natural-scale determinant conditioning from that same proof, and the pair private-link geometry is related to FROZEN-COVARIANT-DIFFUSION.md. The new derivation applies those ingredients to the full 4D block form; it is not a new projection theorem or a new general spectral compression technique. Conditional Cauchy-Schwarz, union counting and orthogonal projection are standard. No exhaustive novelty audit or independent correctness review.

Diagnostics in JS: 26,477,568 face-incidence checks and 11,666 anchor checks for representative cube sizes on N=4,8,12,16,24,32; 1,088 cyclic interval containment checks; 128 binomial-tail comparisons for k=1,...,128. All passed. These are geometry/scalar checks only, not a numerical Wilson integration, computation of block spectrum, or independent analytic proof verification. No executable files changed or full repository suite run. Preserve this derivation as a candidate technical increment in ORIGINAL-PROOFS.md with priority/review open; no numbered continuum milestone.


---

# BP-03 — relative exceptional block energy from commuting separated updates

Baseline 0f63c5e709ca3d16d10ea9bca12ec1d7621684d5, 2026-12-09. Follow BP-03-LOW-BLOCK-ENERGY-NONABELIAN-ANCHORS.md. The previous note controlled the weight of anchor-poor events for low-energy functions, but a small weight of f does not bound the fraction of its Dirichlet energy on such events. Here we obtain a relative estimate for the actual original block energy on configurations with a positive fraction of anchor-poor blocks, including spatially varying neighborhoods of the updated block. The estimate uses commuting separated conditional expectations and the square of the full block generator. It does not control exceptional energy at an immediately adjacent single boundary, prove the interacting conditional angle, or establish BP.

## 1. Setting

Use the original periodic four-dimensional SU(2) Wilson law mu on side N divisible by four, beta>=0. Let 4<=n<=N. For each translated half-open n^4 cube C of positive link bases set
    E_C=E_mu[ . | original links outside C],
    Q_C=I-E_C,
    L_n=n^(-4) sum_C Q_C,
    D_n(f)=<f,L_n f>=n^(-4) sum_C ||Q_C f||_2^2.
All these operators act in actual L2(mu), not a gauge-fixed or Gaussian reference model. Gauge-invariant functions form a reducing subspace. The operator is bounded and nonnegative at each finite volume; we make no assumption on a positive lower bound for its nonzero spectrum.

For each translated n-cube R define D_R as the anchor-poor event in BP-03-LOW-BLOCK-ENERGY-NONABELIAN-ANCHORS.md section 3: at least half the separated based plaquette pairs have the scaled imaginary cross-product norm <=1/38400. Inherit the actual uniform conditional estimate
    E_R 1_(D_R) <= p_n=2^(-floor(n/4)^4).
The event is measurable in the block, gauge invariant and center-neutral. The small-ball proof is inherited, not repeated. The general estimate below works equally for any events with this conditional bound. In particular it does not depend on unconditional independence of markers on different cubes.

## 2. Separated updates commute exactly

Call two cubes C,R separated when the infinity-metric distance of their positive-link base sets is greater than one, with periodic distances. This sufficient condition ensures their link sets are disjoint and no original plaquette has links in both sets: the bases of all links of a single plaquette lie within one unit in every coordinate.

Conditional on all links outside C union R, the original finite Wilson Gibbs density factors into the two normalized conditional densities on C and R. Each plaquette factor depends on at most one of the two sets, the product Haar measure factors, and all factors are strictly positive. Consequently E_C E_R=E_R E_C=E_(C union R), by integrating the independent conditional variables in either order. Thus Q_C,Q_R commute. For every f,
    ||Q_R Q_C f||^2 = <Q_C f,Q_R f> >=0             (1)
on separated pairs. For complex f the right side is real by the commuting orthogonal projection identity. We use this conditional factorization only for separated blocks. It does not assert independence of their marginal laws.

For each C the number of nonseparated R, including C, is at most
    d_n=min(N,2n+1)^4 <=81 n^4.
Indeed the relative start in each cyclic coordinate must lie in an interval of 2n+1 consecutive residues for two n-position intervals to approach within distance one. This count also applies when that interval covers the entire cycle.

Let h_C=Q_C f. The exact ordered double sum of all pairings is
    sum_(C,R) Re <h_C,h_R> = ||sum_C h_C||^2
                         = n^8 ||L_n f||^2.
The sum over nonseparated pairs is bounded below by -d_n sum_C ||h_C||^2, using Re<u,v> >=-(||u||^2+||v||^2)/2 and the symmetric incidence bound. All separated pairings are nonnegative by (1). Hence
    sum_(C,R separated) ||Q_R Q_C f||^2
          <= n^8 ||L_n f||^2 + d_n n^4 D_n(f).      (2)
This is the useful collective gain. An independent Cauchy-Schwarz bound on each separated pair would lose the number of pairs. No spectral gap of L_n is used in (2).

## 3. Relative energy on bad-block neighborhoods

Let W be any nonempty deterministic set of distinct translations on the periodic torus, K=|W|. For each C define a_C(U) = (1/K) sum_(z in W) 1_(D_(C+z))(U). This is the fraction of bad markers among the prescribed neighboring cubes; a_C depends on C, need not be exterior-C measurable, and may include C itself. Define the weighted original energy
    A_W(f)=n^(-4) sum_C integral a_C(U) |Q_C f(U)|^2 dmu(U).
The claim for every f in L2(mu) is
    sqrt(A_W(f)) <= sqrt(p_n D_n(f))
          + sqrt((n^4/K)||L_n f||^2+(2 d_n/K)D_n(f)).  (3)

Proof: for a separated pair (C,R), with R=C+z for z in W, write h_C=E_R h_C+Q_R h_C. The first term satisfies
    ||1_(D_R) E_R h_C||^2
        = E[|E_R h_C|^2 E_R 1_(D_R)] <= p_n ||h_C||^2.
The second term after event multiplication has norm <=||Q_R Q_C f||. For a nonseparated pair use the trivial bound ||1_(D_R) h_C||<=||h_C||, assigning no contribution to the first term. Apply the triangle inequality in the direct sum indexed by (C,z), with counting weight n^(-4)/K. The first term of the squared norm is bounded by p_n D_n(f). The second squared norm is bounded by
    (n^(-4)/K) [sum_(chosen separated pairs) ||Q_R Q_C f||^2
                + sum_(chosen nonseparated pairs) ||h_C||^2].
All chosen separated pairs are distinct and their energies are nonnegative, so enlarge to all such pairs and apply (2). The number of chosen nonseparated pairs for each C is <=d_n, giving (3). This establishes an estimate on the energy density of arbitrary functions, not only on their squared state density.

In particular let P_epsilon=1_[0,epsilon](L_n) on the full raw or invariant space. For f in ran P_epsilon, spectral calculus gives ||L_n f||^2<=epsilon D_n(f). Therefore
    A_W(f) <= [sqrt(p_n)+sqrt((n^4/K)(epsilon+162))]^2 D_n(f).    (4)
It also holds for any individual f satisfying that spectral moment inequality, without a band assumption. The constant 162 comes only from the conservative neighbor count; no improvement of it is asserted as physical progress.

For arbitrary eta>0 let H_C={a_C>=eta}. The weighted exceptional energy then obeys
    n^(-4) sum_C ||1_(H_C) Q_C f||^2
       <= (1/eta)[sqrt(p_n)+sqrt((n^4/K)(epsilon+162))]^2 D_n(f)    (5)
on the band. This is a relative estimate even as D_n(f) tends to zero; in particular constants cause no issue because their energy is zero. It does not assume bounded higher moments of f or of its block differences.

If W is the whole torus then K=N^4 and a_C is the same global bad-block fraction for all C. If W is an m^4 cube of translations with n<=m<=N then K=m^4 and the bound is local on the larger m-neighborhood of each updated cube. At fixed epsilon, growing n and m/n tending to infinity make the coefficient in (4) tend to zero uniformly in beta and N. More quantitatively, for any target relative error and fixed eta>0 one may first take n large enough for p_n to be small, then choose m/n sufficiently large independently of the cutoff (provided that the torus fits this neighborhood). With a fixed ratio m/n this gives a constant error, not necessarily vanishing at refinement. At m comparable to n the crude bound may be entirely vacuous.

## 4. What this does for the conditional-angle problem

The earlier two-projection inequality in BP-03-OVERLAPPING-BLOCK-ANGLE-FILTER.md involves conditional parent residuals, not just the state f. Localization of f on a rare event does not establish a relative bound for those residuals. The present estimate supplies such a relative bound, averaged over translated blocks, for the precise events H_C above and for low spectral bands of the SAME normalized generator L_n.

For example, suppose a future conditional two-child estimate for a parent C proves
    ||1_(H_C^c) Q_C f||^2 <= K0 (||Q_A f||^2+||Q_B f||^2)
with child updates A,B contained in C. If H_C is an exterior-C exceptional event on which the good-angle estimate is not required, and is contained in the set where a_C>=eta, then summing (5) could absorb the discarded parent energy on the low band when its coefficient is <1. This is merely a conditional use of (5). We have NOT proved such a good-angle estimate, or that its exceptional set is described by these markers. In fact typical conditional-angle proofs would need to control precisely the adjacent interface, whereas our relative coefficient becomes small only upon averaging sufficiently many separated blocks. The marker neighborhood can include remote blocks whose fluctuations may have no bearing on the angle. A rare bad configuration at one immediate boundary is not excluded by (5). Also the low band of one scale is not automatically a low band of a different generator; recursive use would need a separate comparison.

The abstract commuting-projection argument works for many local Gibbs models; its only non-Abelian input here is the genuine group-commutator conditional rarity p_n inherited from the preceding proof. In an Abelian group the anchor-poor event is certain, so that particular small p_n input fails. But free three-color Gaussian models can also possess abundant local nonparallel curvature vectors; the present relative energy bound alone cannot be a sufficient mass-gap mechanism. No uniform conditional correlation estimate r(A,B), complete interacting block inequality, BP-03 collective completion, BP-04 through BP-07, or historical continuum gate closure is claimed. It remains an open problem to turn noncommuting fluctuations into suppression of transmission of physical information across an overlapping interface.

## 5. Prior art, diagnostics and handoff

The general locality of conditional Gibbs updates and commuting-projection identities are standard. Related literature on local projection sums and products includes Anshu, Arad and Vidick, Simple proof of the detectability lemma and spectral gap amplification, Phys. Rev. B 93, 205142 (2016), DOI 10.1103/PhysRevB.93.205142, arXiv:1602.01210 (publisher abstract inspected). Its gap amplification results assume a gap and are not invoked here to prove one. The candidate technical increment is (2)-(5) for the actual Wilson block generator and the inherited non-Abelian events, especially the relative energy bound rather than the earlier state-weight bound. No claim that these projection estimates are fundamentally new or that the exact application is absent from literature; independent proof and priority review open.

Diagnostics in JS: 180 numerical inequalities in small interacting one-dimensional binary Gibbs measures (N=6,8, update sizes 1,2, three couplings, five deterministic functions, three translation sets), checking the general weighted-energy estimate with one-dimensional normalization; maximum squared separated-projection commutation residual 1.20e-32. Another 92 cyclic neighbor-count checks over N=8,12,16,24,32 and all n<=N verified min(N,2n+1). These checks concern finite-dimensional algebra/geometry, not Wilson simulations or a computation of its spectral gap. No executable files changed or full repository suite run. Record the candidate derivation in ORIGINAL-PROOFS.md without incrementing the proof-progress counter.

Next acceptance target: establish a genuinely interacting conditional-angle estimate for the immediate physical overlap, or an all-function replacement for it whose exceptional sets can actually be controlled by the relative energy budget. Do not iterate remote bad-fraction estimates in place of that missing mechanism.


---

# BP-03 — rare internal overlap defects can be removed at multiplicative angle cost

Baseline fdaee4a7e8da76a582242eb044a27c645cc13b01, 2026-12-09. Follow BP-03-RELATIVE-EXCEPTIONAL-BLOCK-ENERGY.md. Instead of another spatially averaged energy estimate, work on the immediate overlapping interface. There is an exact all-function conditional-angle comparison when the exceptional event lives INSIDE the overlap and is uniformly rare conditional on every exterior of that overlap. The result avoids the low-spectrum restriction and large neighborhood of the previous note. It does not remove exceptional parent exteriors, prove decay of the interacting angle, or close the continuum gap.

## 1. Conditional good-overlap measure

In the original finite periodic SU(2) Wilson law mu, take deterministic link sets A,B, C=A union B, and write X=U_(A minus B), Y=U_(B minus A), W=U_(A intersect B), Z=U_(outside C). Let G be a gauge-invariant event in W, with
    a(X,Y,Z)=Pr_mu(G | X,Y,Z) in [1-p,1],   0<=p<1.       (1)
Let nu=mu(. | G). In each parent exterior z the joint marginal law of the two exclusive variables changes by exactly
    d nu_z^(X,Y) / d mu_z^(X,Y) = a(X,Y,z)/q(z),
    q(z)=E_mu[a | Z=z] in [1-p,1].                        (2)
The analogous global joint marginal on (X,Y,Z) changes by a/q, q=Pr_mu(G). In particular all these marginal laws are equivalent. The full law on W need not be equivalent; indeed G may remove a positive mass. We do NOT invoke a full-density comparison on the original link configuration space.

## 2. Multiplicative comparison of the actual two-block gap

For an arbitrary joint law lambda of X,Y with nontrivial exclusive spaces, let r(lambda) be their maximal correlation (the norm of the product of centered exterior projections). The two-update conditional gap g(lambda)=1-r(lambda) has the variational representation
    g(lambda)=inf_(u(X),v(Y)) Var_lambda(u-v) /
                    (Var_lambda(u)+Var_lambda(v)),        (3)
where the denominator is positive. All functions are square integrable; real functions suffice. Indeed after centering, the numerator equals the denominator minus 2 Cov(u,v). The bound 2|Cov|<=r(Var u+Var v) proves one direction. For the other use nearly maximizing correlations and rescale both variances to one, changing one sign if necessary. If only one centered exclusive space is nonzero, g=1. If both are zero, the pair acts as 2I on the centered overlap space; this degenerate case is unchanged as regards the exterior spaces and is not included in (3).

For every square-integrable h(X,Y), variance is the infimum over constants c of E|h-c|^2. Therefore (2) implies
    (1-p)/q(z) Var_mu_z(h) <= Var_nu_z(h)
                              <= 1/q(z) Var_mu_z(h).       (4)
The common q(z) cancels in the ratio (3). Taking infima over the identical marginal L2 classes gives, for almost every z,
    (1-p) g(mu_z) <= g(nu_z) <= g(mu_z)/(1-p).             (5)
Equivalently the original conditional two-block gap is at least (1-p) times the good-overlap gap. The comparison is relative even when either gap tends to zero; there is no additive error floor. It holds without a bound on the magnitude of the functions.

The same proof compares the GLOBAL relative two-update gap, on raw L2 or on the gauge-invariant subspace, without equating a physical norm to the raw essential supremum. Replace u,v by functions u(X,Z),v(Y,Z) in the chosen space and replace each variance in (3) by V_lambda(h)=E_lambda Var_lambda(h|Z). The identity V_lambda(h)=inf_w(Z) E_lambda|h-w|^2 yields (4) with global q instead of q(z), using (2)'s global version. For invariant h the conditional expectation is invariant by gauge equivariance; G invariant ensures both laws and their conditional projections preserve the invariant subspace. Equivalence of the XYZ marginal preserves the exterior function classes and their intersection (the Z-measurable functions, since the original law is equivalent to product Haar). The centered exterior projections on ker E_C have maximal correlation r, and the synthesis-map argument of BP-03-OVERLAPPING-BLOCK-ANGLE-FILTER.md gives the exact pair gap 1-r whenever at least one centered exterior space is nonzero: the norm of their projection sum is 1+r by taking near-maximal normalized pairs, with upper bound by Cauchy-Schwarz. Subtract from 2I. If both spaces vanish, the pair form is 2 times the relative variance instead. Thus (5) holds for the relative physical two-block gap as well (whenever the relative space is nontrivial). This compares infima, not the energy of the same arbitrary overlap-dependent function before and after conditioning.

## 3. Application to the actual immediate Wilson overlap

Suppose W contains the positive links of a translated b-cube, b>=4. Use the private links and k=floor(b/4)^4 separated based plaquette pairs of BP-03-LOW-BLOCK-ENERGY-NONABELIAN-ANCHORS.md. Put M=1+6 beta, J_o=M|Im A_o cross Im B_o| and t0=1/38400. The inherited small-ball bound and conditional private-link independence give, uniformly in ALL nonprivate links, probability <=2^(-k) that at least half the pairs have J_o<=t0. Since the exterior of W consists entirely of nonprivate links, conditional averaging gives (1) for G=the complement of this bad event, with p=2^(-k), uniformly in beta, volume and the exclusive fields X,Y,Z. The event is internal to W and gauge invariant. This is the actual original Wilson law, not a surrogate.

The same construction works for separated private-link pairs in a rectangular overlap when all their anchor links lie in W and no private links share a face. In particular no remote block averaging is necessary: one cube in the immediate interface suffices for (5). For b=8,12,16 the values of k are 16,81,256 respectively. If the overlap is thinner than the required internal geometry this estimate need not be useful. In a recursive argument, the accumulated multiplicative comparison cost is bounded if sum_j p_j is finite and sup_j p_j<1; this controls ONLY the extra trimming cost, not the original angle or the geometric multiplicities.

When W separates X from Y in the original interaction graph (no plaquette contains a link in both exclusive sets), the good law retains the conditional independence X independent Y given (W,Z), because G is a function of W. Thus a possible next mechanism is to bound the actual conditional channel X -> W -> Y under nu_z. Standard conditional-expectation contraction gives r(X,Y)<=r(X,W) r(W,Y) under that law. This is only an upper bound and neither factor is presently controlled uniformly. No such independence is asserted for arbitrary overlapping sets that fail the separator condition.

## 4. Falsification test and remaining obstruction

Equation (5) has a converse: an arbitrarily small original gap cannot be made uniformly positive by deleting events with the stated uniformly small conditional probability. The gap of the good law must also tend to zero in that situation. Thus merely having noncommuting anchors on the retained configurations cannot prove the desired angle estimate.

An explicit separator countermodel: take W to include a uniform sign S and independent quaternion-pair marker variables. Given S, take independent X,Y which each equal S with probability 1-delta and -S with probability delta, 0<delta<1/2. Then X,Y are centered signs, their unique nonconstant correlation is (1-2 delta)^2, and the two-update gap is 4 delta(1-delta), tending to zero. Any good event of positive probability involving only the independent marker variables leaves that gap exactly unchanged. Marker variables can have genuine SU(2) noncommutativity (e.g. independent Haar pairs), or be chosen always noncommuting. This is a counterexample to an inference from marker abundance alone, NOT a Wilson counterexample. A proof must connect marker geometry to the actual transmission channel, rather than count marker density.

This removes a specific technical obstruction for conditioning on rare INTERNAL overlap defects. It does not bound the good-overlap physical angle, handle rare bad parent exterior Z, control the discarded original parent residual energy pointwise, or compare quantum and block-generator spectra. The raw conditional angle can still have bad exterior fibers. No BP-03 collective completion, BP-04 through BP-07, historical continuum gate, or Yang-Mills mass gap is claimed. Next acceptance target: show quantitative contraction of the actual exclusive-data transmission through a good internal overlap with non-Abelian dynamics, beyond the massless Gaussian and independent-marker controls. A constant single-level angle without summable scale control is insufficient.

## 5. Prior art and checks

Maximal correlation/two-projection identities are classical; see Qian Qin, Analysis of two-component Gibbs samplers using the theory of two projections, Ann. Appl. Probab. 34 (2024), 4310–4341, DOI 10.1214/24-AAP2066 (indexed abstract inspected); and Convergence properties of the Gibbs sampler for perturbations of Gaussians, DOI 10.1214/aos/1033066202 (indexed excerpt inspected). The variance comparison is an elementary bounded-density perturbation argument of the usual comparison type, not a new general spectral theorem. The candidate increment is the immediate Wilson overlap marginal application of the inherited uniform non-Abelian rarity, including its two-sided relative-gap formulation and its explicit limitation. Novelty and independent correctness review are open; do not claim priority.

Diagnostics: 512 deterministic positive binary joint distributions and acceptance arrays with p in {1/2,1/4,1/16,1/256}; checked (5) using the exact binary correlation formula numerically. All passed, minimum slack 0.0006235580838964971. Four independent-marker binary marginal controls checked 1-r=2 epsilon for symmetric off-diagonal weights epsilon, maximum error 5.55e-17. These diagnostics test only the scalar comparison, not Wilson simulation or a spectral computation for the gauge theory. No executable files changed and no full repository suite run. Archive this as a candidate technical increment in ORIGINAL-PROOFS.md; no proof-progress counter increment.


---

# BP-03 — adjacent raw boundary channels approach unit correlation; physical shell reduction

Baseline 0a966a6f47e5a7677047ad746c9c6fd479f55b35, 2026-12-09. Follow BP-03-GOOD-OVERLAP-ANGLE-COMPARISON.md. Test the proposed maximal-correlation product through a good internal overlap. We prove an actual volume-uniform weak-coupling obstruction for both RAW adjacent channel factors, including after the good-overlap conditioning. Then isolate the central shell-to-shell physical channel exactly. This is a negative result and a route correction, not an interacting physical gap estimate.

## 1. Uniform weak-coupling plaquette estimate without perturbation theory

On the ordinary periodic N^4 SU(2) lattice, write L=4N^4, P=6N^4, S=sum_p(1-Re U_p), and Z(beta)=integral exp(-beta S) dHaar. All quaternion norms are Euclidean. For beta>=1 put t=beta^(-1/2). A normalized Haar unit quaternion lies within chord distance t of I with probability at least t^3/16: in angular coordinates, integrate (2/pi) sin^2(theta) from 0 to t and use sin(theta)>=2 theta/pi there. The lower coefficient 8/(3 pi^3) exceeds 1/16.

If all links lie in these balls, each plaquette satisfies |U_p-I|<=4t by telescoping the four unit-quaternion factors, including inverses. Thus S<=8 P/beta using 1-Re q=|q-I|^2/2. Product Haar yields
    -log Z(beta) <= 8P+L(log 16+(3/2)log beta).
The function F(beta)=-log Z(beta) is concave, with F(0)=0, F'=E_beta S and F''=-Var_beta S. Consequently beta E_beta S<=F(beta). Translation and hypercubic symmetry give for every individual elementary plaquette
    E_mu(1-Re U_p) <= d(beta):=(8+(2/3)log 16+log beta)/beta.     (1)
The estimate is deliberately crude but uniform in N and tends to zero as beta diverges. No low-temperature expansion, independence of interacting links or continuum trajectory is needed.

For ANY gauge-invariant event G of probability at least 1-p, p<1, put nu=mu(.|G). Nonnegativity of the defect yields, for each fixed face,
    E_nu(1-Re U_p) <= d(beta)/(1-p).                           (2)
This uses the original unconditional symmetry only in (1); G need not preserve translations. In particular it applies to the actual internal good-overlap events of the preceding note. Even if a sharper plaquette estimate is available, (1) suffices for the obstruction.

## 2. Two open paths witness near-unit raw correlation

Take the periodic slab geometry of BP-03-OVERLAPPING-BLOCK-ANGLE-FILTER.md, N even >=8, 1<=s<=floor(N/4), with no parent exterior. The exclusive sets X and Y consist of all links with bases respectively at j=x_1 in [s,N/2) and [N/2+s,N). The overlap W consists of the two remaining strips [0,s), [N/2,N/2+s). No plaquette contains both an X and a Y link; every face's bases are in at most two successive slices.

At j=N/2-1 pick any positive 12-face, with its four edge variables
    a=U_1(x), b=U_2(x+e_1), c=U_1(x+e_2), d=U_2(x).
Here a,c,d belong to X, and b belongs to W. Define two open parallel transports from x+e_1 to x+e_1+e_2:
    H_X=a^(-1) d c,    H_W=b.
They transform by the same left and right endpoint gauge rotations. Each has exactly Haar marginal under mu and under any invariant nu: rotate the starting vertex independently, leaving the distinct ending vertex fixed; marginal invariance under all left translations characterizes Haar. In particular their four real quaternion components are centered with variance 1/4.

The identity
    H_X dot H_W = Re(H_X^(-1) H_W)=Re(a b c^(-1) d^(-1))
follows by cyclicity of the real quaternion trace. For some coordinate i, the correlation of the unit-variance functions 2(H_X)_i and 2(H_W)_i is at least E_nu Re U_p, since the four correlations sum to four times that expectation. These functions are admissible for RAW maximal correlation r_nu(X,W). Combining with (2) gives
    r_nu(X,W) >= max(0,1-d(beta)/(1-p)).                       (3)
At the periodic seam j=N-1 exactly the same geometry has a,c,d in Y and b in W, yielding the identical bound for r_nu(W,Y). Hence
    1 >= r_nu(X,W) r_nu(W,Y)
      >= [max(0,1-d(beta)/(1-p))]^2.                           (4)
For p bounded away from 1, the product tends to ONE as beta tends to infinity, uniformly in N and in the overlap width s. This holds for good internal overlap events from the preceding note whenever their geometric hypotheses apply. It also holds with G the full space.

The two-factor raw data-processing upper bound on r_nu(X,Y) therefore cannot give a uniform strict contraction at weak coupling. It may still yield a small beta-dependent decrement and (4) does NOT preclude a long product with many interfaces. It is not a lower bound on r_nu(X,Y) itself. The witnesses are gauge-variant open paths; their physical projections vanish, so (3) does not imply any physical maximal correlation lower bound. This distinction is essential. There is no contradiction with a positive physical mass gap. The near-flat mechanism is also present in Abelian theories.

## 3. Exact reduction to the two physical boundary shells

For arbitrary deterministic exclusive sets X,Y and overlap W, let Z denote remaining links, and require no plaquette meets both X and Y. Define S_X as the W links belonging to any plaquette meeting X, and similarly S_Y. We use symbols for both link sets and their observed variables. The Wilson density factors as
    f_X(X,S_X,Z) f_Y(Y,S_Y,Z) f_W(W,Z)
relative to product Haar in the corresponding variables. Allocate all plaquettes involving X to the first factor, those involving Y to the second, and the rest to the third. Multiplication by any internal event 1_G(W) changes only the third factor. For almost every (W,Z) under nu=mu(.|G), the conditional law of X and Y is a product; the conditional X law depends on W only through S_X, and the Y law only through S_Y. Consequently for integrable u(X,Z),v(Y,Z),
    E_nu[u v | W,Z]=u_bar(S_X,Z) v_bar(S_Y,Z),
    u_bar=E_nu[u|S_X,Z], v_bar=E_nu[v|S_Y,Z].                 (5)
This holds for the original measure as well, and for arbitrary positive-probability internal G, without a rarity requirement. For slab width s>=2 the facing shells are disjoint: each crossing plaquette has bases only in two adjacent slices, so S_X and S_Y lie in opposite boundary slices within each strip. They may share vertices, which is not an independence statement.

Define the relative physical correlation r_phys(D,E;Z) using globally gauge-invariant functions of (D,Z) and (E,Z) with zero conditional expectation given Z and unit global L2 norms, taking the supremum of absolute pairings. When a centered space is zero set the correlation to zero. Because all link-set observations are equivariant and the measure is invariant, conditional expectations preserve physical invariance (this statement uses global relative spaces, not a possibly symmetry-breaking fixed exterior). For invariant relative-centered u,v the shell images in (5) remain invariant and relative-centered. Taking expectations gives the genuine physical-channel inequality
    r_phys(X,Y;Z)
        <= r_phys(X,S_X;Z) r_phys(S_X,S_Y;Z)
                              r_phys(S_Y,Y;Z)
        <= r_phys(S_X,S_Y;Z).                                (6)
For the first inequality, ||u_bar||<=r_phys(X,S_X;Z)||u|| by duality within the centered invariant shell subspace, and similarly for v; apply the shell correlation bound to (5). The raw version follows identically. The same proof gives the exact equality of each adjacent correlation r_phys(X,W;Z)=r_phys(X,S_X;Z), and the analogous Y equality: the conditional image of u on W,Z already lies on S_X,Z, and the shell subspace is contained in the W subspace. This equality holds also for the raw correlation. No raw/physical norm identification is made.

This isolates the central channel spanning the full overlap thickness. One need not contract the almost deterministic raw adjacent open-path channels. For invariant functions the shell observables may equivalently be regarded as functions on the compact gauge-orbit quotient of the observed links including Z (compact gauge group acting continuously, invariant conditional expectations). In particular open-path components do not by themselves define physical shell functions. No claim is made that the quotient variables are independent, that a fixed local loop list spans them uniformly, or that G retains the Markov property for arbitrary finer subdivisions of W.

## 4. Decision and next acceptance test

The previous two-factor raw approach is quantitatively obstructed. The exact physical shell reduction (6) tells us where to look for an interacting mechanism: propagation of gauge-invariant boundary information across a finite-thickness region, not the strength of the almost deterministic adjacent raw constraints. A local marker count cannot bound this central norm, as shown by the independent-marker model in the previous note. Nor does (6) by itself improve the original physical correlation. A useful next test is a genuine bound on the central physical channel for the original Wilson overlap with the appropriate scale dependence; if a character or transfer representation is used, it must control the full physical operator norm, not just individual open-line insertions or selected characters. A fixed-scale bound must be accompanied by summable multiscale control. No BP-03 collective completion, BP-04 through BP-07, historical continuum gate or mass gap is claimed.

## 5. Prior art and checks

Gauge averaging for open paths is standard (Elitzur's theorem; see Mean Field Approaches to Lattice Gauge Theories: A Review, Entropy 27 (2025), 250, https://doi.org/10.3390/e27030250, section 4.3, indexed excerpt inspected). The HGR maximal correlation and its conditional expectation formulation are classical; see Anantharam, Gohari, Kamath, Nair, On Maximal Correlation, Hypercontractivity, and the Data Processing Inequality studied by Erkip and Cover, https://arxiv.org/abs/1304.6133, abstract inspected. Local Gibbs factorization and the elementary pressure concavity estimate are standard tools. The candidate negative increment is their explicit volume-uniform application to the exact raw two-factor overlap route, including the good-overlap conditioning, and the separation of the physical central shell problem. No claim of novelty of data processing, gauge averaging, or the Gibbs Markov property. Independent correctness and priority review open.

Diagnostics: 5636 cyclic slice geometry checks for N=8,12,16,24,32,64,128 and all allowed s; 1024 deterministic unit-quaternion four-edge identity checks, maximum absolute error 4.44e-16; checked Haar ball coefficient 8/(3 pi^3)>1/16. These are geometry and algebra checks, not samples from the Wilson ensemble or numerical verification of its physical spectrum. No executable files changed or full repository suite run. Archive the precise negative result in ORIGINAL-PROOFS.md without incrementing the proof-progress counter.
