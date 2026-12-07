# Stage 54 handoff

Parent f16866858c176b24bd09a43ed165b736cb9577b8; changes isolated in yang-mills/.
Files: PROOF-54.md, multiscale-flow.mjs, multiscale-flow-test.mjs, multiscale-flow-cli.mjs, run-all.mjs, HANDOFF-54.md.

API: window(ell,eta,energy), locality(totalTime,cost,R), schedule(ells,etas,energies,R), verifySchedule, probabilitySchedule(N,shape,K), verifyProbability, weightSum, hodgeAudit, resolventAudit, fluxWitness, fluxAudit.

Results: gauge-damped tangent preserves invariant observable derivatives; actual Hessian+DD* lower by covariant difference energy minus V_e=25 sum incident chords. Scalar Kato criterion max ||(L+mu)^-1 V||_infinity<=eta<=1 yields damped form >=-eta mu and diffusive cross-block bound with row coefficient22, cost int eta mu. Weighted resolvent bound at ell gives Kato <=6000 sqrt(ell E_ell); dyadic initial weighted energy budgets eta_j^2/(144000000 ell_j) suffice without assuming the flowed measure is Wilson. Actual Stage 53 probability on polynomial-size tori: beta=N^5, ell_j=1..N dyadic, eta_j=ell_j/(2N), total flow time order N^2=beta^(2/5), total cost <1/16, success tends to one. No fixed physical time or UV-volume simultaneous guarantee. Exact uniform abelian magnetic flux stationary with chord O(1/n) but integrated chord >=4n at s=n^2; no probability claim.

Verification: prior user Mac Stage 01–16 256/256 PASS. Stages 17–53: 814 functions reported passed in JS runtime. Stage 54: 21/21 functions passed; emitted-module replay 21/21 PASS. Full Node.js runner and CI not executed here for Stage 17–54. Analytic arguments require independent review; arithmetic and geometry tests are not full Wilson simulations.
Examples:
{"N":"4","beta":["1024","1"],"flowTime":["21","16"],"minRatePositive":false,"unionCertificate":false,"cost":["7","128"],"failureExponent":"0"}
{"N":"1099511627776","beta":["1606938044258990275541962092341162602522202993782792835301376","1"],"flowTime":["1611901092819505566274901","16"],"minRatePositive":false,"unionCertificate":false,"cost":["2199023255551","35184372088832"],"failureExponent":"0"}
{"N":"1152921504606846976","beta":["2037035976334486086268445688409378161051468393665936250636140449354381299763336706183397376","1"],"flowTime":["1772303994379887830538409413707126101","16"],"minRatePositive":true,"unionCertificate":true,"cost":["2305843009213693951","36893488147419103232"],"failureExponent":"291001214899664225491222580025286574580244284"}

Reproduce:
    cd ~/Projects/hodge
    git fetch origin
    git switch research/yang-mills
    git pull --ff-only origin research/yang-mills
    git rev-parse --short HEAD
    node yang-mills/run-all.mjs
    node yang-mills/multiscale-flow-cli.mjs hodge 2 2 2
    node yang-mills/multiscale-flow-cli.mjs resolvent 4 1 1 1 4 1 4
    node yang-mills/multiscale-flow-cli.mjs flux-audit 8
    node yang-mills/multiscale-flow-cli.mjs probability 1152921504606846976

Next: local/exceptional-region control and actual late physical-scale curvature energy bounds; no claim that mesoscopic Kato regularity supplies spectral completeness, weak-coupling gap or spacetime continuum.
