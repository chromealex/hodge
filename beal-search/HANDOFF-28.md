# HANDOFF-28 — complete first triadic image for 864b1

## Delivered
- PROOF-28.md: explicit degree-two local field, complete cube
  coordinates, four certified points and exact local membership test.
- proof-local28.py and results/local28.json: actual executed discovery
  and witness certificate.
- results/local28-replay.json: higher-precision replay summary.
- tests/verify_local28.py and results/local28-independent.json:
  independent exact arithmetic verifier and actual output.

## Verification
Python in the Linux container, no optional packages required.
At 3^24, eleven x trials and eighteen usable evaluations yielded
four independent vectors; all 54 unit classes checked. At 3^28
the same rows were found. Independent exact Z[omega] calculation
verified root residual 46, derivative valuation zero, normalized
class precision margin >=27, rank four and valuation projection
rank one. Primary generator, primary JSON and independent verifier
blob hashes match the local files. The verifier input used the
864b1 polynomial fetched from the repository. No GP or full
historical suite rerun, no new Mac BNF output received. The
local image dimensions 7,7 at the two remaining places over 3
are still targets, not computed bases.

## Reproduction
From beal-search/:
```sh
python3 proof-local28.py > /tmp/local28.json
cmp /tmp/local28.json results/local28.json
python3 tests/verify_local28.py results/descent13-12.json /tmp/local28.json
```
For a higher precision replay (do not use Python -O):
```sh
python3 - <<'PY'
import runpy
f=runpy.run_path('proof-local28.py')['audit']
a=f(24,6); b=f(28,6)
assert a['rank']==b['rank']==4
assert [x['row'] for x in a['basis']]==[x['row'] for x in b['basis']]
print('PASS', b['rank'], b['trials'])
PY
```

## Next
Construct the two degree-six K-completions above 3 and their
local cube-class coordinate systems. Seek rank seven in each
with certified evaluations of the Stage 26 function on points
or generic effective degree-two divisors. Do not equate the
completed local dimension with a global Selmer bound. All four
global target/twist cases remain open. No search/checkpoint changes.
