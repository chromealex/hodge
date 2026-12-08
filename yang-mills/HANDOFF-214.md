# Stage 214 handoff

Parent d73b0ab5f4f104fdfaf8bbca91d5123cf49bb36b. Classical spatial SU2 Wilson action. Commuting pure constant xy flux theta=2pi|n|/(LxLy), 0<theta<=1/256, xz/yz faces I, arbitrary global holonomies. Any contractible interior box subgroup-gauge equivalent to Landau Ux=exp(theta y J), Uy=Uz=I by flat ratio. Stage210 exact strip trial a_y=(1-|y|/R)_+, vx=aK, vy=aL, choose 2<=theta R²<=3, theta R<=1/8, e.g. R=ceil sqrt(2/theta). Hat sums D/S<=3/R², M2/S<=R²/10, mixed<=-15theta/4, positive rotation<=17theta/10, strip Rayleigh<=-theta/4. Exact symmetric discrete IMS identity for chi=f_T(x)g_T(z) triangular cutoff, first term per-area energy times S_f S_g; block Hessian row <=12, product-difference sum <=2(D_f S_g+S_f D_g) => absolute localization error <=72/T² norm². T>=24/sqrt(theta) gives Rayleigh<=-theta/8. Fit boxes of vertex counts 2T+4,2R+4,2T+4, pull trial back, margins ensure no shared affected faces across disjoint boxes. Negative eigenvalue count >= product floor(L_i/box_i), gauge directions kernel at critical. Arbitrary toron holonomies allowed; minimal |n|=1 cubic not covered, mixed flux and general non-Abelian stability open. Classical diffusive linear expansion not quantum energy. No actual long-flow statistical control, physical gap or continuum gates closed. Independent review needed.

17/17 exact finite arithmetic/geometry diagnostics evaluated in JS isolate with identical emitted functions. Full Node runner and CLI not executed; no numerical Wilson integration, spectral computation or independent verification.

Run:
    node yang-mills/continuum-rg-localized-flux-instability-test.mjs
    node yang-mills/continuum-rg-localized-flux-instability-cli.mjs 10000 10000 10000 50000
    node yang-mills/run-all.mjs
