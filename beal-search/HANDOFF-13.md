# HANDOFF-13 — relative 2-descent and small good-place images

## Delivered
- proof_local_descent13.py: exact degree-one finite-field image generator, factorization of base polynomials and Sturm signatures.
- tests/verify_local_descent13.py: independent standard-library audit, completeness of small residue-degree list, squareclass/point counts, exact quadratic finite fields for all seven remaining places.
- results/local-descent13-13-summary.json: actual measured counts, exact six restrictive local masks, quadratic place summaries and hashes of reproducible full certificates.
- PROOF-13.md: norm splitting, relative F4 dimension formula, good-reduction descent justification and remaining obligations.

## Reproduction (Python 3.10+ and SymPy)
From beal-search/:
```sh
python3 tests/verify_descent13.py
python3 proof_local_descent13.py --input results/descent13-12.json --out /tmp/local-descent13-13.json
python3 tests/verify_local_descent13.py results/descent13-12.json /tmp/local-descent13-13.json --out /tmp/local-descent13-13-verification.json
```
Do not run with -O; verifier uses assertions. Full generated files are not committed; their hashes and restricted masks are recorded. Generator output labels higher-degree places pending, and the independent verifier completes these (seven quadratic places over 31); read both outputs together. Expected PASS: 568 degree-one checks, seven quadratic checks, 1433 irreducible factor checks on degree-one places, 575 total good places. The full previous Stage 12 generator and verifier were also rerun and reproduced. All actual tests ran on Linux; no PARI, Magma or Sage computation, no class-group or full Selmer-set result, no global rational-point exclusion. Historical C++/Metal suites were not rerun.

## Next
Compute certified S-class-group 2-torsion and S-unit generators in the tower, identify restriction maps and bad-place local images, then use a global completeness method. Relative norm splitting gives structure but cannot replace those arithmetic calculations.
