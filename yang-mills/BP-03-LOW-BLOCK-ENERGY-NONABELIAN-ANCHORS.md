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
