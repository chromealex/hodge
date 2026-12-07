# Stage 46 handoff

Parent 7d363532aa40d2b66061d3114fb13099f17714cf; changes isolated in yang-mills/.
Files: PROOF-46.md, vacuum-blocking.mjs, vacuum-blocking-test.mjs, vacuum-blocking-cli.mjs, run-all.mjs (updated), HANDOFF-46.md.

API: weightedVacuum(t,bits), verifyWeighted, tileWeights(), coarseBudget(t,bits), verifyCoarse, iteration(t,cutoffs,supportSize,bits), verifyIteration, compressedGap(kappa,b,rho), nestedGeometry(finalShape,levels), freeObstruction(kappa,b,coarseShape), tileDisk(boundary).

Results: support-weighted vacuum norm with bilinear constant 1/(2R), source (64/3) R^4 t; R=4 yields actual Stage 16 entrance for t<=765/134217728 (much smaller than Stage 45 gap interval). Three-dimensional canonical exact vacuum-measure RG c=512/6561, improved first norm <=(c/64)(t/T)^4, uniform centered fifth-order remainder. Exact first nonconstant log-density coefficient 35/93312 * t^4 sum coarse normalized plaquette traces, computed by distinct-tile Schrödinger recursion and SU(2) Haar disk. Actual successive canonical truncation with norm/marginal error control. Coarse compressed gap grows with b; free t=0 explicitly has discarded physical fine plaquette excitation at 6/kappa while compressed physical gap is 6b/kappa. Therefore static marginal contraction is NOT full Hamiltonian spectral renormalization. No weak-coupling entrance, continuum theorem or external novelty claim.

Verification: Mac Node Stage 01–16 previously reported 256/256 PASS. Stages 17–45: 633 functions reported passed in JS runtime. Stage 46: 23/23 functions passed; emitted-module replay 23/23 PASS. Combined Node.js runner and CI not executed here for Stage 17–46; independent mathematical review and formal verification remain open.
Examples (rounded display):
{"t":0.000001,"input":0.002732533351295652,"first":0.000001155350456637,"third":7.035801637e-9,"remainder":4.91670486686e-7}
{"t":0.000005,"input":0.013700257597895506,"first":0.000722094035398735,"third":0.000004397376023497,"remainder":0.00144418807079747}
{"t":0.000005699694156646,"input":0.015625,"first":0.00121932632220698,"third":0.000007425399007943,"remainder":0.002438652644413961}

Reproduce:
    cd ~/Projects/hodge
    git fetch origin
    git switch research/yang-mills
    git pull --ff-only origin research/yang-mills
    git rev-parse --short HEAD
    node yang-mills/run-all.mjs
    node yang-mills/vacuum-blocking-cli.mjs tiles
    node yang-mills/vacuum-blocking-cli.mjs coarse 1 200000
    node yang-mills/vacuum-blocking-cli.mjs iterate 1 200000 4 32 32 32
    node yang-mills/vacuum-blocking-cli.mjs free 1 1 8

Next: account for the omitted physical dynamical sector, not just the equal-time vacuum density. Investigate spatially local spectral elimination and energy-dependent effective Hamiltonians, including the free obstruction; weak spatial coupling and genuine spacetime continuum construction remain open.
