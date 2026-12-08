# Stage 97 handoff

Parent 69f3e90bc3bf2d954fe4959a495f88c0e51d0a9e. Scope yang-mills only.

Results: uniform single-link polynomial evaluation lower kappa_d(beta)>0 by stereographic cap and exact tensor monomial Gram bound; polynomial cost in beta for fixed degree. Iteration over retained marginals requires no independence. For Haar-centered link dependence of degree <=d in each variable and at most k other local links, relative exceptional energy <=min(1,4p/kappa_d^(k+1)) times the actual link heatbath energy, whenever the exterior event probability <=p. Applies to bounded-length Wilson-loop sums uniformly in volume with fixed d,k; Stage96 actual exponential tails dominate the polynomial cost when B_ent=o(beta). Weighted exceptional correction bounded on this class. No all-L2 extension, heatbath spectral gap, physical gap or continuum construction. Independent analytic review open.

Tests: 16/16 exact BigInt arithmetic assertions executed in the JS isolate using the same function bodies emitted into the module; Node CLI and combined runner not executed here. CLI uses capped conservative Stage96 dyadic tail; analytic tail has no such cap.

Run:
    node yang-mills/local-polynomial-energy-test.mjs
    node yang-mills/local-polynomial-energy-cli.mjs 100000 1 1 1 4 4 4 4 1 4
    node yang-mills/run-all.mjs

Next: energy-norm approximation/regularity of low-energy invariant vectors, with explicit beta and volume control; ordinary polynomial density is insufficient.
