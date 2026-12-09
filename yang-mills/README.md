# Yang–Mills mass gap research — SU(2)

Research branch, not a solution of a Millennium Prize Problem. All material is isolated in this directory.

## Start

Requires Node.js 18+; no npm dependencies.

    node yang-mills/test.mjs
    node yang-mills/run-all.mjs
    node yang-mills/continuum-route-audit-test.mjs

The bound CLI accepts integer numerator and denominator of Wilson coupling beta and the number of spatial links. It outputs exact symbolic dyadic or rational bounds for the dimensionless gap, not an estimate of the continuum mass.

## Status after Stage 228

| Claim | Status |
| --- | --- |
| Finite physical Wilson transfer | Paper derivations; independent review pending |
| Volume-uniform strong isotropic coupling gap | Paper derivations (Stages42–43), not weak coupling |
| Strong-spatial-coupling Hamiltonian vacuum and gap | Paper derivations (Stage45), fixed spatial lattice |
| Exact blocking / small-norm interaction map | Paper derivations (Stages13–16), entrance from weak coupling OPEN |
| Nonperturbative physical scale | OPEN |
| Full physical spectrum bridge at bounded physical time | OPEN |
| Neutral weak-coupling gap | OPEN |
| Nontrivial continuum reconstruction | OPEN; external submissions not independently validated by this project |
| All compact simple groups | OPEN |
| Millennium problem | OPEN |

The strong-coupling estimates are not novelty claims. Test suites check arithmetic, examples and geometry, not independent verification of analytic proofs.

## Continuum-first roadmap

Current research plan: [ROADMAP-217.md](ROADMAP-217.md), based on Stage216. It supersedes the older proposed next-stage sequences without altering the historical audit ledger. All six global gates remain open. Stage217 now proves a path-specific relative observability bound for the shifted cell skeleton; see [PROOF-217.md](PROOF-217.md). Stage218 gives a nested skeleton with base-scale observability. Stage219 proves that its retained microscopic Wilson interactions obstruct the raw product-Haar small-norm and direct single-site Dobrushin routes; see [PROOF-219.md](PROOF-219.md) and [RG-CHECKPOINT-219.json](RG-CHECKPOINT-219.json). [SUPPLEMENT-219.md](SUPPLEMENT-219.md) additionally proves total-variation separation from the Haar reference on the retained gauge-orbit space in the joint weak-coupling and large-block regime. Pause that specific route absent a different independent mechanism. The retained collective correlation bound and all six global gates remain open. [PROOF-220.md](PROOF-220.md) proves a volume-uniform lower bound on Wilson plaquette defects and energy susceptibility, plus unique and stable bare energy matching roots. These constrain microscopic ultraviolet tuning but do not establish the fixed-physical-volume scale or the divergence of the twist matching branch. The handoff is in section 4 of the proof. [PROOF-221.md](PROOF-221.md) establishes area-order separation of the actual seam interpolation laws, exact mixed moments of translated seam likelihoods, and an exponential sample-budget obstruction for direct untwisted reweighting, even after averaging seam translations. This does not determine the twist ratio or its matching-root divergence. The handoff is in section 5. [PROOF-222.md](PROOF-222.md) extends the Stage59 center-plane kernel comparison to simultaneous physical sector traces at finite time without a multiplicity prefactor, deriving a necessary matching-root bound and divergence for sufficiently elongated tori. The aspect ratio degenerates in that limit, so the fixed-shape physical scale remains open. See section 5 for handoff. [PROOF-223.md](PROOF-223.md) derives the fixed-volume twisted gradient-flow coupling normalization and derivative from the actual finite-dimensional Wilson integrals, proves convergence of its classical heat-trace coefficient, and establishes eventual unique small-target matching at fixed cutoff. Uniform nonlinear control and common fixed-target matching along growing boxes remain open; see section 5 for handoff. [PROOF-224.md](PROOF-224.md) proves a joint scaled L1 nonlinear-flow error estimate relative to a configuration-dependent quadratic proxy for beta >= L^50 asymptotically. The normalized Gibbs law of the quadratic proxy and the physical logarithmic scaling regime remain uncontrolled; all six global gates are open. See section 5 for handoff. [PROOF-225.md](PROOF-225.md) proves actual conditional anti-concentration and an extensive mean-square and high-probability residual after deterministic low-mode projection of gauge-invariant raw plaquette scalars, including beta=O(log L). This requires integrating rather than simply discarding high modes; it is not an effective-action or flowed-field estimate. See section 5 for handoff. [PROOF-226.md](PROOF-226.md) exactly integrates V/8 links into pair-staple interactions and bounds the entropy and pressure error per vertex of a local polynomial reference by O(B^2/beta) in the actual untwisted measure. This tends to zero at logarithmic scaling but does not control global low-mode or spectral errors, or establish iterated RG closure. See section 5 for handoff. [PROOF-227.md](PROOF-227.md) uses the classical Bessel product to obtain a global Chebyshev polynomial approximation of the exact star log action with sufficient degree O(log^2 L) at logarithmic coupling, a two-sided normalized likelihood comparison stable under any further exact elimination, and relative control of finite-law maximal-correlation deficits. A reference contraction, physical observation/transfer bridge and stable iterated RG class remain open. See section 5 for handoff. [PROOF-228.md](PROOF-228.md) constructs a separate positive finite-rank physical transfer by bipartite temporal-star weight integration, with all-field kernel and all-level normalized eigenvalue comparisons at sufficient degree O(log L) for logarithmic coupling and polynomial precision. It supplies a fixed reference transfer independent of temporal circumference, not an independent reference contraction or spatial RG entrance. All six global continuum gates remain open. See section 5 for handoff.

See [PROOF-206.md](PROOF-206.md) (selected internal critical-chain audit), [PROOF-153.md](PROOF-153.md) (historical route) and [CONTINUUM-OBLIGATIONS.json](CONTINUUM-OBLIGATIONS.json). The exact Gaussian and loop representations and local compression estimates of Stages183–205 do not supply a centered collective weak-coupling contraction. Stage207 established a single-walk correlation criterion and finite-cutoff detection theorem but did not obtain the independent contraction. See [PROOF-207.md](PROOF-207.md) and [CENTRAL-TARGET-207.json](CENTRAL-TARGET-207.json). The Stage206 ledger remains an audit snapshot with all six open gates. Pause local contour refinements absent an independent collective mechanism. Start from existing exact RG maps and Stage17/92's obligations. Separate actual UV scale, IR entrance, full-spectrum bridge and continuum reconstruction. Retain prior winding studies but pause them as the main direction; resume only when they address a continuum obligation. The sufficient scale and gap hypotheses must be proved on actual Wilson quantities, not assumed or validated by toy tests. Generalize beyond SU(2) only after establishing the relevant SU(2) theorem.

Official problem: https://www.claymath.org/millennium/yang-mills-the-maths-gap/
