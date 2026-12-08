# Stage 05 — budgeted search campaign and coverage catalog

## Delivered
- campaign-core.mjs: exact BigInt bounds, normalized exponent catalog (4 or odd prime <=127), canonical orientations, reciprocal-sum priority (heuristic only), deterministic per-window and total rectangular pair budgets, explicit deferred/excluded lists.
- campaign.mjs: dry-run planning by default; optional sequential window execution through the existing parallel Python dispatcher. Directory identity includes the window, executable digest and shard size. It checks full window status and rectangular counters; no automatic promotion of a window to whole-signature coverage. --max-jobs allows bounded execution; reruns use dispatcher checkpoints.
- coverage-catalog.json: previous local bounded reports and external reported ranges separated. External reports cannot suppress work. Local bounded reports suppress work only when explicitly selected via --reuse-local. Only equal-exponent signatures are excluded by theorem (FLT); other theorem claims require separate review.
- tests/test_campaign.mjs: exhaustive small-grid checks of coverage and nonoverlap, tiling and budgets, exact large root, canonical orientation deduplication and refusal to treat external reports as coverage.
- results/stage05-pilot36.jsonl: nine new actual CPU ordered runs.

## Correctness of subtracting a previous bound
For an ordered signature, the two enumerated powers are bounded by N. If the missing term is an addend, the right-hand power is one of those two enumerated terms. Both bases in the old rectangle at B imply RHS <= B. If the missing term is the RHS, both powers <= B are not enough: their sum can exceed B. Instead omit only the rectangle where both powers are <= floor(B/2), which guarantees their sum <= B. The remaining rectangle is partitioned into two disjoint strips and then tiled with exact BigInt arithmetic. This is conservative: some pairs are rechecked, but no potential new solution is dropped, provided the old report is correct. If B>=N the full bounded signature is covered by the old report. The finite budget may defer an entire orientation; deferred is not covered. Priority is a heuristic, not a probability estimate.

## Actual run
Linux, original stage-01 C++ fixed-width kernel from its archived source. All three RHS orientations, N=10^36:
| signature | pairs | wheel visits | roots | hits |
|---|---:|---:|---:|---:|
| 3,7,11 | 780754431 | 19320652 | 1207 | 0 |
| 3,7,13 | 244689189 | 6053441 | 395 | 0 |
| 3,11,13 | 3298353 | 81605 | 7 | 0 |
| Total | 1028741973 | 25455698 | 1609 | 0 |

An additional smaller run at 10^30 overlapped the larger run and is not counted. These are new local signature searches, not a world-record claim. The planner core was tested in the JavaScript execution environment: 6084 coverage cells, 19440 tiling cells and four other assertions; the Node CLI and dispatcher integration have not been executed in this turn, and the Metal hardware test remains pending. Earlier full regression suites were not rerun. No proof of the conjecture.

## Literature audit
The 2025 peer-reviewed survey (https://doi.org/10.1016/j.exmath.2025.125688) is a starting point for exact theorem hypotheses. Norvig reports historical bounded searches in base/exponent coordinates; those are not converted to a universal power-height bound. The November 2026 unreviewed report https://isitsolved.com/journal/iis:2611.00328 states bounded searches to 10^44 for several signatures and above 10^53 for (3,5,13); it also includes conditional abc conclusions. Neither its raw coverage nor its mathematical claims have been independently audited. Entries are advisory only, and the source scan is not an exhaustive literature review.

## Reproduction
From beal-search/:
```sh
node tests/test_campaign.mjs
make screen
node campaign.mjs --signature 3 7 11 --signature 3 7 13 --signature 3 11 13 --limit 1000000000000000000000000000000000000
# Explicitly execute selected windows (CPU screened backend by default):
node campaign.mjs --signature 3 7 11 --limit 1000000000000000000000000000000000000 --execute --workers 4 --max-jobs 2
# Use --reuse-local to subtract reported local bounds; use a larger limit to plan extensions.
```
Node.js 18+, Python 3 and existing kernel build dependencies. Budget counts rectangular pairs, not operations or wall time. The campaign runner has no distributed scheduler; window execution is sequential with internal parallel workers. To use Metal, first pass real hardware acceptance, then explicitly select --binary ./beal-metal (default audit mode). 

## Next
Stage 06: mathematical local obstructions with exact certificates, theorem hypothesis audit, no conditional result labeled unconditional. Continue bounded searches only when justified by coverage and resource budget.
