# Stage 77 handoff
Parent 07aebcfebdd303fedcaffe7115c8635496f65ca5. Scope yang-mills only.
Results: Stage74 sweep on actual unfixed 4D Wilson law restricted to gauge-invariant centered subspace; conditional gamma input implies Delta>=sqrt(gamma/[4k(324+gamma)])/a, k<=19. New conditional additive time-slab variance criterion (rate 1/m per start) needs only sums of invariant slice observables. Exact linear endpoint residual covariance (1-r^2)[(1-r)^2 I+r D_m]^-1 for any normalized stationary transfer eigenfunction; actual conditional error <=linear residual, no Gaussianity. Sufficient restricted slab gamma_m >= [(m+1)(m+2)/12](aE)^2/(1-aE). No explicit spatial count in criterion, but no actual uniform weak-coupling gamma_m, no actual spatial interface estimate or continuum construction. Strong-coupling Stage42 input only.
Tests 21/21 JS and emitted replay 21/21; prior 1515 reported test functions. Combined Node runner not executed here, user's last confirmed full run Stage68. Independent analytic review open; finite covariance and binary diagnostics not Wilson spectrum.
Next: prove actual restricted additive slab coercivity or spatial marginal angle estimate, not merely another conditional reformulation. 
Run:
    node yang-mills/run-all.mjs
    node yang-mills/physical-slab-criterion-cli.mjs bridge 999 1000 8
    node yang-mills/physical-slab-criterion-cli.mjs target 1 1 1 1000 10
    node yang-mills/physical-slab-criterion-cli.mjs geometry 2 2 2 4
