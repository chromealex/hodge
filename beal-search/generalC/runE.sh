#!/bin/sh
for C in "$@"; do python3 sieve_E.py $C 150 2>&1 | grep -v PARI > out/E_$C.txt; done
