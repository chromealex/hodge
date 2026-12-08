# HANDOFF-15-search — continuous counterexample search

This is a search-engine stage independent of the mathematical proof stages. Stage 14's proof files are unchanged.

## Delivered
- Extend only arbitrary-precision backends and their dispatcher/planners to exponents 2..1021. The fixed-width kernel stays capped at 127. Residue filters still use their original modulus bounds; larger exponents may have fewer useful filters, but are never rejected merely for having no filter.
- infinite_search.py: Python-only coordinator, round-robin scheduling of 45 curated signature multisets (135 distinct RHS orientations), exact adaptive heights, lazy bounded rectangular windows, per-window parallel dispatcher, atomic persistent state and checksums, exclusive coordinator lock, binary identity, candidate stop and cumulative counters.
- Historical import: reconstruct and check the previous campaign's tiling and every shard manifest, checksum, counter and witness. An orientation is promoted only after all of its expected residual windows are present and checked and its previous bound is established. Old unchecked GPU fast-mode checkpoints are rejected. Repository coverage reports can be trusted explicitly via --trust-local-reports (not independently re-executed by this import). Incomplete orientations are not promoted; import completed campaigns before beginning new work. Imported coverage is tracked separately from newly enumerated window counters. Checkpoint integrity is not a proof of worker correctness.
- Coverage subtraction is conservative when the omitted coordinate is RHS: the old rectangle is bounded by half the previous power height. Some old pairs can be repeated to ensure no solution is skipped. Within a planned extension the windows are nonoverlapping. The height advances only after every required window completes, or when exact bounds imply no new rectangle. A failed/interrupted window does not advance coverage; rerun identical options to resume. Low exponents are not starved by cheap high-exponent jobs.
- Defaults: CPU beal-screen, 16 workers, 1e9 rectangular pairs/window, shard size 64, adaptive initial height <=1000, next height increment <=50 when affordable, practical height cap 4000 (Python decimal conversion limit). A next decade too large to fit one window is tiled lazily over successive rounds. This is continuous bounded work, not an exhaustive enumeration of all Beal signatures. The curated default can be replaced with repeated --signature options in a fresh run directory. The cap can be changed up to 4000 without changing the saved plan, but an active target will be completed. Worker count and --max-windows can change; binary, signatures, shard size, window size and height policy are pinned by the state.
- make test-infinite: tests for tiling, growth, state checksum, 1000-height high-exponent positive/nonprimitive controls, round-robin resume, historical import and tamper rejection.

## Actual verification in this stage
The user reported successful completion of the manually extended Search 1000 (132/132 windows, zero deferred, no counterexample reported), based on the prior local patch, not the new scheduler. A standalone Python execution of the transferred planner functions (with the same integer-root implementation) passed 2586 coverage-cell checks, 9044 tiles in 864 tiling cases and five growth cases. The new complete coordinator, import/resume integration tests, and rebuilt C++ binaries have NOT been executed in this session: GitHub connector can write the repository, but the local runtime cannot clone it (DNS/network unavailable). Run make test-infinite on the Mac before production. No Metal acceptance or GPU speedup claim. No new proof or counterexample search result is asserted from this commit.

## Run
Build in a fresh worktree, preserving existing binaries for old campaigns. From beal-search/:
```sh
export CPPFLAGS="-I$(brew --prefix boost)/include"
make -j8 big screen
make test-infinite
RUN=/Volumes/KINGSTON/BealResearch/runs
caffeinate -i python3 infinite_search.py --run-dir "$RUN/infinite" --workers 16 \
  --trust-local-reports --import-run "$RUN/search-44" --import-run "$RUN/search-48" \
  --import-run "$RUN/search-100" --import-run "$RUN/search-1000"
```
Only include directories that contain completed campaigns. If search-200 completed, insert --import-run "$RUN/search-200" before search-1000. A missing directory is an error. For coverage without trusting repository reports, omit --trust-local-reports; imported extensions whose prior bounds are unavailable are not promoted. Run the same command after interruption/reboot; caffeinate prevents idle sleep while running but does not auto-launch at login. To inspect status:
```sh
python3 infinite_search.py --run-dir "$RUN/infinite" --status
```
For a bounded smoke run use --max-windows 2, then remove that option to continue. A detected counterexample is saved as counterexample.json and the scheduler stops with exit code 10. Verify the equality independently before announcing a result. The state and all shard files should be retained; do not rebuild the binary in the active worktree. No external monitoring or automatic upload is configured.
