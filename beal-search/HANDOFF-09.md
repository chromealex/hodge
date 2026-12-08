# HANDOFF-09 — rational j sieve and local prime 13

## Delivered
- PROOF-09.md: correct local mod-13 representation comparison, exact signed rational-j reconstruction equivalence, projective residue sieve, remaining global obligations.
- proof-j13.mjs: exact BigInt decoder, canonical ratio normalization, point-count generator for 44 primes and rational-j filter for each of the four Stage 08 survivors.
- proof-j13-run.mjs: JSON certificate generator and --j numerator denominator diagnostic.
- tests/verify_j13.mjs: independent point-count/finite-field verifier and exact power-table oracle.
- results/j13-09.json, results/j13-09-summary.json, results/j13-09-tests.json: certificates and actual verification result.

## Results and limitations
44 primes; 518448 eligible residue profiles; 176 target traces and ratio sets; 48 twist-associated mod-13 profiles; 624 mod-169 lift pairs; 124884 reduced-fraction checks and 27 positive controls, PASS. All four candidates force gcd(U V W,13)=1, and all three known target j values fail the exact decoder. All four combinations still survive the tested necessary conditions. No new bounded search or complete signature proof. The actual generator and independent verifier functions were executed in the JavaScript tool environment against the prior Stage 08 GitHub result; the verifier loaded the new code and data back from GitHub blobs. The Node CLI wrapper and historical C++/Metal suites were not executed here. External review and formal verification remain pending.

## Reproduction (Node.js 18+)
From beal-search/:
```sh
node proof-j13-run.mjs /tmp/j13-09.json
node tests/verify_j13.mjs /tmp/j13-09.json
node tests/verify_j13.mjs
node proof-j13-run.mjs --j -13824 1
```
The last command checks a rational j as numerator/denominator, not j/1728. The local sieve is a necessary-condition filter; the exact decoder either produces independently checkable primitive signed bases or rejects that j. Do not equate finite local compatibility with a rational-point proof.

## Next
Import and validate Fisher's X_F(13,1) equations for 864a1,864b1,864c1; verify the modular j-map and known rational points before applying the new exact decoder. Seek a global rational-point bound/classification or an additional global descent. Metal hardware acceptance remains outstanding.
