# Stage 50 handoff

Parent 4af6842fc3e3c163e0a1ac23d5af603d313abdb7; changes isolated in yang-mills/.
Files: PROOF-50.md, bare-holonomy-audit.mjs, bare-holonomy-audit-test.mjs, bare-holonomy-audit-cli.mjs, run-all.mjs, HANDOFF-50.md.

API: pathBudget(beta,b,m), verifyPath, requiredBlock(beta,m,target,kind), visibility(beta,b,m,a,E,B), verifyVisibility, uvAudit(beta0,beta,D,m,target,K), verifyUV, geometryAudit, tiltMomentAudit, binaryMinorantAudit.

Results: all-exterior SU(2) straight-path density deviation <=G(exp(-b/(4 beta+1))) at beta>=1, G(x)=(1+x)/(1-x)^3-1. Joint finite coarse-box Haar comparison, static single-support interaction norm <=4^m*4m delta, explicit count cost; all-function correlation <=min(1,2m delta) between disjoint path collections; actual centered single-slice compression of P^N <=q for N>=1, low-energy visibility squared <=exp(aE)q, omitted norm >=exp(-BaE)(1-p) conditional on nonempty centered E-band. Bare spatial loop with nonzero equal-time variance cannot yield a nonzero time-continuous continuum vector by these identifications. Conditional UV scale audit only. Targeted dependency/scope review of earlier results, not independent review or novel perimeter theorem. No weak-coupling gap, actual physical scale, continuum construction or solution of Clay.

Verification: prior user Mac Stage 01–16 256/256 PASS. Stages 17–49: 722 functions reported passed in JS runtime. Stage 50: 23/23 functions passed; emitted-module replay 23/23 PASS. Full Node.js runner and CI not executed here for Stage 17–50. Analytic arguments require independent review. Illustrative conditional H_UV beta0=8,D=1,m=3000,target=40:
{"beta":"10","levels":["8","8"],"logScaledLower":1.831605377,"correlationTarget":false,"finiteBoxNormTarget":false}
{"beta":"100","levels":["355","358"],"logScaledLower":240.073287671,"correlationTarget":true,"finiteBoxNormTarget":true}
{"beta":"1000","levels":["3848","3851"],"logScaledLower":2658.936051185,"correlationTarget":true,"finiteBoxNormTarget":true}
{"beta":"10000","levels":["38797","38800"],"logScaledLower":26881.434504451,"correlationTarget":true,"finiteBoxNormTarget":true}

Reproduce:
    cd ~/Projects/hodge
    git fetch origin
    git switch research/yang-mills
    git pull --ff-only origin research/yang-mills
    git rev-parse --short HEAD
    node yang-mills/run-all.mjs
    node yang-mills/bare-holonomy-audit-cli.mjs path 100 1 100000 100
    node yang-mills/bare-holonomy-audit-cli.mjs visibility 100 1 100000 100 1 1000 2 1 1
    node yang-mills/bare-holonomy-audit-cli.mjs uv 8 1 1000 1 1 1 3000 40
    node yang-mills/bare-holonomy-audit-cli.mjs need static-norm 100 1 3000 40

Next: construct/test a genuinely renormalized or smeared gauge-invariant observable family with nonvanishing finite physical-time spectral overlap, and prove a complete low-energy observability criterion for it. Need actual nonperturbative scale, collective weak-coupling gap and continuum nontriviality. Do not confuse raw path Haarization with physical IR entrance.
