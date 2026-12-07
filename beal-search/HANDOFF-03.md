# Beal Search — Stage 03: arbitrary precision

## Implementation
- `src/beal_big.cpp`: independent exact CPU backend using header-only Boost.Multiprecision `cpp_int` for powers, bases, roots, gcd, window endpoints and counters. Powers use exponentiation by squaring; roots use integer binary search with a bit-length upper bound. Modular wheel and extra residues remain necessary conditions. Cache size is bounded by an estimate of limb storage and a maximum entry count.
- `dispatch.py --big`: schema-2 manifests, exact integer windows, backend verification and explicit `FULL_BOUNDED_SIGNATURES` versus `WINDOW` coverage. The legacy schema-1 format and the fixed-width executable remain unchanged. Explicit windows require one ordered signature; the inner/outer coordinate indices are the second-smallest/largest exponents (ties by original index). Both ranges are inclusive and checked against exact root bounds. `COMPLETE` on a window does not imply a complete bounded signature search.
- `make big` and `make test-big`: opt-in build and tests. Python 3.10+ for the new tests; a C++17 compiler and Boost headers are required for the big backend. On macOS, install Boost and use `make big CPPFLAGS="-I$(brew --prefix boost)/include"` if headers are not found. The original targets require no Boost. Python's decimal-conversion limits and system memory/time still apply; supported exponents remain 2..127 (2 is for controls).

## Correctness argument
The reductions in PROOF-01 remain valid for arbitrary-size integers. For n>=1 of bit length L, 2^ceil(L/e) is strictly above floor(n^(1/e)); binary search maintains an inclusive feasible lower bound and exclusive infeasible upper bound, returning the floor. Every inner base in [il,ih] with residue r mod M is enumerated exactly once by starting at il+((r-il) mod M) and stepping by M. Outer shards partition [ol,oh]. The recovered power is exact, with positivity and N bounds checked; every reported witness is rechecked using exact exponentiation and gcd in the kernel and again in Python. These are mathematical algorithm invariants, not formal verification of implementation or proof of Beal.

## Observed Linux results
| Exponent multiset | Bound on C^z | Shards | Rectangular pairs | Wheel visits | Exact root checks | Hits |
|---|---:|---:|---:|---:|---:|---:|
| 3,17,19 | 10^60 | 18/18 | 14,594,262 | 360,760 | 15 | 0 |
| 5,19,23 | 10^72 | 18/18 | 24,939,900 | 337,068 | 0 | 0 |
| Total | — | 36/36 | 39,534,162 | 697,828 | 15 | 0 |
Both searches cover all three RHS orientations, with no explicit windows. All 36 checkpoint files were revalidated with no new jobs; prior Stage 02 schema-1 run also revalidated (21/21). Committed summaries are measured outputs, not the complete raw checkpoint set. No literature novelty or global coverage claim.

## Tests
136 fixed-width differential runs, 14 dispatcher regression checks, 198 fixed-width/big comparisons, 18 independent arbitrary-precision Python window oracles, and targeted boundary/positive/negative/invalid-input and resume tests: PASS. A primitive Pythagorean triple with powers exceeding 10^160 tests large bases; a nonprimitive (3,3,4) equality tests the Beal-shaped large-power path. Neither is a Beal counterexample.

## Reproduction
From `beal-search/`:
```sh
make test
make test-big
python3 dispatch.py --big --signature 3 17 19 --limit $(python3 -c 'print(10**60)') --workers 4 --shard-size 256 --run-dir runs/s03-60
python3 dispatch.py --big --signature 5 19 23 --limit $(python3 -c 'print(10**72)') --workers 4 --shard-size 256 --run-dir runs/s03-72
```
Append `--verify-only` with identical search options and binary to validate checkpoints without new work. The big backend is selected explicitly to avoid changing legacy checkpoint identity. Search remains combinatorially expensive, especially for small exponents, and larger arithmetic is slower per candidate. There is no guarantee that a counterexample exists or can be found with finite resources. No Metal or macOS hardware acceptance yet.

## Next
Stage 04: Metal residue-only screening with exact CPU verification, integer-safe GPU contracts, host-side fallback and CPU/GPU coverage parity. Prioritize actual arithmetic and transfer cost; never treat an unchecked GPU result as a proof of absence. Audit literature coverage before selecting production search targets.
