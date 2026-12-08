# Stage 126 handoff

Parent 8eacace81c4a5e74fcc4d72bffe2680684165e77. Scope yang-mills only.

Results: actual Stage45 vacuum mu, continuous-time K=A-2t M, L>=64 and transverse extents>=5, t<=1/10000. Select m=floor(L/3) separated plaquette blocks along straight winding loop. X_l=U_l+t(S_l/21-s_p U_l/42) in selected blocks, others U_l; f_t=2Re product X_l. Exact local first-order cancellation (A_B-3)Y_l+D1_p U_l=0. Product resums all disjoint selected deformations. Local conditional integration over <=64 raw links including a reserve bare line link, exterior factors divided by norms; uniform actual vacuum density expansion 1+t ell+O(10^6 t²). Parity and reserve Haar identity cancel unselected first-order residual pairings through second order; D2 U tangency gives zero; selected D1_p Y pairing exact -1/84. Uniform conservative bound |R_mu(f_t)-3L+(m/84)t²|<=10^10 L t³. Actual odd sector bottom z_min/L<=3-(m/(84L))t²+10^10 t³, strict improvement certified for 0<t<1/(336*10^10), very small sufficient interval. No uniform dressed spectral-band inverse, full analytic radius, lower quadratic density estimate, weak coupling or continuum result. Independent review open; dependencies Stages45,59,123–125.

Tests: 15/15 exact rational and disjoint-block combinatorial assertions executed in JS isolate with identical function bodies emitted into module. Node CLI and full runner not executed here. No actual numerical Wilson eigenvalues.

Run:
    node yang-mills/collective-winding-dressing-test.mjs
    node yang-mills/collective-winding-dressing-cli.mjs budget 64 1 1000000000000000 1 1
    node yang-mills/run-all.mjs

Next: local normal form for a complete family of winding states including overlapping dressings and internal excitations, with excess-resolvent control. Do not equate the variational upper with a gap lower or infer a weak-coupling result.
