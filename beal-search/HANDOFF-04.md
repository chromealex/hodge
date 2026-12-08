# Beal Search — Stage 04: Metal residue screening

## Delivered
- `src/screen.hpp`: fixed-width ABI for eight modulus tables (p<=1000), 256-lane tiles, up to 1024 tiles per batch, portable CPU mask reference, device abstraction and fail-closed validation.
- `src/screen_search.hpp`: exact sign/bound clipping and progression batching; only mask survivors need large inner powers, gcd and integer-root tests.
- `src/screen_metal.mm`: native Objective-C++ Metal command queue, runtime-compiled MSL compute shader, reusable shared buffers, synchronous completion/error checks. No external shader path or floating-point math.
- `src/beal_big.cpp`: optional screen build; existing `beal-big` CLI and counters retained. `beal-screen` is a portable CPU reference for the new path. `beal-metal` defaults to audit mode. Both remain compatible with the schema-2 dispatcher (`--big --binary ...`) without changing existing manifests.
- `tests/test_screen.py`, `tests/test_screen_contract.cpp`: differential and fault-injection tests; real GPU strict acceptance is opt-in. `run_metal_acceptance.sh`: builds and tests on macOS and verifies complete audited checkpoint coverage against the old backend.

## Exactness argument
For fixed outer power U, inner exponent e, and bound N, the admissible inner base interval is clipped exactly: for W=V+U require b<=floor((N-U)^(1/e)); for W=V-U require b>=floor(U^(1/e))+1; for W=U-V require b<=floor((U-1)^(1/e)). All bases remain positive and bounded. For each CPU wheel residue r modulo M, the first eligible b is lo+((r-lo) mod M); progression length is computed by integer division. Consecutive tiles partition this progression with no omissions or overlap. `wheel_visits` counts the original progression lengths; `in_range` counts the clipped lengths.

For lane j, b=b0+jM. For extra modulus p, b mod p=((b0 mod p)+j*(M mod p)) mod p. The signed inner contribution and outer contribution are precomputed exactly, then their sum modulo p indexes the missing-power residue table. All operands are nonnegative, p<=1000, j<256; intermediate values are less than 256000, so uint32 arithmetic cannot overflow. The GPU mask implements a necessary condition, not a sufficient one. Unused lanes are zero. Every survivor is independently checked by CPU big-integer arithmetic (including residues, range, gcd, roots and the original equality). Audit mode additionally compares every mask bit, including rejected candidates, against the portable CPU contract. This is not a formal proof of implementation correctness or of Beal.

## Modes and limitations
- `beal-screen` defaults to `--gpu-mode cpu`. `beal-metal` defaults to `--gpu-mode audit` (all GPU masks compared with CPU masks). Device creation/execution failure falls back to CPU unless `--require-metal` is specified; results explicitly record `screen.fallback`, `cpu_batches` and `gpu_batches`. Invalid masks and audit disagreements are fatal even without strict mode.
- `--gpu-mode fast` skips full CPU mask parity and is an explicit opt-in for standalone runs only in this stage. Negative search results in fast mode depend on GPU correctness; exact verification of positive candidates does not exclude false negatives. The unchanged dispatcher launches the binary's default audit mode; it does not expose fast mode yet. A run with CPU fallback is not hardware acceptance. Strict hardware tests require a real device and nonzero GPU batch count.
- Short progressions leave unused lanes; GPU dispatch overhead, mask readback and large-number CPU verification can dominate. There is no measured GPU speedup yet. Metal availability, MSL compilation and buffer ABI have not been validated on actual Apple hardware in this Linux environment. macOS acceptance requires Boost headers, Python 3 and Xcode command line tools.

## Measured local Linux results
- 136 original fixed-width differential signature runs PASS (GCC).
- 448 ordered-signature/mode comparisons PASS (Clang), including exact counters/hits, >64-bit witnesses, all signs, nonaligned huge windows, empty/clipped ranges, tail tiles and simulated CPU fallback. 244 CPU batches, zero GPU batches. Positive controls are intentionally not Beal counterexamples.
- Host fake-device tests PASS: full mask parity, valid-looking incorrect result, malformed/padded result, execution/startup error, strict mode and fallback.
- One local comparison for (3,5,11) at 10^26 across three RHS orientations: 109832877 rectangular pairs, 2714375 wheel visits, 1785455 in range, 357 residue survivors, 169 exact roots, zero hits, identical for both CPU backends. Wall times approximately 0.171 s old, 0.117 s screened, one invocation each; not a benchmark or GPU measurement. This bound was already covered by Stage 02.
- The full Stage 02/03 dispatcher regression suites were not rerun in this environment; the dispatcher source is unchanged. The actual macOS checkpoint/Metal acceptance is pending. No new literature or universal coverage claim.

## Reproduction
From `beal-search/` on Linux/macOS with Boost headers:

```sh
make test-screen
# Real Apple hardware (fresh absolute output directory):
bash run_metal_acceptance.sh /Volumes/KINGSTON/AIVERSE-builds/beal-stage04-acceptance
# On other Macs use another writable absolute directory.
```

The hardware script fails if no Metal device executes work or if any dispatcher shard uses fallback. It records parity logs, exact counters, checkpoints and acceptance.json. Run direct strict search with `./beal-metal --gpu-mode audit --require-metal --signature 3 5 11 --limit 100000000000000000000000` after build. Use `--big --binary ./beal-metal` with `dispatch.py` for resumable audited searches. Preserve the same executable for checkpoint identity.

## Next
Run real M3 Ultra acceptance. Measure GPU throughput vs the new portable CPU screen at multiple tile sizes and exponent signatures before enabling production fast dispatch. Audit prior literature coverage, then build a prioritized search catalog with exact nonoverlapping coverage. Continue separate mathematical proof work.
