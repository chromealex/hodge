# Stage 36 handoff

Parent 7a176b078d1b7da9d1944c3100778f0b865c76f3; changes isolated in yang-mills/.
Files: PROOF-36.md, induced-interactions.mjs, induced-interactions-test.mjs, induced-interactions-cli.mjs, run-all.mjs (updated), HANDOFF-36.md.
API: intervalBudget(beta,r,K,bits), tailBudget(beta,R,K,bits), cutoffCertificate(beta,target,countLog2,K,bits), verifyCutoff(...), boundaryCertificate(beta,affectedLog2,target,K,bits), verifyBoundary(...), localConditionalBudget(...), uvRange(beta0,beta,D,target,a0,K,bits), verifyUV(...), geometryAudit(shape,selected), binaryIntervalAudit(...), binaryBoundaryAudit(...). Exact BigInt rationals and symbolic dyadic cutoffs.

Results: exact first-color free-end chain log partition interval decomposition, gauge covariance and time reflection; interval norm <=2 beta tanh(beta)^(r-2) for r>=2, explicit per-link tail and same-exterior conditional TV control; arbitrary correlated true stationary endpoint factor correction controlled by 8 beta b tanh(beta)^(d-1), giving exact induced infinite-time conditional specification at fixed spatial volume; conditional Stage 17 UV audit shows sufficient physical cutoff/buffer shrink even with a fixed physical region aggregate error budget. The effective interactions need not have small norm, and this result does not justify another independent-color elimination, reduced Markov transfer or physical gap. No continuum or novelty claim.

Verification: last user-reported Mac Node.js Stage 01–16: 256/256 PASS. Stages 17–35: 411 test functions passed in JS runtime. Stage 36: 22/22 functions passed; emitted test module replay 22/22 PASS. Combined Node.js runner and CI not yet executed here for Stage 17–36; independent mathematical review and Lean verification remain open. Conditional UV examples (beta0=8,D=1,target=40,a0=1):
{"beta":"100","levels":["355","358"],"dampingExponent":"289","regionLog2":"1434","cutoffCoefficient":"4126","aggregateTailExponent":"2090","logPhysicalCutoffUpper":-36.943988795,"logPhysicalBufferUpper":-38.242222588}
{"beta":"1000","levels":["3848","3851"],"dampingExponent":"2886","regionLog2":"15406","cutoffCoefficient":"42464","aggregateTailExponent":"21256","logPhysicalCutoffUpper":-656.001615073,"logPhysicalBufferUpper":-657.29853817}
{"beta":"10000","levels":["38797","38800"],"dampingExponent":"28854","regionLog2":"155202","cutoffCoefficient":"425934","aggregateTailExponent":"212988","logPhysicalCutoffUpper":-6878.464456122,"logPhysicalBufferUpper":-6879.761197356}

Reproduce:
    cd ~/Projects/hodge
    git fetch origin
    git switch research/yang-mills
    git pull --ff-only origin research/yang-mills
    git rev-parse --short HEAD
    node yang-mills/run-all.mjs
    node yang-mills/induced-interactions-cli.mjs cutoff 10 1 40 100
    node yang-mills/induced-interactions-cli.mjs boundary 10 1 100 40
    node yang-mills/induced-interactions-cli.mjs uv 8 1 1000 1 1 1 40
    node yang-mills/induced-interactions-cli.mjs binary-interval
    node yang-mills/induced-interactions-cli.mjs geometry 4 4 4

Next: quantify spatial support growth and the actual interaction strengths after a further elimination; do not infer small norm from short physical range. Obtain a genuine uniform collective physical spectral estimate and separately establish nonperturbative scale and continuum construction.
