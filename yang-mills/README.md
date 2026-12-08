# Yang–Mills mass gap research — SU(2)

Research branch, not a solution of a Millennium Prize Problem. All material is isolated in this directory.

## Start

Requires Node.js 18+; no npm dependencies.

    node yang-mills/test.mjs
    node yang-mills/run-all.mjs
    node yang-mills/continuum-route-audit-test.mjs

The bound CLI accepts integer numerator and denominator of Wilson coupling beta and the number of spatial links. It outputs exact symbolic dyadic or rational bounds for the dimensionless gap, not an estimate of the continuum mass.

## Status after Stage 153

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

See [PROOF-153.md](PROOF-153.md) and [CONTINUUM-OBLIGATIONS.json](CONTINUUM-OBLIGATIONS.json). Start from existing exact RG maps and Stage17/92's obligations. Separate actual UV scale, IR entrance, full-spectrum bridge and continuum reconstruction. Retain prior winding studies but pause them as the main direction; resume only when they address a continuum obligation. The sufficient scale and gap hypotheses must be proved on actual Wilson quantities, not assumed or validated by toy tests. Generalize beyond SU(2) only after establishing the relevant SU(2) theorem.

Official problem: https://www.claymath.org/millennium/yang-mills-the-maths-gap/
