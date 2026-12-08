# HANDOFF-42 — exact maximal orders and lattice relation audit

## Delivered

- order42.py: exact degree-56 p-radical multiplier saturation and
  canonical tower integral basis.
- verify42.py: independent direct multiplication reconstruction,
  trace determinant, index and nine maximality checks.
- lattice42.py: short-element discovery on the maximal order,
  with exact norms and complete retained factorizations.
- relations42.py: exact good-prime support for general tower
  elements, bad-prime localization and Stage 41 combination.
- results/stage42-summary.json: actual executed counts, indices,
  rank results, forced-zero exclusion and full-output SHA-256 hashes.
- PROOF-42.md: mathematical justification and limits.

## Reproduce

From beal-search/ with Python, SymPy, NumPy and mpmath:

```sh
WORK=/tmp/beal42
mkdir -p "$WORK"
export OPENBLAS_NUM_THREADS=1
for s in a1 b1 c1; do
  python3 order42.py --orders results/order16.json \
    --model "864$s" --out "$WORK/order-$s.json"
done
python3 verify42.py --orders results/order16.json \
  --folder "$WORK" --out "$WORK/order42-summary.json"
for s in a1 b1 c1; do
  python3 lattice42.py "$WORK/order-$s.json" \
    --limit 800 --bound 100000 --out "$WORK/lattice-$s.json"
  python3 relations41.py --model "864$s" --out "$WORK/stage41-$s.json"
  python3 relations42.py --model "864$s" \
    --order "$WORK/order-$s.json" --lattice "$WORK/lattice-$s.json" \
    --stage41 "$WORK/stage41-$s.json" --orders16 results/order16.json \
    --out "$WORK/relations-$s.json"
done
shasum -a 256 "$WORK"/order-*.json "$WORK"/order42-summary.json \
  "$WORK"/lattice-*.json "$WORK"/relations-*.json
```

Compare with results/stage42-summary.json. The Stage 41
input must be the full discovery output (not the --candidates
replay with tested=null), as its exact SHA-256 is checked.
Do not use Python -O. LLL is only bounded discovery; different
versions/platforms may produce different candidate pools.
The exact norm and support checks remain necessary for any
different pool. Full basis/candidate/relational outputs are
reproducible, not committed separately.

## Actual verification

All three maximal orders and their indices certified.
4788 direct tower products and nine final maximality tests.
2400 exact norms, 28 smooth candidates; 27 fully localized.
One b1 row excluded by an exact unique nonzero valuation
column (coefficient necessarily zero); its attempted
triadic evaluation failed the precision guard, not counted.
The corrected rational LLL rounding routine is checked by
the unimodular change-of-basis identity. The combined
obstruction ranks stay 1,1,0.

## Next

Use the full maximal orders for prime-ideal lattice relation
collection, or process actual BNF/compact units. Do not claim
that short-element counts certify a larger obstruction rank.
No new class group, numerical upper rank bound or global
case exclusion. The Mac BNF remains undisturbed.
