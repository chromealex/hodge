# Stage 18 handoff

Parent da630f5ef1fd8a25fd24711d2aec075ba207470e. All changes confined to yang-mills/.

Files: PROOF-18.md, weak-fields.mjs, weak-fields-test.mjs, weak-fields-cli.mjs, run-all.mjs (updated), HANDOFF-18.md.
API: counts(shape), certificate(beta,shape,K), verify(beta,shape,c), densityTail(c,u), badFractionTail(c,chord,fraction), blockBound(c,shape,chord), openGeometry(shape), axialGauge(G,U), axialAudit(G,U), quadraticAudit(G,A), flatHolonomy(shape). Exact rational bounds use BigInt. Volume extents for certificates use BigInt; diagnostic open grids use bounded numbers and floating-point quaternion algebra.

Results: nonperturbative weak-coupling estimate from upper/lower partition bounds using open axial tree and triangular independent plaquettes; isotropic thermodynamic mean-defect limsup <= (8/7)(1+6 log 2)/beta <5.896/beta for beta>=8; explicit finite-volume wrapping term; volume-density Chernoff tail; local good-block probability and axial chart; controlled quadratic action/coercivity on an open block; flat periodic winding-holonomy counterexample. No conditional large-field cluster suppression, full weak-coupling RG, spectral bridge or continuum proof.

Verification: last user-reported Mac Node.js Stage 01–16: 256/256 PASS (HEAD b340acd). Stage 17: 17/17 functions executed in JS runtime; no subsequent Mac log received in this conversation. Stage 18: 22/22 new functions passed in JS runtime before generating the ES modules. Combined Node.js runner, CI, formal Lean and independent mathematical review have not yet been performed for Stage 17–18. Exact rational witnesses support the bound; decimal examples below are truncated for display:
{"beta":"100","L":"16","meanUpper":0.060762997449,"thermodynamicUpper":0.058958663809}
{"beta":"1000","L":"64","meanUpper":0.005982086363,"thermodynamicUpper":0.00589586638}
{"beta":"10000","L":"128","meanUpper":0.000595953512,"thermodynamicUpper":0.000589586638}
{"beta":"1000000","L":"256","meanUpper":0.000005948259,"thermodynamicUpper":0.000005895866}
{"beta":"1000000000","L":"256","meanUpper":5.979e-9,"thermodynamicUpper":5.895e-9}

Reproduce:
    cd ~/Projects/hodge
    git fetch origin
    git switch research/yang-mills
    git pull --ff-only origin research/yang-mills
    git rev-parse --short HEAD
    node yang-mills/run-all.mjs
    node yang-mills/weak-fields-cli.mjs mean 1000 1 64 64 64 64
    node yang-mills/weak-fields-cli.mjs block 1000000000 1 16 16 16 16 2 2 2 2 1 100
    node yang-mills/weak-fields-cli.mjs flat 3 3 3 3

Next: attack conditional and joint bad-block suppression rather than global density alone; control boundary and flat sectors and the weak-field fluctuation operator across scales. Do not equate small curvature with mass-gap control.
