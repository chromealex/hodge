#!/bin/sh
# Recompute QS coverage for sextic sixfolds (d=6, n=8, 771 components) in parallel.
# Input: data/components_d6_n8.pkl.gz (from atlas-general/components.py 6 8; gzipped pickle).
# Usage: sh run_qs_d6.sh [M]   (M parallel parts, default 8). ~6 min on 20 cores, ~15-30 min on 4-8.
# Output: qb_d6_n8_part*.txt; summary = sum of the last lines. Compare with data/qb_d6_n8_part*.txt (Mac run, 20 parts).
set -e
cd "$(dirname "$0")"
M=${1:-8}
[ -f /tmp/components_d6_n8.pkl ] || gunzip -c data/components_d6_n8.pkl.gz > /tmp/components_d6_n8.pkl
for i in $(seq 0 $((M-1))); do python3 coverage_qs.py 6 8 /tmp/components_d6_n8.pkl $i $M > qs_d6_n8_part$i.txt 2>&1 & done
wait
python3 - "$M" <<'PY'
import ast, glob
T = {}
for f in glob.glob('qs_d6_n8_part*.txt'):
    last = open(f).read().strip().splitlines()[-1]
    d = ast.literal_eval(last[last.index('{'):])
    for k, v in d.items(): T[k] = T.get(k, 0) + v
print(T)
PY
