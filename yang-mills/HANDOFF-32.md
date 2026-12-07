# Stage 32 handoff

Parent ebdf38a0963a6a7bc663b899073cf43d5ad24bf5; changes isolated in yang-mills/.
Files: PROOF-32.md, collective-return.mjs, collective-return-test.mjs, collective-return-cli.mjs, run-all.mjs (updated), HANDOFF-32.md.
API: collectiveRepair(beta,delta,m,bits), verifyRepair(...), bandException(c,r), geometry(shape), packPlaquettes(shape,faces), regularAudit(shape), gluingCertificate(harmonicGap,theta,overlap,mass), weightedCover(weights,gaps,theta,overlap,mass), verifyCover(...), stationaryCollective(beta,shape,delta,N0,bits,K), verifyStationary(...), collectiveBridge(beta,shape,delta,g,B,a,N0,bits,K), verifyBridge(...), finiteCoverAudit(...), dependentExample(p,m). BigInt rational and symbolic dyadic arithmetic. Repair applies for every beta>0 to a family of spatial faces with private pivots. Stationary rare bounds inherit Stage 19/31 beta>=8, extents multiples of four, time limit first.

Results: conditional Bernoulli comparison without independence, actual collective exceptional-sector killed norm and low-energy band mass bound for P^B; stationary rarity independently bounded; regular and greedy disjoint packing; conditional overlap-weighted return-chain gluing and high-coverage pair bound. No actual weak-coupling collective gap estimate, infrared entrance, continuum theorem or novelty claim. A direct Stage 31 single-sector route may give a stronger full-gap bound under the same individual-gap hypotheses.

Verification: last user-reported Mac Node.js Stage 01–16: 256/256 PASS. Stages 17–31: 323 test functions passed in JS runtime. Stage 32: 23/23 functions passed in JS runtime before generating the ES modules. Combined Node.js runner and CI not yet executed here for Stage 17–32. Independent mathematical review and Lean verification remain open. Rounded exact-bound examples (small beta, not measured spectra; extremely small nonzero values can display as zero):
{"beta":"1/100","delta":"1","m":"1","threshold":"1","failureDyadicExponent":"0","killedUpper":0.9375,"exitLower":0.0625}
{"beta":"1/100","delta":"1","m":"16","threshold":"1","failureDyadicExponent":"1","killedUpper":0.356074130451,"exitLower":0.643925869548}
{"beta":"1/100","delta":"1","m":"128","threshold":"4","failureDyadicExponent":"1","killedUpper":0.037937424335,"exitLower":0.962062575664}
{"beta":"1/100","delta":"1","m":"1024","threshold":"32","failureDyadicExponent":"8","killedUpper":0.00390625,"exitLower":0.99609375}
{"beta":"1/100","delta":"1","m":"1073741824","threshold":"33554432","failureDyadicExponent":"8388608","killedUpper":0,"exitLower":0.999999999999}
Weak-coupling stationary vs actual uniform transition estimates (dyadic exponents):
{"beta":"10000","shape":["64","64","64"],"m":"65536","threshold":"1","repairExponent":"240006","stationaryExceptionalExponent":"9564993","uniformTransitionFailureExponent":"0"}
{"beta":"1000000","shape":["256","256","256"],"m":"4194304","threshold":"1","repairExponent":"24000015","stationaryExceptionalExponent":"4059400711","uniformTransitionFailureExponent":"0"}

Reproduce:
    cd ~/Projects/hodge
    git fetch origin
    git switch research/yang-mills
    git pull --ff-only origin research/yang-mills
    git rev-parse --short HEAD
    node yang-mills/run-all.mjs
    node yang-mills/collective-return-cli.mjs repair 1 100 1 1 128
    node yang-mills/collective-return-cli.mjs band 1 100 1 1 128 1 2
    node yang-mills/collective-return-cli.mjs stationary 10000 1 1 2 64 64 64 64
    node yang-mills/collective-return-cli.mjs bridge 10000 1 1 2 64 64 64 64 1 2 64 1 64
    node yang-mills/collective-return-cli.mjs audit 5 7 3

Next: independently estimate collective return energy on gauge-invariant observables or obtain another full spectral bound; audit weak-coupling scale requirements. Do not equate supplied g with a proved return gap.
