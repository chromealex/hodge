# HANDOFF-41 — certified relative relation experiment

## Delivered

- relations41.py: exact quadratic relative norms, independent
  degree-28 determinant checks, oriented good-prime valuations,
  bad-prime localization, support kernel and obstruction ranks.
- results/relations41-summary.json: actual executed counts,
  precision and full-output SHA-256 hashes.
- PROOF-41.md: proof of support and rank calculation.

## Reproduce

From beal-search/ with Python, SymPy and NumPy:

```sh
for m in 864a1 864b1 864c1; do
  OPENBLAS_NUM_THREADS=1 python3 relations41.py --model "$m" --out "/tmp/relations41-$m.json"
  shasum -a 256 "/tmp/relations41-$m.json"
done
```

Compare with the recorded full-output hashes. Use Python
without -O because inherited engines include assertions.
Each model was actually run separately; the candidate-list
verification path also ran for each. The source blob hash
was checked against the executed local file. Full JSON
certificates are regenerated rather than committed.

## Outcome

12497 primitive coefficient tuples per model; 21,21,23
fully factored norms with exact support calculations.
Coefficient kernels 14,14,13 including the Stage 39
candidate. Obstruction ranks remain 1,1,0, so no new
independent obstruction or sufficient Selmer upper bound.
The bounded discovery is not an exhaustiveness result.

## Next

Avoid extending this scan indefinitely. Investigate improved
integral embedding lattices or process actual BNF/compact
unit data. The local and global relation arithmetic is ready.
The ongoing Mac computation and other checkpoints were
not changed.
