# Stage 33 handoff

Parent ed4ccfc0833bd43e42f8649240896ffbca879692; changes isolated in yang-mills/.
Files: PROOF-33.md, uv-ir-audit.mjs, uv-ir-audit-test.mjs, uv-ir-audit-cli.mjs, run-all.mjs (updated), HANDOFF-33.md.
API: asymptoticAudit(K,bits), clusterAsymptotic(delta,K,bits), scaleAudit(beta0,beta,D,delta,K,bits), verifyScale(...), clusterBudget(c,k), requiredCluster(c,target), chartRadius(L), chartAudit(c,L), representationBudget(c,target), oneStepBudget(c,target). BigInt rational arithmetic and symbolic dyadic extents, conditional on Stage 17 H_UV, beta0>=8, repair delta<=1.

Results: conditional two-loop scale audit; analytic obstruction to obtaining a uniform positive lower from existing Stage 31–32 repair numbers even with a full fixed-physical-volume packing (12-4s>0); global individual-face union estimate vacuous; useful conditional anywhere-cluster bounds at fixed or shrinking defect threshold; mesoscopic Stage 21 chart-entry regime L~beta^gamma, gamma<1/14; symbolic Stage 24 cutoff and retained-rank bounds and Stage 17 fine error budget. No actual weak-coupling collective gap, infrared entrance, continuum theorem or novelty claim. Stage 19 reflection-positivity dependency is not independently audited here.

Verification: last user-reported Mac Node.js Stage 01–16: 256/256 PASS. Stages 17–32: 346 test functions passed in JS runtime. Stage 33: 22/22 functions passed in JS runtime before generating the ES modules. Combined Node.js runner and CI not yet executed here for Stage 17–33. Independent mathematical review and Lean verification remain open. Conditional illustrative input beta0=8,D=1,delta=1 (not an actual running-coupling estimate):
{"beta":"100","levels":["355","358"],"logCollectiveRepairPhysicalUpper":-211.469169,"globalFaceUnionLogLower":942.310755,"clusterSize":null,"representationCutoff":"3928","oneStepErrorExponent":"398"}
{"beta":"1000","levels":["3848","3851"],"logCollectiveRepairPhysicalUpper":-1326.334127,"globalFaceUnionLogLower":10233.213162,"clusterSize":null,"representationCutoff":"40164","oneStepErrorExponent":"3891"}
{"beta":"10000","levels":["38797","38800"],"logCollectiveRepairPhysicalUpper":-12427.501878,"globalFaceUnionLogLower":103194.916416,"clusterSize":"112","representationCutoff":"402640","oneStepErrorExponent":"38840"}
{"beta":"10000000","levels":["38833130","38833133"],"logCollectiveRepairPhysicalUpper":-12331696.981446,"globalFaceUnionLogLower":103293300.07903,"clusterSize":"99","representationCutoff":"402756606","oneStepErrorExponent":"38833173"}

Reproduce:
    cd ~/Projects/hodge
    git fetch origin
    git switch research/yang-mills
    git pull --ff-only origin research/yang-mills
    git rev-parse --short HEAD
    node yang-mills/run-all.mjs
    node yang-mills/uv-ir-audit-cli.mjs asymptotic
    node yang-mills/uv-ir-audit-cli.mjs asymptotic-cluster 1 1
    node yang-mills/uv-ir-audit-cli.mjs scale 8 1 10000 1 1 1 1 1
    node yang-mills/uv-ir-audit-cli.mjs required-cluster 8 1 10000 1 1 1 1 1 40
    node yang-mills/uv-ir-audit-cli.mjs cutoff 8 1 10000 1 1 1 1 1 40

Next: target actual collective spectral control at bounded physical time and audit earlier analytic dependencies rather than iterating the degenerate repair certificate. A separate continuum construction remains necessary.
