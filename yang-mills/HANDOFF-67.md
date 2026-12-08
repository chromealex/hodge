# Stage 67 handoff
Parent 4d697905e36855633b3e2f5b3f7e540b74f419b1. Scope yang-mills only.
Results: uniform tilted Haar cap improves beta power to 16(1+6beta)^(3/2) delta^3. Actual spectral-band repeated cap estimate via Stage61. Fixed m link-disjoint faces, defect sum <=m/[256(1+6beta)] has band probability <=min(1,exp(BaE)2^(m-5ceil(m/2))); mean lower and explicit nonwrapping packing, even torus density threshold 1/[3072(1+6beta)]. Complements Stage61 upper tail. Stage35 exact sparse-color path reconstruction extends to all bounded multiplication matrix elements (2M sqrt(epsilon) for projected vectors, 4M sqrt(epsilon) for band compression of conditional multiplier) and TV <=sqrt(epsilon)+epsilon/2 for reconstructing the path law with its exact band-state retained marginal and stationary conditional law. No independence, chart localization, simultaneous color elimination, closed effective Hamiltonian, weak-coupling gap or continuum construction.
Tests 23/23 JS and emitted replay 23/23; prior 1314 reported functions. Combined Node runner/CI not executed here. Independent proof review open; arithmetic and finite geometry diagnostics are not formal proof.
Next: control successive conditional eliminations with a relative energy/conditional-angle estimate, not individual projections assumed to commute; actual retained-path gap remains missing.
Run:
    node yang-mills/run-all.mjs
    node yang-mills/broad-fluctuations-cli.mjs rough 100 1 32 1 1000000 1 1 1
    node yang-mills/broad-fluctuations-cli.mjs packed 100 1 64 64 64 1 1000000 1 1 1
    node yang-mills/broad-fluctuations-cli.mjs geometry 4 4 4
    node yang-mills/broad-fluctuations-cli.mjs integrate 8 1 128 1 1000000000 1 1 1 1
