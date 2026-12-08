# HANDOFF-11 — quartic refinement and j-map

## Changes
- proof-x13-quartic.mjs / proof-x13-quartic-run.mjs: exact normalized quartic recovery with modular ranks, CRT and full integer validation.
- results/x13-11-quartics.json: three Q/F forms and defining quartics, determinants and rank witnesses.
- proof-x13-map.mjs / proof-x13-map-run.mjs: exact projective membership and rational j evaluator, integrated with the Stage 09 decoder in the CLI.
- tests/verify_x13_quartic.mjs: separate direct Hessian evaluation, published coefficient comparison and map controls.
- results/x13-11-map-tests.json / results/x13-11-tests.json: actual results.
- PROOF-11.md: mathematical derivation, exact scope and remaining obligations.

## Verification
Executed the generator and verifier functions in the JavaScript tool environment against the prior GitHub certificates, reading new code/data back from GitHub blobs. All three 588-row systems passed exact checks; rank 209 per accepted modular prime. 1764 independent direct Hessian evaluations, 36 printed coefficient checks, 9 scale checks, 18 off-curve checks PASS. All three tautological j and c6 values agree exactly. First verifier attempt had an incorrect projective coordinate vector; corrected to explicit length seven and reran successfully. Node CLI wrappers and historical C++/Metal suites were not executed here. No Magma or Sage saturation computation, no independent non-tautological j test or rational cusp control, no new rational-point search, no full signature proof, no external review or formal verification.

## Reproduction (Node.js 18+)
From beal-search/:
```sh
node proof-x13-quartic-run.mjs /tmp/x13-11-quartics.json
node tests/verify_x13_quartic.mjs
node proof-x13-map-run.mjs 864a1 1 0 0 0 0 0 0
node proof-x13-map-run.mjs 864b1 1 0 0 0 0 0 0
node proof-x13-map-run.mjs 864c1 1 0 0 0 0 0 0
```
The verifier and CLI use committed certificates. Compare regenerated JSON with the committed result before replacing it.

## Next
Global arithmetic / rational-point completeness, not another small coordinate-height test. Investigate descent or a justified lower-genus quotient and identify what exact computation or theorem would close each target. Hardware Metal acceptance remains outstanding.
