# Stage 11 handoff

Parent e94f12614fe594f9f408bf92b332ae71cfc5147e. Changes isolated in yang-mills/.

Files: PROOF-11.md, marked-clusters.mjs, marked-clusters-test.mjs, marked-clusters-cli.mjs, run-all.mjs (updated), HANDOFF-11.md.
API: markedCertificate(p,q,K,weightP,weightQ,sourceLinksA,sourceLinksB), verify(p,q,c), correlationTail(c,n), slabAudit(faces,shape,N), temporalCutAudit(polymers,shape,N,timeA,timeB), tubeFaces(base,mu,nu,n). Exact rational budgets and symbolic dyadic source amplitudes avoid allocating huge integers. The geometry audits check necessary temporal-link conditions only.

Results: strict two-source weighted KP criterion for arbitrary bounded spatial-slice observables with finite support; per-polymer temporal-link cancellation, four faces per active slab; connected correlation bound A delta^-2 w^(-4n); physical transfer bridge on H_inv giving lambda/lambda0<=w^-4 and a Delta>=4 log(w), uniform in spatial volume with extents >=16. The ordinary certified region remains small-beta and does not expand Stage 09's beta range. No continuum or novelty claim.

Verification: user-reported Mac Node.js Stage 01–10: 148/148 passed (HEAD e94f126). Stage 11: 17/17 new test functions passed in the JavaScript tool runtime before generating the ES modules. Example runs:
{"beta":0.00625,"w":1.25,"certified":true,"ratio":0.4096,"gapApprox":0.8925742052568391,"sourceDyadicExponent":"8"}
{"beta":0.005,"w":1.5,"certified":true,"ratio":0.197530864197,"gapApprox":1.6218604324326575,"sourceDyadicExponent":"7"}
{"beta":0.001,"w":6,"certified":true,"ratio":0.000771604938,"gapApprox":7.16703787691222,"sourceDyadicExponent":"6"}
{"beta":0.0001,"w":60,"certified":true,"ratio":7.716e-8,"gapApprox":16.3773782488884,"sourceDyadicExponent":"6"}
{"beta":0.00001,"w":600,"certified":true,"ratio":7e-12,"gapApprox":25.587718620864585,"sourceDyadicExponent":"6"}
Updated combined Node.js runner, CI, formal Lean and independent mathematical review have not yet been performed. Decimal logarithms are illustrations; rational inequalities and symbolic exponents are the exact certificates.

Reproduce:
    cd ~/Projects/hodge
    git fetch origin
    git switch research/yang-mills
    git pull --ff-only origin research/yang-mills
    git rev-parse --short HEAD
    node yang-mills/run-all.mjs
    node yang-mills/marked-clusters-cli.mjs gap 1 160 5 4 4 4
    node yang-mills/marked-clusters-cli.mjs gap 1 10000 60 1 12288 12288
    node yang-mills/marked-clusters-cli.mjs tube 4 16

Next: improve bounds on singular polymers, control their representation contractions and examine a coarse-graining map with a proven norm and an explicit error budget. The weak-coupling continuum gap remains open.
