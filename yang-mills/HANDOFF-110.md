# Stage 110 handoff

Parent 02250d8c589afd4d23efb8f80a29e458b8404bba. Scope yang-mills only.

Results: exact free-end integrated column log-partition mixed response E[partial_xy V_e]+Cov(score_x,score_y). Conditional one-column correlation gives covariance <=beta² n_e(x)n_e(y) tanh(beta)^dist(I_x,I_y). Spatially sparse deterministic Hessian majorant H_xy, finite cross-difference <=pi² H_xy extends to actual stationary retained DLR via Stage36 boundary correction and interval tails. Influence C_xy<=min(1,4H_xy); weighted row <=alpha=4[18 beta w+84 beta²(1+2w/(1-w tanh beta))] for w>1,w tanh beta<1. If alpha<1, finite-region coupled heatbath and weighted path expansion, then outer strip limit at fixed spatial volume, yield actual unconditional window conditional row TV diameters <=N alpha w^-ell/(1-alpha); adjoint-channel spectral argument gives same capped maximal L2 correlation upper for full windows. Stage109 gap bridge applies. Explicit conservative universal row works only at small beta (e.g. beta=1/1000,w=2); no new strong-coupling range or uniform weak-coupling bound. Window-size prefactor and physical-scale collective block influence remain open. No running scale or continuum proof. Independent analytic review open; dependencies Stages34,36,109.

Tests: 20/20 exact arithmetic and finite tilted binary covariance assertions executed in JS isolate with identical function bodies emitted into module. Node CLI and full runner not executed here. No actual Wilson spectral integration.

Run:
    node yang-mills/retained-action-response-test.mjs
    node yang-mills/retained-action-response-cli.mjs row 1 1000 2 1
    node yang-mills/retained-action-response-cli.mjs correlation 1 1000 2 1 10000 30
    node yang-mills/run-all.mjs

Next: exploit actual block structure or seek a different nonperturbative collective estimate. Do not equate decay of conditional column correlations or failure of a sufficient Dobrushin upper with a proof/disproof of the physical mass gap.
