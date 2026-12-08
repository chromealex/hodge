# HANDOFF-06 — Beal Proof: local obstruction audit

## Delivered
- PROOF-06.md: finite exceptional-prime bound, proof using additive characters/Gauss sums, local lifting and a universal limitation of finite congruence-only arguments.
- proof-local.mjs / proof-local-run.mjs: witness search and deterministic audit of all 120 multisets of three distinct odd primes <=31.
- results/proof-local-06.json: 120 signature records, 88 exceptional prime checks, all with nonzero witnesses.
- tests/verify_proof_local.mjs: independent exact BigInt witness checks, Eratosthenes prime enumeration, orientation checks and brute small-prime residue tests.
- results/proof-local-06-tests.json: actual verifier output.

## Verification
The generator and independent verifier functions were executed in a JavaScript isolate, reading the committed data blob back from GitHub for the independent check. Results: 120/120 signatures, 88/88 exceptional witnesses, 528/528 orientation checks and 2880/2880 small odd prime tests. Independent prime sieve bound 475575. The Node CLI wrappers and existing C++/Metal suites were not executed in this stage. No new counterexample search range is claimed. No human peer review or formal Lean proof; the theorem proof is supplied for review and the finite certificate is machine-checkable. This does not resolve any global Beal signature.

## Reproduction (Node.js 18+)
From beal-search/:
```sh
node proof-local-run.mjs /tmp/proof-local-06.json
node tests/verify_proof_local.mjs /tmp/proof-local-06.json
node tests/verify_proof_local.mjs
```

## Next
Formalize the finite reduction, witness checking and parity first. The analytic Gauss sum inequality and Hensel lifting are separate proof obligations for formal verification. Extend to signatures with 4 or repeated prime exponents only after handling their distinct sign/derivative cases. For global proof progress, audit known Frey-curve results and identify one genuinely unresolved signature with feasible global arithmetic. Metal acceptance remains outstanding.
