# Yang–Mills mass gap research — SU(2)

Research branch, not a solution of a Millennium Prize Problem. All material is isolated in this directory.

## Start

Requires Node.js 18+; no npm dependencies.

    node yang-mills/test.mjs
    node yang-mills/bounds.mjs 1 20 24

The bound CLI accepts integer numerator and denominator of the Wilson coupling beta and the number of spatial links. It outputs exact symbolic dyadic or rational lower bounds for the dimensionless gap, not an estimate of the continuum mass.

## Status ledger

| Claim | Status |
| --- | --- |
| Wilson SU(2) link and plaquette implementation | Implemented; numerical algebra/geometry tests |
| Positive finite-spatial-volume transfer gap, beta > 0 | Paper proof in PROOF.md; classical setting; not Lean-checked |
| Volume-independent transfer gap at 0 < beta < 1/14 | Paper derivation in PROOF.md using classical Dobrushin comparison; not Lean-checked |
| Continuum construction | External October 2026 submission has a favorable initial assessment; not independently rebuilt here |
| Uniform physical gap on asymptotically free trajectory | OPEN |
| All compact simple groups | OPEN in this branch |
| Millennium problem | OPEN |

The uniform strong-coupling bound is a baseline, not a novelty claim. Strong-coupling gap and clustering results are known in lattice gauge theory.

## Roadmap

1. Check the paper arguments against the original transfer-operator and Dobrushin theorems; mechanize all assumptions.
2. Develop block influence bounds and exact interval certificates. Reject any nonuniform bound advertised as a continuum result.
3. Identify the external continuum construction's exact lattice observable and scaling definitions at a pinned revision; reconcile them with our transfer normalization.
4. Seek estimates along a weak-coupling renormalization trajectory, uniformly in spatial volume and lattice spacing, and establish the spectral bridge to the continuum physical Hilbert space.
5. Generalize only after the SU(2) case has been established.

See PROOF.md and HANDOFF-01.md. No Hodge/BSD files are changed.
