# Stage 91 handoff
Parent 89df8eaae160741b40d8182f8c3ebd2c40de3e7b. Scope yang-mills only.
Results: exact first twist-sensitive coefficient 2 popcount(t) L^2 / 4^(L^2) at degree L^2, by parity, minimal winding-sheet classification and fundamental Haar contractions. Actual finite-volume Taylor enclosure and derivative lower for beta P<=1/2; explicit strictly increasing local deficit interval and first matching root for targets sufficiently close to one. Exact second-moment quadrature verifies one minimal oriented sheet, not full Wilson partition evaluation. Strong-coupling results only; no uniform weak-coupling scale law or logarithmic beta increments. No actual numerical beta_L at eta=1/2, no continuum or mass gap.
Tests 14/14 JS and emitted replay 14/14; prior 1784 reported functions. Combined Node runner not executed here, last user confirmation Stage68. Independent analytic review open.
Next: stop extrapolating fixed-volume expansions; seek uniform nonperturbative large-L weak-coupling estimates or actual certified finite-volume evaluations in a relevant regime. No claim of a solution.
Run:
    node yang-mills/run-all.mjs
    node yang-mills/twist-leading-coefficient-cli.mjs audit
    node yang-mills/twist-leading-coefficient-cli.mjs coefficient 4 1
    node yang-mills/twist-leading-coefficient-cli.mjs local 3 1
