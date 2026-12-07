# Stage 52 handoff

Parent 3fdab42b329e6d6f467b42900af28e22b50a92aa; changes isolated in yang-mills/.
Files: PROOF-52.md, flow-curvature.mjs, flow-curvature-test.mjs, flow-curvature-cli.mjs, run-all.mjs, HANDOFF-52.md.

API: energyTail(s,R,initialEnergy), weightedEnergyBudget(s,R,near,far), curvatureBudget(delta), sensitivity(s,R,J), physicalBudget(a,tau,r,K), verifyEnergy, verifySensitivity, verifyPhysical, faceJet, hessianAudit, weightedAudit, centerAudit.

Results: actual nonlinear weighted action dissipation E_w'+D_w/2<=16h^2 E_w for incident face weight ratio <=1+h. Localized initial defect energy has diffusive far tail <=S(0) exp[-min(R^2/(256s),R/2)] for face graph; arbitrary initial near/far split also controlled. Exact transported SU(2) face Hessian and curvature lower >=-28 delta I; weighted tangent operator between link sets at distance R <=exp[28J-min(R^2/(48s),R/2)] with J upper on integrated maximum plaquette chord. Physical s=tau/a^2 bound conditional on delta<=K a^2 or other actual integrated curvature control. Central all-negative stationary background has exact transverse tangent growth exp(12s), so unconditional stability fails. No nonlinear quantum regularity, actual spectral moments, weak-coupling gap, nonperturbative scale or spacetime continuum theorem.

Verification: prior user Mac Stage 01–16 256/256 PASS. Stages 17–51: 769 functions reported passed in JS runtime. Stage 52: 22/22 functions passed; emitted-module replay 22/22 PASS. Full Node.js runner and CI not executed here for Stage 17–52. Independent analytic review and formal verification remain open.
Physical arithmetic illustration tau=1,r=48,K=1 (K hypothetical, not measured):
{"inverseSpacing":"10","latticeFlowTime":"100","energyExponent":9,"tangentLogUpper":-20,"conditionalCurvatureBudget":1}
{"inverseSpacing":"100","latticeFlowTime":"10000","energyExponent":9,"tangentLogUpper":-20,"conditionalCurvatureBudget":1}
{"inverseSpacing":"1000","latticeFlowTime":"1000000","energyExponent":9,"tangentLogUpper":-20,"conditionalCurvatureBudget":1}

Reproduce:
    cd ~/Projects/hodge
    git fetch origin
    git switch research/yang-mills
    git pull --ff-only origin research/yang-mills
    git rev-parse --short HEAD
    node yang-mills/run-all.mjs
    node yang-mills/flow-curvature-cli.mjs energy 100 1 480
    node yang-mills/flow-curvature-cli.mjs physical 1 100 1 1 48 1 1 1
    node yang-mills/flow-curvature-cli.mjs hessian 2 2 2
    node yang-mills/flow-curvature-cli.mjs weighted 2 2 2
    node yang-mills/flow-curvature-cli.mjs center 4 4 4

Next: actual probabilistic integrated-curvature control or a weaker local regularity criterion, and positive-time renormalized spectral moment bounds. Do not equate transport of action with spectral completeness or continuum existence.
