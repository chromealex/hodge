# Stage 161 handoff

Parent cb23e6873fb5c5e954da02fc3491d3a0fc2c79d6. Continuum-first route.

Actual spatial smoothing S_D = D independent color link-gradient flows (times 0..1), inverse each with frozen neighbors, gauge/time reflection equivariant, spatial action decreases. Original stationary conditional Wilson density in Y=S_D(U) is original action composed with inverse plus exact inverse log Jacobian, no assumed Haar or Wilson form. Inverse local radius D, all transformed terms (including individual log determinants) supported in conflict balls R=D+1; <=6 original terms and D log determinant terms per anchor, ball<=13^R. Uniform finite local Hessian bound H_D exists by compactness of finitely many rooted local patterns; NOT numerically instantiated. Single-coordinate Hess K_D=13^R(6 beta+D) H_D. General S³ log-weight lemma: cap at max F radius1/(2sqrt(K+1)), density<=128(K+1)^1.5, cap radius1/(8sqrt(K+1)) around mean direction probability<=1/4, mean norm<=1-1/[256(K+1)]. Stage160 private first-direction links: select pairwise conflict distance>2R, m>=ceil(b/(4R+1)), exact conditional factorization in smoothed variables because no transformed term meets two selected. Thus E(|M(S_D(U))|²|exterior)<=p_D=b^-2+(1-b^-2)exp(-m/[256(K_D+1)]). Actual P w<=p_D, weighted Schur Stage160 gives bounded energy band moment<=min(1,exp(a E)p_D). Fixed D and b/(1+beta)->infty gives vanishing bare amplitude even after bounded local smoothing. No conclusion for D growing, physical diffusion-time Wilson flow, normalized/rescaled observation info, posterior or entrance. All continuum gates open; independent review needed.

Tests: 14/14 exact rational and finite geometry diagnostics executed in JS isolate with identical emitted function bodies. Full Node runner and CLI not executed here. H_D calculator inputs illustrative and require independent verified local derivative upper for numerical certificates.

Run:
    node yang-mills/continuum-local-smoothing-damping-test.mjs
    node yang-mills/run-all.mjs

Next: investigate physically scaled smoothing with growing depth, or an alternative collective probabilistic estimate. Do not infer mass-gap failure or proof from vanishing bare amplitudes.
