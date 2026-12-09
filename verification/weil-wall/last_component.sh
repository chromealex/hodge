#!/bin/bash
# WW-11: close the last component via cube-coordinate reduction (cube_reduce.py) + FP on S'.  ~1 min.
set -e; cd "$(dirname "$0")"
python3 cube_reduce.py
python3 close_pieces.py /tmp/sprime.txt | tail -1
python3 hard_cases.py /tmp/sprime.txt /tmp/sp > /tmp/sp_hard.log
OUT=/tmp/sp_lvkn.txt python3 lvkn_run.py /tmp/sp_pieces.pkl
python3 fp_check.py /tmp/sp_lvkn.txt > /tmp/sp_fp.txt; awk '{a+=$1*$2} END {print "FP accepted classes", a, "of", NR}' /tmp/sp_fp.txt
python3 fp_sanity.py /tmp/sp_fp.txt | tail -1
