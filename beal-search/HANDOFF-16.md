# HANDOFF-16 — fixed squareclass and certified maximal orders

## Changes
- PROOF-16.md: genus-2 squareclass identity, reduction from 14th-power
  classes to an explicit coset of seventh-power classes, maximal-order
  certificate argument, remaining class-group obligations.
- proof_order16.py: candidate bases via SymPy Round Two, exact independent
  verification of the full order multiplication table, trace determinant,
  p-radical multiplier criterion, and local decomposition via idempotents.
- results/order16.json and order16-tests.json: actual integral bases and
  exact test outputs.
- proof_class16.gp: optional provisional class-group calculation and
  quotient/full certification workflow, not executed here.

## Actual verification
Both generation and verify-only were executed in the Linux container.
3 bases, 8232 integer multiplication entries, 9 p-maximality checks,
2 symbolic polynomial identities and 3 rational squareclass checks PASS.
The two verification outputs agree byte-for-byte. The initial SymPy
prime_decomp call hit an AssertionError at 3 for two fields; the
committed code avoids this routine and determines the prime types
directly from the finite maximal-order algebra. There is no class group,
unit generator or global point computation. PARI/GP not installed;
the attempted network retrieval of a package failed. GP script syntax
and execution have not been tested here. Previous C++ and Metal suites
were not rerun and search files are untouched.

## Reproduction (Python with SymPy)
From beal-search/:
```sh
python3 proof_order16.py results/descent13-12.json --certificate results/order16.json --out /tmp/order16-tests.json --verify-only
cmp /tmp/order16-tests.json results/order16-tests.json
# Regenerate separately if desired:
python3 proof_order16.py results/descent13-12.json --certificate /tmp/order16.json --out /tmp/order16-generated-tests.json
```
For a machine with PARI/GP installed, a provisional calculation with
quotient certification can be attempted with:
```sh
printf 'beal_target=1; beal_full=0; read("proof_class16.gp"); quit();\n' | gp -q -s 256M
```
Use beal_target=2 or 3 for the other fields, or 0 for all three.
Use beal_full=1 for full certification including fundamental units.
Do not infer success from the provisional output. Require the explicit
certification marker, and review the log for errors. This is separate
from the continuously running Mac search; do not rebuild or touch
its checkpoint directories.

## Next
Certified class-group 7-primary data, fundamental units and explicit
seventh-power classes. All four global combinations remain open.
