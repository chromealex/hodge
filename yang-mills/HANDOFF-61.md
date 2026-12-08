# Stage 61 handoff
Parent 84a874d10a262112c369068e3d8cf6397541ccb4. Scope yang-mills only.
Results: repeated stationary history rate R gives ||1_D P^B 1_D||<=exp(-R), band mass <=min(1,exp(BaE-R)). Positive exponential tilt M P^B M norm <=exp(C) from stationary path moments implies actual band exponential moment <=exp(C+BaE). Extend Stage 53 mixed-threshold/weighted mgf to distinct spacetime faces on stationary physical path using Stage 27 trace limit. Actual Wilson spectral-state local defect, weighted action and rooted/anywhere cluster tails; no eigenstate density comparison or independence. Stage 60 conditional row exclusion requires a still-unproved good-field row bound and actual exception-set identification. No weak-coupling gap, actual physical scale, continuum or confinement claim.
Tests 16/16 JS and emitted replay 16/16. Prior 1194 test functions reported. Combined Node runner/CI not executed here. Independent proof review open; tests are arithmetic/toy diagnostics. Next: derive actual good-field row bound or another physical spectral criterion compatible with low-curvature holonomies; do not identify spectral concentration control with full mass gap.
Run:
    node yang-mills/run-all.mjs
    node yang-mills/spectral-exceptional-cli.mjs weighted 100000 1 4 4 4 1 1 1 1 1 1000 1 1 1
    node yang-mills/spectral-exceptional-cli.mjs cluster 100000 1 4 4 4 1 1 4 1 1000 1 1 1 1
    node yang-mills/spectral-exceptional-cli.mjs toy 1 1000000 999999 1000000 20
