# HANDOFF-08 — square-coordinate and symplectic refinement

## Changes
- PROOF-08.md: source-specific derivation, twist support, square-coordinate constraints and remaining global obligations.
- proof-symplectic13.mjs / proof-symplectic13-run.mjs: deterministic intersection of Stage 07 data with published local conditions.
- results/symplectic13-08.json: all rejections, four survivors and 90 forbidden branches.
- tests/verify_symplectic13.mjs: separate table-driven verifier, including general odd-d row 2 for 864b1, exact BigInt mod-72 checks and trace-profile reintersection.
- results/symplectic13-08-tests.json: measured verifier output.

## Actual verification
Generator and separate verifier executed in the JavaScript tool environment using the Stage 07 GitHub data and the newly uploaded result blob. PASS: 2112 residue-class checks, 12 twist-associated class witnesses modulo 72, 688 trace-branch comparisons. 22 input combinations, 18 rejected, 4 remain. 90 forbidden branches (20 additional), no all-unit branch eliminated. The verifier checks the intersection with Stage 07's previously verified trace profiles; it does not rerun their point counting or reprove the published theorems. Node CLI wrappers and historical C++/Metal suites were not executed here. No Lean proof or external peer review, no new bounded counterexample search.

The simplified generator is specific to the exact Stage 07 candidate set, not a general-purpose local symplectic classifier. The general odd-d row-2 possibility for 864b1 is absent from that input and is retained in the independent verifier. Do not reuse the simplified predicate with new candidate sets without generalizing it.

## Reproduction (Node.js 18+)
From beal-search/:
```sh
node proof-symplectic13-run.mjs /tmp/symplectic13-08.json
node tests/verify_symplectic13.mjs /tmp/symplectic13-08.json
node tests/verify_symplectic13.mjs
```

## Next
Investigate global rational-point restrictions on X_864a1(13), X_864b1(13), X_864c1(13). Consider further local conditions at 13 only with rigorously established hypotheses, and the fourth-power condition via the modular j-map. Do not claim a complete exclusion from the four surviving combinations. Hardware Metal acceptance remains pending.
