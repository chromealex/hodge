# Stage 30 handoff

Parent be91ff56998af7fe4673782fbbe6fadaceed9f3a. Changes isolated in yang-mills/.

Files: PROOF-30.md, weak-transport.mjs, weak-transport-test.mjs, weak-transport-cli.mjs, run-all.mjs (updated), HANDOFF-30.md.
API: momentBound(H,k), transportCertificate(H,bits), verifyTransport(...), coldObstruction(beta,auxiliary), verifyCold(...), fieldCertificate(beta,shape,delta,K,bits), verifyField(...), weakFieldTail(c,k,rooted), annealedBudget(c,distanceSum), rareChain(p,epsilon), incidentFaces(L,e), stapleField(L,U,e,beta), stapleAudit(...), frustratedAudit(...), momentDiagnostic(H,points), coldDiagnostic(beta,t,shape). Exact rational bounds use BigInt; the actual one-link transport witness assumes H>=1 for the calculator, analytic large-field bound H0>0. Stage 19 periodic probability scope: four extents multiples of four, beta>=8, 0<delta<=1. Geometry and quadrature diagnostics have explicit budgets.

Results: integration-by-parts defect moment recursion and alignment at large field; chord W1 coefficient <=sqrt(1+36/H0)/H0 for both field magnitudes >=H0; joint weak-staple probabilities and rooted components inherited from Stage 19; actual cold single-link influence row lower >=3 max(0,1-1/(4 beta)) in full 4D and >=(7/3) max(0,1-1/(4 beta)) in auxiliary fine cylinder, obstructing this specific chord Dobrushin scheme; h=0 fixed-exterior example; additive annealed transport with explicit exception term; exact rare-state chain demonstrating why average transport is not spectral contraction. No new strong-coupling endpoint or uniform weak-coupling physical gap, infrared entrance, continuum theorem or novelty claim.

Verification: last user-reported Mac Node.js Stage 01–16: 256/256 PASS (HEAD b340acd). Stages 17–29: 278 functions passed in JavaScript runtime. Stage 30: 22/22 functions passed in JavaScript runtime before generating the ES modules. Combined Node.js runner and CI not executed for Stage 17–30 in this environment; independent mathematical review and Lean verification remain open. Rounded illustrations of the rational bounds:
{"beta":"10000","delta":0.5,"L":"64","H0":52500,"oneWeakFieldExponent":"586","rooted32Exponent":"993","localFieldTransportUpper":0.000019054148,"perIncidenceCoefficientUpper":0.190541485407,"coldRowLower":2.999925,"clusterRateLower":30.92044307876}
{"beta":"1000000","delta":0.1,"L":"256","H0":5970000,"oneWeakFieldExponent":"3873","rooted32Exponent":"7568","localFieldTransportUpper":1.67504e-7,"perIncidenceCoefficientUpper":0.167504692641,"coldRowLower":2.99999925,"clusterRateLower":236.392026220372}
{"beta":"100000000","delta":0.01,"L":"256","H0":599969999.9999999,"oneWeakFieldExponent":"3871","rooted32Exponent":"7565","localFieldTransportUpper":1.666e-9,"perIncidenceCoefficientUpper":0.166675005417,"coldRowLower":2.9999999925,"clusterRateLower":236.284092544138}
Cold first-moment derivative numerical diagnostic: {"beta":10,"t":0.0001,"neighbors":18,"expectedLimit":0.16251765698032333,"minimumSlope":0.16251765689433548,"maximumSlope":0.16251765689433548,"sumSlopes":2.925317824098039,"scope":"numerical first-moment transport lower-bound diagnostic, not W1 computation"}

Reproduce:
    cd ~/Projects/hodge
    git fetch origin
    git switch research/yang-mills
    git pull --ff-only origin research/yang-mills
    git rev-parse --short HEAD
    node yang-mills/run-all.mjs
    node yang-mills/weak-transport-cli.mjs tilt 60 1
    node yang-mills/weak-transport-cli.mjs cold 10 1
    node yang-mills/weak-transport-cli.mjs rooted 10000 1 1 2 64 64 64 64 32
    node yang-mills/weak-transport-cli.mjs rare 1 1000000 1 1000000

Next: collective gauge-invariant relative variance / spectral control at bounded physical time, including exceptional sectors. Do not equate small annealed absolute transport or local concentration with a uniform physical gap. Audit accumulated proof dependencies before any continuum claim.
