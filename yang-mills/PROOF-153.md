# Stage 153 — reset to the continuum proof obligations

Scope: dependency audit at parent 6a579d7deb14cf52a4716929aea8c88c7d10dabe. This is a review of the principal proof routes and their stated hypotheses, not a line-by-line independent verification of all 152 preceding stages. Read in detail Stage17 and Stage92; review the primary strong-coupling, RG, physical transfer and latest winding results (Stages16,33,37,42,43,45,77,87–95,148–152) at the level of their statements and limitations. No new unconditional weak-coupling estimate is claimed.

## 1. Target and status

The official Jaffe–Witten problem requires a nontrivial quantum Yang–Mills theory on R^4 for every compact simple gauge group, with the axiomatic properties and a positive finite mass. See Clay Mathematics Institute, https://www.claymath.org/millennium/yang-mills-the-maths-gap/ (official page checked 2026-12-08; labeled unsolved). This branch treats SU(2). A positive spectral gap for a finite lattice, or for a strong-coupling lattice Hamiltonian at fixed spatial spacing, is not the target.

The previous README contains an assertion about an October 2026 external continuum submission. This audit has not independently checked that submission, its assumptions, or its compatibility with the chosen Wilson theory. It is not an available theorem for this research. Remove the favorable-assessment wording from the status ledger; do not make a claim about whether any particular external proof is correct.

The earlier Stage92 audit already correctly identified the central gaps. Its acceptance criteria are reinstated rather than inventing a new goal.

## 2. Dependency ledger: what can actually be used

* Finite physical Wilson transfer (Stages01,27): positive trace-class normalized operator on gauge-invariant states, simple vacuum, finite-volume positive gap. Paper derivations, not independently verified here.
* Strong isotropic coupling (Stages42–43): volume-uniform bounds in a small-beta interval (Stage42 sufficient beta<sqrt(3)/7). This is on the physical lattice transfer via a covariance bridge. Not beta->infinity.
* Continuous time (Stages43,45,148): anisotropic time limit at FIXED spatial lattice, strong spatial t; actual local vacuum and gap estimates, exact vacuum transport. Physical units divide dimensionless energy by 2 kappa. Do not equate t with isotropic Wilson beta or with the continuum running coupling; this limit removes only the temporal cutoff.
* Exact RG (Stages13,16,87): straight-path pushforward and small-norm effective interaction contraction near product Haar, and an alternative boundary skeleton. Stage16 uses ||Phi||_4=max_e sum_{S contains e}4^|S| ||Phi_S||_infty and a restricted small ball. It does not show entrance of the actual weak bare trajectory into that ball. Exact pushforward is not a full-spectrum operator comparison.
* Physical scale (Stages17,33,89–91): perturbative two-loop scaling is conditional on H_UV; finite twist matching roots do not establish nonperturbative running, branch selection or universality. Scale cannot be defined by assuming the very mass gap to be proved.
* Spectral bridge (Stages17,37,77,92): exact time powers preserve all states; spatial reduction can omit them. Retained path reconstruction and omitted-sector estimates have limited regimes; Stage77 gives a sufficient invariant collective/slab inequality but not its needed weak-coupling input. The centered even sector is not controlled by an odd-sector bound.
* Winding (Stages123,136,148,150–152): finite-order strong-spatial results, conditional open segment density, and lower comparison to periodic density. No fixed-t periodic density equality or uniform winding-band separation has been shown. Stage150's positive incidence majorant grows at least factorial-squared; this is not a lower on the true coefficients or actual remainder constants. Stage152's boundary comparison depends on transverse area. Even a future proof of the periodic equality would not close the neutral weak-coupling gate.
* Continuum (Stages17,51,92): conditional semigroup gap preservation, selected spectral measures and reconstruction requirements. No actual limiting nontrivial relativistic theory reconstructed, no all-group result.

All paper-derived claims remain subject to independent review. This stage neither validates nor invalidates individual proofs by reading their conclusions. The ledger deliberately distinguishes mathematical claims in the repository from certified external results.

## 3. Quantifiers and a concrete bridge target

Use the isotropic SU(2) Wilson family, beta=4/g_0^2. Let a>0 denote a physical spacing defined by a separately controlled renormalization condition, not by the desired mass. For a finite spatial torus of physical size R_sp, let P_(a,R_sp) denote the normalized full physical transfer, vacuum projection Pi, with spectrum in [0,1] and P Pi=Pi. The desired intermediate target is a fixed physical time upper tau_* and q<1 such that, for all sufficiently small a on the actual cutoff sequence and sufficiently large compatible spatial tori, an integer B satisfies 0<Ba<=tau_* and
    ||(I-Pi) P^B (I-Pi)|| <= q.
All centered physical sectors, including neutral excitations, are included. Then the lattice excitation mass lower is -log(q)/tau_* (in units consistent with a), uniformly in a and the specified volumes. This is the Stage17 bridge, not a claim that its hypothesis holds. Time decimation on the same Hilbert space is exact; spatial decimation is not a spectral identity.

Separate three analytically distinct inputs:

A. UV scale: show actual matching branch and cutoff trajectory, e.g. beta(a)->infinity, with independent physical scale and control of the intended limiting geometry. The perturbative derivative remainder assumption of Stage17 is OPEN.

B. IR entrance: specify a coarse effective interaction class with uniform small or otherwise coercive norm, and prove that the exact pushforward of the actual bare measure reaches it at some scale comparable to a fixed physical length. The small-Haar-norm Stage16 theorem can be a candidate endpoint only after its hypotheses are met; a small bare g does not imply a small ||Phi||_4.

C. Full spectral comparison: for the actual stationary physical path, construct a retained orthogonal projection E with E Pi=Pi. One sufficient form of the missing estimate uses two numbers r,s>=0:
    ||(E-Pi) P^B (E-Pi)|| <= r,
    ||(I-E) P^B (I-E)|| <= s,
    r+s<1.
Since P^B>=0, for f centered split x=(E-Pi)f and y=(I-E)f, and use positive-form Cauchy-Schwarz:
    <f,P^B f> <= (sqrt(r)||x||+sqrt(s)||y||)^2
                  <= (r+s)||f||^2.
This is the Stage17 positive-block sufficient comparison with a projection retaining the vacuum, now explicitly allocated as a separate RG gate. It applies to arbitrary f, not just selected loops. More general full-operator or collective variance bridges are allowed. The retained effective law, if it has temporal memory, need not be a one-step Markov chain; do not replace its transfer by a postulated Wilson transfer. The inequalities above refer to a compression of the original full P^B. Stage154 must specify what exact retained path/slice map makes r accessible and what controls s. Merely writing these hypotheses, or evaluating them on a toy model, leaves the gate open.

The target is not necessary in every possible continuum construction; it is a sufficient route for this project. Even its success would still require reconstruction, density, nontriviality, Euclidean symmetry and locality, and extension beyond SU(2).

## 4. Decision: pause winding as a primary route

Do not continue Stages153+ with incremental winding estimates unless a new result closes one of the explicit continuum gates or supplies a needed uniform physical-sector bound along the weak trajectory. No existing winding file or tests are deleted. Their mathematical findings remain available as auxiliary strong-coupling research.

Do not attempt to improve the Stage16 contraction constant without an actual UV-to-IR entrance estimate. Do not treat Stage89 twist matching as proof of the physical scale or neutral gap. Do not reuse the full-trace purity sufficient test of Stage92 uniformly in growing volume without a separate volume argument; even a product of gapped factors has vanishing purity.

## 5. Next work and acceptance

Stage154: specify a sufficient nonperturbative scale transformation theorem on actual Wilson quantities, with separate RG entrance and full-spectrum bridge conditions. Begin from exact maps already constructed, rather than reimplementing them as new results.
Stage155: choose an exact retained-path map, identify the full conditional/exterior structure of the coarse law and prove its structural properties; do not assume temporally local action after projection.
Stage156: try to obtain controlled effective interaction/conditional bounds in the joint weak-coupling growing-block regime, including large-field contributions.
Stage157: prove or falsify a concrete omitted-state/collective spectral estimate at bounded physical time.
Stage158–160: only advance to a UV/IR connection and continuum reconstruction after the relevant hypotheses have been established. These stage labels are research milestones, not scheduled guarantees of success.

A stage can be a useful negative result. Do not increment a proof-completion percentage or report analytic proof as verified because arithmetic tests passed. The program must state which actual physical quantity was bounded, its limit order, and its uniformity. This stage makes an administrative and mathematical dependency clarification; it does not solve a new weak-coupling inequality.

## 6. Implementation

CONTINUUM-OBLIGATIONS.json is the machine-readable status ledger. continuum-route-audit.mjs validates the dependency structure and supplies exact rational arithmetic for the existing positive-block sufficient criterion. All diagnostics explicitly distinguish user-supplied hypotheses from actual certified Wilson bounds. No analytic proof is machine-verified by these tests.
