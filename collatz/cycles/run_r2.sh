#!/bin/bash
mkdir -p logs2
while read B M; do
  f=logs2/r2_${B}_${M}.log
  [ -f $f ] && grep -q DONE $f && continue
  ./scan2 $B $M 4 > $f
done < r2_rows.txt
echo ALLDONE
