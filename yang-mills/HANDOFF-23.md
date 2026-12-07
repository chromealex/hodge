# Stage 23 handoff

Parent 86f3813d1472a0a171a888ff6dc5fe55390e2637. Changes isolated in yang-mills/.

Files: PROOF-23.md, physical-spectrum.mjs, physical-spectrum-test.mjs, physical-spectrum-cli.mjs, run-all.mjs (updated), HANDOFF-23.md.
API: liftAudit(shape,support), localityBudget(shape,terms), wardBound(shape,J,K), verifyWard(...), loopCurrent(shape,start,steps,coefficient), wilsonBudget(dim,beta), fundamentalHolonomies(shape,U), signature(holonomies), psd(A,strict), capturedTrace(G,C), spectralCertificate(G,C,q,R,L), verifySpectral(...). Exact rational bounds use BigInt. Support lift and tree/holonomy diagnostics have finite geometry budgets; signature diagnostic accepts <=64 holonomies. Matrix witness uses exact rational real data, size <=128.

Results: Ward identity at the trivial configuration for individually C2 gauge-invariant interactions; conditional nonwinding weighted local Hessian estimate inf transverse Rayleigh quotient <=4 pi^2 J/L^2; exact finite spatial SU(2) orbit separation by single, pair, triple fundamental based-loop traces; dense polynomial autocorrelation criterion for the physical gap; finite nonorthogonal observable Gram/trace witness controlling the entire complementary excited sector if an independent full trace bound is supplied. No actual weak-coupling Wilson moment/trace bound, mass generation, weak-coupling RG closure or continuum theorem. No novelty claim.

Verification: last user-reported Mac Node.js Stage 01–16: 256/256 PASS (HEAD b340acd). Stages 17–22: 124 new functions passed in JavaScript runtime. Stage 23: 21/21 functions passed in JavaScript runtime before generating the ES modules. Combined Node.js runner, CI, formal Lean and independent mathematical review have not yet been performed for Stage 17–23. Examples of the conditional Hessian estimate at J=1 (not a measured spectrum):
{"L":"16","J":1,"transverseRayleighUpper":0.15421256876702125}
{"L":"64","J":1,"transverseRayleighUpper":0.009638285547938828}
{"L":"256","J":1,"transverseRayleighUpper":0.0006023928467461767}
{"L":"1024","J":1,"transverseRayleighUpper":0.000037649552921636046}
{"L":"4096","J":1,"transverseRayleighUpper":0.000002353097057602253}

Reproduce:
    cd ~/Projects/hodge
    git fetch origin
    git switch research/yang-mills
    git pull --ff-only origin research/yang-mills
    git rev-parse --short HEAD
    node yang-mills/run-all.mjs
    node yang-mills/physical-spectrum-cli.mjs ward 1 1 64 64 64 64
    node yang-mills/physical-spectrum-cli.mjs wilson 1 1 32 32 32 32
    node yang-mills/physical-spectrum-cli.mjs signature 2 2 2
    node yang-mills/physical-spectrum-cli.mjs spectrum-example

Next: construct actual physical correlation or excited trace estimates, not only local Euclidean Hessian bounds; seek a uniform conditional or full-spectrum comparison along a weak-coupling scaling trajectory. Audit the accumulated proof dependencies.
