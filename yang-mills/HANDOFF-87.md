# Stage 87 handoff
Parent 89dfbfc71668540fd5ca6b3cae4ba550c3c5090e. Scope yang-mills only.
Results: exact nested boundary-skeleton marginal at b-cubes, deleted m=4b(b-1)^3, affected faces p=6b^2(b-1)^2, support <=24b^3+8b. Each retained link touches at most two cell factors (exactly two possible when one transverse grid coordinate), at most 2p+4 affected original factors for local precision. Stage86 entropy and Taylor comparison at fixed b; no full marginal/spectral comparison. Nested b|B Fubini, growing B cost. Coarse path products and winding observables gauge/center covariant. Skeleton retains additional plaquette data; action difference at a nonpath retained edge >=2beta-2m A(beta), positive for large fixed-b beta. Direct straight-path reduction leaves connected deleted tangential slice >=3V4/min L, so no bounded original-component factorization. Does not preclude other RG locality proofs. No collective infrared gap, running scale or continuum construction.
Tests 17/17 JS and emitted replay 17/17; prior 1719 reported functions. Combined Node runner not executed here, last user confirmation Stage68. Independent analytic review open; finite tests not Wilson spectra.
Next: investigate boundary-skeleton collective correlations, not another uncontrolled color merge; need independent physical long-distance estimate.
Run:
    node yang-mills/run-all.mjs
    node yang-mills/boundary-skeleton-rg-cli.mjs audit
    node yang-mills/boundary-skeleton-rg-cli.mjs counts 8
    node yang-mills/boundary-skeleton-rg-cli.mjs budget 100 1 4 16
    node yang-mills/boundary-skeleton-rg-cli.mjs hierarchy 8 8 8 8 2 4
