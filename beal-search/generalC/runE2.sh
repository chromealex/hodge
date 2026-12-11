#!/bin/sh
for C in 13 41 44 45 46 47 50 52 53 55 58 59 61 62 63 65 67 71 73 79 83 89 97; do PARIMEM=1.5e9 python3 sieve_E.py $C 150 2>&1 | grep -v PARI > out/E_$C.txt; done
