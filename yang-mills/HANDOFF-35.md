# Stage 35 handoff

Parent 01ee8f4aaeef5cef727d1002b932e402a6819865; changes isolated in yang-mills/.
Files: PROOF-35.md, collective-projection.mjs, collective-projection-test.mjs, collective-projection-cli.mjs, run-all.mjs (updated), HANDOFF-35.md.
API: windowCertificate(beta,m,bound,K,bits), windowFromLogCount(...), verifyWindow(...), residualCertificate(beta,m,a,E,bound,K,bits), uvWindow(beta0,beta,D,E,bound,a0,K,bits), verifyUV(...), packingGeometry(shape), colorAudit(shape), binaryPair(...), binaryEndpointAudit(...), binaryCollectiveAudit(...), projectionObstruction(r). BigInt rational arithmetic and symbolic windows.

Results: actual finite stationary gauge-invariant path law with temporal links restored; condition on retained window and endpoints, factorize a plaquette-independent group of spatial links into independent time chains; tensorized middle-pair correlation <=tanh beta; remove endpoints by local projective message contraction; path L2 energy-band residual <=a E exp(2 beta)/(1-b^2), independent of selected count except logarithmic window length; conditional H_UV shrinking physical window and residual for fixed physical spatial box. Explicit 13-color bound and regular independent group. Does not prove a reduced single-slice Markov transfer or that repeated elimination preserves the independent-chain structure. No uniform weak-coupling gap, continuum theorem or novelty claim.

Verification: last user-reported Mac Node.js Stage 01–16: 256/256 PASS. Stages 17–34: 390 functions passed in JS runtime. Stage 35: 21/21 functions passed; emitted test module replay also 21/21 PASS in JS runtime. Combined Node.js runner and CI not yet executed here for Stage 17–35; independent mathematical review and Lean verification remain open. Conditional UV examples (beta0=8,D=1,E=a0=1,b=1/2):
{"beta":"100","levels":["355","358"],"countLog2Upper":"1076","fiberExponent":"289","windowCoefficient":"1085","logPhysicalWindowUpper":-37.585673122,"residualLogUpper":-45.301390212,"residualDyadicExponent":"45"}
{"beta":"1000","levels":["3848","3851"],"countLog2Upper":"11555","fiberExponent":"2886","windowCoefficient":"11567","logPhysicalWindowUpper":-656.608885761,"residualLogUpper":-666.793155132,"residualDyadicExponent":"666"}
{"beta":"10000","levels":["38797","38800"],"countLog2Upper":"116402","fiberExponent":"28854","windowCoefficient":"116418","logPhysicalWindowUpper":-6879.068397995,"residualLogUpper":-6891.207566306,"residualDyadicExponent":"6891"}

Reproduce:
    cd ~/Projects/hodge
    git fetch origin
    git switch research/yang-mills
    git pull --ff-only origin research/yang-mills
    git rev-parse --short HEAD
    node yang-mills/run-all.mjs
    node yang-mills/collective-projection-cli.mjs window 1 2 8
    node yang-mills/collective-projection-cli.mjs uv 8 1 1000 1 1 1 1 1
    node yang-mills/collective-projection-cli.mjs colors 4 4 4
    node yang-mills/collective-projection-cli.mjs binary 8 2 1

Next: control the actual induced interactions/relative energy after collective path elimination, including multiple colors, and obtain a uniform physical spectral estimate. Keep path L2 projection distinct from a single-slice spectral compression; continuum reconstruction remains a separate obligation.
