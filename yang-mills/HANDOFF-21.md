# Stage 21 handoff

Parent bbcecee797553b595653b99fce7a7be8eb33b1e4. Changes isolated in yang-mills/.

Files: PROOF-21.md, gauge-chart.mjs, gauge-chart-test.mjs, gauge-chart-cli.mjs, run-all.mjs (updated), HANDOFF-21.md.
API: geometryCounts(shape), gaugeCertificate(shape,u), jacobianCertificate(shape,t), axialEntry(shape,delta), periodicEntry(beta,torus,block,delta,K), verifyGauge/verifyJacobian/verifyEntry, solveGauge(shape,U,uBound), fpApply(G,U,w), jacobianDiagnostic(shape,U,tBound). Exact rational bounds use BigInt. Open vertex extents >=2; periodic entry uses Stage 19 torus multiples of four. Diagnostics use bounded floating-point geometry, CG and dense determinant (<=81 vertices). Divergence gauge is d0* Im(U)=0 on all four directions, not the principal-log slice.

Results: explicit local mean-zero gauge fixed-point theorem; positive symmetric relative FP operator with eta=t^2/2+2Lt; exact cancellation of linear color trace; local Haar/FP volume density and quadratic relative log-Jacobian bound; entry from selected axial plaquettes and unconditional bad-block probability. No global section, arbitrary-exterior guarantee, integration or spectral bridge, physical gap improvement or continuum result. No novelty claim.

Verification: last user-reported Mac Node.js Stage 01–16: 256/256 PASS (HEAD b340acd). Stages 17–20: 17+22+19+22 test functions passed in JS runtime; no newer Mac log received in this conversation. Stage 21: 23/23 new functions passed in JS runtime before generating the ES modules. Combined Node.js runner, CI, formal Lean and independent mathematical review have not yet been performed for Stage 17–21. Exact rational witnesses support the inequalities. Rounded illustrative radii:
{"L":"2","vertices":"16","maxInputChord":0.00016276041666666666,"selectedPlaquetteChord":0.00005425347222222222,"outputChord":0.010615722089140535,"FPRelativeError":0.04251923513429907,"logJacobianInterval":[-0.04501940416339777,0.001803300107882604]}
{"L":"4","vertices":"256","maxInputChord":0.0000021798270089285713,"selectedPlaquetteChord":2.422030009920635e-7,"outputChord":0.0026068309897996265,"FPRelativeError":0.020858045702301698,"logJacobianInterval":[-0.17255393817329567,0.0026095157719431823]}
{"L":"8","vertices":"4096","maxInputChord":3.178914388020833e-8,"selectedPlaquetteChord":1.5137687562003968e-9,"outputChord":0.0006510805201413954,"FPRelativeError":0.01041750027518418,"logJacobianInterval":[-0.6762319489971047,0.0030385583757586566]}
{"L":"16","vertices":"65536","maxInputChord":4.80682619156376e-10,"selectedPlaquetteChord":1.06818359812528e-11,"outputChord":0.00016276100416771574,"FPRelativeError":0.005208365378939143,"logJacobianInterval":[-2.683224587295026,0.0032552319196525285]}
{"L":"32","vertices":"1048576","maxInputChord":7.39144900488475e-12,"selectedPlaquetteChord":7.947794628908334e-14,"outputChord":0.00004069011320065996,"FPRelativeError":0.0026041680726848937,"logJacobianInterval":[-10.697122500775441,0.003363716776967425]}
{"L":"64","vertices":"16777216","maxInputChord":1.1458200967217993e-13,"selectedPlaquetteChord":6.062540194295235e-16,"outputChord":0.000010172526181711346,"FPRelativeError":0.0013020834029991966,"logJacobianInterval":[-42.7249008491886,0.0034179688444637172]}

Reproduce:
    cd ~/Projects/hodge
    git fetch origin
    git switch research/yang-mills
    git pull --ff-only origin research/yang-mills
    git rev-parse --short HEAD
    node yang-mills/run-all.mjs
    node yang-mills/gauge-chart-cli.mjs gauge 1 6144 2 2 2 2
    node yang-mills/gauge-chart-cli.mjs jacobian 1 1000 8 8 8 8
    node yang-mills/gauge-chart-cli.mjs entry 100000000000000 1 1 18432 16 16 16 16 2 2 2 2

Next: local fluctuation integration, Jacobian derivatives, boundary-aware estimates, and the remaining nonperturbative full-spectrum problem. The explicit local chart is not uniform at growing physical scales.
