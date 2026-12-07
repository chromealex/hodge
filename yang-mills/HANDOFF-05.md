# Stage 05 handoff

Parent 0f60e252fa54a6abde1a6bf3e3150aa38ea2a4e9. All changes isolated in yang-mills/.

Files: PROOF-05.md, spin-networks.mjs, spin-networks-test.mjs, spin-networks-cli.mjs, run-all.mjs, HANDOFF-05.md.

API: fusion(ns), invariantDimension(ns), projector(ns), graph(vertices,edges), sectorDimension(G,ns), countSectors(G,cutoff), insertionCandidates(G,ns,cycleEdges), loopInsertion(n). Labels are n=2j. Exact BigInt multiplicities; signed rational entries [numerator,denominator] in the polynomial basis, diagonal metric, raising matrix and singlet basis. Enumeration and projector budgets are explicit.

Results: exact physical-sector dimensions, vertex Haar projector in a self-dual polynomial model, necessary fundamental loop insertion selection rules, exact single-cycle observable matrix, and paper kinetic truncation norm estimate. Oriented duality maps and full cubic interacting insertion amplitudes are not implemented. No improvement to the full-transfer strong-coupling interval, continuum proof or novelty claim.

Verification: 17/17 new test functions passed in the JavaScript tool runtime before generating the ES modules. Node CLI, combined suite, CI and Lean not run here. Mathematical derivations are not independently reviewed.

Reproduce:
    node yang-mills/run-all.mjs
    node yang-mills/spin-networks-cli.mjs vertex 1 1 1 1
    node yang-mills/spin-networks-cli.mjs vertex 2 2
    node yang-mills/spin-networks-cli.mjs cycle 4 2

Next: explicit oriented duality maps, local Haar integration of polynomial matrix coefficients and normalized overlap matrices on intersecting plaquettes, then certified interacting truncation errors with volume dependence exposed.
