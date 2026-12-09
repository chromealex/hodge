#!/bin/bash
# census driver: one background job per curve; logs into logs2/
cd "$(dirname "$0")"; mkdir -p logs2
run_curve() { k=$1; c=$2
  for p in 3 5 7 11 13; do
    timeout 1500 python3 kmt1.py "$c" $p 60000 > logs2/kmt1-$k-p$p.log 2>&1
  done
  [ $k = E34 ] && return
  timeout 1500 python3 kmt2.py "$c" 3 300000 80 > logs2/kmt2-$k-p3.log 2>&1
  timeout 1500 python3 kmt2.py "$c" 5 400000 60 > logs2/kmt2-$k-p5.log 2>&1
  timeout 1500 python3 kmt2.py "$c" 7 1200000 25 > logs2/kmt2-$k-p7.log 2>&1
  timeout 1500 python3 kmt2.py "$c" 11 3000000 8 > logs2/kmt2-$k-p11.log 2>&1
  timeout 1500 python3 kmt2.py "$c" 13 3000000 8 > logs2/kmt2-$k-p13.log 2>&1
}
run_curve 389a1 "[0,1,1,-2,0]" & run_curve 433a1 "[1,0,0,0,1]" & run_curve 446d1 "[1,-1,0,-4,4]" & run_curve E34 "[0,0,0,-1156,0]" &
wait
