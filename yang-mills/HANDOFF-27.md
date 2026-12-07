# Stage 27 handoff

Parent e4a1c17e0cdba4126cb7bb5ec28363542eb4087f. Changes isolated in yang-mills/.

Files: PROOF-27.md, physical-mixing.mjs, physical-mixing-test.mjs, physical-mixing-cli.mjs, run-all.mjs (updated), HANDOFF-27.md.
API: ratioBudget(r), sliceCertificate(C,L,bits), verifySlice(C,L,c), decimatedCertificate(C,B,a,bits), massBudget(L,m), susceptibility(r,M), binaryBridge(r), orbitKernelAudit(P,labels), gaugeToy(r,s), layerInfluence(x), randomScan(N,alpha), strongCertificate(beta,a,K,bits,rootBits), verifyStrong(...). BigInt rational arithmetic and outward square-root/log enclosures; finite window <=4096, finite stochastic table <=64 states. Scope: full physical orbit path, no spatial compression; strong-coupling verification uses the auxiliary path at fixed finite spatial volume and then its quotient.

Results: exact separately gauge-invariant quotient kernel and physical stationary path; additive slice-variance factorization implies C_slice >= (1+r^2)/(1-r)^2 via two-neighbor predictor and temporal susceptibility; exact time-decimation physical target with no gradient/score constants; unconditional strong-coupling verification by whole-slice heat-bath coupling, spectral theorem and passage to physical orbit path, recovering Stage 09's rate. Exact binary sharp additive example and finite nuisance-mode projection illustrate scope. No new weak-coupling C_slice estimate or enlarged beta region, no continuum theorem or novelty claim.

Verification: last user-reported Mac Node.js Stage 01–16: 256/256 PASS (HEAD b340acd). Stages 17–26: 210 test functions passed in JavaScript runtime. Stage 27: 22/22 new functions passed in JavaScript runtime before generating the ES modules. Combined Node.js runner, CI, formal Lean and independent mathematical review have not yet been performed for Stage 17–27. Strong-coupling examples (rounded display of exact rational budgets):
{"beta":0.01,"spatialInfluence":0.051527932486,"sliceInfluence":0.009054551042,"sliceConstant":1.009137285056,"ratioUpper":0.004527368317,"gapLogLower":5.397614453754}
{"beta":0.05,"spatialInfluence":0.267036117586,"sliceInfluence":0.060720617571,"sliceConstant":1.064645960198,"ratioUpper":0.030388345058,"gapLogLower":3.4936961303}
{"beta":0.1,"spatialInfluence":0.55278037121,"sliceInfluence":0.206006301909,"sliceConstant":1.259455840021,"ratioUpper":0.104119801213,"gapLogLower":2.262213108061}
{"beta":0.15,"spatialInfluence":0.850398316313,"sliceInfluence":0.947402791377,"sliceConstant":19.012415795317,"ratioUpper":0.717705643157,"gapLogLower":0.331695761741}
{"beta":0.1511,"spatialInfluence":0.857037182341,"sliceInfluence":0.999137627041,"sliceConstant":1159.591091574927,"ratioUpper":0.959306173872,"gapLogLower":0.041544991368}
Conditional slice-factorization examples:
{"C":"1","ratioUpper":0,"gapRationalLower":1,"gapLogLower":null}
{"C":"2","ratioUpper":0.267949192431,"gapRationalLower":0.732050807568,"gapLogLower":1.316957896924}
{"C":"5","ratioUpper":0.5,"gapRationalLower":0.5,"gapLogLower":0.693147180559}
{"C":"25","ratioUpper":0.75,"gapRationalLower":0.25,"gapLogLower":0.287682072451}
{"C":"100","ratioUpper":0.867608727478,"gapRationalLower":0.132391272521,"gapLogLower":0.142014440746}
{"C":"10000","ratioUpper":0.985956813615,"gapRationalLower":0.014043186384,"gapLogLower":0.014142724917}

Reproduce:
    cd ~/Projects/hodge
    git fetch origin
    git switch research/yang-mills
    git pull --ff-only origin research/yang-mills
    git rev-parse --short HEAD
    node yang-mills/run-all.mjs
    node yang-mills/physical-mixing-cli.mjs strong 1511 10000
    node yang-mills/physical-mixing-cli.mjs slice 5 1 2 1
    node yang-mills/physical-mixing-cli.mjs decimated 5 1 8 1 16
    node yang-mills/physical-mixing-cli.mjs toy 1 4 99 100

Next: prove an actual physical-only time-skeleton mixing estimate at large beta, or another uniform physical spectral bound. The criterion requires a proven C_slice, not a guessed value. Audit dependencies and address continuum reconstruction separately.
