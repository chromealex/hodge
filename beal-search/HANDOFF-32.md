# HANDOFF-32 — exact GP-to-localization bridge

## Delivered
- convert32.py: exact power-basis to tower converter and strict
  parser for complete supported compact-product records.
- tests32.py and results/export32-tests.json: executed Python tests.
- export32.gp: proposed preflight, exact BNF checkpoint, compact
  S-unit export with principal-ideal support checks, separate
  quotient-certification mode.
- PROOF-32.md: exact conversion argument, support and rank criteria,
  computation scope and negative exploratory results.

## Verification
Python/SymPy tests executed and rerun with identical output.
Power basis independence witness p=5, 20 multiplication tests,
6 rejected malformed exports, exact reference roundtrip and
three local blocks at two precisions: PASS. GP driver not run;
synthetic export fixture is not a real BNF. No new supported
global class or obstruction rank >0. Preliminary exploratory
norm searches did not produce new candidates. No Mac changes.

## Reproduce Python checks
From beal-search/:
```sh
python3 tests32.py > /tmp/export32-tests.json
cmp /tmp/export32-tests.json results/export32-tests.json
```
Requires Python and SymPy. Do not disable assertions in the
inherited local field engines.

## Proposed GP use (not runtime-tested here)
Use a fresh worktree and fresh output directory, keep
currently running Mac bnfinit undisturbed. For example:
```sh
SCRIPT=/absolute/path/to/beal-search/export32.gp
mkdir -p /Volumes/KINGSTON/BealResearch/proof-runs/stage32
cd /Volumes/KINGSTON/BealResearch/proof-runs/stage32
{ printf 'beal_mode=0;\n'; cat "$SCRIPT"; printf 'quit();\n'; } |
  caffeinate -i gp -f -q -s 512M -D parisizemax=8000000000 |
  tee preflight.log
```
Expect FIELD_AND_MAP_CERTIFIED 1, SUPPORT_PRIME_COUNT 4,
PREFLIGHT_DONE. Mode 0 does not run bnfinit.
Only after the current run is finished and exact unit
data are needed, in a fresh directory replace mode 0
with mode 1, enable -D nbthreads=8 and optionally
threadsize/threadsizemax as in the successful parallel
run, and save the complete log. Mode 1 saves bnf32.gpbin
immediately after a completed BNF, then exports. This
does NOT checkpoint an incomplete BNF search. Mode 2
reloads that file and exports, mode 3 reloads and
certifies only. With mode 1 or 2, beal_certify=1 also
requests quotient certification after export. Avoid
appending a second BNF checkpoint to the same file.
No recommendation to restart the user's current job.

After a complete actual export, from beal-search/:
```sh
python3 convert32.py /path/to/complete-export.log /tmp/products32.json
python3 localize31.py /tmp/products32.json --out /tmp/obstructions32.json
```
The coefficient kernel is not a Selmer dimension without
certified global generation and independence. For a rank
upper bound the partial-basis criterion needs only actual
proved support, a certified class-group 3-rank upper bound c,
and an actual constraint rank r>=10+c. Driver support check
is exact PARI ideal arithmetic, not independent Python proof.

## Next
Obtain the result of the running degree-56 BNF. If necessary
use the exact-unit export and checkpoint driver after the
preflight. Apply the localization/intersection code to actual
supported products and verify their obstruction rank; no
numerical rank bound has been achieved yet. All four global
cases remain open.
