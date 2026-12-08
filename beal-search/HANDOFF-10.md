# HANDOFF-10 — explicit X(13) cubic models

## Delivered
- proof-x13.mjs / proof-x13-run.mjs: exact BigInt construction from Fisher's published direct hyperplane algorithm.
- results/x13-10.json: three degree-14 parameter polynomials, hyperplane coordinates, dual quadratic and support spaces, 21 cubic forms (7 per target).
- tests/verify_x13.mjs / results/x13-10-tests.json: independent finite-field subspace verification at 101,103,107, 9/9 PASS.
- proof-x13-search.mjs / results/x13-10-points.json: actual bounded projective search (height 2, 113907 primitive signed-normalized representatives across the models), three tautological points only, outside all extra-line hyperplanes.
- results/x13-10-j.json: actual Stage 09 decoder checks for all three tautological points, all rejected.
- PROOF-10.md: derivation and precise coverage limits.

## Execution and limitations
The exact model generator, finite-field verifier, bounded search and prior j decoder ran in the JavaScript tool environment. The certificate was read back from GitHub blobs for subsequent checks. The Node CLI wrappers and historical C++/Metal suites were not executed here. The original Magma formula files could not be retrieved, and Magma was not used. Cubics contain the curve and 42 lines; classification of a point off all hyperplanes is rigorous using the cited theorem, but the general curve-only ideal and general j-map are not yet implemented. The three found points have known j by the source, not a new covariant evaluator. Height 2 is a finite test, not a bound for all rational points. No remaining curve/twist pair is globally excluded. No formal proof or peer review.

## Reproduction (Node.js 18+)
From beal-search/:
```sh
node proof-x13-run.mjs /tmp/x13-10.json
node tests/verify_x13.mjs /tmp/x13-10.json
node proof-x13-search.mjs 2
node proof-j13-run.mjs --j -216 1
node proof-j13-run.mjs --j -13824 1
node proof-j13-run.mjs --j 1536 1
```
The search reads the committed model certificate. Height 1..3 is supported by this simple exhaustive runner; higher bounds need better search methods.

## Next
Stage 11: curve-only model, exact j-map and global arithmetic obligations. Prioritize a reduction in arithmetic complexity (e.g. quotients/descent) over blind larger-height P^6 enumeration. Keep local/finite computations separate from a complete rational-point theorem.
