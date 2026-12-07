# Stage 25 handoff

Parent d9e1eaa2fd5e77af8931bfa624b9f8c5139f3c6f. Changes isolated in yang-mills/.

Files: PROOF-25.md, localized-spectrum.mjs, localized-spectrum-test.mjs, localized-spectrum-cli.mjs, run-all.mjs (updated), HANDOFF-25.md.
API: bandCertificate(beta,N,r), jointTail(c,k), rootedTail(c,k), regionTail(c,m,k), supportAudit(shape,edges), supportTail(beta,shape,edges,r), scoreCertificate(beta,C,K,a,precision), curvatureCertificate(beta,a,precision), localConditionalBudget(beta), scalingBudget(beta,a,m), mixtureExample(n,epsilon), verifyBand/verifySupport/verifyScore/verifyCurvature. BigInt rational arithmetic and symbolic dyadic probabilities. Geometry support uses BigInt coordinates; binomial/representation materialization budgets explicit. The band concerns the positive S representation of Stage 24.

Results: all-beta joint high-label compression with exact touched-plaquette removal and spectral-band norm bound; regional and rooted-cluster estimates independent of surrounding volume; trace-free physical transfer gap criterion in stationary Poincare and conditional score covariance constants; unconditional verification via auxiliary-cylinder Bakry-Emery curvature for beta<1/10 (not an improved maximum beta); all-beta one-link conditional Poincare bounds and a product-mixture counterexample to inferring joint control. No uniform weak-coupling C,K, retained spectrum, infrared entrance or continuum result. No novelty claim.

Verification: last user-reported Mac Node.js Stage 01–16: 256/256 PASS (HEAD b340acd). Stages 17–24: 168 functions passed in JavaScript runtime. Stage 25: 21/21 functions passed in JavaScript runtime before generating the ES modules. Combined Node.js runner, CI, formal Lean and independent mathematical review have not yet been performed for Stage 17–25. Local band examples (r=1/2, rational budgets; decimals truncated for display):
{"beta":"10","N":"200","ratePerEdge":16.460992907,"joint10Exponent":"163","rooted10Exponent":"109"}
{"beta":"100","N":"1800","ratePerEdge":53.85301078,"joint10Exponent":"537","rooted10Exponent":"483"}
{"beta":"1000","N":"17000","ratePerEdge":28.997666861,"joint10Exponent":"288","rooted10Exponent":"234"}
Unconditional strong-coupling curvature examples:
{"beta":0.01,"curvature":1.8,"ratioSquaredUpper":0.000030863,"dimensionlessGapLogLower":5.192972282}
{"beta":0.05,"curvature":1,"ratioSquaredUpper":0.002493765,"dimensionlessGapLogLower":2.996980713}
{"beta":0.09,"curvature":0.2,"ratioSquaredUpper":0.168399168,"dimensionlessGapLogLower":0.890709057}

Reproduce:
    cd ~/Projects/hodge
    git fetch origin
    git switch research/yang-mills
    git pull --ff-only origin research/yang-mills
    git rev-parse --short HEAD
    node yang-mills/run-all.mjs
    node yang-mills/localized-spectrum-cli.mjs rooted 10 1 200 1 2 10
    node yang-mills/localized-spectrum-cli.mjs region 10 1 200 1 2 16 4
    node yang-mills/localized-spectrum-cli.mjs curvature 1 20
    node yang-mills/localized-spectrum-cli.mjs mixture 1024 1 2

Next: find an actual collective weak-coupling estimate or a different physical spectral comparison at bounded physical time. Local high-label control is not sufficient. Audit the accumulated analytical dependencies before formalization.
