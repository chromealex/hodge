# Stage 90 handoff
Parent 1efe456878cee7bab2af62ab205116f441113cda. Scope yang-mills only.
Results: quantitative tree-gauge sublevel bound for corrected twisted action via approximate projective wrap holonomies; four reference wraps cost O(epsilon^9), other D-4 coordinates O(epsilon^(3(D-4))). Explicit upper Z_t <=2^U beta^(-9V/2), lower Z_0 >=2^-W beta^(-(9V-3)/2) via commuting-circle Haar tube. Thus ratio <=2^(U+W) beta^-3/2 and explicit upper crossing beta_hi=2^ceil(2(B+j)/3). All matching roots below this bound; no uniqueness or actual root evaluation. Bound grows exp(O(L^4 log L)), no useful physical scale law, no mass gap or continuum construction.
Tests 14/14 JS and emitted replay 14/14; prior 1770 reported functions. Combined Node runner not executed here, last user confirmation Stage68. Independent analytic review open; finite tests not Wilson integration.
Next: seek actual finite-size scaling estimates; explicit crossing alone does not demonstrate asymptotic freedom. Avoid repeated improvement of fixed-volume prefactors as a substitute for uniform results.
Run:
    node yang-mills/run-all.mjs
    node yang-mills/quantitative-twist-bracket-cli.mjs bracket 4 1 2
    node yang-mills/quantitative-twist-bracket-cli.mjs upper 8 1 2
