# Stage 98 handoff

Parent 999de53a8121166854b623f3efc2039611a28104. Scope yang-mills only.

Results: split exact rate-one heatbath semigroup into complete Poisson words and missing-link words with L2/L-infinity remainder norm <=N exp(-t). Complete-word kernel <=exp(12 beta N) against product Haar; separately Lipschitz INPUT bound <=12 beta Nt exp(27 beta N/2)||F||2. Hence actual spectral projection below any a<1 has finite rank at fixed finite volume, and eigenfunctions there admit continuous bounded representatives. Zonal polynomial product approximation with explicit degree and absolute energy-norm error, preserving gauge invariance; relative error for bands bounded below by b>0. Constants depend badly on beta and volume and do not close Stage97. No weak-coupling uniform gap, physical transfer gap, or continuum proof.

Tests: 15/15 exact arithmetic assertions executed in JS isolate with identical function bodies emitted into module; Node CLI and full runner not executed here. Independent analytic review open.

Run:
    node yang-mills/spectral-band-smoothing-test.mjs
    node yang-mills/spectral-band-smoothing-cli.mjs 1024 100 1 1 2 10
    node yang-mills/run-all.mjs

Next: local/partial update smoothing controlling exceptional gradients without full-volume degree/support cost, or alternative collective relative energy estimate.
