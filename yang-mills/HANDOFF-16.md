# Stage 16 handoff

Parent cc1055a617f2c2958040d4f20d2d10415fb945bd. Changes isolated in yang-mills/.

Files: PROOF-16.md, rg-contraction.mjs, rg-contraction-test.mjs, rg-contraction-cli.mjs, run-all.mjs (updated), HANDOFF-16.md.
API: parameters(), normBudget(terms), wilsonNorm(beta), certificate(rho), verify(rho,c), tailBound(rho,M), marginalError(E,rho,k), schedule(rho,cutoffs,k), verifySchedule(rho,c), clusterSupport(G,polymers). Exact rational BigInt arithmetic. Norm = max_link sum 4^|S| sup norm of individually gauge-invariant continuous interactions on declared support S. Geometric support diagnostics for factor-two blocking. Finite schedule budget <=64 steps, cutoff <=4096; theorem not restricted by these arithmetic budgets.

Results: uniform KP near Haar for arbitrary small gauge-invariant interactions; canonical blocked interaction map contracts by 512/6561 in the norm ball rho<=1/32; Lipschitz on the half-radius ball with L=1024/6561; exact canonical cluster truncation tail and verified recurrence bound for actual recursive truncation inside this class; unconditional local marginal bound. For Wilson input beta<=1/49152 suffices for exact map contraction, beta<=1/98304 for the iteration theorem. The code evaluates certificates and support diagnostics, NOT all effective coefficients. No general approximate RG closure outside the stated class, no weak-coupling control, physical-gap improvement or continuum result. No novelty claim.

Verification: user-reported Mac Node.js Stage 01–15: 234/234 passed (HEAD cc1055a). Stage 16: 22/22 new test functions passed in the JavaScript tool runtime before generating the ES modules. Example actual canonical truncation upper budgets at beta=1/100000 for a four-link marginal:
{"level":1,"cutoff":12,"exactNormUpper":0.0011986465477823503,"approxNormUpper":0.0011986465477823503,"normErrorUpper":0.00023676968845083463,"fourLinkTVUpper":0.00011839371373893307}
{"level":2,"cutoff":16,"exactNormUpper":0.00009353864235094701,"approxNormUpper":0.00009353864235094701,"normErrorUpper":0.00004060326983927711,"fourLinkTVUpper":0.00002030175360704291}
{"level":3,"cutoff":20,"exactNormUpper":0.000007299464240768918,"approxNormUpper":0.000007299464240768918,"normErrorUpper":0.000006393364868497519,"fourLinkTVUpper":0.0000031966838926287443}
{"level":4,"cutoff":24,"exactNormUpper":5.696274487538006e-7,"approxNormUpper":5.696274487538006e-7,"normErrorUpper":9.987037761214575e-7,"fourLinkTVUpper":4.993519058385132e-7}
{"level":5,"cutoff":28,"exactNormUpper":4.445195149549549e-8,"approxNormUpper":4.445195149549549e-8,"normErrorUpper":8.890390299099098e-8,"fourLinkTVUpper":4.445195161899399e-8}
{"level":6,"cutoff":32,"exactNormUpper":3.4688918100432392e-9,"approxNormUpper":3.4688918100432392e-9,"normErrorUpper":6.9377836200864784e-9,"fourLinkTVUpper":3.4688918107953147e-9}
Updated combined Node.js runner, CI, formal Lean and independent mathematical review have not yet been performed. Decimal examples illustrate exact rational certificates, not numerical simulations of arbitrary effective coefficients.

Reproduce:
    cd ~/Projects/hodge
    git fetch origin
    git switch research/yang-mills
    git pull --ff-only origin research/yang-mills
    git rev-parse --short HEAD
    node yang-mills/run-all.mjs
    node yang-mills/rg-contraction-cli.mjs constants
    node yang-mills/rg-contraction-cli.mjs wilson 1 98304
    node yang-mills/rg-contraction-cli.mjs wilson-schedule 1 100000 4 12 16 20 24 28 32

Next: explicitly quantify the obstruction separating the ultraviolet asymptotically free trajectory from this strong-coupling domain; audit the full proof chain and identify genuinely weak-coupling estimates needed rather than extrapolating the small-norm theorem. Lean and independent review remain open.
