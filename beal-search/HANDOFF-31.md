# HANDOFF-31 — global localization and actual global reference class

## Delivered
- PROOF-31.md: exact global intersection, partial-basis upper-bound
  criterion, compact tower product conventions and rank >=2 proof
  for Jac(Y_864b1)(K).
- localize31.py: exact compact-product localization and kernel engine.
- reference31.json: actual rational divisor descent value.
- tests31.py and results/local31-tests.json: executed test output.
- proof-local28.py, proof-local29.py, proof-local30.py: optional
  localization hook; default outputs unchanged.

## Verification
Python tests executed locally and rerun successfully. Reference
nonzero in each of the three triadic blocks and in each proved
local image. Precision replay matches. Fifteen blockwise product
controls, full ambient codimension 18, thirty matrix cases,
5460 exhaustive coefficient checks. Primary previous local
outputs preserved (Stage 28 Git blob, Stage 29/30 SHA-256).
Source/primary certificate hashes checked. No new GP run,
no global S-unit basis, no certified global 3-class bound, no
global obstruction rank computed. The lower bound >=2 is for
the genus-two Jacobian over K, not for B(Q).

## Reproduce
From beal-search/:
```sh
python3 tests31.py > /tmp/local31-tests.json
cmp /tmp/local31-tests.json results/local31-tests.json
python3 localize31.py reference31.json --out /tmp/local31-reference.json
```
Do not use Python -O; the inherited local engines use assertions.
For other products follow reference31.json, ensuring nonzero
factors and global S-support independently. The coefficient
kernel reported by the script is NOT a Selmer dimension without
certified global generation and independence.

## Next
Obtain the Mac BNF outcome and certify the ordinary class-group
3-rank upper bound; generate actual supported elements in tower
coordinates (or compute a full global basis). If c bounds the
ordinary class-group 3-rank of L, obstruction rank >=10+c on any
certified supported global classes suffices for dim Sel_lambda<=6.
Prepare a checkpointed compact-unit export and verify absolute
field/tower coordinate conversion if GP is needed for generators.
Do not restart the current Mac BNF job merely to add this export.
All four global target/twist pairs remain open. No changes to
the search engine or checkpoints.
