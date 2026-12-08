# Stage 185 handoff

Parent d3d9a44c4eb5f13e32d6ea4ff02971e0af80d962. Actual Stage183/184 Gaussian augmented pair, deterministic orthogonal rank-r ambient projection Pi, arbitrary delocalized vectors. A={||Pi C Pi||>=eta}, E exp(2beta t tr PiCPi)<=(1-2t)^(-r/2), vacuum p_A<=2^(r/2)e^(-beta eta/2). Draw second posterior pair U',V', D=U+V-U'-V', G-G'=-sqrt(beta)D. Spatial edges color into <=11 matchings (degree<=10), independent vertex center signs give independent edge signs within each matching. Fixed unit v coefficients a_e=v_e.D_e, sum a²<=16, Rademacher fourth + L4 Minkowski => E_sign |v.D|^4<=3*11²*16²=92928<320². Actual joint augmented measure invariant under simultaneous gauges and g=Jf invariant; E |g|² |Pi D|^4<=92928 r²||g||². B={|Pi G|>=sqrt(beta eta/2)}, independent original endpoints, p<=2^(r/2)e^(-beta eta/8). On A posterior squared projected noise difference>=4beta eta, outside B union B' diff²<=2beta eta. Multiply by |g|², discard A on RHS then CS and equal posterior noise tails: ||1_A Jf||²<= (256r/eta)||f||(sqrt(p)||f||+sqrt(q)), q=<f,(I-P)f>. Band q<=aE, endpoint mass<=2 latent mass+2q. Fixed rank, eta, beta->infty aE->0 gives uniform suppression even delocalized fixed directions; offdiag bilinear tested in fixed rank2. Not adaptive directions, no spatial decay. Ward sqrt(beta) C A_g xi=A_g m, invariant gradients horizontal; no horizontal Poincare bound. No collective weak-coupling gap, scale, continuum or global gate closed. Independent review needed.

Tests 12/12 exact rational and matching geometry diagnostics in JS isolate with identical emitted functions. Full Node runner and CLI not executed; no Wilson integral, actual covariance spectrum or independent verification.

Run:
    node yang-mills/continuum-posterior-collective-directions-test.mjs
    node yang-mills/continuum-posterior-collective-directions-cli.mjs 10000 1 1 1 2 1 1000000000000
    node yang-mills/run-all.mjs
