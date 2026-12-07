# Stage 02 handoff

Parent: b580a165aeabc49238a1ee87b49dc678512e7450.
Scope: sharper single-site Dobrushin estimates and time-weighted path sums for the Stage 01 transfer operator; not actual block coupling.

Files: PROOF-02.md, weighted.mjs, weighted-test.mjs, weighted-cli.mjs, HANDOFF-02.md. Existing Stage 01 files remain unchanged.

API: tanhUpper(n,d), weightedCertificate(n,d,bits=40), checkCertificate(n,d,c), using positive BigInt rational beta. The witness is exact, with dyadic ratio upper bound and rational lower bound on a*Delta. The CLI accepts beta numerator/denominator and optional bit precision.

Verification: 13/13 Stage 02 test functions passed in the JavaScript tool runtime before generating the ES modules. Node CLI, combined suite, CI and Lean have not been run at this stage. Reproduce:
    node yang-mills/test.mjs
    node yang-mills/weighted-test.mjs
    node yang-mills/weighted-cli.mjs 1 20
    node yang-mills/weighted-cli.mjs 143 2000

Limitations: classical comparison theorem remains a dependency, no novelty claim or formal proof. A failed criterion does not show gap closure. The expanded strong-coupling interval is still far from the weak-coupling continuum regime. Next: rigorous block conditional coupling or a fundamentally different weak-coupling estimate.
