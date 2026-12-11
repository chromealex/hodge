for p in 61 67 71 73; do
  for s in 0 1 2 3; do ALL=1 ./bt_ml "1,1,1,1,1,1" 6 5 $p $s 4 "-1/512000,-729/4096,729/15625" 1 > d6k5_p${p}_s$s.txt 2>&1 & done; wait
done
echo ALLDONE > done.txt
