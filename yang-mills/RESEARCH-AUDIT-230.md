# Research audit 230 — constructive RG and the missing infrared input

Baseline: 6d68d70e12c2a54f6f61251f94854142ed9ad23e. Date: 2026-12-09. This is a literature and dependency audit, NOT a new proof stage or independent proof verification. No global gate is closed. Do not equate the number of research checkpoints with progress toward solving the Clay problem.

## 1. Primary-source inspection: Balaban

T. Balaban, Renormalization group approach to lattice gauge field theories I, CMP 109 (1987), 249–301, DOI https://doi.org/10.1007/BF01215223. The bibliographic record and abstract were inspected; this is a small-field effective-action and coupling-renormalization construction. No claim of a line-by-line audit of this paper.

T. Balaban, Large field renormalization II, CMP 122 (1989), 355–392, DOI https://doi.org/10.1007/BF01238433. Publisher-affiliated bibliographic record: https://www.researchwithrutgers.org/en/publications/large-field-renormalization-ii-localization-exponentiation-and-bo/ . The scan https://scispace.com/pdf/large-field-renormalization-ii-localization-exponentiation-h8b7ih93xo.pdf was accessed and printed pp.355–356 (PDF pages 1–2) visually inspected. Theorem 1 assumes all effective couplings lie in (0,gamma] for sufficiently small gamma. Under this premise it establishes the effective-density representation and estimates specified in section 2 of the earlier paper [III], Convergent renormalization expansions for lattice gauge theories, CMP 119 (1988), 243–285, DOI https://doi.org/10.1007/BF01217741.

The introduction explicitly records that the proof needed to remove the coupling-trajectory assumption had not been published at that time. This is a historical qualification in the 1989 paper, NOT a claim that no later work addresses it. We have not located and verified a later proof that supplies the premise in the exact conventions and joint limits needed here.

Equation (0.1) gives a lower effective-density bound restricted by its small-field indicator and an extensive exponential upper. The constants in the displayed bound are independent of RG step, the torus parameter and the retained configuration, as stated on p.356. This is NOT a two-sided normalized pointwise comparison to product Haar. The lower includes a cutoff and the Wilson action. It also does not give a collective conditional variance estimate. The detailed preceding inductive representation, normalization factors, and bounds have not yet been audited, so no numerical constant or imported theorem is used in the repository's spectral proof.

Decision: use the constructive multiscale program as a candidate for UV control. Do not invoke Theorem 1 as a proof of the actual scale trajectory, strong-coupling entrance, or neutral-sector contraction. In particular its small effective gauge coupling regime is NOT Stage16's small Wilson beta near-product-Haar regime.

## 2. Primary-source inspection: Chatterjee

S. Chatterjee, A probabilistic mechanism for quark confinement, CMP 385 (2021), 1007–1039, DOI https://doi.org/10.1007/s00220-021-04086-y ; author manuscript https://arxiv.org/html/2006.16229v5 . Inspected sections 2.1–2.4, particularly definitions 2.1, 2.3 and theorems 2.2, 2.4.

Theorem 2.2 requires unbroken center symmetry for a slab specification with every boundary condition, for some finite thickness. It derives confinement for center-charged irreducible representations, in the form of a static potential diverging with separation. This need not be a linear potential. Theorem 2.4 instead starts from exponential decay of bounded local edge-neighborhood covariances uniformly over cubes and arbitrary boundary data (Definition 2.3), and obtains the center-symmetry condition and rectangular-loop area law.

The required decay is an assumption of that theorem, not an all-beta conclusion. Finite-periodic vacuum evenness (Stage59) does not establish invariance of all Gibbs measures of arbitrary-boundary slab specifications. A charged Wilson-loop estimate is not by itself a bound on all centered neutral physical states. Neither theorem supplies the physical cutoff trajectory.

## 3. Primary-source inspection: Cao, Nissim, Sheffield

S. Cao, R. Nissim, S. Sheffield, Dynamical approach to area law for lattice Yang-Mills, https://arxiv.org/abs/2509.04688v2 (revised 2025-09-28, preprint record; published status not independently established). Visually inspected PDF page 2: equations (1.1)–(1.2), Definition 1.4, Remark 1.5, Theorem 1.6. Source https://arxiv.org/pdf/2509.04688 .

Their SU(N) action convention in the exponent is N b sum ReTr U_p, where Tr is the unnormalized fundamental trace. Our SU(2) convention is beta sum ReTr U_p/2. Hence for SU(2), beta=4 b. The source threshold b<1/[8(d-1)] becomes beta<1/6 at d=4, with the remaining loop and torus hypotheses retained. Theorem 1.6 bounds rectangular loop expectations uniformly in L for side lengths at most L/2. This is a strong-coupling result, not a result at beta->infinity.

The paper's use of auxiliary dynamics and conditional slab models is a legitimate route to an equilibrium correlation theorem. Do not identify an auxiliary stochastic relaxation gap with the physical transfer spectrum. To use the result for this project would require an actual comparison of coarse models and observables in the theorem's domain, then a full physical spectral bridge. The Stage228 finite-rank reference is not proved to be a Wilson model in that domain. No threshold or claimed improvement is imported into our mass-gap proof.

## 4. Quantitative incompatibility of the two coupling regimes

In the repo convention beta=4/g^2. The audited SU(2) area-law threshold beta<1/6 corresponds to g^2>24. A sufficiently small effective g (e.g. g<1, merely an illustrative disjoint range, not Balaban's numerical threshold) corresponds to beta>4. Thus the results do not overlap just by changing notation. Balaban's small-coupling trajectory premise cannot be used as evidence that the large-g end of the flow has been reached. Even a proven crossing of a running coupling would need a stable effective action in the target strong-coupling class, not only a numerical coupling parameter. The Yang-Mills mass gap does not logically follow from a combination of these statements.

The following dependencies remain distinct:
- scale: an independently defined physical spacing and controlled matching trajectory;
- UV representation: verified constructive RG hypotheses for the actual Wilson model, including large-field regions and global sectors;
- IR: an effective-law contraction or complete centered correlation rate at bounded physical time;
- observability: Stage218 and Stage228 provide different partial bridges, not interchangeable with another RG map;
- continuum: convergence, nontriviality, axioms, density of physical states and infinite-volume limit;
- all groups: the audited strong-coupling theorem itself has specific group restrictions.

## 5. Next work package: source-inserted constructive RG, not another partition bound

Pause new numbered proof stages based solely on approximation accuracy or further single-step cross-odds refinements. First audit the exact finite-lattice block map and density class in Balaban [I] and [III]. Record normalization, gauge fixing, domain, large-field polymer weights, scale recursion, and uniformity. Keep external source statements separate from repo derivations. Then investigate adding two bounded gauge-invariant sources at distinct Euclidean time windows to the original Wilson integrals. At each finite cutoff write
    Z(s,t) = integral exp(-S_W+s F+t G) dHaar,
    d_s d_t log Z(0,0)=Cov(F,G).
The differentiation identity is elementary; it is NOT a new mass-gap result. The substantive new target is an independently proved bound on the connected source response after RG, with time decay at a common physical rate on a spectrally complete algebra, and control of the RG insertions and normalization rather than merely the zero-source partition density. Sources may require support-dependent prefactors. A common exponential rate in the large-time limit for a dense physical class is essential, not just finitely many loop probes. Use Stage207's detection criterion only after verifying its hypotheses and the zero-temperature and physical-volume limit order. A bound for fixed bare lattice spacing with a rate that degenerates faster than a does not suffice.

A later stage should be accepted as proof progress only if an actual additional estimate on the required Wilson observables or a genuinely informative obstruction is obtained. If the required source-dependent RG estimate cannot be proved from the audited hypotheses, explicitly stop and document the gap rather than label another equivalent conditional criterion a breakthrough.

## Handoff

Checked printed pages of two original PDFs and the relevant HTML sections of Chatterjee's manuscript. Did not independently verify their complete proofs, all preceding Balaban papers, subsequent literature concerning the historical coupling qualification, or an observable-inserted constructive RG theorem. No external claimed solution adopted, no numerical tests or new Wilson theorem claimed. All six global continuum gates remain open.
