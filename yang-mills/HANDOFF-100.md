# Stage 100 handoff

Parent 9874cde04ee54f1f8e85046b13c04a81c37f9961. Scope yang-mills only.

Results: extend Stage99 to arbitrary common-time evolved sums of bounded-degree, bounded-radius polynomial observables with intrinsic Haar-centered support <=b. Stage97 gives E(F)>=kappa^b/4 sum_e ||(I-A_e^0)F||_infty^2. Canonical Haar subset decomposition satisfies sum_T E(F_T)<=4*2^(3(b-1))/kappa^b E(F), preserves gauge invariance, no assumption of Wilson orthogonality. Exact coordinate oscillation inequality for one clock implies m(P_t F)<=exp(t(A-I))m(F), squared norm <=exp(2(Delta-1)t)||m(F)||^2. Cross terms vanish beyond radius max(1,R) because Q_e F independent of f; hence ||HF||^2<=K E(F) for bounded ball size K and spectral Jensen E(P_t F)>=exp(-2Kt) E(F). Relative Stage96 exceptional correction <= C(1-rho_good) min(1,4p exp(2(Delta-1+K)t)/kappa^b) E(P_t F), independent of the number of terms and explicit total volume. Actual tail small with fixed b,d,R and B_ent=o(beta), including stochastic t<=c beta with 2(Delta-1+K)c<7 delta/160. No extension to entire spectral band, physical mass gap or continuum proof.

Tests: 20/20 exact arithmetic and finite binary/clock algebra assertions executed in JS isolate with identical function bodies emitted into module. Node CLI and full runner not executed here. Independent analytic review open.

Run:
    node yang-mills/local-sum-energy-test.mjs
    node yang-mills/local-sum-energy-cli.mjs 100000 1 1 1 4 4 4 4 1 4 1 1 1
    node yang-mills/run-all.mjs

Next: energy complement of bounded-locality spaces, disconnected supports/higher-order correlations, or a new collective mechanism. Do not equate polynomial density or local spectral control with a physical gap.
