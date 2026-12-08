# Stage 192 handoff

Parent c5a4345bd1b27650fdab06067db5c3665363a7eb. Actual Stage183 stationary Gaussian pair, draw third W iid conditional xi. G1=xi-sqrt(beta)(U+W), G2=xi-sqrt(beta)(V+W) each standard Gaussian independent of W, not jointly independent. beta D_F(U,V)=|G1_F-G2_F|²/2<=|G1_F|²+|G2_F|²; conditional CS yields E exp(t beta D_F)|W <=(1-4t)^(-2m), t<1/4. p=min(1,4^m e^-beta u m/8), temporal event D_F>=um conditional W; latent |Jf|² weighted mass<=p||f||² by Jensen, endpoint <=2p||f||²+2q, q=<f,(I-P)f>. Actual Stage191 H=sqrt(beta)(L+R)=beta(2U+U_-+U_+)+sqrt(beta)(G_-+G_+). Low sum |H_e|<=(4-delta)beta m implies either temporal D_->=delta m/4, D_+ likewise, or scalar noise <=-sqrt(beta)delta m/2 (conditional normal variance2m). Band mass <=min(1,4p_t+4aE+p_g), p_t=4^m e^-beta delta m/32 capped, p_g=e^-beta delta²m/16. Same two-sided conditional mean weight by Jensen. Actual local posterior pair external A=H+3 spatial staples (excluding shared face), A.U=beta(7-d_--d_+-S_e)+sqrt(beta)Z. Low |A|<=(7-delta)beta forces temporal d>=delta/6 or spatial S_e>=delta/3 or noise <=-sqrt(beta)delta/3. Band mass <=4p'_t+4aE+p'_g+p_s capped, p'_t=4e^-beta delta/48, p'_g=e^-beta delta²/36, p_s Stage61 with actual entropy upper (beta>=8, periods divisible4). Good exterior pair rho<=min(1,beta/max(3,(6-delta)beta-3)) by Stage41/96, degree12 criterion still not closed. No arbitrary exceptional relative heatbath energy or collective lower, no global gate closed. Independent review needed incl inherited Stage61.

Tests 15/15 exact rational and geometry diagnostics in JS isolate with identical emitted functions. Full Node runner and CLI not executed; no Wilson integral, actual spectral computation or independent verification.

Run:
    node yang-mills/continuum-three-replica-field-tail-test.mjs
    node yang-mills/continuum-three-replica-field-tail-cli.mjs field 10000 1 1 1 4 1 1000000
    node yang-mills/run-all.mjs
