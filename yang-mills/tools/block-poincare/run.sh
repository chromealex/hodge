#!/bin/sh
# Block Poincare numerical test. Usage: sh run.sh [parallel_jobs]
cd "$(dirname "$0")"
P=${1:-$(( $(sysctl -n hw.ncpu 2>/dev/null || nproc) - 1 ))}
export TS=1
cc -O3 -o bp bp.c -lm || exit 1
: > results.txt
awk '{print NR, $0}' ${JOBS:-jobs.txt} | xargs -P "$P" -L 1 sh -c 'n=$0; ./bp "$@" >> results.txt 2>/dev/null; echo "job $n done $(date)" >> progress.txt'
echo ALLDONE >> progress.txt
