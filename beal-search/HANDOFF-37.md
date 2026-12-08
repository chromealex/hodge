# HANDOFF-37 — alternate degree-56 arithmetic route

## Delivered

- PROOF-37.md: D4 normal closure and invertible transfers of
  relative supported cube spaces and class 3-torsion; theoretical
  discriminant comparison and support calculation.
- transfer37.py: exact compact alternate-field norm conversion.
- tests37.py and results/transfer37-tests.json: executed tests.
- export37.gp: generalized, NOT runtime-tested GP driver for all
  three targets and both field choices.

## Executed verification

Python and SymPy tests were run twice, byte-identical output.
All three alternate polynomials irreducible of degree 56;
power-basis independence modulo 5; exact reference transfer
composition and 9 local blocks at two precisions; six
wrong-model exports rejected. Eight permutation-character
checks and sixteen regular-module vector checks. Source and
test output hashes checked. Expected discriminants derived
mathematically, not measured by a new nfinit. No new GP run,
global generators with nonzero obstruction or class certificate.

## Reproduce

From beal-search/ with Python and SymPy:

```sh
python3 tests37.py > /tmp/transfer37-tests.json
cmp /tmp/transfer37-tests.json results/transfer37-tests.json
```

If testing GP on the Mac, use a fresh directory, a verified
updated script path and mode 0 first; do not interrupt the
existing job. Example for the alternative 864a1 field:

```sh
SCRIPT=/absolute/path/to/beal-search/export37.gp
mkdir -p /Volumes/KINGSTON/BealResearch/proof-runs/stage37-a1-alt
cd /Volumes/KINGSTON/BealResearch/proof-runs/stage37-a1-alt
{ printf 'beal_target=1;\nbeal_alt=1;\nbeal_mode=0;\n'; cat "$SCRIPT"; printf 'quit();\n'; } |
  caffeinate -i gp -f -q -s 512M -D parisizemax=8000000000 |
  tee preflight.log
```

Expected FIELD_AND_MAP_CERTIFIED 1, SUPPORT_PRIME_COUNT 3,
PREFLIGHT_DONE. No bnfinit in mode 0. Driver not yet
runtime-tested. beal_target=1,2,3 selects a1,b1,c1; beal_alt=0
selects original and 1 alternative. Mode 1 computes exact
BNF, saves and exports; mode 2 reloads and exports; mode 3
reloads and certifies only; mode 4 computes class-only BNF,
saves and certifies. Use a fresh checkpoint directory for
mode 1 or 4. Existing Mac computation is untouched.

For a real complete supported alternate-field export:

```sh
python3 transfer37.py 864a1 /path/to/complete-export.log /tmp/products37.json
python3 localize36.py 864a1 /tmp/products37.json --out /tmp/obstructions37.json
```

For original-field exports use convert36.py instead.
The norm transfer preserves support, but the Python parser
does not independently certify the GP support check. The
coefficient kernel is not a Selmer dimension unless the
global basis is certified. One can use the class-rank bound
from either field and obstruction ranks from any actually
supported generators. The alternate a1 discriminant is
nine times smaller; its practical runtime advantage is not
known. The other alternative discriminants are larger.

## Next

Obtain the existing 864b1 BNF output; certify an ordinary
class-group 3-rank upper bound. After GP preflight, try the
alternative route if useful, particularly for 864a1.
The actual global obstruction-rank lower bound remains zero.
No numerical Selmer upper bound, rank <=12 proof, or new
target/twist exclusion. All four global cases remain open.
