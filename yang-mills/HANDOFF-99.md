# Stage 99 handoff

Parent 51199fe3116b79c4322528cfa42799d0a43cc038. Scope yang-mills only.

Results: exact heatbath word dependency-path bounds, sum_j reach probability <=s exp(Delta t) with Delta<=18 and factorial spatial tails; partial-clock approximation with one-neighbor halo and explicit volume-independent L2 and energy-norm error for one bounded local seed. For a separately degree-d polynomial seed on s links, Stage97 and energy-weighted spectral Jensen give E(P_t F)>=exp(-2st) kappa_d(beta)^s M^2/(4s^2) with M=osc(F)/2. Relative exceptional correction on evolved seeds <= C(1-rho_good) min(1,4s^3 p exp((Delta+2s)t)/kappa_d(beta)^s) E(P_t F). Actual Stage96 tail dominates at fixed s,d and B_ent=o(beta), even for stochastic times t<=c beta if c(Delta+2s)<7 delta/160. No explicit total-volume factor apart from the entropy condition. No all-L2/spectral-band extension, stable decomposition for arbitrary linear combinations, physical gap or continuum construction. Independent analytic review open.

Tests: 18/18 exact arithmetic assertions executed in JS isolate with identical function bodies emitted into module. Node CLI and combined runner not executed here. CLI uses Stage96's conservative capped dyadic tail.

Run:
    node yang-mills/local-heatbath-propagation-test.mjs
    node yang-mills/local-heatbath-propagation-cli.mjs spatial 4 1 1 100
    node yang-mills/local-heatbath-propagation-cli.mjs relative 100000 1 1 1 4 4 4 4 1 4 1 1
    node yang-mills/run-all.mjs

Next: energy-stable decomposition/cross-term estimate for evolved local seed combinations, or another collective mechanism. No spectral claim from individual seed control.
