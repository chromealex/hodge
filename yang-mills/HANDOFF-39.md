# Stage 39 handoff

Parent d434c97f9eba0a29a2e96b6ee3929aab17eb8d11; changes isolated in yang-mills/.
Files: PROOF-39.md, separator-mixing.mjs, separator-mixing-test.mjs, separator-mixing-cli.mjs, run-all.mjs (updated), HANDOFF-39.md.
API: separatorAt(beta,size,countLog2,d,K,bits), separatorPlan(beta,size,countLog2,stepsLog2,target,K,bits), verifyPlan(...), separatorVariance(b,u,v,bits), verifyVariance(...), referenceBridge(q,target,n,c,B,a,bits), uvPlan(beta0,beta,D,size,L,target,a0,K,bits), verifyUV(...), bridgeTable(...), markovAudit(rows), noisyLaw(...), boundaryObstruction(r). Exact BigInt rationals and symbolic dyadic powers.

Results: actual conditional log cross-odds <=4 beta*s*m*tanh(beta*s)^(d-1) across complete retained separator, arbitrary true exterior weights retained; conditional maximal correlation and relative product bounds; exact adjacent-pair Markovization of complete block sequence with log density ratio bounded by (K-2) times separator error; conditional explained-variance / reference-correlation bridge; conditional UV audit shows one-component physical separator shrinks even with aggregate finite physical slab error. The reference is on complete time blocks, not a positive reduced single-slice transfer; actual adjacent pair laws and uniform unconditional correlation are not computed. No weak-coupling gap, continuum theorem or novelty claim.

Verification: last user-reported Mac Node.js Stage 01–16: 256/256 PASS. Stages 17–38: 478 functions passed in JS runtime. Stage 39: 22/22 functions passed; emitted test module replay 22/22 PASS. Combined Node.js runner and CI not yet executed here for Stage 17–39; independent mathematical review and Lean verification remain open.
Conditional UV examples beta0=8,D=1,L=a0=1,target=40:
{"beta":"100","size":"1","h":"1484","k":"289","logPhysicalSeparatorUpper":-37.966367051,"aggregateLogDensityErrorExponent":"40","shrinking":true}
{"beta":"100","size":"2","h":"1485","k":"578","logPhysicalSeparatorUpper":162.353841304,"aggregateLogDensityErrorExponent":"40","shrinking":false}
{"beta":"1000","size":"1","h":"15459","k":"2886","logPhysicalSeparatorUpper":-657.012062786,"aggregateLogDensityErrorExponent":"40","shrinking":true}
{"beta":"1000","size":"2","h":"15460","k":"5771","logPhysicalSeparatorUpper":1342.71761781,"aggregateLogDensityErrorExponent":"40","shrinking":false}
{"beta":"10000","size":"1","h":"155259","k":"28854","logPhysicalSeparatorUpper":-6879.473644091,"aggregateLogDensityErrorExponent":"40","shrinking":true}
{"beta":"10000","size":"2","h":"155260","k":"57708","logPhysicalSeparatorUpper":13120.595110225,"aggregateLogDensityErrorExponent":"40","shrinking":false}

Reproduce:
    cd ~/Projects/hodge
    git fetch origin
    git switch research/yang-mills
    git pull --ff-only origin research/yang-mills
    git rev-parse --short HEAD
    node yang-mills/run-all.mjs
    node yang-mills/separator-mixing-cli.mjs plan 1 2 1 3 4 12
    node yang-mills/separator-mixing-cli.mjs uv 8 1 1000 1 1 1 1 1 1 40
    node yang-mills/separator-mixing-cli.mjs variance 1 4 1 2 1 2
    node yang-mills/separator-mixing-cli.mjs noisy 2 1 1 10 5

Next: estimate actual collective transport of the block reference or the explained-variance coefficient on a physical separator. Exact conditional independence alone is not unconditional mixing. Audit all analytic dependencies and continuum assumptions.
