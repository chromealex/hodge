#!/bin/bash
# Full PFT run on the sextic-sixfold residual (107 720 classes). Mac: needs atlas-general/components_d6_n8.pkl.
# Usage: bash run_full.sh OUTDIR   (dumps residual via union_ci6.py DUMP mode, 20 parts in parallel, then PFT + sanity)
set -e
OUT=${1:-/tmp/weilwall}; mkdir -p "$OUT"
HERE=$(cd "$(dirname "$0")" && pwd)
cd "$HERE/../semiregularity/sixfolds"
if ! ls "$OUT"/resid_part*.txt >/dev/null 2>&1; then
  for i in $(seq 0 19); do PART=$i NPART=20 DUMP="$OUT/resid" python3 union_ci6.py > "$OUT/union_part$i.log" 2>&1 & done
  wait
fi
cd "$HERE"
python3 close_pieces.py "$OUT"/resid_part*.txt > "$OUT/pft_full.txt"
python3 count_cases.py "$OUT"/resid_part*.txt "$OUT/cases.pkl" > "$OUT/cases_count.txt"
python3 pft_sanity.py "$OUT/cases.pkl" > "$OUT/pft_sanity_full.txt"
head -40 "$OUT/pft_full.txt"; cat "$OUT/cases_count.txt"; tail -3 "$OUT/pft_sanity_full.txt"
grep -h "^part" "$OUT"/union_part*.log 2>/dev/null | head -20 || true
