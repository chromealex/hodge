# HANDOFF-39 — first global obstructions

## Delivered

- proof-global39.py: exact norm, dyadic support, triadic
  localization and actual obstruction rank test.
- results/global39-summary.json: compact executed result.
- PROOF-39.md: proof of ordinary support and rank lower bound.

## Reproduce

From beal-search/ with Python, SymPy and NumPy:

```sh
OPENBLAS_NUM_THREADS=1 python3 proof-global39.py --out /tmp/global39.json
shasum -a 256 /tmp/global39.json
```

Compare with fullOutputSha256 in results/global39-summary.json.
The full output is reproducible and is not committed.
Rerun in the current continuation matched the previous
output byte-for-byte. The norm and residuals were also
checked in a separate JS calculation. No independent
second local-field engine was run.

## Next

The first ordinary-supported obstruction is certified for
864a1 and 864b1 (rank >=1 for each); the 864c1 candidate
fails support. Obtain more independent supported elements
and the actual class-rank certificate, or prove stronger
global bounds. No sufficient Selmer/rank bound or global
case exclusion yet. Do not restart the ongoing Mac BNF.
