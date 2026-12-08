# HANDOFF-33 — all triadic local images for 864a1

## Delivered
- local2degree33.py: exact degree-two completion and six
  cube-class coordinates; full image rank 3.
- derive33cubic.py, local32degree33.py: (3,2) completion,
  fourteen coordinates and full image rank 7.
- derive33sextic.py, local6split33.py: (6,1) completion,
  both omega factors, faithful auxiliary-field coordinates
  and full image rank 8.
- results/local33-summary.json, verify33.py,
  results/local33-tests.json: actual executed outputs,
  basis matrices and separate rank/valuation/hash checks.
- PROOF-33.md: proof of completeness and support refinement.

## Executed tests
The three Python generators were actually run at the
two stated precisions. All rows agree. The independent
span enumeration checks all 8775 combinations.
Six generated-output hashes, all three RREF spans and
valuation projection dimensions 1,0,0 verified.
Source and compact summary blobs match the executed files.
No independent second field engine or GP execution.

## Reproduction
From beal-search/:
```sh
python3 local2degree33.py 24 > /tmp/local33-21.json
python3 local2degree33.py 28 > /tmp/local33-21-replay.json
python3 local32degree33.py 2 30 > /tmp/local33-32.json
python3 local32degree33.py 2 34 > /tmp/local33-32-replay.json
python3 local6split33.py 4 30 > /tmp/local33-61.json
python3 local6split33.py 4 34 > /tmp/local33-61-replay.json
python3 verify33.py results/local33-summary.json \
  /tmp/local33-21.json /tmp/local33-21-replay.json \
  /tmp/local33-32.json /tmp/local33-32-replay.json \
  /tmp/local33-61.json /tmp/local33-61-replay.json \
  > /tmp/local33-tests.json
cmp /tmp/local33-tests.json results/local33-tests.json
```
Do not use Python -O; the generators rely on assertions.

## Next
Compute the relative decomposition at 2 and the
nontrivial dyadic local images for 864a1. Above 3 only
one M place and two L places can now remain in support.
Then construct the global S-class data and localization
matrices. No global class-rank or Selmer dimension
bound, no rational-point completeness and no new
target/twist exclusion. Mac BNF for 864b1 and all
counterexample-search checkpoints untouched.
