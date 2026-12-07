# BSD Stage 44 — direct 2-cover and norm-model full-height native replay

## Executed result

Stage 43 (`caf4a7d3`) proved rank two for E_9281, leaving five unresolved curves. Stage 44 uses the exact Stage 43 C++20 native source (FNV64 5e33b9724ba4977f) to extend the bounded searches of genuine Stage 42 two-cover quartics and the saved Stage 40–41 norm-derived quartics. It does not claim another higher descent.

The manifest includes all three Stage 42 direct charts for each of the five targets (15). It also includes all 31 compact representatives of the saved Stage 40–41 models with coefficients of absolute value below 10^9, deduplicated by reversing/swapping coordinate signs, per target. When a Stage 43 representative is among equivalent models it is preferred. Some norm forms overlap earlier searches; no claim that every model is new or isomorphism-inequivalent is made. Each selected model was searched on the full primitive box a>=0, |b|<=131072, a<=131072. The pinned 46-modulus sieve is a necessary filter for squares; the exact signed 128-bit evaluation is unchanged. No primitive candidate survived all filters in these 46 passes. There were no roots or new rational points.

```json
{
  "targets": 5,
  "directModels": 15,
  "normModels": 31,
  "searchPasses": 46,
  "height": 131072,
  "exactQuarticTests": 0,
  "rationalQuarticRoots": 0,
  "newRankTwo": 0,
  "rankOneOnly": 5,
  "previousCensus": 435,
  "totalRankTwo": 435,
  "census": 440
}
```

All 46 individual native DONE records were obtained on Linux with GCC C++20 -O3 -march=native. One job of the parallel norm batch was interrupted by a wall-time limit; it was rerun separately to completion. The normalized pass list was checked against the exact manifest for completeness and duplicates. Native source FNV64: 5e33b9724ba4977f; manifest FNV64: ee72a2e7463c1354; result FNV64: 164e9b5211495395. The manifest and normalized results were independently reconstructed in JavaScript and their hashes matched the executed native input/output. Four independent brute-force Python fixture comparisons at height 64 matched 5052 native roots exactly. These results are bounded computational evidence; a hash does not prove a negative search without recomputation.

## Replay
```sh
node bsd/native-two-cover-run.mjs
node bsd/native-two-cover-run.mjs --native-selftest
node bsd/native-two-cover-run.mjs --recompute
```

The newly assembled Node CLI has not yet been executed end-to-end in the local repository (network clone unavailable). It uses the pinned Stage 43 parser, manifest serializer, and native executable; the native search itself and independent Python oracle were executed. Mac replay pending. The prior exact rank certificates are unchanged: 3593, 4481, 5602, 9377, 9442 remain at 1 <= r <= 2. The finite target census remains 435/440. Neither this bound nor negative search results settle the unresolved ranks. No new Magma computation or genuine 8-covering was obtained. The next priority is to run the Stage 42 Magma backend or another established 4/8-descent implementation and independently verify imported points, rather than continue equivalent height searches indefinitely. General BSD is not proved.
