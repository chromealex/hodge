#!/bin/bash
# usage: runall3b.sh WORKER NWORKERS  -- 1/pi^3 scans for multipliers m2,m3,m4 (inputs3m*/ -> out3m*/)
cd "$(dirname "$0")"
[ -x sclat3 ] || cc -O3 -DDEG=3 -DEXP=3 -DMINUSED=5 -o sclat3 sclatg.c -lm
i=0
for m in m2 m3 m4; do
  mkdir -p out3$m
  for f in $(ls inputs3$m/*.in | sort); do
    if [ $((i % $2)) -eq $1 ]; then
      id=$(basename $f .in)
      [ -f out3$m/$id.done ] || { ./sclat3 0.6 nums3.txt dens3.txt < $f > out3$m/$id.hits 2> out3$m/$id.err && touch out3$m/$id.done; }
    fi
    i=$((i+1))
  done
done
