# HANDOFF-34 — complete local descent data for 864a1

## Delivered
- dyadic34.py: primitive idempotent and Eisenstein local
  component construction from the certified Stage 16 order.
- local34.py: exact local polynomial arithmetic, square tests,
  Hensel witnesses and cube characters.
- image34.py: two independent point evaluations.
- verify34.py and results/local34-summary.json: actual executed
  replay, rank, valuation and full-output hash checks.
- PROOF-34.md: completeness and global support consequence.

## Reproduction
From beal-search/ with Python, SymPy and NumPy installed:
```sh
WORK=/tmp/beal34
mkdir -p "$WORK"
python3 -c 'import json; d=json.load(open("results/order16.json")); print(json.dumps(next(x for x in d["models"] if x["name"]=="864a1")))' > "$WORK/order-a1.json"
OPENBLAS_NUM_THREADS=1 python3 dyadic34.py "$WORK/order-a1.json" 16 > "$WORK/fields.json"
python3 local34.py "$WORK/fields.json" 16 > "$WORK/squares.json"
python3 image34.py "$WORK/fields.json" 16 4 > "$WORK/image.json"
OPENBLAS_NUM_THREADS=1 python3 dyadic34.py "$WORK/order-a1.json" 18 > "$WORK/fields-replay.json"
python3 local34.py "$WORK/fields-replay.json" 18 > "$WORK/squares-replay.json"
python3 image34.py "$WORK/fields-replay.json" 18 4 > "$WORK/image-replay.json"
python3 verify34.py "$WORK" > "$WORK/summary.json"
cmp "$WORK/summary.json" results/local34-summary.json
```
Do not use Python -O. The finite-ring tensor contraction
is bounded for the two indicated precisions; do not extend
the coefficient precision without checking integer overflow.

## Actual verification
Both precision runs completed. Five components, two square
and three nonsquare radicands; rank-two image with rows
(0,0,0,1),(0,1,0,2). All nine combinations checked.
193 x trials, 193 square roots, 382 usable evaluations.
The compact summary stores six reproducible full-output
hashes. No independent second local arithmetic engine,
no new GP run or class group result.

## Next
All local images are now complete for 864a1 and 864b1.
Compute the 864c1 local images, or process actual certified
global class/S-unit data if available. The ambient dimension
for 864a1 is 15 plus the relative S-class 3-rank for the
restricted support. The rank criterion r>=9+c is not yet
satisfied by a certified calculation. No global exclusion
or point classification. No changes to Mac computation.
