# Stage 84 handoff
Parent 95ce7242bbb6550e5dec6d5f9e28e59d32c5f23c. Scope yang-mills only.
Results: rigorous radial pivot bounds for four SU2 constant vectors' quartic integral, I(B) comparable B^-3(1+log B), explicit rational constants. Actual central chart via local inverse function theorem with mean-zero gauge coordinates, 12 constants, 9(V-1) hard transverse directions. Translation invariance eliminates linear hard term at arbitrary homogeneous background; continuity of hard Hessian yields fixed-lattice two-sided comparison to ||Y||^2+Q4. Finite central orbit covers, regular flat charts and positive-action complement give full untwisted integral comparable beta^(-(9V-3)/2) log beta. With Stage83 twisted order, Z(t)/Z(0) comparable beta^-3/2/log beta, and 1-R_chi same order, fixed four-torus only. Constants uncomputed and nonuniform, no joint physical scaling or even centered spectrum.
Tests 19/19 JS and emitted replay 19/19; prior 1658 reported functions. Combined Node runner not executed here, last user confirmation Stage68. Independent analytic review open; finite polynomial diagnostics not numerical Wilson integrals. No actual scale-uniform mass gap or continuum construction.
Next: stop extrapolating fixed-volume Laplace bounds; a genuinely uniform collective nonperturbative estimate including the even centered spectrum is needed.
Run:
    node yang-mills/run-all.mjs
    node yang-mills/singular-vacuum-integrals-cli.mjs audit
    node yang-mills/singular-vacuum-integrals-cli.mjs quartic 4096 1
    node yang-mills/singular-vacuum-integrals-cli.mjs powers 2 2 2 3
