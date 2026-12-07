#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
make
mkdir -p results
./beal --signature 3 4 13 --limit 1000000000000000000000000000000 > results/search-3-4-13-extended.jsonl
./beal --signature 3 5 11 --limit 1000000000000000000000000000000 > results/search-3-5-11-extended.jsonl
./beal --signature 3 5 7 --limit 10000000000000000000000000000 > results/search-3-5-7-extended.jsonl
./beal --signature 4 5 7 --limit 10000000000000000000000000000 > results/search-4-5-7-extended.jsonl
python3 tests/test.py > results/tests.json
