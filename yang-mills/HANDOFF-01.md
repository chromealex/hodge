# Stage 01 handoff — 2026-12-07

Scope: pure SU(2), standard Wilson normalization, finite spatial 3-torus and Euclidean time. No changes outside yang-mills/.

Changed files: README.md, PROOF.md, lattice.mjs, test.mjs, bounds.mjs, HANDOFF-01.md.

Architecture: dependency-free ES modules; explicit positive-link indexing, periodic shifts, quaternion SU(2) product/inverse, gauge transform, oriented plaquettes, Wilson action, temporal-gauge log-transfer kernel, incidence enumeration and exact rational bound metadata. No Markov-chain sampling or numerical spectroscopy is implemented. No Lean proof is implemented.

Mathematical deliverables: (B) an all-beta finite-spatial-volume bound via ground-state minorization, (C) a uniform finite-spacing strong-coupling bound via Dobrushin comparison for the auxiliary periodic time ensemble and the spectral trace argument. Both are paper derivations; their validity is independent of the numerical smoke tests. Classical results are used; no novelty claim.

Verification: 12/12 test functions executed successfully in a JavaScript runtime before generating the committed ES modules. Node CLI execution, CI, formal proof checking, external Lean build and independent mathematical review have not yet been performed. Run node yang-mills/test.mjs locally for reproduction.

Next: independently review the transfer trace identity, comparison hypotheses and spectral argument; formalize the results without added axioms or placeholders. Develop a time-weighted/block influence certificate and look for estimates valid at larger beta. The required weak-coupling continuum bound is open. Do not equate classical strong-coupling bounds with the Clay problem.
