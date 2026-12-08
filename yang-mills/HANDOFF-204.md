# Stage 204 handoff

Parent d71e48e1771e5e8a7e488115403d7d1145f0782f. Actual Stage202 amplitude A, ||f||=1, q=1-<f,Pf>. Downward tilt beta exp(-t) on six edges at vertex, t=1/768, lambda_t=beta(1-e^-t). For invariant f use actual raw stationary pair; kernel reweight e^-lambda_t(6-D), split D<=3 and D>=3, Stage192 endpoint tail 2*4^6 e^-3beta/8+2q, 2|f(U)f(V)|<=|f(U)|²+|f(V)|². Low degree d_x<=3beta/2 amplitude mass <= p_low=min(1,e^-beta/1024+8192e^-beta/4+2q e^beta/64). Ordered j marked loop deletion gives binom(N_p,j) weighted moment <=beta^(ell*j)/(j!)^(ell+1), by insertion weights and ||A(s^j f)||<=1. j=ceil(beta/4), count tail <=min(1,(12^(ell+1)/beta)^j). Residual d_x(R)=d_x-2N_p, bad if some <beta, mass <=min(1,ell p_low+p_count). Good residual/parity k=2j+epsilon reference birth b_j=(j+1) w(k+2)/w(k)=8beta^(2ell)/[(2j+2epsilon+1) prod_x(4+d_x(R)+2k)(6+d_x(R)+2k)], decreasing <=8, deaths j; finite truncation difference eigen equation yields gap>=1, pass limit. Orthogonal C projects each good R parity profile onto sqrt(w) vector, zero bad. Differences of I_R(s^k f) = I_R(s^k(s²-1)f); weighted Poincare + sum Gram => ||(I-C)Af||²<=p_bad+8||(1-s²)f||². Stage61 plaquette band delta² small at beta->infty, entropy o(beta), aE exp(beta/64)->0; not scale proof. Coherent count compression not collective centered contraction; residual and parity coefficient information remains, no simultaneous whole-lattice projection or o(a) guarantee. No physical gap or continuum gates closed. Independent review required.

Tests 8/8 arithmetic diagnostics in JS isolate with identical emitted functions. Full Node runner and CLI not executed; no Wilson integration or independent analytic verification.

Run:
    node yang-mills/continuum-loop-parity-coherence-test.mjs
    node yang-mills/continuum-loop-parity-coherence-cli.mjs 100000000 1 4 0 1 1 1000000
    node yang-mills/run-all.mjs
