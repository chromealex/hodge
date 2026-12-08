# HANDOFF-35 — complete local 3-isogeny data for 864c1

## Delivered

- derive35cubic.py, derive35sextic.py: exact Hensel factors
  for the two degree-six K completions.
- local2degree35.py, local32degree35.py, local6degree35.py:
  full triadic images of dimensions 4,7,7 with precision replays.
- dyadic35.py, local35.py: integral local components and
  rigorous dyadic square tests.
- fixed35.py: fixed-point regularized descent values, rank two.
- verify35.py, results/local35-summary.json: actual executed
  verifier output, basis matrices and 12 full-output hashes.
- PROOF-35.md: local completeness and the global support criterion.

## Reproduction

From beal-search/ with Python, SymPy and NumPy installed:

```sh
WORK=/tmp/beal35
mkdir -p "$WORK"
python3 local2degree35.py 6 24 > "$WORK/quad.json"
python3 local2degree35.py 6 28 > "$WORK/quad-replay.json"
python3 local32degree35.py 2 30 > "$WORK/cubic.json"
python3 local32degree35.py 2 34 > "$WORK/cubic-replay.json"
python3 local6degree35.py 4 30 > "$WORK/sextic.json"
python3 local6degree35.py 4 34 > "$WORK/sextic-replay.json"
python3 -c 'import json; d=json.load(open("results/order16.json")); print(json.dumps(next(x for x in d["models"] if x["name"]=="864c1")))' > "$WORK/order-c1.json"
OPENBLAS_NUM_THREADS=1 python3 dyadic35.py "$WORK/order-c1.json" 16 > "$WORK/fields.json"
python3 local35.py "$WORK/fields.json" 16 > "$WORK/squares.json"
python3 fixed35.py "$WORK/fields.json" 16 > "$WORK/fixed.json"
OPENBLAS_NUM_THREADS=1 python3 dyadic35.py "$WORK/order-c1.json" 18 > "$WORK/fields-replay.json"
python3 local35.py "$WORK/fields-replay.json" 18 > "$WORK/squares-replay.json"
python3 fixed35.py "$WORK/fields-replay.json" 18 > "$WORK/fixed-replay.json"
python3 verify35.py "$WORK" > "$WORK/local35-summary.json"
cmp "$WORK/local35-summary.json" results/local35-summary.json
```

Do not use Python -O; the inherited arithmetic engines use
assertions. The finite-ring tensor contraction is bounded
at the two indicated dyadic precisions; do not extend
precision without checking overflow.

## Actual verification

Triadic ranks 4,7,7; dyadic rank 2. All replays agree.
Three nonsquare and two square dyadic radicands.
Two exact symbolic identities for the fixed-point
regularization. 4464 independently enumerated local
linear combinations. All 12 generated-output hashes
are recorded. Source and summary blobs checked against
executed files. The preliminary affine search for the
dyadic image reached only rank one; the fixed-point
formula supplied the complete basis instead.
No second independent field-arithmetic engine.

## Next

All three models now have the required local images.
Process actual global class-group and supported
S-unit data. Generalize the Stage 31/32 localization
bridge to 864a1 and 864c1, respecting each model's
chosen tower coordinates and local embeddings.
Do not infer a Selmer bound from the local dimensions.
No new global exclusion; Mac BNF and all
counterexample-search checkpoints untouched.
