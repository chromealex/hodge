# Stage 108 handoff

Parent 5418e22f63bdc900521698cf3e1fc407cf61b75a. Scope yang-mills only.

Results: partition private conflict-independent selected links into p>=3 groups, every pair leaves long reservoir in each path. Actual three-slice conditional bridge given Z,X has pair marginal cross odds <=(B/A)^2, A=1-S,B=1/A, S joint density-error sum from remaining links. Stage34 angle theta<=(1-A²)/(1+A²). Sum-map argument yields c_p B_int<=D_avg<=B_int for all functions, c_p=(p-1)(1-theta)/p, internal bridge variance B_int=E Var(f0|Z,X), D_avg averages refreshes retaining one group and the products. Exact full physical reference B_ref=B_prod+D_avg obeys c_p B_F<=B_ref<=B_F<=I-P²<=2L. Balanced p groups per path with M selected links leave M-2 floor(M/p)-min(2,M mod p) links after any pair; can let p grow and obtain relative internal form accuracy ->1 under reservoir smallness. Two contiguous groups without reservoir have exact deterministic subproduct relation, not small angle.

Full omitted O=K^perp still NOT controlled: exact stationary identity ||(I-Pi_K)f||²=B_int(f)+B_post(f), B_post=E Var(E[f0|Z,X]|Y,X). On normalized bounded physical band B_int<=2aE, leaving B_post as the collective unresolved term. Conditional reference does not imply stationary complement coercivity. No physical gap or continuum construction. Independent analytic review open; dependencies Stages34,35,73,104,105,107.

Tests: 21/21 exact arithmetic, balanced geometry and binary parity assertions executed in JS isolate with identical function bodies emitted into module. Node CLI and combined runner not executed here. No actual Wilson spectral integration.

Run:
    node yang-mills/internal-bridge-refresh-test.mjs
    node yang-mills/internal-bridge-refresh-cli.mjs budget 100 1 300000 1000 30
    node yang-mills/internal-bridge-refresh-cli.mjs geometry 14 3
    node yang-mills/run-all.mjs

Next: bound collective stationary posterior B_post relative to true physical energy, or choose an alternative physical spectral mechanism. Do not equate exact product-constrained conditional refresh with single-slice spectral coercivity.
