# HANDOFF-18 — completed third-model local sieve at 7

## Delivered
- PROOF-18.md: proof of necessary local characters in the regular and singular branches of 864c1; signed W restriction.
- proof-local7-18.py: Python generator, using SymPy for the irreducibility check and exact modular ring arithmetic.
- results/local7-18.json: compact actual certificate summary and full-output SHA-256.
- tests/verify_local7_18.mjs and results/local7-18-tests.json: independent quartic representation and matching exact counts.

## Actual verification
Python ran locally; JavaScript audit ran in the tool environment. The committed Python blob equals the executed source. 2400 inverse/exponent checks, 129 ordinary lifts, 153 character evaluations, 98 degree-one (x,y) checks, 14406 cube-root tests, 4224 assignments/trace checks in the independent implementation passed. Regular 2688, singular 832, intersection 0, projected union 3520, full necessary union 24640. Only c_bar=1 or 6 in the singular branch, for every k>=1. Standalone Node wrapper not executed here. No class-group, unit basis, global Selmer set or rational-point classification. All four global cases survive. No new search results or changes to the Mac search.

## Reproduction
From beal-search/:
```sh
python3 proof-local7-18.py /tmp/local7-18-full.json
shasum -a 256 /tmp/local7-18-full.json
node tests/verify_local7_18.mjs
```
Requires Python with SymPy and Node.js. Do not disable assertions. The Python SHA-256 should match results/local7-18.json. The two finite-field coordinate presentations differ, so the independent verifier compares cardinalities and branch classifications, not raw coordinate vectors.

## Next
Obtain actual certified 7-torsion information and a basis modulo seventh powers for each degree-14 field. Stage 16's GP script remains available but has not been run here. Do not treat the local cardinalities as global candidate counts. No assumptions about the independence of the various local filters.
