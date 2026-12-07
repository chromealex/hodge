# Stage 37 handoff

Parent 4333cf6d963801c5fb5eb1f3622a7d42b944f2ff; changes isolated in yang-mills/.
Files: PROOF-37.md, multiscale-elimination.mjs, multiscale-elimination-test.mjs, multiscale-elimination-cli.mjs, run-all.mjs (updated), HANDOFF-37.md.
API: componentPlan(beta,size,countLog2,target,regionLog2,bound,K,bits), verifyPlan(...), omittedCertificate(beta,size,countLog2,a,bound,K,bits), verifyOmitted(...), uvAudit(beta0,beta,D,size,E,target,a0,bound,K,bits), verifyUV(...), componentAudit(shape,selected), mergeAudit(shape,old,added), parallelLevel(shape,j), parallelAudit(shape,j), observableAudit(P,labels,qUpper), productToy(r,s), clusterIntervalAudit(...), fubiniAudit(...), alignedWitness(...). Exact BigInt rationals and symbolic dyadic sizes.

Results: exact cumulative plaquette-conflict component regrouping across repeated elimination, actual interval and endpoint estimates at effective beta beta*b_max; inherited collective path energy bound for bounded components. Positive-time retained algebra has reflection-positive OS form equal to full-slice conditional-expectation Gram form. Its reconstructed space reduces the actual physical P and exact omitted spectrum satisfies energy >= c/[a(1+2*n*c)], with c=(1-tanh(beta*b_max))(1-bound^2). This proves exact inclusion of all energy bands below the bound. Under conditional H_UV the one-color omitted bound diverges and ranges vanish; for b_max>=2 these sufficient estimates degenerate. Nested spatial hierarchy and actual finite binary diagnostics; no claim that retained Hilbert dimension shrinks or retained spectral gap is controlled. No actual scale-uniform RG contraction, full weak-coupling mass gap, continuum theorem or novelty claim.

Verification: last user-reported Mac Node.js Stage 01–16: 256/256 PASS. Stages 17–36: 433 functions passed in JS runtime. Stage 37: 23/23 functions passed; emitted test module replay 23/23 PASS. Combined Node.js runner and CI not yet executed here for Stage 17–37; independent mathematical review and Lean verification remain open. Conditional UV examples (beta0=8,D=1,E=a0=1,target=40):
{"beta":"100","maxComponent":"1","logOmittedEnergyLower":37.585519736,"logPhysicalRangeUpper":-36.943988795,"entireBandContained":true,"positiveSlope":true}
{"beta":"100","maxComponent":"2","logOmittedEnergyLower":-162.734935267,"logPhysicalRangeUpper":163.622815174,"entireBandContained":false,"positiveSlope":false}
{"beta":"100","maxComponent":"9","logOmittedEnergyLower":-1562.200929928,"logPhysicalRangeUpper":1564.014625077,"entireBandContained":false,"positiveSlope":false}
{"beta":"1000","maxComponent":"1","logOmittedEnergyLower":656.608871354,"logPhysicalRangeUpper":-656.001615073,"entireBandContained":true,"positiveSlope":true}
{"beta":"1000","maxComponent":"2","logOmittedEnergyLower":-1343.120830997,"logPhysicalRangeUpper":1343.968429269,"entireBandContained":false,"positiveSlope":false}
{"beta":"1000","maxComponent":"9","logOmittedEnergyLower":-15343.307843212,"logPhysicalRangeUpper":15345.069871907,"entireBandContained":false,"positiveSlope":false}
{"beta":"10000","maxComponent":"1","logOmittedEnergyLower":6879.068396563,"logPhysicalRangeUpper":-6878.464456122,"entireBandContained":true,"positiveSlope":true}
{"beta":"10000","maxComponent":"2","logOmittedEnergyLower":-13121.000359902,"logPhysicalRangeUpper":13121.844076062,"entireBandContained":false,"positiveSlope":false}
{"beta":"10000","maxComponent":"9","logOmittedEnergyLower":-153121.481612218,"logPhysicalRangeUpper":153123.238558257,"entireBandContained":false,"positiveSlope":false}
Nested hierarchy examples:
{"j":1,"componentSize":"1","componentCount":"1024","fraction":0.083333333}
{"j":2,"componentSize":"9","componentCount":"256","fraction":0.1875}
{"j":3,"componentSize":"49","componentCount":"64","fraction":0.255208333}
{"j":4,"componentSize":"225","componentCount":"16","fraction":0.29296875}

Reproduce:
    cd ~/Projects/hodge
    git fetch origin
    git switch research/yang-mills
    git pull --ff-only origin research/yang-mills
    git rev-parse --short HEAD
    node yang-mills/run-all.mjs
    node yang-mills/multiscale-elimination-cli.mjs omitted 1 2 1 3 1 1000
    node yang-mills/multiscale-elimination-cli.mjs uv 8 1 1000 1 1 1 1 1 1 40
    node yang-mills/multiscale-elimination-cli.mjs uv 8 1 1000 1 1 1 2 1 1 40
    node yang-mills/multiscale-elimination-cli.mjs geometry 4 4 4 2
    node yang-mills/multiscale-elimination-cli.mjs product 3 4 1 4

Next: independently establish a collective spectral/variance inequality on the actual reconstructed retained subspace, or improve the componentwise estimates using the specific Wilson site interactions. Do not equate exact low-energy inclusion with a gap in that space. Continuum reconstruction beyond the finite-cutoff positive-time algebra remains a separate obligation.
