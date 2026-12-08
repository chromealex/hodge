# Stage 81 handoff
Parent a14d764e4a09d26e0ef7e471551b43899a6650d2. Scope yang-mills only.
Results: exact physical twisted cyclic traces, Fourier-projected nonnegative sector trace ratio, Nth-root sector norm; signed occupied 4D plaquette constraints and winding subspace H(F) of closed mod-2 2-chains; exact signed trace ratio expectation and unsigned upper. Translated seam cocycles prove winding component area >=N L_i, attained by flat sheet. Bernoulli domination p<=1-exp(-2beta), face degree<=20, connected count<=80^(k-1); conservative subcritical sector bound and weaker all-beta cut bound. Not a new strong-coupling threshold, no weak-coupling surface suppression or signed cancellation estimate, no even-sector result, physical scale or continuum construction.
Tests 22/22 JS and emitted replay 22/22; prior 1598 reported functions. Combined Node runner not executed here, last user confirmation Stage68. Independent analytic review open; finite signed toy diagnostics not Wilson spectra.
Next: investigate actual signed surface measure at large beta, or independent continuum-scale estimates for even and odd sectors. Do not equate local arithmetic or conditional criteria with a uniform gap.
Run:
    node yang-mills/run-all.mjs
    node yang-mills/winding-surface-sectors-cli.mjs audit
    node yang-mills/winding-surface-sectors-cli.mjs geometry 3 2 4 3
    node yang-mills/winding-surface-sectors-cli.mjs budget 1 1000 4 4 4 1 1 1
