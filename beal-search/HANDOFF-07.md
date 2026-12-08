# HANDOFF-07 — Beal Proof: global Frey trace sieve

## Delivered
- PROOF-07.md: three signed orientations, Frey invariants, published Lemma 8.2 dependency, finite twist support proof, good/multiplicative trace conditions, necessary global restrictions.
- proof-frey13.mjs / proof-frey13-run.mjs: exact character sum and per-prime residue profile generator.
- tests/verify_frey13.mjs: independent exact point-count/frequency verifier, BigInt thirteenth powers, independent prime enumeration and split/nonsplit nodal checks.
- results/frey13-07.json / results/frey13-07-tests.json: full profiles, twist elimination certificates (first failing prime), 70 forbidden divisibility branches, verification summary.

## Actual verification
Generator and verifier executed in the JavaScript tool environment in the current stage. 43 primes, 261031 profiles, 2083 nodal profiles, 172 target traces, 64 twists checked, 42 rejected, 22 remain, 70 forbidden branches. The Node CLI wrappers and historical C++/Metal suites were not run in this stage. No new bounded counterexample search is claimed. No human peer review or Lean formalization. Established external theorem is a dependency, not a new proof of modularity or level lowering. The computations are reproducible but do not establish priority.

## Reproduction (Node.js 18+)
From beal-search/:
```sh
node proof-frey13-run.mjs /tmp/frey13-07.json
node tests/verify_frey13.mjs /tmp/frey13-07.json
node tests/verify_frey13.mjs
```

## Next
Audit Tables 1–3 and Theorem 5.1 in the primary Freitas–Naskrecki–Stoll paper, implement symplectic local filters at 2 and 3, intersect with the 22 signed twists, and specify the remaining rational-point obligations. Keep all source hypotheses and signs explicit. No claim that a complete open signature is resolved. Hardware Metal acceptance remains outstanding.
