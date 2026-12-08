# HANDOFF-14 — rational j projection at all small good places

## Changes
- proof-descent-j14.mjs / proof-descent-j14-run.mjs: projection of the Stage 12 genus-2 models over F_p and F_(p^2), intersection over places above the same p, comparison with Stage 09.
- tests/verify_descent_j14.mjs: independent pair-valued finite-field arithmetic, homogeneous projective evaluation and point counting, complete factor-degree audit via Frobenius gcd.
- results/descent-j14.json: full reproducible certificate (575 places).
- results/descent-j14-summary.json / results/descent-j14-tests.json: measured results, including the list of universal forbidden residue branches.
- PROOF-14.md: proof of necessary projective specialization and divisibility restrictions.

## Actual verification
Stage 13 is already on the branch at d26015f3. Stage 14 generator and independent verifier functions executed in the JavaScript tool environment using GitHub data. 575 places (568 degree 1, 7 degree 2), 308 model-prime groups, 305022 finite-field points, 564 Frobenius factor-degree audits, 107 prior-filter intersections: PASS. No refinement of prior ratios at primes <=199; 230 new model-prime groups beyond 199, 44 universal coordinate restrictions from 27 primes with all three models represented. At five new primes (227,751,911,983,1097) all coordinates must be units. No global pair eliminated. No class-group, S-unit, full Selmer or bad-place Kummer computation performed. The Node CLI wrappers and historical C++/Metal suites were not executed here. No Lean proof or external review.

## Reproduction (Node.js 18+)
From beal-search/:
```sh
node proof-descent-j14-run.mjs /tmp/descent-j14.json
cmp /tmp/descent-j14.json results/descent-j14.json
node tests/verify_descent_j14.mjs
```
The verifier reads committed data. For an extension, preserve the norm bound and explicitly handle higher residue degrees if needed; the generator enumerates degrees 1 and 2, and the independent verifier checks all admissible degree counts at the current bound.

## Next
Certified S-class-group and S-unit arithmetic, preferably in relative fields; compute the actual global norm-square candidates and apply local filters at 2,3,13, then prove rational-point completeness. Do not equate the expanded sieve with a proof of (3,4,13).