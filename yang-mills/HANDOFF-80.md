# Stage 80 handoff
Parent f8252727793d63bf1b6bbe1e47a51e78e9c08fd6. Scope yang-mills only.
Results: fixed-endpoint conditional time-correlation <=tanh(beta s)^lag for product component chains, actual Wilson. Conditional additive slab R^D<=M K_m min(||f||^2,2q_L/(1-theta)), K_m=min(m,exp(2 beta s)); sharper m=1 coefficient. Relative upper on centered physical energy band <=min(1,aE K_m,2(aE)^2 K_m/(1-theta)). For independent color s=1, H_UV condition implies fixed-endpoint local fraction vanishes even independent of spatial count; free-endpoint fraction vanishes with Stage79 log-b and physical width assumptions. Bounded-weight color sums cannot be inferred to have positive lower on a surviving bounded-energy band. Exact q_m=R^D+C, C=sum conditional variance of retained posterior given full endpoints; C must carry missing collective lower, not controlled by local factorization. Independent binary example tests logical limitation. No actual weak-coupling gap, UV scale, continuum construction.
Tests 23/23 JS and emitted replay 23/23; prior 1575 reported functions. Combined Node runner not executed here, last user confirmation Stage68. Independent analytic review open; finite rational diagnostics not Wilson spectra.
Next: investigate actual collective posterior variance through an independent long-distance estimate. Do not iterate equivalent local-only criteria and claim progress toward a proof.
Run:
    node yang-mills/run-all.mjs
    node yang-mills/collective-variance-audit-cli.mjs covariance
    node yang-mills/collective-variance-audit-cli.mjs product 1 2 9 10 4 7
    node yang-mills/collective-variance-audit-cli.mjs band 8 1 128 1 1000000000 1 1000000000 1 1
