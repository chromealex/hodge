# Stage 08 handoff

Parent e6538c0e2adfae5344f51e25658236c58ec47634. Changes isolated to yang-mills/.

Files: PROOF-08.md, boundary.mjs, boundary-test.mjs, boundary-cli.mjs, run-all.mjs (updated), HANDOFF-08.md.
API: geometry(shape,origin,mu,nu,along), boundaryFields(G,space,before,after,beta), blockLog(G,u,h,beta), localResponse(beta,counts), heatbathCertificate(beta), boundaryCertificate(p,q,...), verifyBoundary(p,q,c). Rational pairs use BigInt; real-valued quaternion field evaluation is a diagnostic. Exact incidence enumeration on finite periodic spatial extents >=4; time neighbors assumed distinct. No external field restriction in the local mathematical comparison and heat-bath estimates.

Results: exact conditional seven-link density; arbitrary boundary local Hamming comparison for beta<(sqrt(7)-1)/3; all-beta whole-block TV bound; all-beta random-scan local heat-bath spectral gap >=exp(-4 beta)/7, and sweep minorization >=exp(-16 beta). None is a global physical transfer gap. Global and continuum flags explicitly false.

Verification: user-reported Mac Node.js Stage 01–07 run-all: 101/101 passed. Stage 08: 16/16 new test functions passed in the JavaScript tool runtime before generating the ES modules. Example runs:
{"beta":0.14285714285714285,"sources":55,"comparison":true,"sharedTemporalHammingUpper":0.111111111111,"sumSingleBoundaryHammingUpper":7,"localHeatbathGapAnalytic":0.0806740174296799}
{"beta":0.25,"sources":55,"comparison":true,"sharedTemporalHammingUpper":0.285714285714,"sumSingleBoundaryHammingUpper":16.428571428571,"localHeatbathGapAnalytic":0.05255420588163462}
{"beta":0.5,"sources":55,"comparison":true,"sharedTemporalHammingUpper":3.234848484848,"sumSingleBoundaryHammingUpper":183.360446570972,"localHeatbathGapAnalytic":0.019333611890944673}
{"beta":0.54,"sources":55,"comparison":true,"sharedTemporalHammingUpper":3.450962888665,"sumSingleBoundaryHammingUpper":225.153135518263,"localHeatbathGapAnalytic":0.016475017291151788}
{"beta":1,"sources":55,"comparison":false,"sharedTemporalHammingUpper":5.333333333333,"sumSingleBoundaryHammingUpper":316.345305821019,"localHeatbathGapAnalytic":0.0026165198412477397}
{"beta":6,"sources":55,"comparison":false,"sharedTemporalHammingUpper":6.999999165535,"sumSingleBoundaryHammingUpper":384.9999666214,"localHeatbathGapAnalytic":5.3930493489701395e-12}
Updated combined Node.js runner, CI, formal Lean and independent mathematical review have not yet been performed. Decimal examples are illustrations of exact certificates or analytic expressions.

Reproduce:
    node yang-mills/run-all.mjs
    node yang-mills/boundary-cli.mjs 1 2
    node yang-mills/boundary-cli.mjs 6 1
    node yang-mills/boundary-cli.mjs 1 4 4 5 6 119 0 2 2

Next: explicit overlapping-block update cover and weighted comparison; no inference of global contraction merely from the local heat-bath gap. The volume-uniform physical gap region remains Stage 03. No novelty or continuum solution claim.
