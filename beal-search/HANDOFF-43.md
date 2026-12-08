# HANDOFF-43 — targeted ideal-power lattice experiment

## Delivered

- ideals43.py: simple-root Hensel lifts for good degree-one
  prime ideals; exact congruence-kernel basis and determinant
  proof for P and P^3, followed by bounded LLL discovery.
- combine43.py: exact support checks, good-prime kernel pruning,
  precision replay and combined obstruction rank.
- verify43.py: independent degree-28 determinant checks,
  forced-zero rank certificates and final rank verification.
- results/stage43-summary.json: actual executed counts, selected
  ideals, indices, norms, matrix ranks and full-output SHA-256 hashes.
- PROOF-43.md: mathematical justification and limitations.

## Reproduce

From beal-search/ with Python, SymPy, NumPy and mpmath.
First generate the full Stage 42 certificates as in HANDOFF-42.
The order and combined relation files must have the recorded
Stage 42 SHA-256 values.

```sh
OLD=/tmp/beal42
WORK=/tmp/beal43
mkdir -p "$WORK"
export OPENBLAS_NUM_THREADS=1
for s in a1 b1 c1; do
  python3 ideals43.py "$OLD/order-$s.json" "$OLD/relations-$s.json" \
    --targets 2 --limit 100 --out "$WORK/ideals-$s.json"
  python3 combine43.py "$OLD/order-$s.json" "$WORK/ideals-$s.json" \
    "$OLD/relations-$s.json" results/order16.json \
    --out "$WORK/combined-$s.json"
done
python3 verify43.py --orders "$OLD" --folder "$WORK" \
  --out "$WORK/stage43-summary.json"
cmp "$WORK/stage43-summary.json" results/stage43-summary.json
```

Do not use Python -O. Bounded LLL selection can vary across
software versions and architectures; if it does, regenerate
and verify the actual outputs rather than asserting identical
discovery. Full outputs are reproducible but not committed.

## Actual verification

12 ideal lattices, 672 basis-row congruences, 1200 exact
candidate norms, 19 fully factored retained elements with
independent determinant checks. Two rows forced zero by the
good-prime support kernel, 17 localized at both precisions.
No rejected retained arithmetic candidate. New obstruction
ranks remain zero; total known ranks 1,1,0.

## Next

The limited targeted scan did not improve the rank. Obtain
actual ordinary units/principal ideal cubes from global
arithmetic and a certified class-rank upper bound, or a new
theoretical bound. Do not equate P^3 membership with a valuation
divisible by 3. No new class-group result or global exclusion.
The Mac BNF remains undisturbed.
