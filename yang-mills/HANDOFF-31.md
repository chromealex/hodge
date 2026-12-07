# Stage 31 handoff

Parent 5949ab72864eaa9282d02585d121eee5f308b10f. Changes isolated in yang-mills/.

Files: PROOF-31.md, collective-sectors.mjs, collective-sectors-test.mjs, collective-sectors-cli.mjs, run-all.mjs (updated), HANDOFF-31.md.
API: sectorBridge(g,eta,L,bits), verifyBridge(...), repairCertificate(beta,delta,kind,count), verifyRepair(...), repairBridge(beta,delta,kind,count,g,B,a,bits), stationaryRare(beta,shape,delta,N0,K), verifyStationary(...), rootedRare(c,k), finiteTraceAudit(P,mu,good,g,eta,bits), energyAudit(c,f), rareSectorModel(p,epsilon), spatialStaples(L,U,e,beta), spatialRepairAudit(...). Exact BigInt rational arithmetic and symbolic dyadic powers. Finite reversible table budget 2..16; spatial diagnostic <=4096 vertices; stationary probability inherits Stage 19 beta>=8 and extents multiples of four, with time limit at fixed spatial volume.

Results: exact good-return Schur complement and harmonic extension; relative full-gap inequality with g=good trace gap and eta=1-bad compression norm; all-beta physical local repair and escape for one specified plaquette, finite face set or rooted spatial weak staple (including rooted cluster events); stationary slice rare-event estimates from Stage 19 by time limit; exact three-state obstruction and rational matrix PSD diagnostics. Repair lower independent of surrounding volume for fixed support, not uniform in beta, and valid for exact time powers without exponentiating the compression. No actual collective good-return gap at weak coupling, global good-event repair, uniform weak-coupling mass gap, infrared entrance, continuum theorem or novelty claim.

Verification: last user-reported Mac Node.js Stage 01–16: 256/256 PASS (HEAD b340acd). Stages 17–30: 300 functions passed in JavaScript runtime. Stage 31: 23/23 functions passed in JavaScript runtime before generating the ES modules. Combined Node.js runner and CI not yet executed for Stage 17–31 in this environment; independent mathematical review and Lean verification remain open. Rounded illustrations of stationary probability upper exponents and local relative escape lower exponents:
{"beta":"10000","delta":0.5,"L":"64","badPlaquetteExponent":"587","weakStapleExponent":"585","rooted32Exponent":"925","plaquetteEscapeLowerExponent":"240006","stapleEscapeLowerExponent":"2880144"}
{"beta":"1000000","delta":0.1,"L":"256","badPlaquetteExponent":"3875","weakStapleExponent":"3873","rooted32Exponent":"7500","plaquetteEscapeLowerExponent":"24000015","stapleEscapeLowerExponent":"288000252"}
{"beta":"100000000","delta":0.01,"L":"256","badPlaquetteExponent":"3873","weakStapleExponent":"3871","rooted32Exponent":"7497","plaquetteEscapeLowerExponent":"2400000024","stapleEscapeLowerExponent":"28800000360"}
Conditional bridge examples:
{"g":0.5,"eta":0.5,"gapLower":0.190983005625,"simple":0.166666666666}
{"g":0.5,"eta":0.1,"gapLower":0.034108946836,"simple":0.033333333333}
{"g":0.5,"eta":0.01,"gapLower":0.003340773846,"simple":0.003333333333}
{"g":0.5,"eta":0.0001,"gapLower":0.000033334074,"simple":0.000033333333}

Reproduce:
    cd ~/Projects/hodge
    git fetch origin
    git switch research/yang-mills
    git pull --ff-only origin research/yang-mills
    git rev-parse --short HEAD
    node yang-mills/run-all.mjs
    node yang-mills/collective-sectors-cli.mjs bridge 1 2 1 10
    node yang-mills/collective-sectors-cli.mjs repair spatial-staple 10000 1 1 2
    node yang-mills/collective-sectors-cli.mjs rooted 10000 1 1 2 64 64 64 64 32
    node yang-mills/collective-sectors-cli.mjs rare 1 1000000 1 1000000

Next: control the actual good return-chain spectrum and combine local exceptional-sector estimates without losing volume uniformity; quantify the beta dependence at bounded physical time. Audit all accumulated proof dependencies before continuum claims.
