# Stage 55 handoff

Parent 14b53dd153f5bd89a4f0e037f3df6bc8b1fb494b; changes isolated in yang-mills/.
Files: PROOF-55.md, local-flow-observability.mjs, local-flow-observability-test.mjs, local-flow-observability-cli.mjs, run-all.mjs, HANDOFF-55.md.

API: buffer(time,cost,target), momentBudget(time,cost,distance,leakage,rate,p), localPlan(N,M,distance,target,p,K), verifyLocalPlan, ringAudit, geometryAudit.

Results: localized Kato maximum principle for potential truncated to a region; gauge-damped principal-block evolution along actual trajectory; full backward derivative leakage <=22s exp(C+22s-R), with explicit worst-case exterior amplification. Local probability event counts M(2R+1)^3 bases rather than full volume. beta=10^18 N^4, N dyadic, s=(4N^2-1)/48, C<1/16: uniform-in-surrounding-volume local event at rate >=10^8 N^2 minus local union log. Annealed moment includes actual bad-event cost exp(16 p s-r), no clipping at one when amplified. Mesoscopic time order sqrt(beta), with conservative prefactor. Protective buffer still order s; not physical-time regularity. Conditional UV physical time and buffer radius shrink to zero. No spectral completeness, weak-coupling gap, actual physical scale or continuum construction.

Verification: prior user Mac Stage 01–16 256/256 PASS. Stages 17–54: 835 functions reported passed in JS runtime. Stage 55: 23/23 functions passed; emitted-module replay 23/23 PASS. Combined Node.js runner and CI not executed here for Stage 17–55. All analytic arguments require independent review; arithmetic and scalar diagnostics are not a Wilson ensemble simulation.
Examples:
{"N":"4","beta":["256000000000000000000","1"],"time":["21","16"],"buffer":"41","localChecks":"1715361","rateFloor":"3037837812","momentBadLogUpper":["-63042992869589032773395392541","20752587082923245568"],"certified":true,"rareContributionDecays":true}
{"N":"64","beta":["16777216000000000000000000","1"],"time":["5461","16"],"buffer":"8261","localChecks":"31576555133669","rateFloor":"777777623782","momentBadLogUpper":["-8070448821012679194578482605097","10376293541461622784"],"certified":true,"rareContributionDecays":true}
{"N":"1024","beta":["1099511627776000000000000000000","1"],"time":["1398101","16"],"buffer":"2098181","localChecks":"812852662399580045617","rateFloor":"199111110972936","momentBadLogUpper":["-8264141223230075076452609125816333","41505174165846491136"],"certified":true,"rareContributionDecays":true}
{"N":"1099511627776","beta":["1461501637330902918203684832716283019655932542976000000000000000000","1"],"time":["1611901092819505566274901","16"],"buffer":"2417851639230357861040133","localChecks":"4636206697984805388968810542496618584141203295073984666197565101200598160683","rateFloor":"229559481806163308999111110974037","momentBadLogUpper":["-4763953069990902892895375076592977000158321622142703","20752587082923245568"],"certified":true,"rareContributionDecays":true}

Reproduce:
    cd ~/Projects/hodge
    git fetch origin
    git switch research/yang-mills
    git pull --ff-only origin research/yang-mills
    git rev-parse --short HEAD
    node yang-mills/run-all.mjs
    node yang-mills/local-flow-observability-cli.mjs plan 1024 1 10240
    node yang-mills/local-flow-observability-cli.mjs buffer 100 1 1 16 40
    node yang-mills/local-flow-observability-cli.mjs ring
    node yang-mills/local-flow-observability-cli.mjs geometry 8 8 8 1 0

Next: actual late-flow scale energy estimates and spectral observability of renormalized functions. Do not equate local annealed derivative bounds on a shrinking physical window with positive-time continuum regularity or a mass gap.
