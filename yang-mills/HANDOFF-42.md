# Stage 42 handoff

Parent 2431923bfd36ac8a35326040972cb8729cff5df4; changes isolated in yang-mills/.
Files: PROOF-42.md, collective-tensorization.mjs, collective-tensorization-test.mjs, collective-tensorization-cli.mjs, run-all.mjs (updated), HANDOFF-42.md.
API: pairBudget(beta,n,bits), tensorization(beta,kind,bits), verifyTensorization(...), physicalCertificate(beta,a,bits), verifyPhysical(...), endpointWitness(den,bits), geometryAudit(shape,kind,N,open), finiteAudit(weights,bits), binaryChain(n,w), heatBathObstruction(w). Exact BigInt rationals and outward roots.

Results: conditional pair maximal correlation <=min(1,beta n_ij/sqrt(12)) using Stage 41 Poincare and Stage 03 covariance; pair anticommutator and actual collective heat-bath factorization A<=1/(1-alpha). Auxiliary row 14, fixed spatial row 12, full unfixed 4D row 18. Actual uniform physical lattice ratio <=beta/(sqrt(12)-13 beta) for beta<sqrt(3)/7; extends prior project Stage 09 sufficient interval. Beta 0.2474 passes, 0.2475 not certified. No weak-coupling uniform gap, actual physical scale, continuum theorem or external novelty claim.

Verification: last user-reported Mac Node.js Stage 01–16: 256/256 PASS. Stages 17–41: 544 test functions passed in JS runtime. Stage 42: 22/22 functions passed; emitted test module replay 22/22 PASS. Three-spin expected-value assertion corrected to allow exterior-dependent conditional correlation. Combined Node.js runner and CI not yet executed here for Stage 17–42. Independent mathematical review and Lean verification remain open.
New sufficient bounds:
{"beta":0.1,"certified":true,"A":1.678261181,"ratio":0.046208551,"gap":0.953791448}
{"beta":0.1511,"certified":true,"A":2.568471466,"ratio":0.100746657,"gap":0.899253342}
{"beta":0.16,"certified":true,"A":2.829913442,"ratio":0.115598449,"gap":0.88440155}
{"beta":0.2,"certified":true,"A":5.21622224,"ratio":0.23145426,"gap":0.768545739}
{"beta":0.22,"certified":true,"A":9.018711399,"ratio":0.364177142,"gap":0.635822857}
{"beta":0.24,"certified":true,"A":33.276156287,"ratio":0.697468391,"gap":0.302531608}
{"beta":0.2474,"certified":true,"A":6905.895285864,"ratio":0.997976555,"gap":0.002023444}
{"beta":0.2475,"certified":false,"A":null,"ratio":null,"gap":null}

Reproduce:
    cd ~/Projects/hodge
    git fetch origin
    git switch research/yang-mills
    git pull --ff-only origin research/yang-mills
    git rev-parse --short HEAD
    node yang-mills/run-all.mjs
    node yang-mills/collective-tensorization-cli.mjs endpoint
    node yang-mills/collective-tensorization-cli.mjs physical 6 25
    node yang-mills/collective-tensorization-cli.mjs physical 2474 10000
    node yang-mills/collective-tensorization-cli.mjs tensor wilson4d 19 100
    node yang-mills/collective-tensorization-cli.mjs geometry auxiliary 4 4 4 3
    node yang-mills/collective-tensorization-cli.mjs chain 3 2 1

Next: independently audit Stage 41/42 analytic dependencies, then improve actual collective control beyond the small row condition. Nonperturbative physical scale and continuum construction remain separate obligations.
