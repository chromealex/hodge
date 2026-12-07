# Stage 24 handoff

Parent 37635f0a8ee56a067f5e43edcdecdb7fd77c5fd5. Changes isolated in yang-mills/.

Files: PROOF-24.md, transfer-trace.mjs, transfer-trace-test.mjs, transfer-trace-cli.mjs, run-all.mjs (updated), HANDOFF-24.md.
API: geometry(shape), damping(beta,n), localCutoff(beta,shape,N), requiredCutoff(beta,shape,target), rankBudget(shape,N), kineticTrace(beta,shape,B,N,K,bits), fullTraceBudget(beta,shape), excitedTrace(beta,shape,B,N), requiredPower(beta,shape,target), compressionBridge(r,tail,L), verifyLocal/verifyKinetic/verifyTrace. Exact BigInt rational arithmetic and symbolic large powers. Spatial extents >=2, positive rational beta. Materialized kinetic trace B<=128, label cutoff<=64, Taylor order<=256, precision 16..128.

Results: all-beta representation damping D_n; actual normalized interacting one-edge compression norm <=min(1,exp(8beta-D_(N+1))) with no volume factor; simultaneous cutoff tail has explicit M factor and applies to exact time powers without exponentiating the compression; physical cutoff rank bound via tree gauge; physical kinetic trace upper k_B(1)^cycleRank and lower from disjoint elementary loops (global trace grows even for a gapped kinetic model); actual finite-volume interacting excited trace upper and symbolic sufficient time power from Stage 01; conditional retained-spectrum bridge remains missing its retained bound. No uniform weak-coupling physical gap, infrared entrance, continuum theorem or novelty claim.

Verification: last user-reported Mac Node.js Stage 01–16: 256/256 PASS (HEAD b340acd). Stages 17–23: 146 functions passed in JavaScript runtime. Stage 24: 22/22 functions passed in JavaScript runtime before generating the ES modules. Combined Node.js runner, CI, formal Lean and independent mathematical review have not yet been performed for Stage 17–24. Exact cutoff examples at target omitted norm <=2^-40:
{"beta":"1","shape":"64^3","cutoff":"135","complementDyadicExponent":"40","rankDyadicLog2Upper":"10485780","traceTimePowerCoefficient":"3670030","traceTimePowerDyadicExponent":"3145728"}
{"beta":"10","shape":"64^3","cutoff":"288","complementDyadicExponent":"40","rankDyadicLog2Upper":"12058647","traceTimePowerCoefficient":"22020118","traceTimePowerDyadicExponent":"31457280"}
{"beta":"100","shape":"64^3","cutoff":"1813","complementDyadicExponent":"40","rankDyadicLog2Upper":"16252959","traceTimePowerCoefficient":"166723612","traceTimePowerDyadicExponent":"314572800"}
{"beta":"1000","shape":"64^3","cutoff":"17063","complementDyadicExponent":"40","rankDyadicLog2Upper":"21495849","traceTimePowerCoefficient":"1585446946","traceTimePowerDyadicExponent":"3145728000"}

Reproduce:
    cd ~/Projects/hodge
    git fetch origin
    git switch research/yang-mills
    git pull --ff-only origin research/yang-mills
    git rev-parse --short HEAD
    node yang-mills/run-all.mjs
    node yang-mills/transfer-trace-cli.mjs required-cutoff 100 1 64 64 64 40
    node yang-mills/transfer-trace-cli.mjs kinetic 2 1 2 2 2 4
    node yang-mills/transfer-trace-cli.mjs trace 1 1000 2 2 2 159
    node yang-mills/transfer-trace-cli.mjs required-power 10 1 4 4 4 10

Next: control the retained interacting spectrum or develop trace-free localized physical spectral/correlation estimates across scales. Do not equate the explicit omitted norm or finite-volume trace with a continuum gap.
