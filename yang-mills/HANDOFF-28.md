# Stage 28 handoff

Parent 54ac2db02fae6a6b98207d52d7441f3d9a886011. Changes isolated in yang-mills/.

Files: PROOF-28.md, temporal-renormalization.mjs, temporal-renormalization-test.mjs, temporal-renormalization-cli.mjs, run-all.mjs (updated), HANDOFF-28.md.
API: geometry(shape), orbitBudget(beta,shape), verifyOrbit(...), localDecimation(beta,shape,B,k,bits), verifyLocal(...), decimatedCertificate(beta,shape,B,a,bits), verifyDecimated(...), requiredPower(beta,shape,target), binaryProduct(r,m,B), signGraph(V,edges), signAudit(G,a,u,v). BigInt rational arithmetic and symbolic dyadic bounds. Spatial extents >=2; exact time power B>=1. Finite sign diagnostic is explicitly Z2, not SU(2).

Results: exact physical gauge-average tree reduction with D=M-V+1 and all-beta finite-volume dimensionless gap >=exp(-2 beta D); local initial log cross-odds <=4 beta k for k changed non-tree links; self-contained projective contraction giving delta_B<=4 beta D (1-exp(-2 beta D))^(B-1) for the actual exact time powers; physical bridge slice factorization when delta_B/2<1 and Stage 27 spectral conversion; explicit finite-volume sufficient time power. Independent binary product example proves that global cross-odds can diverge despite uniform spectral and slice-factorization bounds. No new volume-uniform weak-coupling gap, no enlarged strong-coupling beta range, no bounded-physical-time guarantee or continuum result. No novelty claim.

Verification: last user-reported Mac Node.js Stage 01–16: 256/256 PASS (HEAD b340acd). Stages 17–27: 232 functions passed in JavaScript runtime. Stage 28: 23/23 functions passed in JavaScript runtime before generating the ES modules. Combined Node.js runner, CI, formal Lean and independent mathematical review have not yet been performed for Stage 17–28. Illustrative exact exponent/time-power budgets (target log cross-odds <=2^-4):
{"beta":"[\"1\",\"10\"]","shape":["2","2","2"],"links":"24","cycleRank":"17","oldGapExponent":"10","newGapExponent":"7","timePowerCoefficient":"7","B":"897"}
{"beta":"[\"1\",\"1\"]","shape":["4","4","4"],"links":"192","cycleRank":"129","oldGapExponent":"768","newGapExponent":"516","timePowerCoefficient":"14","B":"3003348976307141750304581599598109532555377943812696116610077763393675142736474522803619842789386367802567136233772875391240869749876031668001137377362837505"}
{"beta":"[\"10\",\"1\"]","shape":["16","16","16"],"links":"12288","cycleRank":"8193","oldGapExponent":"491520","newGapExponent":"327720","timePowerCoefficient":"23","B":null}
{"beta":"[\"100\",\"1\"]","shape":["64","64","64"],"links":"786432","cycleRank":"524289","oldGapExponent":"314572800","newGapExponent":"209715600","timePowerCoefficient":"32","B":null}

Reproduce:
    cd ~/Projects/hodge
    git fetch origin
    git switch research/yang-mills
    git pull --ff-only origin research/yang-mills
    git rev-parse --short HEAD
    node yang-mills/run-all.mjs
    node yang-mills/temporal-renormalization-cli.mjs orbit 100 1 64 64 64
    node yang-mills/temporal-renormalization-cli.mjs decimated 1 10 2 2 2 897
    node yang-mills/temporal-renormalization-cli.mjs required-power 100 1 64 64 64 4
    node yang-mills/temporal-renormalization-cli.mjs product 1 2 1000 4

Next: investigate local physical conditional-variance or spectral-norm estimates rather than global cross-odds. Establish actual uniform weak-coupling estimates at bounded physical time and separately address continuum reconstruction. Audit the accumulated proof dependencies.
