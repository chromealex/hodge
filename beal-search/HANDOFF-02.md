# Beal Search — Stage 02

## Delivered
- `dispatch.py`: POSIX Python 3.8+ coordinator, bounded parallel subprocesses, deterministic shard plan, atomic SHA-256-protected checkpoints, exclusive directory lock, partial and complete summaries, verification-only mode, graceful signal handling and exact witness checks.
- `tests/test_dispatch.py`: 14 regression checks, including independent equality with the unsplit kernel, positive control hits, resume, missing/corrupted checkpoints, worker failure, lock and manifest mismatch.
- `Makefile`: `make test` now runs both suites.
- `results/dispatch-tests.json`, `results/dispatch-stage02.json`, `results/dispatch-partial.json`: observed test and run summaries.

## Reproduction (macOS or Linux)
```sh
make && make test
python3 dispatch.py --signature 3 5 11 --limit 100000000000000000000000000000000 --shard-size 128 --workers 4 --run-dir runs/s02 --max-new-shards 5
# Expected exit 3: controlled partial run; this is not a failure.
python3 dispatch.py --signature 3 5 11 --limit 100000000000000000000000000000000 --shard-size 128 --workers 4 --run-dir runs/s02
python3 dispatch.py --signature 3 5 11 --limit 100000000000000000000000000000000 --shard-size 128 --workers 4 --run-dir runs/s02 --verify-only
```
Repeat the same search settings and use the exact same executable to resume; worker count, timeouts, max-new-shards and verify-only may change. Exit 0 means complete; 3 means partial; 1 worker failure; 2 invalid input/manifest/checkpoint/lock; 130/143 interrupted. SIGINT/SIGTERM stop new submissions and drain in-flight jobs; a hard kill may lose work in the active shards and leave orphan workers temporarily. Only the coordinator writes checkpoint files. Do not alter the kernel executable while a run is active. Each process can allocate up to about 80 MB for a power table plus sieve and output; tune workers and shard size accordingly. For large planned searches, the 100,000-shard guard requires a larger shard size.

## Coverage argument and audit
For each distinct ordered signature, the outer index is the largest exponent (stable index order for ties). The outer base runs from 1 to the exact integer root of N. The dispatcher partitions this closed interval into adjacent intervals of at most shard-size elements; their union equals the full interval and they do not overlap. It validates every shard's bounds, coordinate indices, counters and exact witnesses against that plan. Completed shards are associated with the immutable plan and executable identity, and are revalidated on resume. A run is complete only if every planned shard validates. This is a reproducible engineering coverage check conditional on correctness of the stage-01 kernel and intact local storage, not a cryptographic proof that the worker enumerated every candidate; a digest detects accidental corruption, not deliberate fabrication. Finite negative results are not a proof of Beal.

## Measured result (Linux, four worker processes)
Signature multiset (3,5,11), all three RHS orientations, bound 10^32. Controlled interruption after 5/21 shards (exit 3); resumed with 16 new shards; verification-only confirmed 21/21 without executing new shards. Total pair space 6,111,418,638; wheel visits 151,272,497; exact roots 9,775; hits 0. First and second invocations took about 0.305 and 0.895 s inside the coordinator; these are not a hardware benchmark. The prior 10^30 bound for this multiset is included in 10^32, not added to it. Stage 01 tests 136/136 and stage 02 checks 14/14 passed. No Mac or Metal test performed, no world-record or novel literature coverage claim. Full checkpoint files are local run artifacts; committed summaries allow reproduction, not independent replay of their digests.

## Next
Arbitrary-precision kernel above 10^36 with exact integer roots and independent tests, then Metal modular filtering. Establish literature coverage before claiming new bounds. Preserve the separation between computational search and mathematical proof.
