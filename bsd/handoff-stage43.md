# BSD Stage 43 — native exact modular sieve

## Result
One additional rank-two certificate, for E_9281. All five positive quartic witnesses lift exactly to rational points on the original curve; four are redundant after the first independent point. The rank certificate is lower=upper=2. The finite target census advances to 435/440. The five remaining curves are 3593, 4481, 5602, 9377, 9442.

## Native search
The C++20 program searches primitive pairs a>=0, |b|<=H, a<=H and, for an outer shell, max(a,|b|)>L. Moduli are 64,9,25 and all primes 7 through 199 (46 moduli in total). For each modulus the table checks the homogeneous quartic square residue and excludes pairs divisible by its underlying prime. The ten sparsest tables are combined in 64-bit masks; all other tables filter the surviving bits. A modular filter is necessary for every integer square, so the sieve cannot exclude a primitive positive square in the selected domains. Remaining candidates are tested in signed 128-bit arithmetic. With H<=131072 and each coefficient of absolute value <10^9, the absolute value of the quartic and its Horner intermediates are bounded by 5*10^9*H^4 <2^102, so arithmetic and square-root adjustment are safe. The floating-point square root is only an initial guess, corrected by exact integer comparisons.

Stage 43 selects the compact canonical quartic representatives from Stages 39–41, sorted by coefficient height. It searches all 23 and 25 compact representatives for 3593 and 4481, and twelve smallest representatives for each other curve (96 models). Every selected model is searched through H=65536. For the twelve smallest Stage 39 representatives of each of the five still-unresolved curves, it also searches the shell 65536<height<=131072 (60 extra passes). The selection does not exhaust all available models or all heights. No Magma computation or new 8-descent was performed.

## Executed verification
Native program compiled and executed on Linux using g++ -std=c++20 -O3 -march=native. All 156 passes completed without stderr. Five final candidates survived the 46 modular filters; all five were positive exact squares and all five lifted successfully. Exact native square-root sets agreed with independent exhaustive Python enumeration on 24 fixture quartics at three domains, including the outer shell and a range crossing 64-bit mask boundaries. Fixture counts: 345, 619, 5072. The same fixtures are included in the replay runner. The manifest generated from pinned JS source matched the native input's FNV64 checksum, and the normalized report matched the native output checksum. Each lifted point and its rank were independently rechecked using repository exact arithmetic. The saved report keeps all five proofs and all 156 pass records; zero-search results are bounded evidence only.

Native source FNV64: 5e33b9724ba4977f.
Manifest FNV64: 0193f310c06f678d.
Result FNV64: 4b0b0f4914197d9e.

```json
{"targets":6,"models":96,"fullHeight":65536,"wideHeight":131072,"wideModels":60,"searchPasses":156,"exactQuarticTests":5,"rationalQuarticRoots":5,"liftedRoots":5,"newRankTwo":1,"rankOneOnly":5}
```

## Replay
```sh
node bsd/native-quartic-search-run.mjs
node bsd/native-quartic-search-run.mjs --native-selftest
node bsd/native-quartic-search-run.mjs --recompute
```

C++20 and __int128 support are needed, as provided by modern Clang/GCC. Set CXX to a compiler executable if needed. The replay uses four workers; exact square-root counts, manifest, and rank certificates must match. Mac execution remains pending. Model coefficients outside the stated bound and unselected models are not searched. The source verifier checks saved witnesses and coverage; only --recompute reruns the native negative searches.

General BSD is not proved.
