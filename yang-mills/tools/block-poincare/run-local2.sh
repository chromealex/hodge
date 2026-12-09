#!/bin/sh
# QM-T2: local block dynamics with frozen boundary. Usage: sh run-local.sh [parallel_jobs]
cd "$(dirname "$0")"
P=${1:-4}
export TS=1
cc -O3 -o bplocal bplocal.c -lm || exit 1
: > ${OUT:-results-local.txt}; : > ${PROG:-progress-local.txt}
awk '{print NR, $0}' ${JOBS:-jobs-local.txt} | xargs -P "$P" -L 1 sh -c 'n=$0; ./bplocal "$@" >> ${OUT:-results-local.txt} 2>/dev/null; echo "job $n done $(date)" >> ${PROG:-progress-local.txt}'
echo ALLDONE >> ${PROG:-progress-local.txt}
