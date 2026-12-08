# Research roadmap after Stage 216

Date: 2026-12-08. Baseline: cc430c680f4fa31ef7a53886b042814b845e1723, branch research/yang-mills.
This is a research plan, not a proof, schedule guarantee, or new completed mathematical stage. All six global continuum gates in CONTINUUM-OBLIGATIONS.json remain open.

## Target

Start with actual isotropic SU(2) Wilson theory. Define a physical cutoff a independently of the desired mass. For all sufficiently small a and sufficiently large compatible spatial tori R, seek constants tau_*<infinity and q_*<1, and integers B>=1 with 0<Ba<=tau_*, such that
    ||(I-Pi) P_(a,R)^B (I-Pi)|| <= q_*.
Pi projects on the true vacuum, and P is the entire physical transfer, including every center sector. This gives m_lattice>=-log(q_*)/tau_* uniformly. The Clay target additionally requires a nontrivial axiomatic continuum theory on R^4 and extension to every compact simple gauge group. A finite-volume gap or a strong-coupling bound alone does not establish this.

## Baseline and constraints

- Stage17: nonperturbative physical scale and its running law are conditional, not established.
- Stages154/168/169: exact reconstruction and spectral comparison bridges are available, but not the needed collective contraction of the actual retained law.
- Stages183--205: exact Gaussian and loop representations and local coherent compressions; they do not supply a physical-scale collective gap. Stage205's auxiliary flat prior obstruction is not an actual Wilson counterexample.
- Stage207: common connected autocorrelation rate of a complete set of Wilson walks would detect the entire spectrum. Finite probes at fixed cutoff are a detection result, not a rate theorem.
- Stage208: finite coarse-box near-Haar result for bare paths can coexist with near-zero low-band overlap. It is not uniform thermodynamic entrance.
- Stage209: naive affine equal-time block energy renormalization lacks tightness in the specified regime.
- Stages210--214: classical flux instabilities and finite-lattice strict-saddle avoidance do not give uniform physical-time regularization.
- Stage215: holonomy-stabilized nonflat local minima exist on the stated finite anisotropic geometry. Their positive finite-lattice basin probability is not a physical-scale lower; a blanket flat-flow limit strategy is invalid.
- Stage216: neutral winding information can be reconstructed geometrically in a nondegenerate anchor frame, but bare winding innovations themselves have small band overlap. No low-band observability result for flowed anchors.
- Existing analytic arguments need independent review. Diagnostics are not proof verification. No global gate has been closed.

## Work packages and acceptance

Stage 217 — Specify a topology-aware multiscale observation.
Use exact boundary-skeleton blocking (Stage87) as a starting point instead of bare long straight paths. Retain gauge-equivalence classes of a chosen set of boundary variables and transition functions/holonomies, with data for all sectors; use redundant quaternion trace coordinates near degenerate anchor frames rather than a singular inverse. Analyze a sequence of nested blocks, and keep the original conditional measure inside each block. For spatial flow, keep flow time separate from Euclidean time. Write the precise path map, reference measures, exact disintegration and retained sigma algebras. Check non-Abelian gauge covariance, reflection compatibility, flat torons, central signs, Stage215 stabilized flux and arbitrary degenerate frames. Do not equate exact geometric orbit recovery with physical spectral retention. Acceptance: one explicit observation with a nontrivial analytic reason it might retain low-energy information and a quantitative testable error target. If its cost is that of retaining the entire fine field, record that it is not useful coarse graining.

Stages 218--219 — Control the discarded sector (primary feasibility gate).
Let E be the orthogonal projection given by conditional expectation onto retained slice data, so E Pi=Pi. For path-window data use the exact Stage169 channel instead of falsely treating a window as a slice. Seek for all physical f an estimate
    ||(I-E) f||² <= D <f,(I-P^B) f>,
with D uniform in cutoff and volume, or a separately derived bound on ||(I-E)P^B(I-E)||. This estimate must follow from conditional Wilson block measures and an independent coercivity/variance comparison, NOT from the desired gap. Test a multiscale interior resampling and overlapping boundary cover: local block residuals, transport across boundaries, cumulative error. The difficult issue is uniform mixing in the omitted directions for typical actual exteriors, including rare-state concentration. Pointwise worst-exterior counterexamples do not automatically refute an averaged estimate. Small raw defect probability alone does not control relative energy. Use existing reflection/spectral-band techniques when their assumptions are verified. Test also whether the exact observation is blind by Stage208-type arguments. Acceptance: explicit uniform estimate for the actual discarded sector (or rigorous quantitative obstruction). A failure here stops this particular observation route; do not claim entrance as a substitute.

Stages 220--222 — Controlled nonperturbative ultraviolet scale and RG entrance.
In parallel with the omitted-sector work, choose a finite-volume renormalization condition based on a dimensionless gauge-invariant observable, e.g. a well-defined finite-volume step-scaling scheme or a flowed-energy reference with proven existence and nondegeneracy. Do not set a by the mass being proved. Study existence and selection of the matching sequence, bounds on beta(a), and the scale relation needed in the proposed RG. The perturbative two-loop expression of Stage17 is a conditional reference, not a theorem; no exact two-loop asymptotics is required if a weaker independently controlled trajectory suffices. Read and audit the hypotheses of established constructive RG literature before relying on it.
For that actual trajectory, construct the exact effective law of the SAME retained observation as above, including nonlocal interactions, sector/holonomy variables, all Jacobians and normalization constants. Prove a uniformly summable interaction norm, uniform maximal-correlation estimate or other genuine collective coercivity bound at a physical scale. Small-volume total variation or a full-support interaction with exponentially volume-dependent norm is insufficient. Treat large-field regions and global sectors in the actual conditional measure. Acceptance: independently controlled scale and an effective-law contraction uniform in relevant volumes. A flow-regularity result without an effective-law estimate does not close this gate.

Stages 223--224 — Combine the retained and discarded spectra.
For a true slice projection E with E Pi=Pi, one sufficient target is
    ||(E-Pi)P^B(E-Pi)||<=r,
    ||(I-E)P^B(I-E)||<=s,
    r+s<1.
The positive-block comparison of Stage153 yields the desired contraction; no commutation of E and P is assumed. The relative observability estimate above gives a possible omitted bound s<=1-1/D if its hypotheses are established: for unit y in ker E, 1<=D<y,(I-P^B)y>. If ker E is nontrivial then D>=1 because P^B>=0; if ker E is trivial use s=0. This is not a claim that D has been proved. Require r+s<1 or a stronger joint comparison. A second route is to bound <f,P^(nB)f> with a common asymptotic rate for the complete Wilson-walk probes of Stage207; it must derive from the actual coarse-law estimate. Control every center sector, including the neutral sector above vacuum; an odd/winding result is not sufficient. Acceptance: independent, noncircular uniform physical-scale contraction with all constants and limit order checked.

Stages 225--228 — Continuum construction (only after the required inputs, or as a separate parallel research program).
For renormalized gauge-invariant smeared observables on four-dimensional spacetime, establish tightness/convergence of joint Schwinger functions or a constructive equivalent, nontriviality with finite nonzero physical energy scale, locality, Euclidean covariance, reflection positivity, regularity and a dense physical state construction. Show that the physical semigroup limit retains the proved spectral gap and that the reconstructed theory has finite nonzero mass in the sense required by the official problem. Spatial flow can be used for slice probes; full four-dimensional flow smears across reflection planes, so its observables cannot automatically be substituted into a reflection-positive reconstruction. Perturbative finiteness of positive-flow-time observables is not nonperturbative existence. Control the removal of auxiliary flow/observation scales. Specify order of spatial-volume and cutoff limits, and uniformity needed for R^4. Acceptance: reconstructed nontrivial theory with verified axioms and positive finite mass. No inference solely from lattice gap.

Stage 229+ — General groups and independent proof review.
Identify every SU(2)-specific step (quaternion trace identities, Haar moment/tilted sphere inequalities, center classification, anchors and flux constructions), replace it by an appropriate compact simple group argument or provide a different construction. Have experts in constructive QFT, lattice gauge theory, functional analysis and probability independently review the main theorem and inherited lemmas. Audit assumptions, constants, limit order, known prior results, and reproducibility. Formalize selected core lemmas where feasible. Acceptance: a coherent manuscript for the full Clay statement, not a collection of unverified local results.

## Rules for continuing

1. These numbers label research milestones, not predicted completion times or guaranteed results. Reassess after Stage219. If no independent physical-scale retention or contraction mechanism has been established, record the obstruction and pause that route rather than automatically advancing to the next package.
2. Keep the actual Wilson prior, true vacuum and physical sectors in every claimed gap estimate. Distinguish finite fixed-cutoff, thermodynamic, and continuum claims. Check every sufficient constant against b~a^-1 and B~a^-1, rather than only fixed b.
3. No new stage merely to improve a local constant, re-express an equivalent target, or add arithmetic tests. Each stage must close a specified gate, prove a necessary new independent estimate, or rigorously rule out a candidate mechanism.
4. Report conditional assumptions and negative results explicitly. A diagnostic PASS, numerical experiment, or simulated spectrum is not an analytic proof. Maintain PROOF-N and HANDOFF-N for actual research stages and a verified dependency ledger.
5. Independent review can proceed now; do not wait until a claimed full solution.

## Public reference checkpoints (not imported theorems)

- Clay Mathematics Institute, official problem and unsolved status: https://www.claymath.org/millennium/yang-mills-the-maths-gap/
- Jaffe and Witten, official problem description: https://www.claymath.org/wp-content/uploads/2022/06/yangmills.pdf
- Luescher and Weisz, Perturbative analysis of the gradient flow in non-abelian gauge theories, JHEP 02 (2011) 051, https://arxiv.org/abs/1101.0963. The perturbative scope is explicit; it does not supply the needed nonperturbative long-flow observability.
- Review established constructive RG/ultraviolet stability papers and identify exact hypotheses before adopting any result. No external claimed proof is adopted in this roadmap.

No new mathematical proof or test suite is claimed by this planning document.
