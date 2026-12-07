# Stage 26 handoff

Parent 89b279acc89421ce494b6741fb790ea2d8610a26. Changes isolated in yang-mills/.

Files: PROOF-26.md, collective-variance.mjs, collective-variance-test.mjs, collective-variance-cli.mjs, run-all.mjs (updated), HANDOFF-26.md.
API: temporalCriterion(beta,C,K,a,bits), verifyTemporal(...), scalingBudget(beta,a,m), curvatureWindow(beta,a), twoProjection(rho), crossOdds(matrix), binaryExample(rho), scale(w0,k,j), splitSpec(n,m,w,j,periodic), splitAudit(n,m,w,periodic), hierarchy(beta,w0,rho0), verifyHierarchy(...), mixingBudget(beta,q,w0), strongCertificate(beta,w0,K,bits), verifyStrong(...), groupEnvelope(c,k). Exact rational BigInt arithmetic, symbolic huge dyadic exponents and bounded geometry/table diagnostics.

Results: stronger trace-free transfer criterion using temporal susceptibility and actual cyclic gradient Poincare C plus conditional score K; unconditional curvature corollary at beta<1/10; sharp overlapping-block conditional variance inequality; explicit disjoint-overlap rectangular hierarchy (proper and periodic axes) with summable inflation; sufficient conditional maximal-correlation envelope H_mix; cross-odds minorization; verification of H_mix via refined Stage 09 Dobrushin comparison at known strong coupling, with very conservative symbolic constants. No improvement of best strong-coupling beta region, no proof of H_mix at weak coupling, no UV-to-IR entrance or continuum result. No novelty claim.

Verification: last user-reported Mac Node.js Stage 01–16: 256/256 PASS (HEAD b340acd). Stages 17–25: 189 functions passed in JavaScript runtime. Stage 26: 21/21 functions passed in JavaScript runtime before generating the ES modules. Combined Node.js runner, CI, formal Lean and independent mathematical review have not yet been performed for Stage 17–26. Known strong-coupling hierarchy examples (deliberately loose; C<=2^poincareExponent, a Delta>=2^-gapExponent):
{"beta":0.05,"q":0.311542137,"w0":"128","m0":"2048","poincareExponent":"63331869759929","gapExponent":"63331869759930"}
{"beta":0.1,"q":0.644910433,"w0":"256","m0":"4096","poincareExponent":"2026619832316755","gapExponent":"2026619832316756"}
{"beta":0.15,"q":0.992131369,"w0":"16384","m0":"262144","poincareExponent":"51001558014992168307948","gapExponent":"51001558014992168307949"}
{"beta":0.1511,"q":0.999876712,"w0":"1048576","m0":"16777216","poincareExponent":"861939025625184581547683344527","gapExponent":"861939025625184581547683344528"}

Reproduce:
    cd ~/Projects/hodge
    git fetch origin
    git switch research/yang-mills
    git pull --ff-only origin research/yang-mills
    git rev-parse --short HEAD
    node yang-mills/run-all.mjs
    node yang-mills/collective-variance-cli.mjs curvature 1 20
    node yang-mills/collective-variance-cli.mjs temporal 2 1 3 1 12 1 1 2
    node yang-mills/collective-variance-cli.mjs strong 1511 10000
    node yang-mills/collective-variance-cli.mjs audit 96 64 4 1

Next: investigate whether a physical-observable mixing criterion can avoid the worst fixed-exterior odds condition at weak coupling; audit the analytic dependencies and establish an actual bounded-physical-time estimate before asserting an infrared bridge. No extrapolation of the strong-coupling results to beta->infinity.
