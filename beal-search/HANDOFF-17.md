# HANDOFF-17 — local seventh-power sieve

## Delivered
- proof-local7-17.mjs and proof-local7-17-run.mjs: exact character and affine-set generator at 7.
- results/local7-17.json: 28 compact orbit entries, local counts and ranks.
- tests/verify_local7.py and results/local7-17-tests.json: independent Python implementation and actual matching checksum/counts.
- PROOF-17.md: local unit-character argument, Hensel parametrization, norm condition and limitations.

## Actual verification
Generator executed in JavaScript environment. Independent Python audit executed on Linux: 2 irreducibility checks, 28 distinct Frobenius residues, 196 Hensel lifts, 1372 local class calculations, both ranks 13. Generator additionally checks 1372 direct quotient-character identities and 1372 trace conditions. Both orbit checksums match. The Python certificate-file comparison option and standalone Node CLI wrapper were not executed here. The test output's trace_checks column is the generator count, not a claim that the Python implementation reran those checks.

No class group, fundamental unit basis, or global point set computed. An exploratory reduced-basis unit search yielded only the identity and does not prove a limitation on units. No new complete signature exclusion. No search-engine changes or Mac checkpoint changes. Previous C++ and Metal suites not rerun.

## Reproduction (Node.js 18+, Python and SymPy)
From beal-search/:
```sh
node proof-local7-17-run.mjs /tmp/local7-17.json
cmp /tmp/local7-17.json results/local7-17.json
python3 tests/verify_local7.py results/descent13-12.json --certificate results/local7-17.json
```
For the class group use the Stage 16 GP workflow in a separate checkout with PARI/GP. Inspect the provisional versus certified markers; the GP script has not been run in this environment.

## Next
Certified 7-primary class groups and mod-7 unit generators; apply the actual local character matrix; complete 864c1 local analysis including the singular j mod 7 branch. All four global target/twist combinations remain open.
