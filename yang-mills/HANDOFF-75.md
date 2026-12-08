# Stage 75 handoff
Parent d0e7b6f5bf4f670974457223bcf86fd8b7570a83. Scope yang-mills only.
Results: overlapping-block conditional variance recursion gamma_new >= gamma_old(1-rho)/(1+nu), actual marginal angle required after overlap integration. Wilson fixed-exterior temporal component chain angle <= beta*s*tanh(beta*s)^w. Direct canonical path base gamma>=exp(-12 beta s)/N for arbitrary site weights. Explicit multiscale hierarchy with disjoint overlaps, summable loss, uniform-in-length conditional component-time-site gap >= exp(-12 beta s)/(4 N0), N0=128 h 2^k. Tensorization with fixed endpoints only. No actual full spatial/space-time gap, no transfer of this conditional constant to Stage74; exponent too costly for physical target even if compared. No UV trajectory or continuum theorem.
Tests 19/19 JS and emitted replay 19/19; prior 1476 reported test functions. Combined Node runner not executed here, last user confirmation Stage68. Independent analytic review open; finite binary diagnostics not Wilson spectrum.
Next: actual spatial block marginal angle after integrating overlap, or alternative collective retained variance control; distinguish conditional and full physical spaces.
Run:
    node yang-mills/run-all.mjs
    node yang-mills/overlap-coercivity-cli.mjs audit
    node yang-mills/overlap-coercivity-cli.mjs chain 8 1 1
    node yang-mills/overlap-coercivity-cli.mjs level 0 1 1 0 768
