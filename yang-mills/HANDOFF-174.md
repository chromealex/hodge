# Stage 174 handoff

Parent 97f925136dd99aa4f86a7dc1732b1742a95e426d. Actual Stage173 conditional slab, exterior Z fixed including endpoints. R_s coherent Haar-preserving shifts, Y=DS, E Y=0, E Y²<=L/beta, mgf<=exp(u² L/(2beta)), |D²S|<=L. Exact rho_s=exp(beta(S-S∘R_-s)); forward/reverse KL<=beta Ls²/2; E rho_s^p<=exp(p(p-1)beta Ls²/2), p>=1, by change of variables and score mgf. Arbitrary observable conditional response squared <=(exp(beta Ls²)-1) Var(H|Z). For physical f(X_t) at nearest endpoint distance j, residual E Var(f|Z)<=q_(2j)=<f,(I-P^(2j))f>; response against any exterior L² test bounded by sqrt(q_(2j)) times chi-square root. Auxiliary exact unitary U_s=sqrt(rho_s) times composition R_-s, Stone K, exterior h has ||Kh||²<=beta L||h||²/4, no assertion K gauge invariant or physical Hamiltonian. For projection |K|>=Lambda, norm on f(X_t)<=sqrt(q_(2j))+sqrt(beta L)/(2Lambda)||f||. All-band squared weight <=min(1,4jaE+beta L/(2Lambda²)). Known weight m gives conditional deficit lower max(0,m/2-beta L/(4Lambda²))/(2j); no m for every centered state. Uniform profile w=1/N, alpha interior1 gives L=(8T+2)/N, each link angle s/N. Cannot infer a full collective mass, or control exterior variance from zero response. Next: common low-frequency sector and quantitative completeness of collective shift family, or independent collective variance. No weak-coupling gap, scale, continuum or global gate closed. Independent review needed.

Tests 13/13 exact rational and finite density-compensated shift diagnostics in JS isolate with identical emitted function bodies. Full Node runner and CLI not executed; no actual Wilson integral, actual momentum spectral computation, or independent proof verification.

Run:
    node yang-mills/continuum-collective-shift-response-test.mjs
    node yang-mills/continuum-collective-shift-response-cli.mjs 100 4 2 2 1 1 100 1 1 2 1
    node yang-mills/run-all.mjs
