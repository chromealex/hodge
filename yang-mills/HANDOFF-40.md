# Stage 40 handoff

Parent 26228fa49a8b55f2a791558e18fb32aeea59a0ee; changes isolated in yang-mills/.
Files: PROOF-40.md, block-spectrum.mjs, block-spectrum-test.mjs, block-spectrum-cli.mjs, run-all.mjs (updated), HANDOFF-40.md.
API: relativeDeficits(b,delta), blockBridge(b,q,ell,d,a), verifyBridge(...), blockPlan(beta,size,countLog2,target,K,bits), verifyPlan(...), knownGapBlock(r,b,ell,d,bits), strongBlock(beta,b,ell,d,bits), uvBlock(beta0,beta,D,size,q,L,target,a0,K,bits), verifyUV(...), endpointAudit(tables,reflect,b,steps), normAudit(A,mu,q), binaryExact(r), binaryNoisy(r,p), negativeToy(). Exact BigInt rational and symbolic dyadic arithmetic.

Results: exact K=B1 J0 for the adjacent-pair reference on overlapping blocks, T=J0 B1 selfadjoint Markov on full physical endpoints (possibly negative eigenvalues); actual relative form comparison (1-b)(I-T)<=I-P^d<=(1+b)(I-T) using Stage 39 conditional covariance and posterior variance; nonzero spectral identity, t^(ell+1)<=||K^ell||<=t^(ell-1), conditional physical gap >=(1-b)(1-q)/[(ell+1)d a] without accumulated density comparison error. Known Stage 03 strong-coupling corollary only. Conditional UV width shrinks for singleton components. No independent proof of uniform weak-coupling reference correlation, actual physical scale, continuum theorem or novelty claim.

Verification: last user-reported Mac Node.js Stage 01–16: 256/256 PASS. Stages 17–39: 500 functions passed in JS runtime. Stage 40: 22/22 functions passed; emitted test module replay 22/22 PASS. Combined Node.js runner and CI not yet executed here for Stage 17–40; independent mathematical review and Lean verification remain open.
Conditional UV examples beta0=8,D=1,q=1/2,L=a0=1,target=40 (q supplied, not computed):
{"beta":"100","size":"1","logWidthUpper":-38.243110294,"conditionalGapLower":0.499999999,"fits":true}
{"beta":"100","size":"2","logWidthUpper":162.077312593,"conditionalGapLower":null,"fits":false}
{"beta":"1000","size":"1","logWidthUpper":-657.298624313,"conditionalGapLower":0.499999999,"fits":true}
{"beta":"1000","size":"2","logWidthUpper":1342.431077745,"conditionalGapLower":null,"fits":false}
{"beta":"10000","size":"1","logWidthUpper":-6879.761205943,"conditionalGapLower":0.499999999,"fits":true}
{"beta":"10000","size":"2","logWidthUpper":13120.30755052,"conditionalGapLower":null,"fits":false}

Reproduce:
    cd ~/Projects/hodge
    git fetch origin
    git switch research/yang-mills
    git pull --ff-only origin research/yang-mills
    git rev-parse --short HEAD
    node yang-mills/run-all.mjs
    node yang-mills/block-spectrum-cli.mjs plan 1 2 1 3 12
    node yang-mills/block-spectrum-cli.mjs bridge 1 4 1 2 3 5 1 20
    node yang-mills/block-spectrum-cli.mjs uv 8 1 1000 1 1 1 1 1 2 1 1 40
    node yang-mills/block-spectrum-cli.mjs negative

Next: find an independent collective spectral estimate using Wilson structure rather than merely restating the gap in different operators; audit dependencies and nonperturbative scaling/reconstruction. Small conditional memory is not a proof of collective mixing.
