# HANDOFF-15 — degree-14 ideal descent

Mathematical stage, separate from HANDOFF-15-search. The automatic search
engine and Mac checkpoints are untouched.

## Delivered
- PROOF-15.md: transport of K, norm and valuation identity, local factorization
  at 13, global fourteenth-power ideal relation, unit/class-group descent,
  prime splitting criterion.
- proof-ideal15.mjs and proof-ideal15-run.mjs: exact certificate generator.
- tests/verify_ideal15.py: independent SymPy factorization and certificate audit.
- results/ideal15.json, ideal15-summary.json, ideal15-tests.json: measured outputs.

## Verification
Generator executed in the JavaScript tool environment from the prior
GitHub certificate. Independent direct factorization executed with SymPy
on Linux: 1998 factorizations, 3 mod-13 factorizations and 3 constant-term
valuation checks. Canonical row sequence SHA-256 agrees with GitHub data:
0624649c7b1f53c8ca87ec31e221eae4db61aedf62cdd30d71e51bdb72e40d55.
The Python verifier also exposes row-by-row certificate checks for reproduction;
the initial independent run compared the canonical digest rather than loading
the full GitHub file locally. Node CLI wrapper not executed here. Historical
C++/Metal suites were not rerun.

Forbidden p|W: 526 (864a1), 540 (864b1), 529 (864c1) among 666 primes
per model; 349 universal, 242 beyond 1153. Conditional residue tests at
p=1 mod 13 are saved separately. All four global cases still survive.
The class groups and unit generators have not been computed; no claim
of proving a complete signature or a new numerical counterexample bound.

## Reproduction
From beal-search/:
```sh
node proof-ideal15-run.mjs /tmp/ideal15.json
python3 tests/verify_ideal15.py /tmp/ideal15.json
python3 tests/verify_ideal15.py
```
Requires Node.js 18+ and Python with SymPy. Do not disable assertions.

## Next
Certified degree-14 class-group 2/7-primary arithmetic and unit generators,
then impose the explicit ideal and norm constraints. The degree-84 descent
remains a possible necessary tool for rational-point completeness.
