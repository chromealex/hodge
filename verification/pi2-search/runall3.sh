#!/bin/bash
# usage: runall3.sh WORKER NWORKERS   (1/pi^3 scan, b_n = C(2n,n)^3 a_n)
cd "$(dirname "$0")"
[ -x sclat3 ] || gcc -O3 -DDEG=3 -DEXP=3 -DMINUSED=5 -o sclat3 sclatg.c -lm
mkdir -p out3
i=0
for f in $(ls inputs3/*.in | sort); do
  if [ $((i % $2)) -eq $1 ]; then
    id=$(basename $f .in)
    [ -f out3/$id.done ] || { ./sclat3 0.6 nums3.txt dens3.txt < $f > out3/$id.hits 2> out3/$id.err && touch out3/$id.done; }
  fi
  i=$((i+1))
done
