# Stage 10 handoff

Parent 75f3e5549b646e9ea2bc911382edb352ecb7072b. Changes isolated in yang-mills/.

Files: PROOF-10.md, clusters.mjs, clusters-test.mjs, clusters-cli.mjs, run-all.mjs (updated), HANDOFF-10.md.
API: face/edges/incident, enumerate(root,N), surface(F), boxSurface(x,axes,lengths), surfaceActivity(beta,F,N,K), clusterCertificate(p,q,K,weightP,weightQ), tailPerFace(c,M), verify(p,q,c). Exact signed/unsigned rational pairs use BigInt. Enumeration is bounded at six faces; surface integration uses representation intervals and certified infinite tails. Complex disk proof is a uniform bound, not a numerical complex simulation.

Results: exact centered plaquette polymer identity and singleton-edge cancellation, exhaustive small-support replay (3878 partial sets, no closed support below six, four cubes through the root), closed orientable surface activity formula, normalized pressure beta^6 coefficient 1/1536 per plaquette, volume-uniform complex KP convergence and weighted cluster tail for small beta. Physical-gap and continuum flags false; Stage 09 global spectral bound unchanged. No novelty claim.

Verification: user-reported Mac Node.js Stage 01–09: 132/132 passed (HEAD 75f3e55). Stage 10: 16/16 new test functions passed in the JavaScript tool runtime before generating the ES modules. Example KP runs:
{"beta":0.004,"certified":true,"kpUpper":0.002081872335,"animalRatio":0.458977545827}
{"beta":0.005,"certified":true,"kpUpper":0.012705234317,"animalRatio":0.574297672849}
{"beta":0.00625,"certified":true,"kpUpper":0.092515987647,"animalRatio":0.71877338298}
{"beta":0.006666666666666667,"certified":false,"kpUpper":0.175959966856,"animalRatio":0.767012515962}
{"beta":0.0078125,"certified":false,"kpUpper":1.252817268333,"animalRatio":0.899878323808}
{"beta":0.01,"certified":false,"kpUpper":null,"animalRatio":1.154381816922}
Updated combined Node.js runner, CI, formal Lean and independent mathematical review have not yet been performed. Exact rational witnesses, not rounded decimal values, are the source of the numerical inequalities.

Reproduce:
    cd ~/Projects/hodge
    git fetch origin
    git switch research/yang-mills
    git pull --ff-only origin research/yang-mills
    git rev-parse --short HEAD
    node yang-mills/run-all.mjs
    node yang-mills/clusters-cli.mjs enumerate
    node yang-mills/clusters-cli.mjs cube 2 1 12 32
    node yang-mills/clusters-cli.mjs kp 1 200

Next: source-marked cluster expansion, cancellation-aware bounds for singular polymers, connection to the physical transfer spectrum. Weak coupling and the continuum gap remain open.
