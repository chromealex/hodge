# Stage 72 handoff
Parent ef6f2d95bf8d6b6646f5eb618fce0a54d3209830. Scope yang-mills only.
Results: fixed retained environment Z, arbitrary stationary/cyclic endpoint weights; conditional core density comparison to free-end independent component chains with log ratio <=8 beta sum_touched s_C tanh(beta s_C)^(n-1). No charge for untouched components, including correlated endpoint mixtures. Positive pair form comparison after integration over SAME exact stationary retained marginal. Local Taylor budget at most b[5(l+2n+1)-1] factors, exact Haar integration required. Symbolic window O(exp(2 beta s)[j+log(1+beta b)]); conditional H_UV shrinking physical buffer for s=1. Unconditional exterior law not controlled; Stage71 global cyclic bound not replaced for unconditional integrals. No actual retained coercivity, weak-coupling gap, UV scale or continuum construction.
Tests 19/19 JS and emitted replay 19/19; prior 1415 reported functions. Combined Node runner not executed here, user's last confirmed full run Stage68. Independent review open; binary diagnostic not Wilson spectrum.
Next: derive a relative estimate for the retained marginal or compare coarse energy directly to local block energies with all collective states covered.
Run:
    node yang-mills/run-all.mjs
    node yang-mills/local-positive-moments-cli.mjs audit
    node yang-mills/local-positive-moments-cli.mjs plan 8 1 12 4 1 1 1
    node yang-mills/local-positive-moments-cli.mjs obstruction 999999 1000000
