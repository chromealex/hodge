# Stage 116 handoff

Parent 3b5d2a0272b808a9f0ea981e47221a5d28f32223. Scope yang-mills only.

Results: if a slice support touches j of k winding lines defining C, select only untouched lines from Stage104 independent set. Under Stage113 length condition (or beta=0), uniform conditional Pr(C|exterior)<=p_loc=(7/8)^(k-j) even with local observed fields fixed. For any physical f of that support and actual K=P^B, unnormalized censored q_G(f|G) between (1-2p_loc)_+ q_B and q_B, restricted variance between (1-p_loc) Var and Var; relative Rayleigh quotients accordingly. For finite histories conditioned on G at specified times, observed likelihood ratio min/max >=prod(1-p_t)>=1-sum p_t; two-way relative maximal-correlation deficit comparison. This is conditioned history, NOT censored-chain time powers. Separate actual original Wilson slab obstruction survives conditioning every interior slice on G: keep direction i spectator commuting holonomy exp(n pi/2), witness opposite central boundary in direction j!=i; exact Stage112 minimum unchanged, trial cap radius min(1,g/(12M),1/(4L_i)) lies wholly in G, g=1/(32 L_j(b+1)). Neutral midpoint conditional influence tends to one from each neighbor at fixed geometry as beta->infinity. No assertion for censored chain powers or joint scaling. No actual collective gamma_G lower, physical mass gap, running scale or continuum construction. Independent analytic review open; dependencies Stages35,38,73,104,112-115.

Tests: 19/19 exact arithmetic and finite probability-table assertions executed in JS isolate with identical function bodies emitted into module. Node CLI and full runner not executed here. No actual Wilson numerical integrals.

Run:
    node yang-mills/good-region-local-stability-test.mjs
    node yang-mills/good-region-local-stability-cli.mjs entry 100 1 100000 100000 100000 0 20
    node yang-mills/good-region-local-stability-cli.mjs core 4 5 6 0 1 15
    node yang-mills/run-all.mjs

Next: stop refining removal of this winding rare set; seek energy-weighted collective contractible-region estimate and independent global sector control at actual physical scale. Do not equate conditional good-slab law with censored transition powers or infer gap failure from fixed-geometry worst-boundary examples.
