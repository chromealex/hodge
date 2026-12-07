# Stage 29 handoff

Parent 0f8ea66b3c8252a1de2138a471595edb28638acd. Changes isolated in yang-mills/.

Files: PROOF-29.md, local-physical-mixing.mjs, local-physical-mixing-test.mjs, local-physical-mixing-cli.mjs, run-all.mjs (updated), HANDOFF-29.md.
API: spatialRow(x,w), exactAlpha(alpha,B), bridgePower(alpha,B,bits), doubling(alpha), spatialCertificate(beta,B,w,K,bits,rootBits), remoteInfluence(c,d,oneSide), skeletonCertificate(beta,B,a,w,...), orbitWasserstein(bLeft,bRight,L,bits), verifySpatial/verifySkeleton/verifyWasserstein, tridiagonal, spatialAudit, binaryBridgeWasserstein, ladderAmplification/ladderAudit. BigInt rational arithmetic and symbolic large powers. Explicit scalar Chebyshev materialization, geometry and diagnostic budgets. Mathematical spatial extents >=4 for the strong-coupling comparison.

Results: actual auxiliary exact-time bridge local comparison with weighted spatial row x(2+8w+2w^2); midpoint row alpha_B=sech(B kappa), exact doubling alpha_2B=alpha_B^2/(2-alpha_B^2); spatial decay alpha_B(w) w^-d in the stated coupling sense; uniform physical stationary skeleton slice variance via auxiliary coupling and orbit projection (recovers Stage 09). Conditional orbit metric Wasserstein criterion independent of global cross-odds, with explicit binary product example and a bounded-degree tree-coordinate locality obstruction. No claim of actual weak-coupling metric coefficient estimates, enlarged strong-coupling region, bounded physical mixing time along beta->infinity, continuum theorem or novelty.

Verification: last user-reported Mac Node.js Stage 01–16: 256/256 PASS (HEAD b340acd). Stages 17–28: 255 test functions passed in JavaScript runtime. Stage 29: 23/23 functions passed in JavaScript runtime before generating the ES modules. Combined Node.js runner and CI have not yet been performed for Stage 17–29; independent mathematical review and Lean verification remain open. Rounded illustrations of the rational strong-coupling bridge bounds:
{"beta":0.1,"B":"1","alphaUpper":0.206006301909,"sliceConstant":1.259455840021,"ratioUpper":0.104119801213}
{"beta":0.1,"B":"2","alphaUpper":0.021679318129,"sliceConstant":1.022159725876,"ratioUpper":0.010840933004}
{"beta":0.1,"B":"4","alphaUpper":0.000235051653,"sliceConstant":1.000235106915,"ratioUpper":0.000117525828}
{"beta":0.1,"B":"8","alphaUpper":2.7624e-8,"sliceConstant":1.000000027624,"ratioUpper":1.3812e-8}
{"beta":0.1,"B":"16","alphaUpper":0,"sliceConstant":1,"ratioUpper":0}
{"beta":0.15,"B":"1","alphaUpper":0.947402791377,"sliceConstant":19.012415795317,"ratioUpper":0.717705643157}
{"beta":0.15,"B":"2","alphaUpper":0.814177514626,"sliceConstant":5.381480061417,"ratioUpper":0.515101390219}
{"beta":0.15,"B":"4","alphaUpper":0.495757685672,"sliceConstant":1.983173509215,"ratioUpper":0.265329442206}
{"beta":0.15,"B":"8","alphaUpper":0.140105048429,"sliceConstant":1.162932749138,"ratioUpper":0.070399712901}
{"beta":0.15,"B":"16","alphaUpper":0.009911995683,"sliceConstant":1.010011226921,"ratioUpper":0.004956119576}
{"beta":0.1511,"B":"1","alphaUpper":0.999137627041,"sliceConstant":1159.591091574927,"ratioUpper":0.959306173872}
{"beta":0.1511,"B":"2","alphaUpper":0.996557929678,"sliceConstant":290.522826815292,"ratioUpper":0.92026833523}
{"beta":0.1511,"B":"4","alphaUpper":0.986349226521,"sliceConstant":73.255922204101,"ratioUpper":0.846893808827}
{"beta":0.1511,"B":"8","alphaUpper":0.947201242366,"sliceConstant":18.939839587624,"ratioUpper":0.71722912343}
{"beta":0.1511,"B":"16","alphaUpper":0.813549343038,"sliceConstant":5.363349297323,"ratioUpper":0.514417615496}

Reproduce:
    cd ~/Projects/hodge
    git fetch origin
    git switch research/yang-mills
    git pull --ff-only origin research/yang-mills
    git rev-parse --short HEAD
    node yang-mills/run-all.mjs
    node yang-mills/local-physical-mixing-cli.mjs skeleton 3 20 8
    node yang-mills/local-physical-mixing-cli.mjs remote 1 10 4 5 4 10
    node yang-mills/local-physical-mixing-cli.mjs metric 2 5 2 5 2 1
    node yang-mills/local-physical-mixing-cli.mjs ladder 1000

Next: attack the actual weak-coupling physical bridge estimates with a local metric or another collective norm; do not infer them from the strong-coupling Chebyshev recursion. Audit analytic dependencies and continuum reconstruction before any mass-gap claim.
