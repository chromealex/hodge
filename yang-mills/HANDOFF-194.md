# Stage 194 handoff

Parent a2bd8e68fb24adff7f877f7e3297c877ff09f6c1. Actual Stage191 two-sided local spatial posterior. Partition links into <=9 ribbon families (<=6 for even periods): direction i, proper color of coordinate k=(i+2)%3; free neighbors +/-j, j=(i+1)%3, cycles at fixed i,k. Each link has two frozen ik plaquettes. At fixed Z=(L,R,U outside F), good mask determined solely by |H_e|>=3beta and frozen reference face chords<=1/4 after substituting c_e=H_e/|H_e|. Reveal bad sites, retain full spheres on induced good cycles/paths, exact conditional law. Frozen staples have c_e projection>=31/32, two other contributions worst -2beta => |h_e|>=47beta/16. Stage41 tilted Poincare lambda=max(3,47beta/16-3); Stage42/96 pair angle beta/lambda and degree2 => gamma_good>=1-2beta/lambda>=9/41 for beta>=8, independent volume and arbitrary frozen bad values, no cap truncation. Actual per-marker band weight (Stage192/61) <=min(1,4p_t+4min(1,aE)+p_g+2p_s), p_t=4e^-beta/2304, p_g=4e^-beta/1152 capped, p_s=e^(aE+C_ent-7beta/8192) capped, supplied entropy upper, spatial periods divisible4 for this probability estimate. Deterministic weighted bad fraction same bound, not anywhere union or relative energy. W contains L,R, exact B_good=E Var(f(U)|W) <=(I-P)/(I+P), band <=aE/2; conditional gap controls B_good by untruncated site deficits, not collective physical variance. No full posterior lower, no physical gap, no continuum gates closed. Next joint spatial block/latent variance, independent review required.

15/15 arithmetic and geometry diagnostics in JS isolate with identical emitted functions. Full Node runner and CLI not executed; no Wilson integration or independent analytic verification.

Run:
    node yang-mills/continuum-untruncated-good-ribbons-test.mjs
    node yang-mills/continuum-untruncated-good-ribbons-cli.mjs 100000000 1 1 1000000000 6 1
    node yang-mills/run-all.mjs
