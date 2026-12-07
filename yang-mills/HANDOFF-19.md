# Stage 19 handoff

Parent 18c75baa4cafd0eb45aeeffadb6807461c1c356c. Changes isolated in yang-mills/.

Files: PROOF-19.md, large-fields.mjs, large-fields-test.mjs, large-fields-cli.mjs, run-all.mjs (updated), HANDOFF-19.md.
API: certificate(beta,shape,delta,K), verify(...), tileRate(c,j), jointTail(c,k), connectedTail(c,k,anywhere), plan(shape,faces), plannedTail(c,faces), tileFaces(shape,origin,tile), frustrationAudit(...), frustrationBound(beta). All global volume counts and certificate inequalities use exact rational BigInt arithmetic. Face-list diagnostics use bounded safe-integer periodic coordinates. Mathematical periodic extents are multiples of four. Large dyadic probability exponents are symbolic.

Results: site-plane reflection positivity by conditional factorization of the full Wilson measure; chessboard estimate for closed tiles with shared boundary links and unique eligible faces; unconditional prescribed-set joint bad-face bound exp[-R ceil(k/4)] with R=(7 beta delta^2/16-96B)_+; rooted connected-cluster bound 80^(k-1) times that bound and explicit volume union; geometry-dependent tighter tile rate. Explicit frustrated fixed-exterior single-link counterexample, target bad probability >=1-4 exp(-2 beta). No arbitrary exterior suppression theorem, weak-field RG entrance, transfer-gap improvement or continuum result. No novelty claim.

Verification: last user-reported Mac Node.js Stage 01–16: 256/256 PASS (HEAD b340acd). Stage 17–18 were tested in JS tool runtime (17+22 functions); no newer Mac log received in this conversation. Stage 19: 19/19 new functions passed in JS runtime before generating the ES modules. Updated combined Node.js runner, CI, formal Lean and independent mathematical review have not yet been performed. Exact rationals are witnesses; decimals below are truncated for display:
{"beta":"1000","delta":1,"L":"64","R":0,"clusterRate":-4.382026634673,"exponentialClusterSuppression":false,"rootedCluster10DyadicExponent":"0"}
{"beta":"2000","delta":1,"L":"64","R":371.465024688238,"clusterRate":88.484229537385,"exponentialClusterSuppression":true,"rootedCluster10DyadicExponent":"1074"}
{"beta":"10000","delta":0.5,"L":"64","R":587.800867819587,"clusterRate":142.568190320222,"exponentialClusterSuppression":true,"rootedCluster10DyadicExponent":"1723"}
{"beta":"1000000","delta":0.1,"L":"256","R":3875.346198085378,"clusterRate":964.45452288667,"exponentialClusterSuppression":true,"rootedCluster10DyadicExponent":"11586"}
{"beta":"100000000","delta":0.01,"L":"256","R":3873.619259265633,"clusterRate":964.022788181734,"exponentialClusterSuppression":true,"rootedCluster10DyadicExponent":"11581"}

Reproduce:
    cd ~/Projects/hodge
    git fetch origin
    git switch research/yang-mills
    git pull --ff-only origin research/yang-mills
    git rev-parse --short HEAD
    node yang-mills/run-all.mjs
    node yang-mills/large-fields-cli.mjs rooted 10000 1 1 2 64 64 64 64 10
    node yang-mills/large-fields-cli.mjs anywhere 10000 1 1 2 64 64 64 64 10
    node yang-mills/large-fields-cli.mjs frustration 10 1

Next: construct a conditional expansion with charged boundaries or controlled good-boundary hypotheses; quantify the fluctuation operator on open small-field regions and its missing low-energy modes. Do not equate unconditional cluster suppression with arbitrary-boundary suppression or a mass-gap theorem.
