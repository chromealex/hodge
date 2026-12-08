# Beal Search — stage 1

Exact CPU prototype for searching primitive positive solutions of A^x+B^y=C^z. No counterexample has been found; the Beal conjecture remains open.

## Build and run (macOS / Linux)
Requires Python 3 for tests and a C++17 compiler supporting `__uint128_t` (Clang or GCC). No third-party libraries are required.

```sh
make
make test
./beal --signature 3 4 13 --limit 1000000000000000000000000000000
bash run_extended.sh
```

`--signature x y z` runs every distinct assignment of the exponents to the RHS and unordered LHS. `--ordered` restricts to the given order; `--outer-start`, `--outer-end` restrict the inclusive range of the outer (largest-exponent) base. `--plain` disables the modular sieve for differential testing, not for large searches. `--allow-nonprimitive` is only for diagnostic control cases; exponent 2 is accepted for controls but is not a Beal target. With equal LHS exponents the output uses A<=B. Output is one JSON record per ordered job. Positive bases include 1. Maximum supported limit is 10^36. Each job is sequential; independent outer shards can be run on multiple CPUs manually. No Metal implementation yet.

`pair_space` is the size of the full rectangular pair space for a shard, not the number of executed operations. `wheel_visits` counts pairs actually enumerated after the modular wheel; `root_checks` counts exact integer root calculations after additional residues, range and gcd filters. `hits` lists [A,B,C] for the ordered signature. A nonempty result is a Beal counterexample only if all three exponents exceed 2 and primitive-only mode was used; independently verify it with arbitrary-precision integers.

## Files
- `src/beal.cpp`: exact C++17 search kernel.
- `tests/test.py`: independent Python differential oracle and regression tests.
- `PROOF-01.md`: reductions, completeness of the bounded search algorithm, arithmetic assumptions.
- `HANDOFF-01.md`: stage results, limitations, sources and next steps.
- `results/`: actual JSONL outputs from baseline and expanded runs, and test report.
- `run_extended.sh`: reproduce expanded runs.

All recorded searches were performed in a Linux execution environment, not on a Mac Studio or GPU. The reported range is a bounded engineering validation, not a record claim.

## Arbitrary precision (Stage 03)

The optional `beal-big` backend uses Boost.Multiprecision. Build with `make big`, test with `make test-big` (Python 3.10+), and select it using `dispatch.py --big`. See [HANDOFF-03.md](HANDOFF-03.md) for reproduction, exact window semantics, limitations and measured results. `make test` still tests the dependency-free fixed-width backend and legacy dispatcher. The big backend is CPU-only.

## Metal residue screening (Stage 04)

Build the portable screened backend with `make test-screen`. On a real Mac with Xcode command line tools and Boost headers, run `bash run_metal_acceptance.sh /absolute/path/to/new-output-directory`. The default Metal mode audits every GPU mask against the CPU reference. See [HANDOFF-04.md](HANDOFF-04.md) for mode semantics, exact range clipping, measured Linux tests and hardware acceptance requirements.
