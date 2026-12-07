# Stage 38 handoff

Parent 755d96154d78bca67d397df1d94bcb1a0f873c2a; changes isolated in yang-mills/.
Files: PROOF-38.md, retained-spectrum.mjs, retained-spectrum-test.mjs, retained-spectrum-cli.mjs, run-all.mjs (updated), HANDOFF-38.md.
API: observedBridge(q,n,c,B,a), verifyBridge(...), energyTarget(...), densityComparison(q,tau,bits), verifyDensity(...), symbolicBridge(beta,size,countLog2,q,B,a,b,K,bits), uvBridge(beta0,beta,D,size,q,L,target,b,a0,K,bits), verifyUV(...), jointAudit(table,q), densityAudit(...), observedBinary(r,B), weakObservation(p,r). Exact BigInt rational arithmetic and symbolic windows.

Results: conditional full-spectrum lower (1-q_B)/[a(B+4n+3/c)] from actual Stage 37 path approximation and two finite retained-window maximal correlation; sharper sufficient energy-band exclusion; relative conditional-variance comparison for finite-slab density oscillation <=2 tau, retaining the exact stationary boundary correction; symbolic cutoff for the whole slab and conditional UV overhead tending to zero for component size one. This requires actual q_B (or a proved reference maximal correlation and relative law comparison), not just small local correlations or a short interaction tail. No proved weak-coupling q_B, mass gap, continuum theorem or novelty claim.

Verification: last user-reported Mac Node.js Stage 01–16: 256/256 PASS. Stages 17–37: 456 functions passed in JS runtime. Stage 38: 22/22 functions passed; final emitted test replay 22/22 PASS. A conservative extra slab count bit was included in the final source and replayed. Combined Node.js runner and CI not yet executed here for Stage 17–38; independent mathematical review and Lean verification remain open.

Conditional example inputs: beta0=8,D=1,q=1/2,L=a0=1,target=40. The actual correlation is NOT computed. See uv CLI for final symbolic slab size and bounds.

Reproduce:
    cd ~/Projects/hodge
    git fetch origin
    git switch research/yang-mills
    git pull --ff-only origin research/yang-mills
    git rev-parse --short HEAD
    node yang-mills/run-all.mjs
    node yang-mills/retained-spectrum-cli.mjs bridge 1 2 2 1 4 10 1 10
    node yang-mills/retained-spectrum-cli.mjs density 1 2 1 10
    node yang-mills/retained-spectrum-cli.mjs uv 8 1 1000 1 1 1 1 1 2 1 1 40
    node yang-mills/retained-spectrum-cli.mjs noisy 499 1000 999999 1000000

Next: prove actual retained maximal correlation at bounded physical time, or a reference correlation estimate with justified boundary control; review previous analytic dependencies and continuum hypotheses. Do not equate illustrative supplied q with a theorem on Wilson spectra.
