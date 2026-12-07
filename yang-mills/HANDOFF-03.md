# Stage 03 handoff

Parent 119e5df8e9194cbeecd343da386b3865d1b494db. Changes confined to yang-mills/.

Files: PROOF-03.md, layer.mjs, layer-test.mjs, layer-cli.mjs, HANDOFF-03.md. Existing Stage 01/02 files unchanged.
API: layerCertificate(p,q,bits), verifyLayer(p,q,c), spatialGraph(shape), walkCertificate(shape,source,p,q,K). Positive BigInt rational beta; graph counts retain multiplicities; exact rational witnesses and explicit truncation tail. No simulation or Lean additions.

Mathematical result: covariance bound I/4 for every tilted SU(2) Haar density; whole spatial slice conditional Hamming coupling with kappa=beta/[2(1-6 beta)]; improved uniform fixed-spacing spectral estimate a Delta >= acosh(1/beta-6) when beta<1/7. Spectral step uses Stage 02 single-site weighted comparison, not an unproved block-Gibbs selection theorem.

Verification: 13/13 new test functions passed in the JavaScript tool runtime before serializing to ES modules. Node CLI, combined suite, CI and Lean not run here. Proof is a paper derivation, not independently reviewed or formalized; no novelty claim.

Reproduce:
    node yang-mills/test.mjs
    node yang-mills/weighted-test.mjs
    node yang-mills/layer-test.mjs
    node yang-mills/layer-cli.mjs 1 10
    node yang-mills/layer-cli.mjs 1 10 2 2 2 0 8

Next: exact character coefficients, gauge-invariant block cancellations, certified block integration; seek a fundamentally different weak-coupling bound. All prior continuum limitations remain.
