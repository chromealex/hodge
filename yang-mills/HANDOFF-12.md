# Stage 12 handoff

Parent 35a3b69e40a506c762fddc380fc213e004439a0d. Changes isolated in yang-mills/.

Files: PROOF-12.md, spin-foam.mjs, spin-foam-test.mjs, spin-foam-cli.mjs, run-all.mjs (updated), HANDOFF-12.md.
API: inspect(F), fusionAllowed(labels), allowedAssignment(G,labels), representationBounds(beta,N,K), boundActivity(beta,F,N,K,budget), forest(edges), factorPlan(F,groups), factorizedActivity(beta,F,groups,N,K), verifyBound(beta,F,c). Exact rational BigInt intervals. Finite distinct elementary grid faces, max 256 faces; positive rational beta; branch enumeration budget and analytic tail check are explicit. No torus-wrapping geometry or arbitrary non-manifold amplitude evaluation claimed.

Results: degree-two component Schur contraction reduces a facewise d^(2m) factor to d^2 per component; exact branch fusion filtering with rigorous all-label tail; forest-separator factorization for gauge-invariant centered plaquette activities; exact interval for two cubes glued along an edge (degree-four singular edge). The global KP and physical gap criteria are unchanged. No continuum or novelty claim.

Verification: user-reported Mac Node.js Stage 01–11: 165/165 passed (HEAD 35a3b69). Stage 12: 17/17 new test functions passed in the JavaScript tool runtime before generating the ES modules. Example runs:
{"beta":0.5,"faces":12,"components":[6,6],"branchEdges":1,"activityLower":2.05736e-10,"activityUpper":2.05736e-10,"independentUpper":0.002101926963986,"improvementApprox":10216575.253178483}
{"beta":1,"faces":12,"components":[6,6],"branchEdges":1,"activityLower":5.90061005e-7,"activityUpper":5.90061005e-7,"independentUpper":59.112305982675394,"improvementApprox":100179993.39413123}
{"beta":2,"faces":12,"components":[6,6],"branchEdges":1,"activityLower":0.000700166506953,"activityUpper":0.000700166506953,"independentUpper":5506339.945154845,"improvementApprox":7864355594.70257}
{"beta":4,"faces":12,"components":[6,6],"branchEdges":1,"activityLower":0.115144239724323,"activityUpper":0.115144239724323,"independentUpper":1252372942304.3853,"improvementApprox":10989010989010.988}
Updated combined Node.js runner, CI, formal Lean and independent mathematical review have not yet been performed. Decimal examples illustrate exact rational bounds; rounded ratios are not themselves certificates.

Reproduce:
    cd ~/Projects/hodge
    git fetch origin
    git switch research/yang-mills
    git pull --ff-only origin research/yang-mills
    git rev-parse --short HEAD
    node yang-mills/run-all.mjs
    node yang-mills/spin-foam-cli.mjs double-cube 2 1 8 24
    node yang-mills/spin-foam-cli.mjs cube 4 1 10 32

Next: gauge-covariant coarse graining with explicit effective interaction/error bounds, and a rigorous bridge to continuum scaling. Do not equate exact singular-support calculations with a solution of the mass-gap problem.
