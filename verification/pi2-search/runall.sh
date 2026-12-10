#!/bin/bash
# usage: runall.sh WORKER NWORKERS  (runs inputs/*.in with index%N==W)
cd "$(dirname "$0")"
[ -x sclat ] || gcc -O3 -o sclat sclat.c -lm
mkdir -p out
i=0
for f in $(ls inputs/*.in | sort); do
  if [ $((i % $2)) -eq $1 ]; then
    id=$(basename $f .in)
    if [ ! -f out/$id.done ]; then
      ./sclat 0.6 nums.txt dens.txt < $f > out/$id.hits 2> out/$id.err && touch out/$id.done
    fi
  fi
  i=$((i+1))
done
