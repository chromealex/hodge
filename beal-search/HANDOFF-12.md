# HANDOFF-12 — explicit genus-2 descent and relative fields

## Changes
- proof_descent13.py: exact symbolic generator using SymPy; builds degree-14 base-field polynomials, validates genus-2 twist identities, proves irreducibility via finite-field certificates and computes discriminant/norm support.
- tests/verify_descent13.py: independent standard-library verifier with Rabin irreducibility checks, direct cubic checks and exact Bareiss resultants.
- results/descent13-12.json / results/descent13-12-tests.json: actual outputs.
- PROOF-12.md: reduction, relative cyclic cubic tower, ramification, remaining global obligations.

## Verification
Both scripts actually executed on Linux with Python. 11 symbolic identities, 3 degree-14 certificates, 3 relative cubic certificates, 3 real-embedding sign checks and 9 independent exact resultants: PASS. The initial symbolic order-three check used a nested substitution that SymPy did not simplify; corrected the composition by canceling the intermediate expression and reran successfully. Source of the explicit twist formula: Freitas–Naskrecki–Stoll supplementary X1_13_opt.magma (linked in PROOF-12). No Magma execution, no full class-group/Selmer arithmetic, no rational-point classification, no new global exclusion. The absolute degree 84 remains. Historical suites and Metal acceptance were not rerun. No external review or formal Lean proof.

## Reproduction
From beal-search/ with Python 3.8+ and SymPy installed:
```sh
python3 proof_descent13.py --out /tmp/descent13-12.json
python3 tests/verify_descent13.py /tmp/descent13-12.json
python3 tests/verify_descent13.py
```
The independent verifier needs no SymPy; do not run it with Python optimization flags that disable assertions.

## Next
Certified arithmetic in the relative cubic extension, S-units and class-group 2-torsion; establish local Kummer images at the bad primes and determine a feasible completeness proof for the genus-2 twists. Track all four Stage 08 pairs; the field tower is not a proof of (3,4,13).