# Stage 48 handoff

Parent 24dacb74d1f162190f6ae8dbcd1797888c690bcb; changes isolated in yang-mills/.
Files: PROOF-48.md, plaquette-dispersion.mjs, plaquette-dispersion-test.mjs, plaquette-dispersion-cli.mjs, run-all.mjs, HANDOFF-48.md.

API: coefficients(), diagonalAtVolume(P), symbol(cosines), localTail(t,shape,R), verifyLocal, dispersion(kappa,lambda,shape,bits), verifyDispersion, geometryAudit, pairHaar, selfHaar.

Results: exact second-order dimensionless first-band matrix K2=-(11/420)I-(1/84)A_p after vacuum subtraction; disjoint hopping cancels. Translation symbol K2(k)=(3/140)I-B_real(k)^T B_real(k)/84, c_mu=2cos(k_mu/2); three branches, global lowest coefficient -71/420. Actual energy-dependent Schur correction analytic with norm <=3 on |t|<=T=21/2048, |z-12|<=3/2; locality tail <=3(|t|/T)^max(2,R), improved to next even order on all-even tori. Actual ordered branches at t<=T/4 with explicit O(t^3) (general) / O(t^4) (even) uniform conservative errors using complex determinant contours. Exact rational Haar diagnostics. Full spatial dynamical RG, weak coupling, thermodynamic physical construction and spacetime continuum still open.

Verification: Stage 47 HEAD confirmed, prior 22 runtime tests. Mac Node Stage 01–16 previously reported 256/256 PASS. Stages 17–47: 678 test functions reported passed in JS runtime. Stage 48: 23/23 functions passed; emitted-module replay 23/23 PASS. Combined Node.js runner and CI not executed here for Stage 17–48; independent mathematical review and formal verification remain open. No external novelty or Millennium solution claim. Examples kappa=1, even cubic 6^3 (display truncated):
{"t":"1/1000","certified":true,"gap":[5.999691310322328,6.000154218053122],"columnError":0.00030860515386214236,"orderedBranchError":0.002314538653966068}
{"t":"1/10000","certified":true,"gap":[5.999999968552243,6.000000014456021],"columnError":3.060251996494e-8,"orderedBranchError":2.2951889973706e-7}
{"t":"1/100000","certified":true,"gap":[5.999999999988488,5.999999999993078],"columnError":3.05999645e-12,"orderedBranchError":2.29499734e-11}
{"t":"1/1000000","certified":true,"gap":[5.999999999999915,5.9999999999999165],"columnError":3.0599e-16,"orderedBranchError":2.29499e-15}
{"t":"1/10000000","certified":true,"gap":[5.999999999999999,5.999999999999999],"columnError":3e-20,"orderedBranchError":2.2e-19}

Reproduce:
    cd ~/Projects/hodge
    git fetch origin
    git switch research/yang-mills
    git pull --ff-only origin research/yang-mills
    git rev-parse --short HEAD
    node yang-mills/run-all.mjs
    node yang-mills/plaquette-dispersion-cli.mjs coefficients
    node yang-mills/plaquette-dispersion-cli.mjs symbol 2 1 2 1 2 1
    node yang-mills/plaquette-dispersion-cli.mjs band 1 1 1 100000 6 6 6
    node yang-mills/plaquette-dispersion-cli.mjs tail 1 1000 8
    node yang-mills/plaquette-dispersion-cli.mjs pair adjacent

Next: construct a genuine spectral coarse-graining retaining local physical band degrees and multiple-excitation sectors, or investigate their interaction and thermodynamic limits. Avoid claiming weak-coupling control from these small-coupling estimates.
