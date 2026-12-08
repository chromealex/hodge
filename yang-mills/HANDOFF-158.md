# Stage 158 handoff

Parent 90e2ba85a2868f95389df6ce735ed9959b6b0d16. Continuum-first route.

New exact nonlinear hidden family, even b>=8, R=b/2, theta_y=2pi d(y)/R, h_y=theta_y-kappa sin(theta_y), U_x=exp(h_y J/b), other links I. Translation by b makes connector products identical; commuting subgroup cancels connectors for any translated order. Root multiplicity two, mean real m with kappa/2-kappa²/4<=m<=kappa for 0<kappa<=1/4. All normalized coarse links identity, no fallback, ordinary log divergence zero. Curvature chord<=16/b², defect<=128/b⁴, nonflat. kappa->0 makes mean arbitrarily small at fixed b. Sharpness: gauge/translation invariant constructed law at kappa=1/8 has d_*<=128/b⁴ and small-mean probability1, refuting any power p<4 based solely on first moment. Smooth positive auxiliary law via perturbation h=1/(64b²), gauge/translation averaging, Haar mixture b^-4: defect expectation<=147/b⁴, Pr(|M_x|<=1/4)>=1-b^-4. Not Wilson law. Correct preliminary proposed b³ improvement: impossible without additional actual-law assumptions. Actual Wilson local conditional lower: support<=6b³, affected faces<=36b³, density lower exp(-72 beta b³); caps h0=1/(64b) imply |M_x|<=15/64, probability lower exp(-72 beta b³)(h0³/8)^(6b³) for every exterior, tiny not typicality. No nonlinear scale-uniform posterior, effective Haar entrance, physical gap or continuum result; all gates open.

Tests: 27/27 exact rational and finite root-count diagnostics executed in JS isolate with identical emitted function bodies. Full Node runner and CLI not executed here. No actual numerical Wilson spectrum or independent proof verification.

Run:
    node yang-mills/continuum-curvature-coherence-test.mjs
    node yang-mills/continuum-curvature-coherence-cli.mjs witness 128 1 8
    node yang-mills/run-all.mjs

Next: actual transported-curvature correlation estimate or modified observation retaining magnitude, with separate observed-correlation and posterior proof. Do not infer mass-gap failure or success from the constructed fields.
