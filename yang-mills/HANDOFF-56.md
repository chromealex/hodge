# Stage 56 handoff

Parent 5ecce6527a20476082be9ed4bd06f58c03c908ce; changes isolated in yang-mills/.
Files: PROOF-56.md, curvature-renewal.mjs, curvature-renewal-test.mjs, curvature-renewal-cli.mjs, run-all.mjs, HANDOFF-56.md.

API: sourceBudget, verifySource, standardSource, renewal, schedule, verifySchedule, physicalPlan, cube, curvatureAudit, broadeningAudit, fluxWitness, fluxAudit.

Results: exact G=grad S=d1* Im(U_p). Exact six-face cube product and |d2 B|^2<=(75/2)sum_cube delta^4. Weighted covariant two-form gradient estimate K<=6D_w+28theta^2 E+12 Q3+300 Q4. Actual differential inequality E'<=-(gamma/8-67theta^2)E+gamma E_bad/8+gamma L_low/12+Q3+25Q4. Conditional source sum <=gamma E/20 with gamma=ell^-2, theta=1/(64ell) yields decay E'<=-E/(20ell^2). Scale doubling sup-energy broadening factor125, duration240ell^2, reduction <=2^-12, renews Kato budget with eta_j halving, total cost <480 eta0 for positive eta0. This can reach positive physical time ONLY conditional on actual all-window source bounds, NOT proved. Exact periodic quantized unit U(1)-subgroup flux stationary, total action O(1/n) but n S>=8 and covariantly constant nonzero curvature. Logical compatibility with Stage 53 upper-orthant bounds in the stated regime; not a Wilson probability claim. No actual quantum source control, weak-coupling gap, nonperturbative physical scale, spectral completeness or continuum theorem.

Verification: prior user Mac Stage 01–16 256/256 PASS. Stages 17–55: 858 functions reported passed in JS runtime. Stage 56: 23/23 functions passed; emitted-module replay 23/23 PASS. Initial test failure from local divergence shadowing rational div corrected. Combined Node.js runner and CI not executed here for Stage 17–56. Analytic arguments require independent review, no formal verification. Tests are rational/geometry diagnostics, not ensemble simulations.
Illustrative CONDITIONAL schedules:
{"levels":1,"finalScale":"1","time":["240","1"],"cost":["1","32"],"conditional":true}
{"levels":4,"finalScale":"8","time":["20400","1"],"cost":["15","256"],"conditional":true}
{"levels":8,"finalScale":"128","time":["5242800","1"],"cost":["255","4096"],"conditional":true}
{"levels":16,"finalScale":"32768","time":["343597383600","1"],"cost":["65535","1048576"],"conditional":true}

Reproduce:
    cd ~/Projects/hodge
    git fetch origin
    git switch research/yang-mills
    git pull --ff-only origin research/yang-mills
    git rev-parse --short HEAD
    node yang-mills/run-all.mjs
    node yang-mills/curvature-renewal-cli.mjs curvature 2 2 2
    node yang-mills/curvature-renewal-cli.mjs broadening 4 4 4 7 8
    node yang-mills/curvature-renewal-cli.mjs schedule 16
    node yang-mills/curvature-renewal-cli.mjs flux-audit 8

Next: actual distribution/physical treatment of the low covariant curvature sector; upper tails alone do not control it. Need late-flow source estimates or alternative spectral method, actual UV scale and continuum construction.