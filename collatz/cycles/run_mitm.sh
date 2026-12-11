#!/bin/bash
mkdir -p logsm
while read B M q; do
  f=logsm/m_${B}_${M}_${q}.log
  [ -f $f ] && grep -q DONE $f && continue
  if [ $q = 1 ]; then ./scan2 $B $M 4 > $f 2>/dev/null; else ./mitm $B $M $q 4 > $f; fi
  if [ $q = 1 ]; then python3 verify2.py $B $M $f > $f.ver 2>&1; else python3 verify_mitm.py $B $M $f > $f.ver 2>&1; fi
done < mitm_jobs.txt
echo ALLDONE
