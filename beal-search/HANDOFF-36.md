# HANDOFF-36 — unified localization for all three models

## Delivered

- localize36.py: model-aware local characters and exact obstruction
  rank/kernel; explicit physical ambient subspace for 864a1.
- local2degree33.py, local6split33.py: localization hooks, default
  outputs preserved.
- convert32.py, convert36.py: parameterized exact tower conversion
  and model-aware wire parser.
- tests36.py, results/local36-tests.json: actual executed checks.
- PROOF-36.md: physical ambient spaces, upper-bound criterion and
  the nonzero global reference class in all three models.

## Reproduce

From beal-search/ with Python and SymPy:

```sh
python3 tests36.py > /tmp/local36-tests.json
cmp /tmp/local36-tests.json results/local36-tests.json
for m in 864a1 864b1 864c1; do
  python3 localize36.py "$m" reference31.json --out "/tmp/ref-$m.json"
done
```

For an actual complete supported export in the Stage 32 wire format:
```sh
python3 convert36.py 864b1 /path/to/complete-export.log /tmp/products36.json
python3 localize36.py 864b1 /tmp/products36.json --out /tmp/obstructions36.json
```
Other model conversions work with correctly generated logs; the
existing GP exporter itself still only targets 864b1 and has not
been executed in this environment.

## Actual verification

All three models PASS; all nine reference blocks nonzero with
zero obstruction. Physical ambient dimension 36 and quotient
dimension 18 for each. 45 product controls, 12 multiplication
tests, 6 cross-model rejections, 1 auxiliary-only rejection,
15 matrix cases and 1089 exhaustive coefficient checks.
Power-basis independence modulo 5 for all three. Precision
replay agrees. The modified 864a1 default discovery outputs
match the saved Stage 33 hashes. No new GP run.

## Next

Obtain the actual BNF result and certify the class-group 3-rank.
Generalize and runtime-test the GP export for all models, and
process supported global generators. To prove the rank bound
<=12 it suffices to attain obstruction rank >=9+c for 864a1
or >=10+c for either other model, with a certified c. The
reference class gives a lower bound 2 for each genus-two
Jacobian but does not help the obstruction rank. The complete
global Selmer calculation remains open. Do not restart the
ongoing Mac BNF merely for this stage. All four global
target/twist pairs remain open.
